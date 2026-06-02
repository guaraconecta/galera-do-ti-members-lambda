import { build } from 'esbuild';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { createRequire, builtinModules } from 'module';
import { fileURLToPath } from 'url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const nodeModules = path.join(rootDir, 'node_modules');
const projectRequire = createRequire(path.join(rootDir, 'package.json'));

const BUILTIN_MODULES = new Set([
  ...builtinModules,
  ...builtinModules.map((name) => `node:${name}`),
]);
const EXTERNAL_PACKAGES = new Set([
  '@prisma/client',
  '@prisma/adapter-pg',
  'pg',
  '.prisma/client',
]);

function localNodeModulesPlugin() {
  return {
    name: 'local-node-modules',
    setup(build) {
      build.onResolve({ filter: /.*/ }, (args) => {
        if (args.path.startsWith('.') || path.isAbsolute(args.path)) {
          return null;
        }

        if (args.path.startsWith('node:') || BUILTIN_MODULES.has(args.path)) {
          return { path: args.path, external: true };
        }

        if (
          [...EXTERNAL_PACKAGES].some(
            (pkg) => args.path === pkg || args.path.startsWith(`${pkg}/`),
          )
        ) {
          return { path: args.path, external: true };
        }

        try {
          const resolved = projectRequire.resolve(args.path, {
            paths: [args.resolveDir],
          });

          return {
            path: resolved,
            namespace: 'file',
          };
        } catch {
          return null;
        }
      });
    },
  };
}

const RELEASE_DIR = 'release';
const DB_PROVIDER = 'postgresql';

const RUNTIME_DEPENDENCIES = {
  '@prisma/client': '6',
  '@prisma/adapter-pg': '6',
  pg: '^8.14.1',
};

console.log('🏗️ Building application...');

await build({
  entryPoints: ['src/lambda.ts'],
  outfile: 'dist/index.js',
  absWorkingDir: rootDir,
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  treeShaking: true,
  minify: true,
  legalComments: 'none',
  packages: 'bundle',
  plugins: [localNodeModulesPlugin()],
  external: [
    '@prisma/client',
    '@prisma/adapter-pg',
    'pg',
    '.prisma/client',
  ],
});

console.log('📦 Creating release package...');

if (fs.existsSync(RELEASE_DIR)) {
  fs.rmSync(RELEASE_DIR, { recursive: true, force: true });
}

fs.mkdirSync(RELEASE_DIR, { recursive: true });
fs.copyFileSync('dist/index.js', path.join(RELEASE_DIR, 'index.js'));

const releasePackageJson = {
  name: 'galera-do-ti-members-lambda',
  version: '1.0.0',
  private: true,
  main: 'index.js',
  dependencies: RUNTIME_DEPENDENCIES,
};

fs.writeFileSync(
  path.join(RELEASE_DIR, 'package.json'),
  JSON.stringify(releasePackageJson, null, 2),
);

console.log('📥 Installing production dependencies...');

execSync(
  `cd ${RELEASE_DIR} && npm install --omit=dev --no-audit --no-fund`,
  { stdio: 'inherit' },
);

console.log('📋 Copying generated Prisma client...');

copyGeneratedPrismaClient();

console.log('🧹 Pruning unnecessary files...');

prunePrismaClient(path.join(RELEASE_DIR, 'node_modules/@prisma/client'));
pruneNodeModules(path.join(RELEASE_DIR, 'node_modules'));

fs.rmSync(path.join(RELEASE_DIR, 'package-lock.json'), { force: true });

console.log('🗜️ Creating lambda.zip...');

execSync(`cd ${RELEASE_DIR} && zip -rq lambda.zip .`, { stdio: 'inherit' });

console.log('📏 Package size:');
execSync(`du -sh ${RELEASE_DIR}/lambda.zip`, { stdio: 'inherit' });
execSync(`du -sh ${RELEASE_DIR}`, { stdio: 'inherit' });

console.log('✅ Lambda package generated');

function copyGeneratedPrismaClient() {
  const source = path.join('node_modules', '.prisma');
  const target = path.join(RELEASE_DIR, 'node_modules', '.prisma');

  if (!fs.existsSync(source)) {
    throw new Error('Generated Prisma client not found. Run prisma generate first.');
  }

  fs.cpSync(source, target, { recursive: true });
}

function prunePrismaClient(prismaClientDir) {
  if (!fs.existsSync(prismaClientDir)) return;

  const runtimeDir = path.join(prismaClientDir, 'runtime');
  if (fs.existsSync(runtimeDir)) {
    for (const file of fs.readdirSync(runtimeDir)) {
      const filePath = path.join(runtimeDir, file);
      if (!fs.statSync(filePath).isFile()) continue;

      if (file.endsWith('.map')) {
        fs.rmSync(filePath);
        continue;
      }

      if (file.includes('query_engine')) {
        fs.rmSync(filePath);
        continue;
      }

      if (file.includes('query_compiler') && !file.includes(DB_PROVIDER)) {
        fs.rmSync(filePath);
        continue;
      }

      if (file.startsWith('binary.')) {
        fs.rmSync(filePath);
        continue;
      }
    }
  }

  const unusedPaths = [
    'index-browser.js',
    'react-native.js',
    'edge.js',
    'generator-build',
  ];

  for (const relativePath of unusedPaths) {
    const fullPath = path.join(prismaClientDir, relativePath);
    if (fs.existsSync(fullPath)) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    }
  }
}

function pruneNodeModules(nodeModulesDir) {
  const prismaCli = path.join(nodeModulesDir, 'prisma');
  if (fs.existsSync(prismaCli)) {
    fs.rmSync(prismaCli, { recursive: true, force: true });
  }

  walkDir(nodeModulesDir, (filePath) => {
    const basename = path.basename(filePath);

    if (
      basename === 'README.md' ||
      basename === 'CHANGELOG.md' ||
      basename === 'LICENSE' ||
      basename === 'LICENSE.md' ||
      basename.endsWith('.d.ts.map')
    ) {
      fs.rmSync(filePath, { force: true });
    }
  });
}

function walkDir(dir, callback) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === '.bin') continue;
      walkDir(fullPath, callback);
      continue;
    }

    callback(fullPath);
  }
}

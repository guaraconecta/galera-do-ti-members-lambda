#!/bin/bash

set -e

echo "🏗️ Buildando e empacotando Lambda..."
npm run build

echo ""
echo "✅ Pacote criado: release/lambda.zip"
echo ""
echo "📏 Tamanho final:"
du -sh release/lambda.zip

# Política de Segurança — Galera do TI (Members Lambda)

## 1. Visão Geral

Este repositório contém o backend serverless da aplicação Galera do TI, construído em **TypeScript, AWS Lambda e Prisma ORM**. Esta política descreve como reportar e prevenir vulnerabilidades específicas da camada de API e infraestrutura serverless.

## 2. Superfície de Ataque

As principais ameaças do backend incluem:

- **SQL Injection:** Injeção de queries maliciosas via inputs não validados (mitigado via Prisma ORM).
- **Injection no Lambda:** Manipulação de eventos AWS para escalar privilégios.
- **IAM Excessivo:** Funções Lambda com permissões além do necessário.
- **Exposição de Secrets:** Vazamento de variáveis de ambiente, chaves AWS ou strings de conexão.
- **Auth Bypass:** Bypass de autenticação JWT ou controle de acesso inadequado.

## 3. Como Reportar

NÃO abra Issues públicas para vulnerabilidades de segurança.

1. Use a aba **Security** → "Report a vulnerability" neste repositório, OU
2. Envie um e-mail para: [EMAIL_DO_ADMIN@dominio.com]

Inclua: descrição da falha, endpoint afetado, impacto, passo a passo de reprodução e sugestão de correção.

## 4. Escopo

| Em escopo | Fora de escopo |
|-----------|---------------|
| Handlers das funções Lambda | Código do frontend |
| Schema do Prisma e queries | Interface do usuário |
| Validação de input nos endpoints | Headers CSP/HSTS |
| Geração e validação de JWT | Renderização de componentes |
| Configuração de IAM das funções | Build do Next.js |
| Variáveis de ambiente e secrets | Estilização CSS |

## 5. Checklist de Segurança para PRs

Antes de submeter um Pull Request:

- [ ] Inputs são validados com Zod ou equivalente antes de qualquer operação
- [ ] Queries usam Prisma ORM (NUNCA SQL raw sem prepared statements)
- [ ] JWT é validado em todos os endpoints protegidos
- [ ] Controle de acesso verifica propriedade do recurso (usuário só acessa seus dados)
- [ ] Não há secrets hardcoded (usar variáveis de ambiente)
- [ ] IAM da função Lambda segue princípio do menor privilégio
- [ ] Erros não expõem stack traces ou informações internas ao cliente
- [ ] Logs não contêm dados sensíveis (PII, senhas, tokens)
- [ ] Rate limiting está configurado em endpoints críticos
- [ ] Dependências novas foram verificadas com `npm audit`

## 6. Ferramentas de Segurança

- **npm audit:** Executado no CI/CD a cada PR
- **Dependabot:** Alertas automáticos para dependências vulneráveis
- **Prisma ORM:** Prevenção nativa contra SQL Injection
- **ESLint Security Plugin:** Análise estática de padrões inseguros

## 7. Divulgação Responsável

- Dê tempo razoável para a correção antes de divulgar publicamente
- Não explore a vulnerabilidade para acessar, modificar ou deletar dados de terceiros
- Não realize ataques de DoS ou engenharia social

---

Responsável: Equipe de Segurança — Galera do TI 

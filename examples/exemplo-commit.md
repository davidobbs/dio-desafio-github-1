# 📝 Exemplos de Commits Semânticos

Este documento apresenta exemplos práticos de como escrever commits semânticos seguindo a convenção Conventional Commits.

## 📋 Estrutura Básica

```
<tipo>[escopo opcional]: <descrição>

[corpo opcional]

[rodapé opcional]
```

## 🏷️ Tipos de Commit

### ✨ feat (Features)
Adiciona uma nova funcionalidade ao código.

```bash
# Exemplos básicos
git commit -m "feat: adiciona sistema de login"
git commit -m "feat: implementa carrinho de compras"
git commit -m "feat: adiciona validação de email"

# Com escopo
git commit -m "feat(auth): adiciona autenticação via OAuth"
git commit -m "feat(api): implementa endpoint de usuários"
git commit -m "feat(ui): adiciona componente de modal"

# Com corpo e rodapé
git commit -m "feat: adiciona sistema de notificações

Implementa sistema completo de notificações push
incluindo configurações de usuário e templates.

Closes #123"
```

### 🐛 fix (Correções)
Corrige um bug no código.

```bash
# Exemplos básicos
git commit -m "fix: corrige erro de validação no formulário"
git commit -m "fix: resolve problema de memory leak"
git commit -m "fix: corrige cálculo de desconto"

# Com escopo
git commit -m "fix(auth): corrige token expiration"
git commit -m "fix(api): resolve erro 500 no endpoint users"
git commit -m "fix(ui): corrige layout responsivo"

# Com referência a issue
git commit -m "fix: resolve problema de login

Corrige bug onde usuários não conseguiam fazer login
após mudança de senha.

Fixes #456"
```

### 📚 docs (Documentação)
Mudanças apenas na documentação.

```bash
git commit -m "docs: atualiza README com instruções de instalação"
git commit -m "docs: adiciona documentação da API"
git commit -m "docs: corrige typos na documentação"
git commit -m "docs(api): adiciona exemplos de uso"
```

### 💄 style (Estilo)
Mudanças que não afetam o significado do código (espaços, formatação, etc).

```bash
git commit -m "style: corrige indentação do código"
git commit -m "style: adiciona prettier ao projeto"
git commit -m "style: remove espaços em branco"
git commit -m "style(components): padroniza nomenclatura"
```

### ♻️ refactor (Refatoração)
Mudança de código que não corrige bug nem adiciona feature.

```bash
git commit -m "refactor: extrai lógica de validação para service"
git commit -m "refactor: simplifica função de cálculo"
git commit -m "refactor(auth): reorganiza estrutura de autenticação"
git commit -m "refactor: remove código duplicado"
```

### ⚡ perf (Performance)
Mudança que melhora a performance.

```bash
git commit -m "perf: otimiza query de busca de usuários"
git commit -m "perf: adiciona cache para requests frequentes"
git commit -m "perf(images): implementa lazy loading"
git commit -m "perf: reduz bundle size removendo dependências"
```

### ✅ test (Testes)
Adiciona ou corrige testes.

```bash
git commit -m "test: adiciona testes unitários para UserService"
git commit -m "test: corrige teste de integração"
git commit -m "test(auth): adiciona testes para login"
git commit -m "test: aumenta cobertura de testes para 90%"
```

### 🔧 chore (Tarefas)
Mudanças no processo de build ou ferramentas auxiliares.

```bash
git commit -m "chore: atualiza dependências do projeto"
git commit -m "chore: configura ESLint e Prettier"
git commit -m "chore(deps): atualiza React para v18"
git commit -m "chore: adiciona script de deploy"
```

### 🔥 ci (Integração Contínua)
Mudanças nos arquivos de configuração de CI.

```bash
git commit -m "ci: adiciona GitHub Actions para testes"
git commit -m "ci: configura deploy automático"
git commit -m "ci(docker): otimiza Dockerfile"
git commit -m "ci: adiciona step de security scan"
```

## 🚨 Breaking Changes

Para mudanças que quebram compatibilidade, use `!` após o tipo ou adicione `BREAKING CHANGE:` no rodapé.

```bash
# Com exclamação
git commit -m "feat!: remove suporte para Node.js 14"
git commit -m "refactor!: altera estrutura da API"

# Com rodapé
git commit -m "feat: adiciona novo sistema de autenticação

BREAKING CHANGE: Remove suporte para autenticação básica.
Todos os clientes devem migrar para OAuth 2.0."
```

## 📋 Exemplos Práticos por Cenário

### 🔐 Sistema de Autenticação

```bash
# Implementação inicial
git commit -m "feat(auth): implementa sistema de login básico"

# Melhorias
git commit -m "feat(auth): adiciona autenticação via Google OAuth"
git commit -m "feat(auth): implementa refresh token"

# Correções
git commit -m "fix(auth): corrige validação de token expirado"
git commit -m "fix(auth): resolve problema de logout"

# Testes
git commit -m "test(auth): adiciona testes para middleware de autenticação"

# Documentação
git commit -m "docs(auth): adiciona guia de configuração OAuth"
```

### 🛒 E-commerce

```bash
# Features do carrinho
git commit -m "feat(cart): implementa adição de produtos"
git commit -m "feat(cart): adiciona cálculo de frete"
git commit -m "feat(cart): implementa cupons de desconto"

# Sistema de pagamento
git commit -m "feat(payment): integra com gateway de pagamento"
git commit -m "feat(payment): adiciona suporte para PIX"

# Correções
git commit -m "fix(cart): corrige cálculo de total com desconto"
git commit -m "fix(payment): resolve timeout em pagamentos"
```

### 📱 Interface do Usuário

```bash
# Componentes
git commit -m "feat(ui): adiciona componente de loading"
git commit -m "feat(ui): implementa modal de confirmação"
git commit -m "feat(ui): adiciona tema dark mode"

# Responsividade
git commit -m "style(ui): melhora layout mobile"
git commit -m "fix(ui): corrige overflow em telas pequenas"

# Performance
git commit -m "perf(ui): otimiza renderização de listas grandes"
git commit -m "perf(ui): implementa virtualização de componentes"
```

## ❌ Exemplos de Commits Ruins

### Evite mensagens vagas:
```bash
# ❌ Ruim
git commit -m "fix bug"
git commit -m "update code"
git commit -m "changes"

# ✅ Bom
git commit -m "fix: corrige validação de email no formulário"
git commit -m "refactor: extrai lógica de validação para service"
git commit -m "feat: adiciona filtro por categoria na listagem"
```

### Evite commits muito grandes:
```bash
# ❌ Ruim
git commit -m "feat: implementa todo o sistema de usuários com auth, perfil, configurações e notificações"

# ✅ Bom (dividir em commits menores)
git commit -m "feat(auth): implementa sistema de autenticação"
git commit -m "feat(user): adiciona gerenciamento de perfil"
git commit -m "feat(user): implementa configurações de usuário"
git commit -m "feat(notifications): adiciona sistema de notificações"
```

## 🛠️ Ferramentas Úteis

### Commitizen
Ferramenta que ajuda a escrever commits semânticos:

```bash
# Instalação
npm install -g commitizen
npm install -g cz-conventional-changelog

# Configuração
echo '{ "path": "cz-conventional-changelog" }' > ~/.czrc

# Uso
git cz
```

### Conventional Changelog
Gera changelog automaticamente:

```bash
npm install -g conventional-changelog-cli
conventional-changelog -p angular -i CHANGELOG.md -s
```

### Husky + Commitlint
Valida commits automaticamente:

```bash
# Instalação
npm install --save-dev @commitlint/cli @commitlint/config-conventional husky

# Configuração
echo "module.exports = {extends: ['@commitlint/config-conventional']}" > commitlint.config.js

# Hook
npx husky add .husky/commit-msg 'npx --no-install commitlint --edit "$1"'
```

## 📊 Benefícios dos Commits Semânticos

### ✅ Vantagens

1. **Histórico Claro**: Fácil entendimento das mudanças
2. **Automação**: Geração automática de changelogs
3. **Versionamento**: Semantic versioning automático
4. **Colaboração**: Melhor comunicação entre desenvolvedores
5. **Debugging**: Localização rápida de bugs
6. **Code Review**: Reviews mais eficientes

### 📈 Métricas

- **Produtividade**: Reduz tempo de investigação
- **Qualidade**: Melhora qualidade do código
- **Manutenção**: Facilita manutenção do projeto
- **Onboarding**: Acelera integração de novos desenvolvedores

## 📚 Recursos Adicionais

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [Angular Commit Guidelines](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)
- [Commitizen](https://github.com/commitizen/cz-cli)

---

**💡 Dica**: Pratique escrevendo commits semânticos desde o início. Com o tempo, se torna natural!

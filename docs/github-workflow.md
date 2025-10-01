# 🔄 GitHub Workflow - Guia Completo

Este documento descreve o workflow completo de colaboração usando GitHub, desde a criação de issues até o merge de pull requests.

## 📋 Índice

- [Visão Geral do Workflow](#-visão-geral-do-workflow)
- [Issues e Planejamento](#-issues-e-planejamento)
- [Branches e Desenvolvimento](#-branches-e-desenvolvimento)
- [Pull Requests](#-pull-requests)
- [Code Review](#-code-review)
- [Merge e Deploy](#-merge-e-deploy)
- [Boas Práticas](#-boas-práticas)

## 🌊 Visão Geral do Workflow

### Fluxo Básico

```mermaid
graph LR
    A[Issue] --> B[Branch]
    B --> C[Desenvolvimento]
    C --> D[Commit]
    D --> E[Push]
    E --> F[Pull Request]
    F --> G[Code Review]
    G --> H[Merge]
    H --> I[Deploy]
```

### Etapas do Processo

1. **📝 Planejamento**: Criação de issues
2. **🌿 Desenvolvimento**: Criação de branches
3. **💻 Codificação**: Commits semânticos
4. **🔄 Colaboração**: Pull requests
5. **👀 Revisão**: Code review
6. **🚀 Integração**: Merge e deploy

## 📝 Issues e Planejamento

### Tipos de Issues

#### 🐛 Bug Report

```markdown
**Descrição do Bug**
Descrição clara e concisa do problema.

**Passos para Reproduzir**
1. Vá para '...'
2. Clique em '....'
3. Veja o erro

**Comportamento Esperado**
O que deveria acontecer.

**Screenshots**
Se aplicável, adicione screenshots.

**Ambiente:**
- OS: [ex: Windows 10]
- Browser: [ex: Chrome 91]
- Versão: [ex: 1.0.0]

**Informações Adicionais**
Qualquer outro contexto sobre o problema.
```

#### 💡 Feature Request

```markdown
**A feature está relacionada a um problema?**
Descrição clara do problema. Ex: Eu fico frustrado quando [...]

**Descreva a solução desejada**
Descrição clara e concisa do que você quer.

**Descreva alternativas consideradas**
Outras soluções ou features alternativas.

**Contexto adicional**
Screenshots, mockups, ou outros contextos.
```

#### 📚 Documentation

```markdown
**Tipo de Documentação**
- [ ] README
- [ ] API Documentation
- [ ] Tutorial
- [ ] FAQ
- [ ] Outro: ___________

**Descrição**
O que precisa ser documentado ou melhorado.

**Localização**
Onde a documentação deve ser adicionada/atualizada.
```

### Labels Organizacionais

#### Por Tipo
- `bug` - Algo não está funcionando
- `enhancement` - Nova feature ou solicitação
- `documentation` - Melhorias na documentação
- `question` - Mais informações necessárias

#### Por Prioridade
- `priority: high` - Alta prioridade
- `priority: medium` - Prioridade média
- `priority: low` - Baixa prioridade

#### Por Status
- `status: in-progress` - Em desenvolvimento
- `status: blocked` - Bloqueado
- `status: needs-review` - Precisa de revisão

#### Por Dificuldade
- `good first issue` - Bom para iniciantes
- `help wanted` - Ajuda adicional bem-vinda
- `advanced` - Requer conhecimento avançado

## 🌿 Branches e Desenvolvimento

### Estratégia de Branching

#### Git Flow Simplificado

```
main (produção)
├── develop (desenvolvimento)
│   ├── feature/login-system
│   ├── feature/user-dashboard
│   └── feature/payment-integration
├── hotfix/critical-security-fix
└── release/v1.2.0
```

### Nomenclatura de Branches

#### Padrões Recomendados

```bash
# Features
feature/nome-da-funcionalidade
feature/user-authentication
feature/shopping-cart

# Bug fixes
bugfix/nome-do-bug
bugfix/login-validation
bugfix/memory-leak

# Hotfixes
hotfix/nome-do-hotfix
hotfix/security-patch
hotfix/critical-bug

# Releases
release/v1.0.0
release/v2.1.0

# Documentação
docs/nome-da-documentacao
docs/api-documentation
docs/user-guide
```

### Criando e Gerenciando Branches

```bash
# Criar branch a partir de develop
git checkout develop
git pull origin develop
git checkout -b feature/nova-funcionalidade

# Manter branch atualizada
git checkout develop
git pull origin develop
git checkout feature/nova-funcionalidade
git rebase develop

# Push da nova branch
git push -u origin feature/nova-funcionalidade
```

## 🔄 Pull Requests

### Template de Pull Request

```markdown
## 📋 Descrição
Breve descrição das mudanças realizadas.

Fixes #123

## 🔄 Tipo de Mudança
- [ ] Bug fix (correção que resolve um problema)
- [ ] Nova feature (funcionalidade que adiciona algo novo)
- [ ] Breaking change (mudança que quebra compatibilidade)
- [ ] Documentação (mudanças apenas na documentação)

## ✅ Como foi testado?
Descreva os testes realizados para verificar suas mudanças.

- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Testes manuais
- [ ] Testes de regressão

## ✅ Checklist
- [ ] Meu código segue as diretrizes do projeto
- [ ] Realizei uma auto-revisão do meu código
- [ ] Comentei meu código, especialmente em áreas difíceis
- [ ] Fiz mudanças correspondentes na documentação
- [ ] Minhas mudanças não geram novos warnings
- [ ] Adicionei testes que provam que minha correção é efetiva
- [ ] Testes novos e existentes passam localmente

## 📸 Screenshots (se aplicável)
Adicione screenshots para ajudar a explicar suas mudanças.

## 🔗 Issues Relacionadas
- Closes #123
- Related to #456
```

### Boas Práticas para PRs

#### ✅ Fazer

- **Título claro**: Use títulos descritivos
- **Descrição detalhada**: Explique o que e por que
- **Commits organizados**: Use commits semânticos
- **Testes incluídos**: Adicione testes para novas features
- **Documentação atualizada**: Mantenha docs em sincronia
- **Self-review**: Revise seu próprio código primeiro

#### ❌ Evitar

- **PRs muito grandes**: Mantenha PRs focados e pequenos
- **Commits confusos**: Evite mensagens vagas
- **Código não testado**: Sempre teste suas mudanças
- **Breaking changes sem aviso**: Documente mudanças que quebram compatibilidade

## 👀 Code Review

### Para Revisores

#### Checklist de Revisão

```markdown
## 🔍 Code Review Checklist

### Funcionalidade
- [ ] O código faz o que deveria fazer?
- [ ] A lógica está correta?
- [ ] Casos extremos foram considerados?

### Código
- [ ] O código é fácil de entender?
- [ ] Há código duplicado?
- [ ] Funções são pequenas e focadas?
- [ ] Nomenclatura é clara e consistente?

### Performance
- [ ] Há problemas óbvios de performance?
- [ ] Recursos são liberados adequadamente?
- [ ] Queries de banco são eficientes?

### Segurança
- [ ] Dados sensíveis estão protegidos?
- [ ] Inputs são validados?
- [ ] Autenticação/autorização está correta?

### Testes
- [ ] Testes cobrem os casos principais?
- [ ] Testes são claros e mantíveis?
- [ ] Mocks são usados apropriadamente?

### Documentação
- [ ] Código complexo está comentado?
- [ ] README foi atualizado se necessário?
- [ ] API docs estão atualizadas?
```

#### Tipos de Comentários

```markdown
# Sugestão
💡 **Sugestão**: Considere usar `Array.map()` aqui para melhor legibilidade.

# Pergunta
❓ **Pergunta**: Por que escolheu esta abordagem ao invés de X?

# Problema
⚠️ **Problema**: Este código pode causar memory leak se não for tratado.

# Elogio
👏 **Excelente**: Ótima implementação do padrão Strategy aqui!

# Nitpick (opcional)
🔧 **Nitpick**: Pequeno typo no comentário da linha 42.
```

### Para Autores

#### Respondendo a Reviews

```markdown
# Implementando sugestão
✅ **Implementado**: Ótima sugestão! Mudei para usar `Array.map()`.

# Explicando decisão
📝 **Explicação**: Escolhi esta abordagem porque X, Y, Z. Mas posso mudar se preferir.

# Concordando com mudança
🔄 **Alterado**: Você está certo, vou refatorar esta parte.

# Pedindo esclarecimento
❓ **Dúvida**: Não entendi bem sua sugestão. Pode elaborar?
```

## 🚀 Merge e Deploy

### Estratégias de Merge

#### 1. Merge Commit
```bash
git checkout main
git merge --no-ff feature/nova-funcionalidade
```
- ✅ Preserva histórico completo
- ❌ Histórico pode ficar confuso

#### 2. Squash and Merge
```bash
git checkout main
git merge --squash feature/nova-funcionalidade
git commit -m "feat: adiciona nova funcionalidade"
```
- ✅ Histórico limpo
- ❌ Perde histórico detalhado

#### 3. Rebase and Merge
```bash
git checkout feature/nova-funcionalidade
git rebase main
git checkout main
git merge feature/nova-funcionalidade
```
- ✅ Histórico linear
- ❌ Pode ser complexo com conflitos

### Processo de Deploy

#### 1. Preparação
```bash
# Verificar se está tudo commitado
git status

# Atualizar branch principal
git checkout main
git pull origin main
```

#### 2. Merge
```bash
# Fazer merge do PR
git merge feature/nova-funcionalidade

# Criar tag de versão
git tag -a v1.2.0 -m "Release version 1.2.0"
```

#### 3. Deploy
```bash
# Push para produção
git push origin main
git push origin --tags

# Trigger de deploy (exemplo)
git push origin main:production
```

## 🎯 Boas Práticas

### Organização do Projeto

#### Estrutura de Labels
```yaml
# Tipos
- name: "bug"
  color: "d73a4a"
  description: "Something isn't working"

- name: "enhancement"
  color: "a2eeef"
  description: "New feature or request"

- name: "documentation"
  color: "0075ca"
  description: "Improvements or additions to documentation"

# Prioridades
- name: "priority: high"
  color: "b60205"
  description: "High priority"

- name: "priority: low"
  color: "0e8a16"
  description: "Low priority"

# Status
- name: "status: in-progress"
  color: "fbca04"
  description: "Currently being worked on"
```

#### Templates de Issue

```yaml
# .github/ISSUE_TEMPLATE/bug_report.yml
name: Bug Report
description: File a bug report
title: "[Bug]: "
labels: ["bug", "triage"]
assignees:
  - octocat
body:
  - type: markdown
    attributes:
      value: |
        Thanks for taking the time to fill out this bug report!
  - type: input
    id: contact
    attributes:
      label: Contact Details
      description: How can we get in touch with you if we need more info?
      placeholder: ex. email@example.com
    validations:
      required: false
```

### Automação com GitHub Actions

#### CI/CD Básico

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Run linter
      run: npm run lint
```

### Métricas e Monitoramento

#### KPIs Importantes

- **Lead Time**: Tempo de issue até produção
- **Cycle Time**: Tempo de desenvolvimento até merge
- **Review Time**: Tempo médio de code review
- **Deployment Frequency**: Frequência de deploys
- **Change Failure Rate**: Taxa de falhas em mudanças

## 📚 Recursos Adicionais

- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

---

**🎯 Lembre-se**: Um bom workflow é aquele que a equipe consegue seguir consistentemente!

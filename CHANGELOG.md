# 📋 Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

### 🔄 Em Desenvolvimento
- Melhorias na documentação
- Testes adicionais
- Otimizações de performance

## [1.0.0] - 2024-01-15

### ✨ Adicionado
- **Configuração inicial do projeto**
  - Estrutura básica de arquivos e pastas
  - Configuração do package.json com scripts essenciais
  - Configuração do ESLint e Prettier para qualidade de código
  
- **Documentação completa**
  - README.md com formatação Markdown avançada
  - CONTRIBUTING.md com guias de contribuição
  - CODE_OF_CONDUCT.md para manter ambiente saudável
  - Documentação técnica em `/docs`
  
- **Sistema de versionamento**
  - Configuração do Commitlint para commits semânticos
  - Husky para hooks de Git automatizados
  - Conventional Changelog para geração automática
  
- **Aplicação de exemplo**
  - API REST básica com Express.js
  - Endpoints demonstrativos (/info, /health, /contributors, /stats)
  - Middleware de segurança com Helmet
  - Tratamento de erros centralizado
  
- **Testes automatizados**
  - Suite de testes com Jest
  - Testes unitários e de integração
  - Cobertura de código configurada
  - Testes de performance básicos
  
- **Configurações de desenvolvimento**
  - Scripts npm para desenvolvimento e produção
  - Configuração de ambiente com dotenv
  - Linting e formatação automática
  - Git hooks para qualidade de código

### 🛠️ Configurado
- **Ferramentas de qualidade**
  - ESLint com regras personalizadas
  - Prettier para formatação consistente
  - Commitlint para padronização de commits
  - Lint-staged para verificação pré-commit
  
- **Estrutura de projeto**
  - Organização modular de arquivos
  - Separação clara de responsabilidades
  - Documentação próxima ao código
  - Exemplos práticos incluídos

### 📚 Documentado
- **Guias completos**
  - Comandos Git essenciais (`docs/git-commands.md`)
  - Workflow do GitHub (`docs/github-workflow.md`)
  - Exemplos de commits semânticos (`examples/exemplo-commit.md`)
  - Exemplos de pull requests (`examples/exemplo-pr.md`)
  
- **Padrões estabelecidos**
  - Convenções de nomenclatura
  - Estrutura de commits
  - Processo de code review
  - Fluxo de colaboração

## [0.1.0] - 2024-01-10

### ✨ Adicionado
- Configuração inicial do repositório
- Estrutura básica de pastas
- Primeiro commit do projeto

### 📝 Planejado
- Documentação inicial
- Configuração de ferramentas
- Exemplos práticos

---

## 🏷️ Tipos de Mudanças

- **✨ Adicionado** para novas funcionalidades
- **🔄 Alterado** para mudanças em funcionalidades existentes
- **⚠️ Descontinuado** para funcionalidades que serão removidas
- **🗑️ Removido** para funcionalidades removidas
- **🐛 Corrigido** para correções de bugs
- **🔒 Segurança** para vulnerabilidades corrigidas

## 📋 Convenções

### Versionamento Semântico
- **MAJOR** (X.0.0): Mudanças incompatíveis na API
- **MINOR** (0.X.0): Funcionalidades adicionadas de forma compatível
- **PATCH** (0.0.X): Correções de bugs compatíveis

### Commits Semânticos
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Tarefas de manutenção

### Links de Referência
- [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
- [Semantic Versioning](https://semver.org/lang/pt-BR/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**📅 Última atualização**: 15 de Janeiro de 2024  
**👨‍💻 Mantido por**: Equipe do Desafio DIO

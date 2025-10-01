# 🚀 Começando com o Desafio DIO - Git e GitHub

Este guia vai te ajudar a configurar e usar este projeto para completar o desafio do curso DIO.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Git](https://git-scm.com/) (versão 2.25 ou superior)
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (versão 8 ou superior)
- Conta no [GitHub](https://github.com/)
- Editor de código ([VS Code](https://code.visualstudio.com/) recomendado)

## 🛠️ Configuração Inicial

### 1. Configurar Git (se ainda não configurou)

```bash
# Configurar nome e email globalmente
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"

# Verificar configuração
git config --list
```

### 2. Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com/)
2. Clique em "New repository"
3. Nome: `desafio-dio-github-colaboracao`
4. Descrição: "Repositório para o desafio DIO de Git e GitHub"
5. Marque como **Público**
6. ✅ Initialize with README
7. Clique em "Create repository"

### 3. Clonar e Configurar Projeto

```bash
# Clonar seu repositório
git clone https://github.com/SEU-USUARIO/desafio-dio-github-colaboracao.git
cd desafio-dio-github-colaboracao

# Copiar arquivos deste exemplo para seu repositório
# (copie todos os arquivos criados neste exemplo)

# Instalar dependências
npm install

# Configurar Husky (hooks do Git)
npm run prepare
```

## 🎯 Completando o Desafio

### Etapa 1: Estrutura e Documentação ✅

- [x] **README.md completo** com formatação Markdown avançada
- [x] **Estrutura organizada** de arquivos e pastas
- [x] **Documentação técnica** em `/docs`
- [x] **Exemplos práticos** em `/examples`

### Etapa 2: Configuração de Qualidade ✅

- [x] **ESLint** para qualidade de código
- [x] **Prettier** para formatação consistente
- [x] **Commitlint** para commits semânticos
- [x] **Husky** para hooks automáticos

### Etapa 3: Aplicação de Exemplo ✅

- [x] **API REST** com Express.js
- [x] **Testes automatizados** com Jest
- [x] **Scripts npm** para desenvolvimento

### Etapa 4: Práticas de Colaboração

Agora você precisa praticar os conceitos de colaboração:

#### 📝 4.1 Issues

Crie issues para demonstrar gestão de projeto:

```markdown
# Exemplo de Issue - Bug Report
**Título**: Corrigir validação de email no formulário

**Descrição**: 
O formulário de contato não está validando emails corretamente.

**Passos para reproduzir**:
1. Acesse /contato
2. Digite email inválido
3. Clique em enviar
4. Não mostra erro

**Comportamento esperado**:
Deve mostrar mensagem de erro para email inválido.

**Labels**: bug, priority: high
```

#### 🌿 4.2 Branches

Crie branches para diferentes funcionalidades:

```bash
# Branch para nova feature
git checkout -b feature/validacao-email
git push -u origin feature/validacao-email

# Branch para correção de bug
git checkout -b bugfix/corrigir-formulario
git push -u origin bugfix/corrigir-formulario

# Branch para documentação
git checkout -b docs/atualizar-readme
git push -u origin docs/atualizar-readme
```

#### 💻 4.3 Commits Semânticos

Pratique commits bem estruturados:

```bash
# Exemplos de commits
git commit -m "feat: adiciona validação de email no formulário"
git commit -m "fix: corrige bug na validação de CPF"
git commit -m "docs: atualiza documentação da API"
git commit -m "style: corrige indentação do código"
git commit -m "test: adiciona testes para UserService"
```

#### 🔄 4.4 Pull Requests

Crie pull requests seguindo o template:

1. **Faça mudanças** em uma branch
2. **Commit** suas alterações
3. **Push** para o GitHub
4. **Abra Pull Request** usando o template
5. **Adicione reviewers** (pode ser você mesmo)
6. **Merge** após aprovação

### Etapa 5: Colaboradores

#### Adicionar Colaboradores

1. Vá em **Settings** > **Manage access**
2. Clique em **Invite a collaborator**
3. Adicione colegas ou amigos
4. Eles podem fazer fork e contribuir

#### Simular Colaboração

Se não tiver colaboradores reais:

1. **Fork** seu próprio repositório em outra conta
2. **Clone** o fork
3. **Faça alterações** no fork
4. **Abra Pull Request** do fork para o original

## 🧪 Testando o Projeto

### Executar Aplicação

```bash
# Desenvolvimento
npm run dev

# Produção
npm start

# Testes
npm test

# Cobertura de testes
npm run test:coverage
```

### Verificar Qualidade

```bash
# Linting
npm run lint

# Formatação
npm run format

# Verificar formatação
npm run format:check
```

## 📊 Demonstrando Conhecimento

### Git Commands Essenciais

```bash
# Status e informações
git status
git log --oneline
git diff

# Branches
git branch
git checkout -b nova-branch
git merge branch-name

# Remotos
git remote -v
git push origin main
git pull origin main

# Histórico
git log --graph --oneline --all
git show commit-hash
```

### GitHub Features

- **Issues**: Gestão de tarefas e bugs
- **Projects**: Kanban boards
- **Wiki**: Documentação adicional
- **Releases**: Versionamento
- **Actions**: CI/CD (opcional)

## 🎓 Critérios de Avaliação

Seu projeto será avaliado pelos seguintes critérios:

### ✅ Obrigatório

- [x] **Repositório público** no GitHub
- [x] **README.md** bem estruturado
- [x] **Commits semânticos** organizados
- [x] **Issues** criadas e gerenciadas
- [x] **Pull Requests** com descrições detalhadas
- [x] **Colaboradores** adicionados (mesmo que simulados)

### 🌟 Diferencial

- [x] **Documentação técnica** completa
- [x] **Testes automatizados** implementados
- [x] **Configuração de qualidade** (ESLint, Prettier)
- [x] **Estrutura profissional** de projeto
- [x] **Exemplos práticos** incluídos

## 📚 Recursos de Aprendizado

### Documentação Oficial

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [Markdown Guide](https://www.markdownguide.org/)

### Tutoriais Interativos

- [Learn Git Branching](https://learngitbranching.js.org/)
- [GitHub Skills](https://skills.github.com/)
- [Git Immersion](https://gitimmersion.com/)

### Cheat Sheets

- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Markdown Cheat Sheet](https://www.markdownguide.org/cheat-sheet/)

## 🆘 Resolução de Problemas

### Problemas Comuns

#### Erro de Autenticação
```bash
# Configurar token de acesso pessoal
git config --global credential.helper store
```

#### Conflitos de Merge
```bash
# Resolver conflitos manualmente e depois:
git add arquivo-resolvido.txt
git commit -m "resolve: conflito no arquivo X"
```

#### Desfazer Commits
```bash
# Desfazer último commit (mantém alterações)
git reset --soft HEAD~1

# Desfazer alterações não commitadas
git checkout -- arquivo.txt
```

## 🎉 Finalizando o Desafio

### Checklist Final

- [ ] Repositório público criado
- [ ] README.md completo
- [ ] Pelo menos 10 commits semânticos
- [ ] 3+ issues criadas
- [ ] 2+ pull requests
- [ ] 1+ colaborador adicionado
- [ ] Documentação técnica
- [ ] Projeto funcional

### Entrega

1. **URL do repositório**: `https://github.com/SEU-USUARIO/desafio-dio-github-colaboracao`
2. **Screenshot** do repositório
3. **Breve descrição** do que aprendeu

## 🤝 Suporte

Se tiver dúvidas:

1. **Consulte a documentação** em `/docs`
2. **Veja os exemplos** em `/examples`
3. **Abra uma issue** no repositório
4. **Participe da comunidade** DIO

---

**🎯 Boa sorte com o desafio! Lembre-se: a prática leva à perfeição!**

**📅 Criado para o curso**: DIO - Versionamento de Código com Git e GitHub  
**👨‍💻 Desenvolvido por**: Comunidade DIO

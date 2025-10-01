# 🔧 Comandos Git Essenciais

Este documento contém os comandos Git mais utilizados no dia a dia de desenvolvimento.

## 📋 Índice

- [Configuração Inicial](#-configuração-inicial)
- [Comandos Básicos](#-comandos-básicos)
- [Trabalhando com Branches](#-trabalhando-com-branches)
- [Commits e Histórico](#-commits-e-histórico)
- [Repositórios Remotos](#-repositórios-remotos)
- [Resolução de Conflitos](#-resolução-de-conflitos)
- [Comandos Avançados](#-comandos-avançados)

## ⚙️ Configuração Inicial

### Configuração Global

```bash
# Configurar nome de usuário
git config --global user.name "Seu Nome"

# Configurar email
git config --global user.email "seu.email@exemplo.com"

# Configurar editor padrão
git config --global core.editor "code --wait"

# Verificar configurações
git config --list
```

### Configuração do Repositório

```bash
# Inicializar repositório
git init

# Clonar repositório
git clone https://github.com/usuario/repositorio.git

# Clonar branch específica
git clone -b nome-da-branch https://github.com/usuario/repositorio.git
```

## 🚀 Comandos Básicos

### Status e Informações

```bash
# Ver status dos arquivos
git status

# Ver status resumido
git status -s

# Ver diferenças
git diff

# Ver diferenças staged
git diff --staged

# Ver log de commits
git log

# Ver log resumido
git log --oneline

# Ver log gráfico
git log --graph --oneline --all
```

### Adicionando e Commitando

```bash
# Adicionar arquivo específico
git add arquivo.txt

# Adicionar todos os arquivos
git add .

# Adicionar arquivos por padrão
git add *.js

# Commit com mensagem
git commit -m "feat: adiciona nova funcionalidade"

# Commit adicionando arquivos automaticamente
git commit -am "fix: corrige bug na validação"

# Alterar último commit
git commit --amend -m "Nova mensagem"
```

## 🌿 Trabalhando com Branches

### Criação e Navegação

```bash
# Listar branches
git branch

# Listar todas as branches (incluindo remotas)
git branch -a

# Criar nova branch
git branch nome-da-branch

# Criar e mudar para nova branch
git checkout -b nome-da-branch

# Mudar para branch existente
git checkout nome-da-branch

# Criar branch a partir de commit específico
git checkout -b nova-branch abc1234
```

### Merge e Rebase

```bash
# Fazer merge de branch
git checkout main
git merge nome-da-branch

# Fazer rebase
git checkout feature-branch
git rebase main

# Rebase interativo
git rebase -i HEAD~3
```

### Deletando Branches

```bash
# Deletar branch local
git branch -d nome-da-branch

# Forçar deleção de branch local
git branch -D nome-da-branch

# Deletar branch remota
git push origin --delete nome-da-branch
```

## 📝 Commits e Histórico

### Commits Semânticos

```bash
# Nova funcionalidade
git commit -m "feat: adiciona sistema de login"

# Correção de bug
git commit -m "fix: corrige erro de validação"

# Documentação
git commit -m "docs: atualiza README com exemplos"

# Estilo/formatação
git commit -m "style: corrige indentação do código"

# Refatoração
git commit -m "refactor: reorganiza estrutura de pastas"

# Testes
git commit -m "test: adiciona testes unitários"

# Tarefas de build/CI
git commit -m "chore: atualiza dependências"
```

### Navegando no Histórico

```bash
# Ver histórico detalhado
git log --stat

# Ver commits de um autor
git log --author="Nome do Autor"

# Ver commits por data
git log --since="2024-01-01" --until="2024-12-31"

# Ver commits que modificaram arquivo específico
git log -- arquivo.txt

# Ver diferenças entre commits
git diff commit1..commit2
```

## 🌐 Repositórios Remotos

### Configuração de Remotos

```bash
# Adicionar repositório remoto
git remote add origin https://github.com/usuario/repo.git

# Listar repositórios remotos
git remote -v

# Alterar URL do remoto
git remote set-url origin https://github.com/usuario/novo-repo.git

# Remover repositório remoto
git remote remove origin
```

### Push e Pull

```bash
# Enviar commits para repositório remoto
git push origin main

# Enviar nova branch
git push -u origin nova-branch

# Forçar push (cuidado!)
git push --force

# Baixar alterações
git pull origin main

# Baixar sem fazer merge
git fetch origin

# Baixar todas as branches
git fetch --all
```

## ⚔️ Resolução de Conflitos

### Identificando Conflitos

```bash
# Ver arquivos com conflito
git status

# Ver diferenças durante merge
git diff

# Abortar merge
git merge --abort

# Abortar rebase
git rebase --abort
```

### Resolvendo Conflitos

```bash
# Após resolver conflitos manualmente
git add arquivo-resolvido.txt
git commit -m "resolve: conflito no arquivo X"

# Continuar rebase após resolver
git rebase --continue

# Usar ferramenta de merge
git mergetool
```

## 🔥 Comandos Avançados

### Stash (Armazenamento Temporário)

```bash
# Salvar alterações temporariamente
git stash

# Salvar com mensagem
git stash save "trabalho em progresso"

# Listar stashes
git stash list

# Aplicar último stash
git stash pop

# Aplicar stash específico
git stash apply stash@{2}

# Deletar stash
git stash drop stash@{1}
```

### Reset e Revert

```bash
# Desfazer último commit (mantém alterações)
git reset --soft HEAD~1

# Desfazer último commit (remove alterações)
git reset --hard HEAD~1

# Reverter commit específico
git revert abc1234

# Limpar alterações não commitadas
git checkout -- arquivo.txt
git clean -fd
```

### Tags

```bash
# Criar tag
git tag v1.0.0

# Criar tag anotada
git tag -a v1.0.0 -m "Versão 1.0.0"

# Listar tags
git tag

# Enviar tags
git push origin --tags

# Deletar tag
git tag -d v1.0.0
git push origin --delete v1.0.0
```

### Cherry-pick

```bash
# Aplicar commit específico
git cherry-pick abc1234

# Aplicar múltiplos commits
git cherry-pick abc1234 def5678

# Cherry-pick sem commit automático
git cherry-pick --no-commit abc1234
```

## 🛠️ Configurações Úteis

### Aliases

```bash
# Criar aliases úteis
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

### Configurações de Performance

```bash
# Habilitar cache de credenciais
git config --global credential.helper cache

# Configurar timeout do cache (em segundos)
git config --global credential.helper 'cache --timeout=3600'

# Habilitar cores
git config --global color.ui auto
```

## 🆘 Comandos de Emergência

### Recuperação

```bash
# Ver commits perdidos
git reflog

# Recuperar commit perdido
git checkout abc1234

# Recuperar branch deletada
git checkout -b branch-recuperada abc1234

# Desfazer alterações perigosas
git reset --hard ORIG_HEAD
```

### Limpeza

```bash
# Limpar arquivos não rastreados
git clean -n  # preview
git clean -f  # executar

# Limpar branches remotas que não existem mais
git remote prune origin

# Garbage collection
git gc --aggressive
```

## 📚 Recursos Adicionais

- [Git Documentation](https://git-scm.com/doc)
- [Pro Git Book](https://git-scm.com/book)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Interactive Git Tutorial](https://learngitbranching.js.org/)

---

**💡 Dica**: Use `git help <comando>` para ver a documentação completa de qualquer comando!

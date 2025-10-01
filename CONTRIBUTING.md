# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para este projeto! Este documento contém diretrizes para contribuições efetivas.

## 📋 Código de Conduta

Este projeto adere ao [Código de Conduta](CODE_OF_CONDUCT.md). Ao participar, você concorda em manter este código.

## 🚀 Como Contribuir

### 1. Fork do Repositório

```bash
# Clone seu fork
git clone https://github.com/SEU-USUARIO/desafio-dio-github.git
cd desafio-dio-github

# Adicione o repositório original como upstream
git remote add upstream https://github.com/USUARIO-ORIGINAL/desafio-dio-github.git
```

### 2. Crie uma Branch

```bash
# Crie uma branch para sua contribuição
git checkout -b tipo/nome-da-feature

# Exemplos:
git checkout -b feat/adicionar-exemplos
git checkout -b fix/corrigir-documentacao
git checkout -b docs/atualizar-readme
```

### 3. Faça suas Alterações

- Mantenha o código limpo e bem documentado
- Siga as convenções de nomenclatura
- Teste suas alterações
- Atualize a documentação se necessário

### 4. Commit suas Mudanças

Use commits semânticos seguindo o padrão:

```bash
# Formato: tipo(escopo): descrição
git commit -m "feat: adiciona seção de exemplos práticos"
git commit -m "fix: corrige links quebrados na documentação"
git commit -m "docs: atualiza instruções de instalação"
```

#### Tipos de Commit

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação (não afeta o código)
- `refactor`: Refatoração de código
- `test`: Adição ou correção de testes
- `chore`: Tarefas de manutenção

### 5. Push e Pull Request

```bash
# Push para seu fork
git push origin tipo/nome-da-feature

# Crie um Pull Request no GitHub
```

## 📝 Diretrizes para Pull Requests

### Template de PR

```markdown
## 📋 Descrição
Breve descrição das mudanças realizadas.

## 🔄 Tipo de Mudança
- [ ] Bug fix (correção que resolve um problema)
- [ ] Nova feature (funcionalidade que adiciona algo novo)
- [ ] Breaking change (mudança que quebra compatibilidade)
- [ ] Documentação

## ✅ Checklist
- [ ] Código segue as diretrizes do projeto
- [ ] Realizei uma auto-revisão do código
- [ ] Comentei partes complexas do código
- [ ] Atualizei a documentação
- [ ] Testei as mudanças

## 📸 Screenshots (se aplicável)
Adicione screenshots para mudanças visuais.
```

### Critérios de Aprovação

- ✅ Código limpo e bem documentado
- ✅ Commits semânticos
- ✅ Testes passando (quando aplicável)
- ✅ Documentação atualizada
- ✅ Sem conflitos de merge

## 🐛 Reportando Bugs

### Template de Issue para Bugs

```markdown
**Descrição do Bug**
Descrição clara e concisa do problema.

**Reprodução**
Passos para reproduzir o comportamento:
1. Vá para '...'
2. Clique em '....'
3. Role para baixo até '....'
4. Veja o erro

**Comportamento Esperado**
Descrição do que deveria acontecer.

**Screenshots**
Se aplicável, adicione screenshots.

**Ambiente:**
- OS: [ex: Windows 10]
- Browser: [ex: Chrome 91]
- Versão: [ex: 1.0.0]
```

## 💡 Sugerindo Melhorias

### Template de Issue para Features

```markdown
**A sua solicitação de feature está relacionada a um problema?**
Descrição clara do problema. Ex: Eu fico frustrado quando [...]

**Descreva a solução que você gostaria**
Descrição clara e concisa do que você quer que aconteça.

**Descreva alternativas consideradas**
Descrição de soluções ou features alternativas.

**Contexto adicional**
Qualquer outro contexto ou screenshots sobre a solicitação.
```

## 🔍 Revisão de Código

### Para Revisores

- ✅ Verifique se o código segue as diretrizes
- ✅ Teste as mudanças localmente
- ✅ Verifique se a documentação foi atualizada
- ✅ Seja construtivo nos comentários
- ✅ Aprove apenas código que você entende

### Para Contribuidores

- ✅ Responda aos comentários de forma construtiva
- ✅ Faça as alterações solicitadas
- ✅ Mantenha o PR atualizado com a branch principal
- ✅ Seja paciente durante o processo de revisão

## 📚 Recursos Úteis

- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Markdown Guide](https://www.markdownguide.org/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

## 🏷️ Labels do Projeto

- `bug`: Algo não está funcionando
- `enhancement`: Nova feature ou solicitação
- `documentation`: Melhorias na documentação
- `good first issue`: Bom para iniciantes
- `help wanted`: Ajuda adicional é bem-vinda
- `question`: Mais informações são necessárias

## 🎉 Reconhecimento

Todos os contribuidores serão reconhecidos no README.md do projeto. Obrigado por fazer parte desta comunidade!

---

**Dúvidas?** Abra uma issue com a label `question` ou entre em contato!

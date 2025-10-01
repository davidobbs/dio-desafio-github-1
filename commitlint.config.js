module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Tipos permitidos
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Nova funcionalidade
        'fix',      // Correção de bug
        'docs',     // Documentação
        'style',    // Formatação, sem mudança de código
        'refactor', // Refatoração de código
        'perf',     // Melhoria de performance
        'test',     // Testes
        'chore',    // Tarefas de build, configuração, etc
        'ci',       // Integração contínua
        'build',    // Sistema de build
        'revert'    // Reverter commit
      ]
    ],
    
    // Configurações de formato
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 100],
    'body-leading-blank': [1, 'always'],
    'body-max-line-length': [2, 'always', 100],
    'footer-leading-blank': [1, 'always'],
    'footer-max-line-length': [2, 'always', 100]
  },
  
  // Configurações personalizadas
  prompt: {
    questions: {
      type: {
        description: "Selecione o tipo de mudança que você está commitando:",
        enum: {
          feat: {
            description: '🚀 Uma nova funcionalidade',
            title: 'Features'
          },
          fix: {
            description: '🐛 Uma correção de bug',
            title: 'Bug Fixes'
          },
          docs: {
            description: '📚 Mudanças na documentação',
            title: 'Documentation'
          },
          style: {
            description: '💄 Mudanças que não afetam o significado do código (espaços, formatação, etc)',
            title: 'Styles'
          },
          refactor: {
            description: '♻️ Uma mudança de código que não corrige um bug nem adiciona uma funcionalidade',
            title: 'Code Refactoring'
          },
          perf: {
            description: '⚡️ Uma mudança de código que melhora a performance',
            title: 'Performance Improvements'
          },
          test: {
            description: '✅ Adicionando testes ausentes ou corrigindo testes existentes',
            title: 'Tests'
          },
          chore: {
            description: '🔧 Outras mudanças que não modificam arquivos src ou test',
            title: 'Chores'
          },
          ci: {
            description: '👷 Mudanças em arquivos e scripts de configuração de CI',
            title: 'Continuous Integrations'
          },
          build: {
            description: '📦 Mudanças que afetam o sistema de build ou dependências externas',
            title: 'Builds'
          },
          revert: {
            description: '⏪️ Reverte um commit anterior',
            title: 'Reverts'
          }
        }
      },
      scope: {
        description: 'Qual é o escopo desta mudança (ex: componente ou nome do arquivo):'
      },
      subject: {
        description: 'Escreva uma descrição curta e imperativa da mudança:'
      },
      body: {
        description: 'Forneça uma descrição mais longa da mudança:'
      },
      isBreaking: {
        description: 'Existem mudanças que quebram compatibilidade?'
      },
      breakingBody: {
        description: 'Um commit BREAKING CHANGE requer um corpo. Por favor, insira uma descrição mais longa do próprio commit:'
      },
      breaking: {
        description: 'Descreva as mudanças que quebram compatibilidade:'
      },
      isIssueAffected: {
        description: 'Esta mudança afeta alguma issue aberta?'
      },
      issuesBody: {
        description: 'Se issues são fechadas, o commit requer um corpo. Por favor, insira uma descrição mais longa do próprio commit:'
      },
      issues: {
        description: 'Adicione referências de issues (ex: "fix #123", "re #123".):'
      }
    }
  }
};

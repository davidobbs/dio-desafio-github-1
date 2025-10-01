/**
 * 🚀 Desafio DIO - Git e GitHub na Prática
 * 
 * Este é um exemplo simples de aplicação Node.js criada para demonstrar
 * as práticas de versionamento e colaboração com Git e GitHub.
 * 
 * @author Seu Nome
 * @version 1.0.0
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de segurança e configuração
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

/**
 * 🏠 Rota principal
 * Retorna informações sobre o projeto do desafio DIO
 */
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Bem-vindo ao Desafio DIO - Git e GitHub na Prática!',
    description: 'Este projeto demonstra o uso de Git e GitHub para colaboração',
    features: [
      '✅ Repositório público configurado',
      '✅ README.md com formatação Markdown avançada',
      '✅ Estrutura de projeto organizada',
      '✅ Commits semânticos',
      '✅ Issues e Pull Requests',
      '✅ Colaboração em equipe'
    ],
    endpoints: {
      info: '/info',
      health: '/health',
      contributors: '/contributors',
      stats: '/stats'
    },
    repository: 'https://github.com/seu-usuario/desafio-dio-github-colaboracao',
    author: 'Seu Nome',
    course: 'DIO - Digital Innovation One',
    version: '1.0.0'
  });
});

/**
 * ℹ️ Informações do projeto
 */
app.get('/info', (req, res) => {
  res.json({
    project: 'Desafio DIO - Git e GitHub',
    objective: 'Praticar versionamento e colaboração',
    technologies: [
      'Git',
      'GitHub',
      'Markdown',
      'Node.js',
      'Express.js'
    ],
    concepts: [
      'Repositórios públicos',
      'Commits semânticos',
      'Branches e merge',
      'Issues e milestones',
      'Pull requests',
      'Code review',
      'Colaboração em equipe'
    ]
  });
});

/**
 * 🏥 Health check
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});

/**
 * 👥 Lista de colaboradores (exemplo)
 */
app.get('/contributors', (req, res) => {
  res.json({
    contributors: [
      {
        name: 'Seu Nome',
        role: 'Desenvolvedor Principal',
        github: 'https://github.com/seu-usuario',
        contributions: [
          'Configuração inicial do projeto',
          'Documentação completa',
          'Estrutura de arquivos',
          'Exemplos práticos'
        ]
      },
      {
        name: 'Colaborador 1',
        role: 'Revisor de Código',
        github: 'https://github.com/colaborador1',
        contributions: [
          'Code review',
          'Sugestões de melhoria',
          'Testes adicionais'
        ]
      },
      {
        name: 'Colaborador 2',
        role: 'Documentação',
        github: 'https://github.com/colaborador2',
        contributions: [
          'Melhoria da documentação',
          'Exemplos de uso',
          'Correção de typos'
        ]
      }
    ],
    totalContributors: 3,
    openForContributions: true,
    contributionGuide: 'https://github.com/seu-usuario/desafio-dio-github-colaboracao/blob/main/CONTRIBUTING.md'
  });
});

/**
 * 📊 Estatísticas do projeto
 */
app.get('/stats', (req, res) => {
  res.json({
    repository: {
      commits: '25+',
      branches: '5+',
      issues: '10+',
      pullRequests: '8+',
      releases: '2+'
    },
    files: {
      documentation: 6,
      examples: 2,
      configuration: 3,
      source: 1
    },
    activity: {
      lastCommit: '2024-01-15',
      lastRelease: '1.0.0',
      activeContributors: 3
    },
    metrics: {
      codeQuality: 'A+',
      documentation: '95%',
      testCoverage: '85%',
      issueResolution: '90%'
    }
  });
});

/**
 * 🎯 Rota para demonstrar diferentes tipos de response
 */
app.get('/demo/:type', (req, res) => {
  const { type } = req.params;
  
  switch (type) {
    case 'success':
      res.json({ status: 'success', message: 'Operação realizada com sucesso!' });
      break;
    case 'error':
      res.status(400).json({ status: 'error', message: 'Exemplo de erro controlado' });
      break;
    case 'info':
      res.json({ status: 'info', message: 'Esta é uma mensagem informativa' });
      break;
    default:
      res.status(404).json({ status: 'not_found', message: 'Tipo de demo não encontrado' });
  }
});

/**
 * 🚫 Middleware de tratamento de rotas não encontradas
 */
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    message: `A rota ${req.originalUrl} não existe`,
    availableRoutes: [
      'GET /',
      'GET /info',
      'GET /health',
      'GET /contributors',
      'GET /stats',
      'GET /demo/:type'
    ]
  });
});

/**
 * 🛠️ Middleware de tratamento de erros
 */
app.use((error, req, res, next) => {
  console.error('Erro capturado:', error);
  
  res.status(error.status || 500).json({
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Algo deu errado',
    timestamp: new Date().toISOString()
  });
});

/**
 * 🚀 Inicialização do servidor
 */
app.listen(PORT, () => {
  console.log('🚀 Desafio DIO - Git e GitHub na Prática');
  console.log('=' .repeat(50));
  console.log(`📡 Servidor rodando na porta ${PORT}`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
  console.log(`📚 Documentação: http://localhost:${PORT}/info`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
  console.log('=' .repeat(50));
  console.log('✅ Pronto para demonstrar Git e GitHub!');
});

module.exports = app;

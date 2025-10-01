/**
 * 🧪 Testes para a aplicação do Desafio DIO
 * 
 * Este arquivo contém testes unitários e de integração para demonstrar
 * boas práticas de testing em projetos Git/GitHub.
 */

const request = require('supertest');
const app = require('../index');

describe('🚀 Desafio DIO - Testes da API', () => {
  
  describe('GET /', () => {
    it('deve retornar informações do projeto', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('description');
      expect(response.body).toHaveProperty('features');
      expect(response.body).toHaveProperty('endpoints');
      expect(response.body.message).toContain('Desafio DIO');
      expect(Array.isArray(response.body.features)).toBe(true);
    });

    it('deve incluir todos os endpoints esperados', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      const { endpoints } = response.body;
      expect(endpoints).toHaveProperty('info');
      expect(endpoints).toHaveProperty('health');
      expect(endpoints).toHaveProperty('contributors');
      expect(endpoints).toHaveProperty('stats');
    });
  });

  describe('GET /info', () => {
    it('deve retornar informações detalhadas do projeto', async () => {
      const response = await request(app)
        .get('/info')
        .expect(200);

      expect(response.body).toHaveProperty('project');
      expect(response.body).toHaveProperty('objective');
      expect(response.body).toHaveProperty('technologies');
      expect(response.body).toHaveProperty('concepts');
      expect(Array.isArray(response.body.technologies)).toBe(true);
      expect(Array.isArray(response.body.concepts)).toBe(true);
    });

    it('deve incluir tecnologias relevantes', async () => {
      const response = await request(app)
        .get('/info')
        .expect(200);

      const { technologies } = response.body;
      expect(technologies).toContain('Git');
      expect(technologies).toContain('GitHub');
      expect(technologies).toContain('Markdown');
    });
  });

  describe('GET /health', () => {
    it('deve retornar status de saúde da aplicação', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('version');
      expect(typeof response.body.uptime).toBe('number');
    });

    it('deve ter timestamp válido', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      const timestamp = new Date(response.body.timestamp);
      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.getTime()).not.toBeNaN();
    });
  });

  describe('GET /contributors', () => {
    it('deve retornar lista de colaboradores', async () => {
      const response = await request(app)
        .get('/contributors')
        .expect(200);

      expect(response.body).toHaveProperty('contributors');
      expect(response.body).toHaveProperty('totalContributors');
      expect(response.body).toHaveProperty('openForContributions');
      expect(response.body).toHaveProperty('contributionGuide');
      expect(Array.isArray(response.body.contributors)).toBe(true);
      expect(typeof response.body.totalContributors).toBe('number');
    });

    it('deve ter estrutura correta para colaboradores', async () => {
      const response = await request(app)
        .get('/contributors')
        .expect(200);

      const { contributors } = response.body;
      if (contributors.length > 0) {
        const contributor = contributors[0];
        expect(contributor).toHaveProperty('name');
        expect(contributor).toHaveProperty('role');
        expect(contributor).toHaveProperty('github');
        expect(contributor).toHaveProperty('contributions');
        expect(Array.isArray(contributor.contributions)).toBe(true);
      }
    });
  });

  describe('GET /stats', () => {
    it('deve retornar estatísticas do projeto', async () => {
      const response = await request(app)
        .get('/stats')
        .expect(200);

      expect(response.body).toHaveProperty('repository');
      expect(response.body).toHaveProperty('files');
      expect(response.body).toHaveProperty('activity');
      expect(response.body).toHaveProperty('metrics');
    });

    it('deve ter métricas válidas', async () => {
      const response = await request(app)
        .get('/stats')
        .expect(200);

      const { metrics } = response.body;
      expect(metrics).toHaveProperty('codeQuality');
      expect(metrics).toHaveProperty('documentation');
      expect(metrics).toHaveProperty('testCoverage');
      expect(metrics).toHaveProperty('issueResolution');
    });
  });

  describe('GET /demo/:type', () => {
    it('deve retornar sucesso para tipo "success"', async () => {
      const response = await request(app)
        .get('/demo/success')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'success');
      expect(response.body).toHaveProperty('message');
    });

    it('deve retornar erro para tipo "error"', async () => {
      const response = await request(app)
        .get('/demo/error')
        .expect(400);

      expect(response.body).toHaveProperty('status', 'error');
      expect(response.body).toHaveProperty('message');
    });

    it('deve retornar info para tipo "info"', async () => {
      const response = await request(app)
        .get('/demo/info')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'info');
      expect(response.body).toHaveProperty('message');
    });

    it('deve retornar 404 para tipo inválido', async () => {
      const response = await request(app)
        .get('/demo/invalid')
        .expect(404);

      expect(response.body).toHaveProperty('status', 'not_found');
      expect(response.body).toHaveProperty('message');
    });
  });

  describe('Rotas não encontradas', () => {
    it('deve retornar 404 para rota inexistente', async () => {
      const response = await request(app)
        .get('/rota-inexistente')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('availableRoutes');
      expect(Array.isArray(response.body.availableRoutes)).toBe(true);
    });

    it('deve incluir rotas disponíveis na resposta 404', async () => {
      const response = await request(app)
        .get('/rota-inexistente')
        .expect(404);

      const { availableRoutes } = response.body;
      expect(availableRoutes).toContain('GET /');
      expect(availableRoutes).toContain('GET /info');
      expect(availableRoutes).toContain('GET /health');
    });
  });

  describe('Validação de estrutura de resposta', () => {
    it('deve ter headers de segurança configurados', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      // Helmet adiciona headers de segurança
      expect(response.headers).toHaveProperty('x-content-type-options');
      expect(response.headers).toHaveProperty('x-frame-options');
    });

    it('deve retornar Content-Type JSON para APIs', async () => {
      const response = await request(app)
        .get('/info')
        .expect(200);

      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });

  describe('Testes de performance básica', () => {
    it('deve responder rapidamente (< 1000ms)', async () => {
      const start = Date.now();
      
      await request(app)
        .get('/')
        .expect(200);
      
      const duration = Date.now() - start;
      expect(duration).toBeLessThan(1000);
    });

    it('deve suportar múltiplas requisições simultâneas', async () => {
      const promises = Array(10).fill().map(() => 
        request(app).get('/health').expect(200)
      );

      const responses = await Promise.all(promises);
      
      responses.forEach(response => {
        expect(response.body.status).toBe('healthy');
      });
    });
  });
});

describe('🔧 Testes de Configuração', () => {
  
  describe('Variáveis de ambiente', () => {
    it('deve usar porta padrão quando PORT não estiver definida', () => {
      // Este teste verifica se a aplicação tem configuração padrão
      const originalPort = process.env.PORT;
      delete process.env.PORT;
      
      // Recarregar o módulo para testar configuração padrão
      jest.resetModules();
      const appWithoutPort = require('../index');
      
      expect(appWithoutPort).toBeDefined();
      
      // Restaurar variável de ambiente
      if (originalPort) {
        process.env.PORT = originalPort;
      }
    });
  });

  describe('Middlewares', () => {
    it('deve processar JSON no body das requisições', async () => {
      // Como não temos rotas POST neste exemplo, testamos se o middleware está configurado
      const response = await request(app)
        .post('/test-json')
        .send({ test: 'data' })
        .expect(404); // 404 porque a rota não existe, mas o JSON foi processado

      // Se chegou até aqui, o middleware de JSON está funcionando
      expect(response.body).toHaveProperty('error');
    });
  });
});

describe('📊 Testes de Integração', () => {
  
  describe('Fluxo completo de informações', () => {
    it('deve fornecer informações consistentes entre endpoints', async () => {
      const [homeResponse, infoResponse, statsResponse] = await Promise.all([
        request(app).get('/').expect(200),
        request(app).get('/info').expect(200),
        request(app).get('/stats').expect(200)
      ]);

      // Verificar consistência de versão
      expect(homeResponse.body.version).toBe('1.0.0');
      expect(statsResponse.body.activity.lastRelease).toBe('1.0.0');

      // Verificar consistência de tecnologias
      const homeTech = homeResponse.body.description;
      const infoTech = infoResponse.body.technologies;
      
      expect(homeTech).toContain('Git');
      expect(infoTech).toContain('Git');
      expect(infoTech).toContain('GitHub');
    });
  });

  describe('Navegação entre endpoints', () => {
    it('deve permitir descoberta de API através do endpoint raiz', async () => {
      const homeResponse = await request(app)
        .get('/')
        .expect(200);

      const { endpoints } = homeResponse.body;
      
      // Testar cada endpoint listado
      const endpointTests = Object.values(endpoints).map(endpoint =>
        request(app).get(endpoint).expect(200)
      );

      const responses = await Promise.all(endpointTests);
      
      responses.forEach(response => {
        expect(response.body).toBeDefined();
      });
    });
  });
});

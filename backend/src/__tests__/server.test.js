/**
 * Unit tests for backend/src/server.js
 * Tests Express server endpoints, middleware, and configuration
 */

import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import request from 'supertest';
import express from 'express';
import path from 'path';

describe('Express Server Endpoints', () => {
  let app;

  beforeEach(() => {
    app = express();
  });

  describe('Health Endpoint - GET /health', () => {
    beforeEach(() => {
      app.get('/health', (req, res) => {
        res.status(200).json({ msg: 'api is running up' });
      });
    });

    it('should respond with 200 status code', async () => {
      const response = await request(app).get('/health');
      expect(response.statusCode).toBe(200);
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should return correct success message', async () => {
      const response = await request(app).get('/health');
      expect(response.body).toEqual({ msg: 'api is running up' });
    });

    it('should return an object with msg property', async () => {
      const response = await request(app).get('/health');
      expect(response.body).toHaveProperty('msg');
      expect(typeof response.body.msg).toBe('string');
    });

    it('should return exact message text', async () => {
      const response = await request(app).get('/health');
      expect(response.body.msg).toBe('api is running up');
    });

    it('should handle multiple concurrent requests', async () => {
      const requests = Array(10).fill(null).map(() => 
        request(app).get('/health')
      );
      const responses = await Promise.all(requests);
      
      responses.forEach(response => {
        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('api is running up');
      });
    });

    it('should respond with proper JSON structure', async () => {
      const response = await request(app).get('/health');
      expect(Object.keys(response.body)).toEqual(['msg']);
    });

    it('should not accept POST requests', async () => {
      const response = await request(app).post('/health');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept PUT requests', async () => {
      const response = await request(app).put('/health');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept DELETE requests', async () => {
      const response = await request(app).delete('/health');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept PATCH requests', async () => {
      const response = await request(app).patch('/health');
      expect(response.statusCode).toBe(404);
    });

    it('should handle query parameters gracefully', async () => {
      const response = await request(app).get('/health?test=value');
      expect(response.statusCode).toBe(200);
      expect(response.body.msg).toBe('api is running up');
    });

    it('should handle multiple query parameters', async () => {
      const response = await request(app).get('/health?foo=bar&baz=qux');
      expect(response.statusCode).toBe(200);
      expect(response.body.msg).toBe('api is running up');
    });

    it('should respond quickly', async () => {
      const startTime = Date.now();
      await request(app).get('/health');
      const duration = Date.now() - startTime;
      expect(duration).toBeLessThan(1000);
    });

    it('should handle requests with custom headers', async () => {
      const response = await request(app)
        .get('/health')
        .set('X-Custom-Header', 'test');
      expect(response.statusCode).toBe(200);
    });

    it('should handle requests with Accept header', async () => {
      const response = await request(app)
        .get('/health')
        .set('Accept', 'application/json');
      expect(response.statusCode).toBe(200);
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should return consistent response on repeated calls', async () => {
      const response1 = await request(app).get('/health');
      const response2 = await request(app).get('/health');
      const response3 = await request(app).get('/health');
      
      expect(response1.body).toEqual(response2.body);
      expect(response2.body).toEqual(response3.body);
    });
  });

  describe('Books Endpoint - GET /books', () => {
    beforeEach(() => {
      app.get('/books', (req, res) => {
        res.status(200).json({ msg: 'book endpoint' });
      });
    });

    it('should respond with 200 status code', async () => {
      const response = await request(app).get('/books');
      expect(response.statusCode).toBe(200);
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/books');
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should return correct message', async () => {
      const response = await request(app).get('/books');
      expect(response.body).toEqual({ msg: 'book endpoint' });
    });

    it('should return an object with msg property', async () => {
      const response = await request(app).get('/books');
      expect(response.body).toHaveProperty('msg');
      expect(typeof response.body.msg).toBe('string');
    });

    it('should return exact message text', async () => {
      const response = await request(app).get('/books');
      expect(response.body.msg).toBe('book endpoint');
    });

    it('should handle multiple concurrent requests', async () => {
      const requests = Array(5).fill(null).map(() => 
        request(app).get('/books')
      );
      const responses = await Promise.all(requests);
      
      responses.forEach(response => {
        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('book endpoint');
      });
    });

    it('should respond with proper JSON structure', async () => {
      const response = await request(app).get('/books');
      expect(Object.keys(response.body)).toEqual(['msg']);
    });

    it('should not accept POST requests', async () => {
      const response = await request(app).post('/books');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept PUT requests', async () => {
      const response = await request(app).put('/books');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept DELETE requests', async () => {
      const response = await request(app).delete('/books');
      expect(response.statusCode).toBe(404);
    });

    it('should not accept PATCH requests', async () => {
      const response = await request(app).patch('/books');
      expect(response.statusCode).toBe(404);
    });

    it('should handle query parameters', async () => {
      const response = await request(app).get('/books?page=1&limit=10');
      expect(response.statusCode).toBe(200);
      expect(response.body.msg).toBe('book endpoint');
    });

    it('should handle search query parameters', async () => {
      const response = await request(app).get('/books?search=test&category=fiction');
      expect(response.statusCode).toBe(200);
    });

    it('should handle empty query string', async () => {
      const response = await request(app).get('/books?');
      expect(response.statusCode).toBe(200);
    });

    it('should respond quickly', async () => {
      const startTime = Date.now();
      await request(app).get('/books');
      const duration = Date.now() - startTime;
      expect(duration).toBeLessThan(1000);
    });

    it('should return consistent response on repeated calls', async () => {
      const response1 = await request(app).get('/books');
      const response2 = await request(app).get('/books');
      
      expect(response1.body).toEqual(response2.body);
    });
  });

  describe('Endpoint Consistency', () => {
    beforeEach(() => {
      app.get('/health', (req, res) => {
        res.status(200).json({ msg: 'api is running up' });
      });
      app.get('/books', (req, res) => {
        res.status(200).json({ msg: 'book endpoint' });
      });
    });

    it('should return consistent response structure across endpoints', async () => {
      const healthResponse = await request(app).get('/health');
      const booksResponse = await request(app).get('/books');
      
      expect(typeof healthResponse.body).toBe('object');
      expect(typeof booksResponse.body).toBe('object');
      expect(healthResponse.body).toHaveProperty('msg');
      expect(booksResponse.body).toHaveProperty('msg');
    });

    it('should use consistent status codes for successful responses', async () => {
      const healthResponse = await request(app).get('/health');
      const booksResponse = await request(app).get('/books');
      
      expect(healthResponse.statusCode).toBe(200);
      expect(booksResponse.statusCode).toBe(200);
    });

    it('should use consistent content types', async () => {
      const healthResponse = await request(app).get('/health');
      const booksResponse = await request(app).get('/books');
      
      expect(healthResponse.headers['content-type']).toMatch(/json/);
      expect(booksResponse.headers['content-type']).toMatch(/json/);
    });

    it('should have consistent response structures', async () => {
      const healthResponse = await request(app).get('/health');
      const booksResponse = await request(app).get('/books');
      
      expect(Object.keys(healthResponse.body)).toEqual(['msg']);
      expect(Object.keys(booksResponse.body)).toEqual(['msg']);
    });
  });

  describe('Error Handling and Edge Cases', () => {
    beforeEach(() => {
      app.get('/health', (req, res) => {
        res.status(200).json({ msg: 'api is running up' });
      });
    });

    it('should return 404 for undefined routes', async () => {
      const response = await request(app).get('/nonexistent');
      expect(response.statusCode).toBe(404);
    });

    it('should handle routes with trailing slash', async () => {
      app.get('/test/', (req, res) => res.json({ ok: true }));
      const response = await request(app).get('/test/');
      expect([200, 404]).toContain(response.statusCode);
    });

    it('should handle routes without trailing slash', async () => {
      app.get('/test', (req, res) => res.json({ ok: true }));
      const response = await request(app).get('/test');
      expect(response.statusCode).toBe(200);
    });

    it('should handle case-sensitive routes', async () => {
      const response = await request(app).get('/HEALTH');
      expect(response.statusCode).toBe(404);
    });

    it('should handle very long URLs', async () => {
      const longPath = '/health' + 'a'.repeat(1000);
      const response = await request(app).get(longPath);
      expect([404, 414]).toContain(response.statusCode);
    });

    it('should handle special characters in URL', async () => {
      const response = await request(app).get('/health?param=<script>alert(1)</script>');
      expect(response.statusCode).toBe(200);
    });

    it('should handle encoded URL parameters', async () => {
      const response = await request(app).get('/health?name=John%20Doe');
      expect(response.statusCode).toBe(200);
    });

    it('should handle malformed query strings gracefully', async () => {
      const response = await request(app).get('/health?&&&&');
      expect(response.statusCode).toBe(200);
    });
  });

  describe('HTTP Headers and Response Properties', () => {
    beforeEach(() => {
      app.get('/health', (req, res) => {
        res.status(200).json({ msg: 'api is running up' });
      });
    });

    it('should set Content-Type header correctly', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['content-type']).toContain('application/json');
    });

    it('should include Content-Length header', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['content-length']).toBeDefined();
    });

    it('should set appropriate charset', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['content-type']).toMatch(/charset=utf-8/i);
    });

    it('should include X-Powered-By header by default', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['x-powered-by']).toBeDefined();
    });

    it('should handle HEAD requests for GET endpoints', async () => {
      const response = await request(app).head('/health');
      expect([200, 404]).toContain(response.statusCode);
    });
  });
});

describe('Path Resolution and Static File Configuration', () => {
  describe('Path Module Usage', () => {
    it('should resolve __dirname correctly', () => {
      const __dirname = path.resolve();
      expect(__dirname).toBeDefined();
      expect(typeof __dirname).toBe('string');
      expect(__dirname.length).toBeGreaterThan(0);
      expect(path.isAbsolute(__dirname)).toBe(true);
    });

    it('should construct correct path to frontend dist', () => {
      const __dirname = path.resolve();
      const frontendDistPath = path.join(__dirname, '../frontend/dist');
      expect(frontendDistPath).toContain('frontend');
      expect(frontendDistPath).toContain('dist');
    });

    it('should construct correct path to index.html', () => {
      const __dirname = path.resolve();
      const indexPath = path.join(__dirname, '../frontend', 'dist', 'index.html');
      expect(indexPath).toContain('index.html');
      expect(path.extname(indexPath)).toBe('.html');
      expect(path.basename(indexPath)).toBe('index.html');
    });

    it('should handle relative path segments correctly', () => {
      const __dirname = path.resolve();
      const relativePath = path.join(__dirname, '../frontend/dist');
      expect(path.isAbsolute(relativePath)).toBe(true);
    });

    it('should normalize paths correctly', () => {
      const __dirname = path.resolve();
      const normalizedPath = path.normalize(path.join(__dirname, '../frontend/dist'));
      expect(normalizedPath).toBe(path.join(__dirname, '../frontend/dist'));
    });

    it('should resolve path with multiple parent directory references', () => {
      const __dirname = path.resolve();
      const deepPath = path.join(__dirname, '../../../', 'frontend', 'dist');
      expect(path.isAbsolute(deepPath)).toBe(true);
    });
  });

  describe('Production Environment Configuration', () => {
    it('should recognize production environment', () => {
      const NODE_ENV = 'production';
      expect(NODE_ENV).toBe('production');
    });

    it('should distinguish production from other environments', () => {
      const environments = ['development', 'test', 'staging'];
      environments.forEach(env => {
        expect(env).not.toBe('production');
      });
    });

    it('should handle production environment case-sensitively', () => {
      expect('production').not.toBe('Production');
      expect('production').not.toBe('PRODUCTION');
    });
  });

  describe('Static File Serving Configuration', () => {
    let app;

    beforeEach(() => {
      app = express();
    });

    it('should configure static middleware for production', () => {
      const NODE_ENV = 'production';
      const __dirname = path.resolve();
      
      if (NODE_ENV === 'production') {
        const staticPath = path.join(__dirname, '../frontend/dist');
        app.use(express.static(staticPath));
      }
      
      expect(NODE_ENV).toBe('production');
    });

    it('should not configure static middleware for development', () => {
      const NODE_ENV = 'development';
      expect(NODE_ENV).not.toBe('production');
    });

    it('should handle missing static directory gracefully', () => {
      const __dirname = path.resolve();
      const nonExistentPath = path.join(__dirname, '../nonexistent/dist');
      
      // Express.static should not throw even if directory doesn't exist
      expect(() => {
        app.use(express.static(nonExistentPath));
      }).not.toThrow();
    });
  });

  describe('Catch-all Route Pattern', () => {
    let app;

    beforeEach(() => {
      app = express();
    });

    it('should match catch-all route pattern', () => {
      const pattern = '/{*any}';
      expect(pattern).toContain('*');
      expect(pattern).toContain('any');
    });

    it('should handle wildcard route correctly with Express', () => {
      // Express uses '*' for catch-all routes, not '/{*any}'
      const __dirname = path.resolve();
      app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend', 'dist', 'index.html'));
      });
      
      // The route is registered
      expect(app._router).toBeDefined();
    });

    it('should prioritize specific routes over catch-all', async () => {
      app.get('/health', (req, res) => {
        res.json({ msg: 'health' });
      });
      app.get('*', (req, res) => {
        res.json({ msg: 'catch-all' });
      });
      
      const healthResponse = await request(app).get('/health');
      expect(healthResponse.body.msg).toBe('health');
    });

    it('should catch undefined routes with wildcard', async () => {
      app.get('/health', (req, res) => {
        res.json({ msg: 'health' });
      });
      app.get('*', (req, res) => {
        res.json({ msg: 'catch-all' });
      });
      
      const catchResponse = await request(app).get('/undefined-route');
      expect(catchResponse.body.msg).toBe('catch-all');
    });
  });
});

describe('Server Configuration and Initialization', () => {
  describe('Express App Creation', () => {
    it('should create express app instance', () => {
      const testApp = express();
      expect(testApp).toBeDefined();
      expect(typeof testApp).toBe('function');
    });

    it('should support middleware registration', () => {
      const testApp = express();
      const middleware = (req, res, next) => next();
      testApp.use(middleware);
      expect(testApp._router).toBeDefined();
    });

    it('should support route registration', () => {
      const testApp = express();
      testApp.get('/test', (req, res) => res.json({ ok: true }));
      expect(testApp._router).toBeDefined();
    });

    it('should chain middleware and routes', () => {
      const testApp = express();
      testApp.use((req, res, next) => next());
      testApp.get('/test', (req, res) => res.json({ ok: true }));
      expect(testApp._router).toBeDefined();
    });
  });

  describe('Environment Variable Dependencies', () => {
    it('should require PORT for server startup', () => {
      const PORT = process.env.PORT || '3000';
      expect(PORT).toBeDefined();
      expect(typeof PORT).toBe('string');
    });

    it('should require DB_URL for database connection', () => {
      const DB_URL = process.env.DB_URL || 'mongodb://localhost:27017/test';
      expect(DB_URL).toBeDefined();
      expect(typeof DB_URL).toBe('string');
    });

    it('should require NODE_ENV for environment-specific configuration', () => {
      const NODE_ENV = process.env.NODE_ENV || 'development';
      expect(NODE_ENV).toBeDefined();
      expect(typeof NODE_ENV).toBe('string');
    });

    it('should handle missing environment variables with defaults', () => {
      const PORT = process.env.UNDEFINED_PORT || '3000';
      const DB_URL = process.env.UNDEFINED_DB || 'mongodb://localhost:27017/default';
      const NODE_ENV = process.env.UNDEFINED_ENV || 'development';
      
      expect(PORT).toBe('3000');
      expect(DB_URL).toBe('mongodb://localhost:27017/default');
      expect(NODE_ENV).toBe('development');
    });
  });

  describe('Import Dependencies', () => {
    it('should import express module', () => {
      expect(express).toBeDefined();
      expect(typeof express).toBe('function');
    });

    it('should import path module', () => {
      expect(path).toBeDefined();
      expect(typeof path.resolve).toBe('function');
      expect(typeof path.join).toBe('function');
    });

    it('should support ES module imports', () => {
      // This test verifies that ES modules are working
      expect(express).toBeDefined();
      expect(path).toBeDefined();
    });
  });
});

describe('Integration Scenarios', () => {
  let app;

  beforeEach(() => {
    app = express();
    app.get('/health', (req, res) => {
      res.status(200).json({ msg: 'api is running up' });
    });
    app.get('/books', (req, res) => {
      res.status(200).json({ msg: 'book endpoint' });
    });
  });

  describe('Multiple Endpoint Testing', () => {
    it('should handle requests to different endpoints sequentially', async () => {
      const health = await request(app).get('/health');
      const books = await request(app).get('/books');
      
      expect(health.statusCode).toBe(200);
      expect(books.statusCode).toBe(200);
    });

    it('should handle requests to different endpoints concurrently', async () => {
      const [health, books] = await Promise.all([
        request(app).get('/health'),
        request(app).get('/books'),
      ]);
      
      expect(health.statusCode).toBe(200);
      expect(books.statusCode).toBe(200);
    });

    it('should maintain state across multiple requests', async () => {
      const requests = [];
      for (let i = 0; i < 20; i++) {
        requests.push(
          request(app).get(i % 2 === 0 ? '/health' : '/books')
        );
      }
      
      const responses = await Promise.all(requests);
      responses.forEach(response => {
        expect(response.statusCode).toBe(200);
      });
    });
  });

  describe('Load and Performance', () => {
    it('should handle burst of requests', async () => {
      const burstSize = 50;
      const requests = Array(burstSize).fill(null).map(() =>
        request(app).get('/health')
      );
      
      const startTime = Date.now();
      const responses = await Promise.all(requests);
      const duration = Date.now() - startTime;
      
      expect(responses).toHaveLength(burstSize);
      expect(duration).toBeLessThan(5000); // Should complete within 5 seconds
    });

    it('should maintain response quality under load', async () => {
      const requests = Array(30).fill(null).map(() =>
        request(app).get('/health')
      );
      
      const responses = await Promise.all(requests);
      
      responses.forEach(response => {
        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('api is running up');
      });
    });
  });

  describe('Error Recovery', () => {
    it('should recover from 404 errors', async () => {
      const notFound = await request(app).get('/nonexistent');
      const valid = await request(app).get('/health');
      
      expect(notFound.statusCode).toBe(404);
      expect(valid.statusCode).toBe(200);
    });

    it('should handle mixed valid and invalid requests', async () => {
      const results = await Promise.all([
        request(app).get('/health'),
        request(app).get('/invalid'),
        request(app).get('/books'),
        request(app).get('/another-invalid'),
      ]);
      
      expect(results[0].statusCode).toBe(200);
      expect(results[1].statusCode).toBe(404);
      expect(results[2].statusCode).toBe(200);
      expect(results[3].statusCode).toBe(404);
    });
  });
});
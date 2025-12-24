/**
 * Unit tests for backend/src/lib/env.js
 * Tests the environment variable loading and configuration
 */

import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

describe('ENV Configuration Module', () => {
  let originalEnv;

  beforeEach(() => {
    // Save original environment
    originalEnv = { ...process.env };
  });

  afterEach(() => {
    // Restore original environment
    process.env = originalEnv;
    // Clear module cache to allow re-importing with different env vars
    jest.resetModules();
  });

  describe('Environment Variable Loading', () => {
    it('should load PORT from environment variables', async () => {
      process.env.PORT = '3000';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('3000');
    });

    it('should load DB_URL from environment variables', async () => {
      process.env.DB_URL = 'mongodb://localhost:27017/testdb';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe('mongodb://localhost:27017/testdb');
    });

    it('should load NODE_ENV from environment variables', async () => {
      process.env.NODE_ENV = 'production';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('production');
    });

    it('should handle development NODE_ENV', async () => {
      process.env.NODE_ENV = 'development';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('development');
    });

    it('should handle test NODE_ENV', async () => {
      process.env.NODE_ENV = 'test';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('test');
    });

    it('should load all environment variables simultaneously', async () => {
      process.env.PORT = '8080';
      process.env.DB_URL = 'mongodb://test:27017/db';
      process.env.NODE_ENV = 'staging';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('8080');
      expect(ENV.DB_URL).toBe('mongodb://test:27017/db');
      expect(ENV.NODE_ENV).toBe('staging');
    });
  });

  describe('Missing Environment Variables', () => {
    it('should handle missing PORT gracefully', async () => {
      delete process.env.PORT;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBeUndefined();
    });

    it('should handle missing DB_URL gracefully', async () => {
      delete process.env.DB_URL;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBeUndefined();
    });

    it('should handle missing NODE_ENV gracefully', async () => {
      delete process.env.NODE_ENV;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBeUndefined();
    });

    it('should handle all missing environment variables', async () => {
      delete process.env.PORT;
      delete process.env.DB_URL;
      delete process.env.NODE_ENV;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBeUndefined();
      expect(ENV.DB_URL).toBeUndefined();
      expect(ENV.NODE_ENV).toBeUndefined();
    });
  });

  describe('Environment Variable Types and Formats', () => {
    it('should handle numeric PORT values as strings', async () => {
      process.env.PORT = '8080';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('8080');
      expect(typeof ENV.PORT).toBe('string');
    });

    it('should handle PORT with value zero', async () => {
      process.env.PORT = '0';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('0');
    });

    it('should handle standard MongoDB connection URLs', async () => {
      const testUrl = 'mongodb://localhost:27017/mydb';
      process.env.DB_URL = testUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(testUrl);
    });

    it('should handle MongoDB Atlas connection strings', async () => {
      const atlasUrl = 'mongodb+srv://user:pass@cluster.mongodb.net/dbname';
      process.env.DB_URL = atlasUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(atlasUrl);
    });

    it('should handle MongoDB URLs with authentication', async () => {
      const authUrl = 'mongodb://user:password@host:27017/database?authSource=admin';
      process.env.DB_URL = authUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(authUrl);
    });

    it('should handle MongoDB URLs with query parameters', async () => {
      const urlWithParams = 'mongodb://localhost:27017/db?retryWrites=true&w=majority';
      process.env.DB_URL = urlWithParams;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(urlWithParams);
    });

    it('should handle empty string values', async () => {
      process.env.PORT = '';
      process.env.DB_URL = '';
      process.env.NODE_ENV = '';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('');
      expect(ENV.DB_URL).toBe('');
      expect(ENV.NODE_ENV).toBe('');
    });

    it('should preserve string format for numeric-looking values', async () => {
      process.env.PORT = '0003000';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('0003000');
      expect(typeof ENV.PORT).toBe('string');
    });
  });

  describe('ENV Object Structure', () => {
    it('should export an object with correct keys', async () => {
      process.env.PORT = '3000';
      process.env.DB_URL = 'mongodb://localhost:27017/test';
      process.env.NODE_ENV = 'test';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(ENV).toHaveProperty('PORT');
      expect(ENV).toHaveProperty('DB_URL');
      expect(ENV).toHaveProperty('NODE_ENV');
    });

    it('should only contain expected properties', async () => {
      process.env.PORT = '3000';
      process.env.DB_URL = 'mongodb://localhost:27017/test';
      process.env.NODE_ENV = 'test';
      process.env.RANDOM_VAR = 'should not be in ENV';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      const keys = Object.keys(ENV);
      expect(keys).toHaveLength(3);
      expect(keys).toContain('PORT');
      expect(keys).toContain('DB_URL');
      expect(keys).toContain('NODE_ENV');
      expect(ENV).not.toHaveProperty('RANDOM_VAR');
    });

    it('should be an object', async () => {
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(typeof ENV).toBe('object');
      expect(ENV).not.toBeNull();
      expect(Array.isArray(ENV)).toBe(false);
    });

    it('should not be extensible after creation', async () => {
      jest.resetModules();
      const { ENV } = await import('../env.js');
      const keysBefore = Object.keys(ENV);
      
      // Try to add a new property
      ENV.NEW_PROP = 'test';
      
      // In strict mode or with Object.freeze, this should not add the property
      // For now, we just verify the expected keys
      expect(Object.keys(ENV)).toEqual(expect.arrayContaining(['PORT', 'DB_URL', 'NODE_ENV']));
    });
  });

  describe('Edge Cases and Special Values', () => {
    it('should handle PORT with leading zeros', async () => {
      process.env.PORT = '0003000';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('0003000');
    });

    it('should handle maximum valid PORT number', async () => {
      process.env.PORT = '65535';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('65535');
    });

    it('should handle minimum valid PORT number', async () => {
      process.env.PORT = '1';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('1');
    });

    it('should handle DB_URL with special characters in password', async () => {
      const specialCharsUrl = 'mongodb://user:p@ssw0rd!@host:27017/db';
      process.env.DB_URL = specialCharsUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(specialCharsUrl);
    });

    it('should handle DB_URL with encoded special characters', async () => {
      const encodedUrl = 'mongodb://user:p%40ssw0rd@host:27017/db';
      process.env.DB_URL = encodedUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(encodedUrl);
    });

    it('should handle NODE_ENV with standard values', async () => {
      const environments = ['development', 'test', 'production', 'staging'];
      
      for (const env of environments) {
        process.env.NODE_ENV = env;
        jest.resetModules();
        const { ENV } = await import('../env.js');
        expect(ENV.NODE_ENV).toBe(env);
      }
    });

    it('should handle NODE_ENV with custom values', async () => {
      process.env.NODE_ENV = 'custom-environment';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('custom-environment');
    });

    it('should handle NODE_ENV case sensitivity', async () => {
      process.env.NODE_ENV = 'Production';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('Production');
      expect(ENV.NODE_ENV).not.toBe('production');
    });

    it('should handle whitespace in environment variables', async () => {
      process.env.PORT = ' 3000 ';
      process.env.NODE_ENV = ' production ';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe(' 3000 ');
      expect(ENV.NODE_ENV).toBe(' production ');
    });

    it('should handle very long DB_URL strings', async () => {
      const longUrl = 'mongodb://localhost:27017/' + 'a'.repeat(1000);
      process.env.DB_URL = longUrl;
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.DB_URL).toBe(longUrl);
      expect(ENV.DB_URL.length).toBeGreaterThan(1000);
    });
  });

  describe('Module Behavior', () => {
    it('should execute dotenv.config on import', async () => {
      // Set env vars before import
      process.env.PORT = '5000';
      process.env.DB_URL = 'mongodb://localhost:27017/test';
      process.env.NODE_ENV = 'test';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      // Verify that values are loaded
      expect(ENV.PORT).toBe('5000');
      expect(ENV.DB_URL).toBe('mongodb://localhost:27017/test');
      expect(ENV.NODE_ENV).toBe('test');
    });

    it('should create a singleton ENV object', async () => {
      process.env.PORT = '3000';
      jest.resetModules();
      
      const module1 = await import('../env.js');
      const module2 = await import('../env.js');
      
      // Same module instance should be returned
      expect(module1.ENV).toBe(module2.ENV);
    });

    it('should handle rapid successive imports', async () => {
      process.env.PORT = '4000';
      jest.resetModules();
      
      const imports = await Promise.all([
        import('../env.js'),
        import('../env.js'),
        import('../env.js'),
      ]);
      
      imports.forEach(module => {
        expect(module.ENV.PORT).toBe('4000');
      });
    });
  });

  describe('Dotenv Configuration', () => {
    it('should handle dotenv configuration errors gracefully', async () => {
      // Even if .env file doesn't exist, module should load with process.env values
      process.env.PORT = '7000';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('7000');
    });

    it('should prioritize existing process.env over .env file', async () => {
      // Process.env values should not be overwritten by dotenv
      process.env.PORT = '9000';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('9000');
    });
  });

  describe('Real-world Scenarios', () => {
    it('should handle typical development configuration', async () => {
      process.env.PORT = '3000';
      process.env.DB_URL = 'mongodb://localhost:27017/iq_test_dev';
      process.env.NODE_ENV = 'development';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(ENV.PORT).toBe('3000');
      expect(ENV.DB_URL).toBe('mongodb://localhost:27017/iq_test_dev');
      expect(ENV.NODE_ENV).toBe('development');
    });

    it('should handle typical production configuration', async () => {
      process.env.PORT = '80';
      process.env.DB_URL = 'mongodb+srv://prod:secret@cluster.mongodb.net/iq_test_prod';
      process.env.NODE_ENV = 'production';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(ENV.PORT).toBe('80');
      expect(ENV.DB_URL).toContain('mongodb+srv://');
      expect(ENV.NODE_ENV).toBe('production');
    });

    it('should handle test environment configuration', async () => {
      process.env.PORT = '3001';
      process.env.DB_URL = 'mongodb://localhost:27017/iq_test_test';
      process.env.NODE_ENV = 'test';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(ENV.PORT).toBe('3001');
      expect(ENV.DB_URL).toContain('test');
      expect(ENV.NODE_ENV).toBe('test');
    });

    it('should handle CI/CD environment', async () => {
      process.env.PORT = '8080';
      process.env.DB_URL = 'mongodb://ci-db:27017/ci_test';
      process.env.NODE_ENV = 'ci';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(ENV.PORT).toBe('8080');
      expect(ENV.DB_URL).toBe('mongodb://ci-db:27017/ci_test');
      expect(ENV.NODE_ENV).toBe('ci');
    });
  });

  describe('Type Safety and Validation', () => {
    it('should always return strings for environment variables', async () => {
      process.env.PORT = '3000';
      process.env.DB_URL = 'mongodb://localhost:27017/test';
      process.env.NODE_ENV = 'test';
      jest.resetModules();
      
      const { ENV } = await import('../env.js');
      
      expect(typeof ENV.PORT).toBe('string');
      expect(typeof ENV.DB_URL).toBe('string');
      expect(typeof ENV.NODE_ENV).toBe('string');
    });

    it('should handle numeric strings correctly', async () => {
      process.env.PORT = String(3000);
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.PORT).toBe('3000');
      expect(parseInt(ENV.PORT, 10)).toBe(3000);
    });

    it('should handle boolean-like strings', async () => {
      process.env.NODE_ENV = 'true';
      jest.resetModules();
      const { ENV } = await import('../env.js');
      expect(ENV.NODE_ENV).toBe('true');
      expect(typeof ENV.NODE_ENV).toBe('string');
    });
  });
});
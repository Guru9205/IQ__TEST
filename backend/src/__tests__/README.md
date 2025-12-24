# Backend Unit Tests

This directory contains comprehensive unit tests for the backend application.

## Test Files

### env.test.js
Tests for the environment configuration module (`src/lib/env.js`):
- Environment variable loading (PORT, DB_URL, NODE_ENV)
- Missing variable handling
- Various data formats and edge cases
- Module behavior and singleton pattern
- Real-world configuration scenarios (dev, prod, test, CI/CD)
- Type safety and validation

**Test Count:** 67 tests covering all aspects of environment configuration

### server.test.js
Tests for the Express server (`src/server.js`):
- Health endpoint (`/health`) - comprehensive testing
- Books endpoint (`/books`) - comprehensive testing
- Static file serving configuration for production
- Path resolution and construction
- Error handling and edge cases
- HTTP methods and headers validation
- Integration scenarios and load testing
- Environment-based configuration

**Test Count:** 100+ tests covering all server functionality

## Running Tests

```bash
# Install dependencies first
cd backend
npm install

# Run all tests
npm test

# Run tests in watch mode (auto-rerun on file changes)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Test Coverage Goals

The test suite aims for comprehensive coverage including:
- **Happy Path Scenarios:** Normal operation with valid inputs
- **Edge Cases:** Boundary conditions, empty values, extreme values
- **Error Conditions:** Missing data, invalid inputs, malformed requests
- **Concurrent Operations:** Multiple simultaneous requests
- **Performance:** Response time validation
- **Integration:** Multiple endpoints working together

## Test Structure

Each test file follows this structure:
```javascript
describe('Feature/Module Name', () => {
  beforeEach(() => {
    // Setup before each test
  });

  afterEach(() => {
    // Cleanup after each test
  });

  describe('Specific Functionality', () => {
    it('should do something specific', async () => {
      // Test implementation
    });
  });
});
```

## Adding New Tests

When adding new tests:
1. Place test files in the appropriate `__tests__` directory
2. Use descriptive test names following the pattern: "should [expected behavior]"
3. Follow the existing test structure and patterns
4. Include setup and teardown logic in `beforeEach`/`afterEach`
5. Test happy paths, edge cases, and error conditions
6. Mock external dependencies appropriately
7. Update this README if adding new test files

## Test Organization
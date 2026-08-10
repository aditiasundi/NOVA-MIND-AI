const assert = require('assert');
const { validateRegister, validateLogin, validateChat, validateId } = require('./middleware/validation');

// A simple test helper that simulates Express req, res, next
const runMiddleware = (middleware, reqObj) => {
  let statusVal = null;
  let jsonVal = null;
  let nextCalled = false;

  const req = reqObj;
  const res = {
    status(code) {
      statusVal = code;
      return this;
    },
    json(obj) {
      jsonVal = obj;
      return this;
    }
  };
  const next = () => {
    nextCalled = true;
  };

  middleware(req, res, next);

  return { statusVal, jsonVal, nextCalled };
};

console.log('🛡️ Running Sentinel Validation & Security Unit Tests...');

try {
  // Test validateRegister: missing fields
  {
    const req = { body: { name: '', email: '', password: '' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateRegister, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Name, email, and password are required');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateRegister: invalid email
  {
    const req = { body: { name: 'John Doe', email: 'invalid-email', password: 'password123' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateRegister, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Please enter a valid email address');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateRegister: short password
  {
    const req = { body: { name: 'John Doe', email: 'john@example.com', password: '123' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateRegister, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Password must be at least 6 characters');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateRegister: valid registration
  {
    const req = { body: { name: 'John Doe', email: 'john@example.com', password: 'password123' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateRegister, req);
    assert.strictEqual(statusVal, null);
    assert.strictEqual(jsonVal, null);
    assert.strictEqual(nextCalled, true);
  }

  // Test validateLogin: missing fields
  {
    const req = { body: { email: '', password: '' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateLogin, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Email and password are required');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateLogin: invalid email
  {
    const req = { body: { email: 'bademail', password: 'password123' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateLogin, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Invalid email address');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateLogin: valid login input
  {
    const req = { body: { email: 'john@example.com', password: 'password123' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateLogin, req);
    assert.strictEqual(statusVal, null);
    assert.strictEqual(jsonVal, null);
    assert.strictEqual(nextCalled, true);
  }

  // Test validateChat: missing prompt
  {
    const req = { body: { prompt: '', mode: 'Study Mode' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateChat, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Chat prompt cannot be empty');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateChat: missing mode
  {
    const req = { body: { prompt: 'Help me with binary trees', mode: '' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateChat, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'AI mode is required');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateChat: valid chat input
  {
    const req = { body: { prompt: 'Help me with binary trees', mode: 'DSA Helper' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateChat, req);
    assert.strictEqual(statusVal, null);
    assert.strictEqual(jsonVal, null);
    assert.strictEqual(nextCalled, true);
  }

  // Test validateId: invalid MongoDB ObjectId format
  {
    const req = { params: { id: 'invalid-id' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateId, req);
    assert.strictEqual(statusVal, 400);
    assert.strictEqual(jsonVal.error, 'Invalid ID format');
    assert.strictEqual(nextCalled, false);
  }

  // Test validateId: valid MongoDB ObjectId format
  {
    const req = { params: { id: '60b8d2f34f3b7b2b8c8b4567' } };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateId, req);
    assert.strictEqual(statusVal, null);
    assert.strictEqual(jsonVal, null);
    assert.strictEqual(nextCalled, true);
  }

  // Test validateId: missing id parameter in request (should pass next)
  {
    const req = { params: {} };
    const { statusVal, jsonVal, nextCalled } = runMiddleware(validateId, req);
    assert.strictEqual(statusVal, null);
    assert.strictEqual(jsonVal, null);
    assert.strictEqual(nextCalled, true);
  }

  console.log('✅ All validation and MongoDB ObjectId protection unit tests passed successfully!');
} catch (error) {
  console.error('❌ Security validation tests failed:', error);
  process.exit(1);
}

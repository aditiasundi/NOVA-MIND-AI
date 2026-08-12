const assert = require('assert');
const validation = require('./middleware/validation');

// Mock response object to catch status codes and json payloads
function createMockRes() {
  const res = {
    statusCode: 200,
    payload: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.payload = data;
      return this;
    },
  };
  return res;
}

// Mock next function
function createMockNext() {
  let called = false;
  const next = () => {
    called = true;
  };
  next.isCalled = () => called;
  return next;
}

// 1. Test validateObjectId
console.log('Running test: validateObjectId...');
{
  // Case A: Valid 24-character hex ObjectId
  const req = { params: { id: '507f1f77bcf86cd799439011' } };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateObjectId(req, res, next);
  assert.strictEqual(next.isCalled(), true, 'Valid ObjectId should pass to next()');
  assert.strictEqual(res.statusCode, 200);
}
{
  // Case B: Invalid ObjectId
  const req = { params: { id: 'invalid-id' } };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateObjectId(req, res, next);
  assert.strictEqual(next.isCalled(), false, 'Invalid ObjectId should fail and not call next()');
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Invalid ID format');
}

// 2. Test validateRegister
console.log('Running test: validateRegister...');
{
  // Case A: Normal valid register data
  const req = {
    body: {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'securepassword',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateRegister(req, res, next);
  assert.strictEqual(next.isCalled(), true, 'Valid registration details should pass');
}
{
  // Case B: Invalid input types (array password)
  const req = {
    body: {
      name: 'John Doe',
      email: 'john@example.com',
      password: ['not', 'a', 'string'],
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateRegister(req, res, next);
  assert.strictEqual(next.isCalled(), false, 'Non-string types should fail validation');
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Invalid input types');
}
{
  // Case C: Too short password (under 6 chars)
  const req = {
    body: {
      name: 'John Doe',
      email: 'john@example.com',
      password: '12345',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateRegister(req, res, next);
  assert.strictEqual(next.isCalled(), false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Password must be between 6 and 72 characters');
}
{
  // Case D: Too long password (over 72 chars, to prevent bcrypt DoS)
  const req = {
    body: {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'a'.repeat(73),
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateRegister(req, res, next);
  assert.strictEqual(next.isCalled(), false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Password must be between 6 and 72 characters');
}
{
  // Case E: Overly long name (over 100 chars)
  const req = {
    body: {
      name: 'a'.repeat(101),
      email: 'john@example.com',
      password: 'securepassword',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateRegister(req, res, next);
  assert.strictEqual(next.isCalled(), false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Name must not exceed 100 characters');
}

// 3. Test validateChat
console.log('Running test: validateChat...');
{
  // Case A: Valid chat details
  const req = {
    body: {
      prompt: 'Hello AI!',
      mode: 'Study Mode',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateChat(req, res, next);
  assert.strictEqual(next.isCalled(), true, 'Valid prompt and mode should pass');
}
{
  // Case B: Prompt exceeds length (over 1000 chars)
  const req = {
    body: {
      prompt: 'a'.repeat(1001),
      mode: 'Study Mode',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateChat(req, res, next);
  assert.strictEqual(next.isCalled(), false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Chat prompt must not exceed 1000 characters');
}
{
  // Case C: Valid optional chatId
  const req = {
    body: {
      prompt: 'Hello AI!',
      mode: 'Study Mode',
      chatId: '507f1f77bcf86cd799439011',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateChat(req, res, next);
  assert.strictEqual(next.isCalled(), true, 'Valid optional chatId should pass');
}
{
  // Case D: Invalid optional chatId
  const req = {
    body: {
      prompt: 'Hello AI!',
      mode: 'Study Mode',
      chatId: 'invalid-id',
    },
  };
  const res = createMockRes();
  const next = createMockNext();
  validation.validateChat(req, res, next);
  assert.strictEqual(next.isCalled(), false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.payload.error, 'Invalid Chat ID format');
}

console.log('All security validation tests passed successfully! 🎉');

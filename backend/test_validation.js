const assert = require('assert');
const { validateRegister, validateLogin, validateChat, validateObjectId } = require('./middleware/validation');

// Mock express response/next
function createMockRes() {
  const res = {};
  res.statusCode = 200;
  res.data = null;
  res.status = function (code) {
    this.statusCode = code;
    return this;
  };
  res.json = function (obj) {
    this.data = obj;
    return this;
  };
  return res;
}

function createMockReq(body = {}, params = {}) {
  return { body, params };
}

// Simple test runner
const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

// 1. Register Validation Tests
test('validateRegister: should pass with valid inputs', () => {
  const req = createMockReq({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    college: 'Nova College',
    department: 'Computer Science',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true, 'Next should have been called');
  assert.strictEqual(req.body.name, 'John Doe');
  assert.strictEqual(req.body.college, 'Nova College');
});

test('validateRegister: should reject non-string types to prevent crash or injection', () => {
  const req = createMockReq({
    name: 12345,
    email: 'john@example.com',
    password: 'password123',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Next should not be called on invalid types');
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Invalid input types');
});

test('validateRegister: should reject excessively long passwords to prevent bcrypt CPU DoS', () => {
  const longPassword = 'a'.repeat(73);
  const req = createMockReq({
    name: 'John Doe',
    email: 'john@example.com',
    password: longPassword,
  });
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Next should not be called');
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Password is too long (maximum 72 characters)');
});

test('validateRegister: should reject invalid email format', () => {
  const req = createMockReq({
    name: 'John Doe',
    email: 'notanemail',
    password: 'password123',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Please enter a valid email address');
});

test('validateRegister: should trim fields and validate max lengths for college and department', () => {
  const req = createMockReq({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    college: '   A'.repeat(51), // 204 chars after trim
  });
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'College name is too long (maximum 100 characters)');
});

// 2. Login Validation Tests
test('validateLogin: should pass with valid inputs', () => {
  const req = createMockReq({
    email: 'john@example.com',
    password: 'password123',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateLogin(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(req.body.email, 'john@example.com');
});

test('validateLogin: should reject invalid email format', () => {
  const req = createMockReq({
    email: 'invalid-email',
    password: 'password123',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateLogin(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Invalid email address');
});

// 3. Chat Validation Tests
test('validateChat: should pass with valid inputs', () => {
  const req = createMockReq({
    prompt: 'How to learn DSA?',
    mode: 'DSA Helper',
    chatId: '64f9bfdf13f7cfb8e04e25a2', // Valid MongoDB ObjectId format
  });
  const res = createMockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(req.body.prompt, 'How to learn DSA?');
});

test('validateChat: should reject prompt longer than 1000 characters to prevent Memory DoS', () => {
  const req = createMockReq({
    prompt: 'a'.repeat(1001),
    mode: 'Study Mode',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Chat prompt is too long (maximum 1000 characters)');
});

test('validateChat: should reject invalid Chat ID format in req.body', () => {
  const req = createMockReq({
    prompt: 'Hello',
    mode: 'Study Mode',
    chatId: 'invalid-id-here',
  });
  const res = createMockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Invalid Chat ID');
});

// 4. ObjectId Validation Tests
test('validateObjectId: should pass with a valid mongoose ObjectId', () => {
  const middleware = validateObjectId('id', 'params');
  const req = createMockReq({}, { id: '64f9bfdf13f7cfb8e04e25a2' });
  const res = createMockRes();
  let nextCalled = false;
  middleware(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true);
});

test('validateObjectId: should reject invalid mongoose ObjectId in params to prevent crashes', () => {
  const middleware = validateObjectId('id', 'params');
  const req = createMockReq({}, { id: 'invalid-id' });
  const res = createMockRes();
  let nextCalled = false;
  middleware(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Invalid id');
});

test('validateObjectId: should reject invalid mongoose ObjectId in body', () => {
  const middleware = validateObjectId('chatId', 'body');
  const req = createMockReq({ chatId: 'invalid-id' });
  const res = createMockRes();
  let nextCalled = false;
  middleware(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.data.error, 'Invalid chatId');
});

// Execute Tests
let passed = 0;
let failed = 0;

console.log('Running security validation tests...');
for (const t of tests) {
  try {
    t.fn();
    console.log(`✅ PASS: ${t.name}`);
    passed++;
  } catch (err) {
    console.error(`❌ FAIL: ${t.name}`);
    console.error(err);
    failed++;
  }
}

console.log(`\nTest results: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}

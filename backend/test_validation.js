const assert = require('assert');
const { validateRegister, validateLogin, validateChat, validateObjectIdParam } = require('./middleware/validation');

function mockReqRes(body = {}, params = {}) {
  const req = { body, params };
  let statusCode = null;
  let jsonResponse = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(data) {
      jsonResponse = data;
      return this;
    },
  };
  return { req, res, getStatus: () => statusCode, getJson: () => jsonResponse };
}

console.log('Running backend validation unit tests...');

// Test 1: validateRegister enforces password length <= 72
{
  const longPassword = 'A'.repeat(73);
  const { req, res, getStatus, getJson } = mockReqRes({
    name: 'Test',
    email: 'test@example.com',
    password: longPassword,
  });
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Expected validateRegister to fail for password > 72 chars');
  assert.strictEqual(getStatus(), 400);
  assert.strictEqual(getJson().error, 'Password must be between 6 and 72 characters');
  console.log('✔ Test 1 passed: validateRegister rejects long passwords (>72 chars)');
}

// Test 2: validateLogin enforces password length <= 72
{
  const longPassword = 'A'.repeat(73);
  const { req, res, getStatus, getJson } = mockReqRes({
    email: 'test@example.com',
    password: longPassword,
  });
  let nextCalled = false;
  validateLogin(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Expected validateLogin to fail for password > 72 chars');
  assert.strictEqual(getStatus(), 400);
  assert.strictEqual(getJson().error, 'Password must not exceed 72 characters');
  console.log('✔ Test 2 passed: validateLogin rejects long passwords (>72 chars)');
}

// Test 3: validateChat enforces prompt length <= 1000
{
  const longPrompt = 'A'.repeat(1001);
  const { req, res, getStatus, getJson } = mockReqRes({
    prompt: longPrompt,
    mode: 'Study Mode',
  });
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Expected validateChat to fail for prompt > 1000 chars');
  assert.strictEqual(getStatus(), 400);
  assert.strictEqual(getJson().error, 'Chat prompt must not exceed 1000 characters');
  console.log('✔ Test 3 passed: validateChat rejects long prompts (>1000 chars)');
}

// Test 4: validateChat checks valid chatId
{
  const { req, res, getStatus, getJson } = mockReqRes({
    prompt: 'Hello',
    mode: 'Study Mode',
    chatId: 'invalid-object-id',
  });
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Expected validateChat to fail for invalid chatId');
  assert.strictEqual(getStatus(), 400);
  assert.strictEqual(getJson().error, 'Invalid chat ID format');
  console.log('✔ Test 4 passed: validateChat rejects invalid chatId format');
}

// Test 5: validateObjectIdParam rejects invalid ObjectId in route params
{
  const middleware = validateObjectIdParam('id');
  const { req, res, getStatus, getJson } = mockReqRes({}, { id: 'bad-id-123' });
  let nextCalled = false;
  middleware(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Expected validateObjectIdParam to fail for invalid id param');
  assert.strictEqual(getStatus(), 400);
  assert.strictEqual(getJson().error, 'Invalid id format');
  console.log('✔ Test 5 passed: validateObjectIdParam rejects malformed route parameters');
}

// Test 6: Valid input passes through middleware
{
  const { req, res } = mockReqRes({
    prompt: 'Valid prompt',
    mode: 'Study Mode',
    chatId: '507f1f77bcf86cd799439011',
  });
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true, 'Expected validateChat to pass for valid input');
  console.log('✔ Test 6 passed: validateChat allows valid inputs');
}

console.log('\nAll validation unit tests passed successfully!');

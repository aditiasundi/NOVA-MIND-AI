const assert = require('assert');
const { validateChat, validateObjectId, validateRegister, validateLogin } = require('./validation');

console.log('Running validation middleware tests...');

// Helper to mock req, res, next
function mockReqRes({ body = {}, params = {} } = {}) {
  const req = { body, params };
  let statusCode = null;
  let jsonResponse = null;
  let nextCalled = false;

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

  const next = () => {
    nextCalled = true;
  };

  return { req, res, next, getResult: () => ({ statusCode, jsonResponse, nextCalled }) };
}

// 1. Test validateChat with valid input
{
  const { req, res, next, getResult } = mockReqRes({
    body: { prompt: 'Hello, world!', mode: 'Study Mode' },
  });
  validateChat(req, res, next);
  const result = getResult();
  assert.strictEqual(result.nextCalled, true, 'Expected next() to be called for valid prompt');
}

// 2. Test validateChat with prompt exceeding 4000 chars
{
  const longPrompt = 'a'.repeat(4001);
  const { req, res, next, getResult } = mockReqRes({
    body: { prompt: longPrompt, mode: 'Study Mode' },
  });
  validateChat(req, res, next);
  const result = getResult();
  assert.strictEqual(result.nextCalled, false, 'Expected next() NOT to be called for oversized prompt');
  assert.strictEqual(result.statusCode, 400, 'Expected 400 status for oversized prompt');
  assert.strictEqual(
    result.jsonResponse.error,
    'Chat prompt exceeds maximum length of 4000 characters'
  );
}

// 3. Test validateObjectId with valid 24-char hex ObjectId
{
  const middleware = validateObjectId('id');
  const { req, res, next, getResult } = mockReqRes({
    params: { id: '507f1f77bcf86cd799439011' },
  });
  middleware(req, res, next);
  const result = getResult();
  assert.strictEqual(result.nextCalled, true, 'Expected next() for valid ObjectId');
}

// 4. Test validateObjectId with invalid ObjectId
{
  const middleware = validateObjectId('id');
  const { req, res, next, getResult } = mockReqRes({
    params: { id: 'invalid-id-123' },
  });
  middleware(req, res, next);
  const result = getResult();
  assert.strictEqual(result.nextCalled, false, 'Expected next() NOT to be called for invalid ObjectId');
  assert.strictEqual(result.statusCode, 400, 'Expected 400 status for invalid ObjectId');
  assert.strictEqual(result.jsonResponse.error, 'Invalid ObjectId format');
}

// 5. Test validateObjectId with no ID present
{
  const middleware = validateObjectId('chatId');
  const { req, res, next, getResult } = mockReqRes({
    body: {},
  });
  middleware(req, res, next);
  const result = getResult();
  assert.strictEqual(result.nextCalled, true, 'Expected next() when optional ID is absent');
}

console.log('All validation middleware tests passed successfully! ✅');

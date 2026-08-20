const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateChat, validateObjectId } = require('../middleware/validation');

test('validateChat rejects prompts exceeding 4000 characters', () => {
  const req = { body: { prompt: 'a'.repeat(4001), mode: 'Study Mode' } };
  let statusCode = null;
  let responseData = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(data) {
      responseData = data;
      return this;
    },
  };
  let nextCalled = false;
  const next = () => { nextCalled = true; };

  validateChat(req, res, next);

  assert.equal(statusCode, 400);
  assert.equal(responseData.error, 'Chat prompt cannot exceed 4000 characters');
  assert.equal(nextCalled, false);
});

test('validateChat permits valid prompt <= 4000 characters', () => {
  const req = { body: { prompt: 'Valid prompt within limit', mode: 'Study Mode' } };
  let nextCalled = false;
  const next = () => { nextCalled = true; };

  validateChat(req, {}, next);
  assert.equal(nextCalled, true);
});

test('validateObjectId rejects invalid ObjectId in params or body', () => {
  const req = { params: { id: 'invalid-id' } };
  let statusCode = null;
  let responseData = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(data) {
      responseData = data;
      return this;
    },
  };
  let nextCalled = false;
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId('id');
  middleware(req, res, next);

  assert.equal(statusCode, 400);
  assert.equal(responseData.error, 'Invalid id');
  assert.equal(nextCalled, false);
});

test('validateObjectId allows valid 24-character hex ObjectId', () => {
  const req = { params: { id: '507f1f77bcf86cd799439011' } };
  let nextCalled = false;
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId('id');
  middleware(req, {}, next);

  assert.equal(nextCalled, true);
});

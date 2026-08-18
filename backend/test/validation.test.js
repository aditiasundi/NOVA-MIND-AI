const test = require('node:test');
const assert = require('node:assert/strict');
const { validateChat, validateObjectId } = require('../middleware/validation');

test('validateChat rejects prompt exceeding 4000 characters', () => {
  const req = {
    body: {
      prompt: 'a'.repeat(4001),
      mode: 'Study Mode',
    },
  };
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
  const next = () => {
    nextCalled = true;
  };

  validateChat(req, res, next);

  assert.equal(statusCode, 400);
  assert.equal(responseData.error, 'Chat prompt exceeds maximum length of 4000 characters');
  assert.equal(nextCalled, false);
});

test('validateChat passes valid prompt', () => {
  const req = {
    body: {
      prompt: 'Hello AI',
      mode: 'Study Mode',
    },
  };
  let statusCode = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json() {
      return this;
    },
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  validateChat(req, res, next);

  assert.equal(statusCode, null);
  assert.equal(nextCalled, true);
});

test('validateObjectId rejects malformed ObjectId', () => {
  const middleware = validateObjectId('id', 'params');
  const req = {
    params: {
      id: 'invalid-id-123',
    },
  };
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
  const next = () => {
    nextCalled = true;
  };

  middleware(req, res, next);

  assert.equal(statusCode, 400);
  assert.equal(responseData.error, 'Invalid ID format for id');
  assert.equal(nextCalled, false);
});

test('validateObjectId passes valid ObjectId', () => {
  const middleware = validateObjectId('id', 'params');
  const req = {
    params: {
      id: '507f1f77bcf86cd799439011',
    },
  };
  let statusCode = null;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json() {
      return this;
    },
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  middleware(req, res, next);

  assert.equal(statusCode, null);
  assert.equal(nextCalled, true);
});

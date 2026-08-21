const test = require('node:test');
const assert = require('node:assert');
const { validateChat, validateObjectId } = require('../middleware/validation');

test('validateChat rejects prompt exceeding max length', () => {
  const req = {
    body: {
      prompt: 'a'.repeat(4001),
      mode: 'Study Mode',
    },
  };
  const res = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  validateChat(req, res, next);

  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.body.error, 'Chat prompt exceeds maximum allowed length');
  assert.strictEqual(nextCalled, false);
});

test('validateChat accepts prompt within length limit', () => {
  const req = {
    body: {
      prompt: 'Help me with physics',
      mode: 'Study Mode',
    },
  };
  const res = {};
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  validateChat(req, res, next);

  assert.strictEqual(nextCalled, true);
});

test('validateObjectId rejects invalid ObjectId in params', () => {
  const middleware = validateObjectId('id');
  const req = {
    params: {
      id: 'invalid-id-123',
    },
  };
  const res = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  middleware(req, res, next);

  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.body.error, 'Invalid id format');
  assert.strictEqual(nextCalled, false);
});

test('validateObjectId passes for valid ObjectId', () => {
  const middleware = validateObjectId('chatId');
  const req = {
    body: {
      chatId: '507f1f77bcf86cd799439011',
    },
  };
  const res = {};
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  middleware(req, res, next);

  assert.strictEqual(nextCalled, true);
});

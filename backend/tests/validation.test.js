const test = require('node:test');
const assert = require('node:assert');
const { validateChat } = require('../middleware/validation');

test('validateChat - calls next() for valid prompt and mode', () => {
  let nextCalled = false;
  const req = { body: { prompt: 'Hello world', mode: 'Study Mode' } };
  const res = {};
  const next = () => { nextCalled = true; };

  validateChat(req, res, next);
  assert.strictEqual(nextCalled, true);
});

test('validateChat - returns 400 if prompt is empty', () => {
  let statusCode = null;
  let responseData = null;
  const req = { body: { prompt: '   ', mode: 'Study Mode' } };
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
  const next = () => {};

  validateChat(req, res, next);
  assert.strictEqual(statusCode, 400);
  assert.deepStrictEqual(responseData, { error: 'Chat prompt cannot be empty' });
});

test('validateChat - returns 400 if prompt exceeds 4000 characters', () => {
  let statusCode = null;
  let responseData = null;
  const req = { body: { prompt: 'a'.repeat(4001), mode: 'Study Mode' } };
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
  const next = () => {};

  validateChat(req, res, next);
  assert.strictEqual(statusCode, 400);
  assert.deepStrictEqual(responseData, { error: 'Chat prompt exceeds maximum length of 4000 characters' });
});

test('validateChat - returns 400 if mode is missing', () => {
  let statusCode = null;
  let responseData = null;
  const req = { body: { prompt: 'Hello world' } };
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
  const next = () => {};

  validateChat(req, res, next);
  assert.strictEqual(statusCode, 400);
  assert.deepStrictEqual(responseData, { error: 'AI mode is required' });
});

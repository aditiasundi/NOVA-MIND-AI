const assert = require('node:assert');
const test = require('node:test');
const mongoose = require('mongoose');
const { validateObjectId } = require('../middleware/validation');

test('validateObjectId middleware - calls next when valid ObjectId is provided in params', () => {
  const validId = new mongoose.Types.ObjectId().toHexString();
  const req = { params: { id: validId }, body: {} };
  let statusCalled = false;
  let nextCalled = false;
  const res = {
    status: () => { statusCalled = true; return res; },
    json: () => res,
  };
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId(['id']);
  middleware(req, res, next);

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(statusCalled, false);
});

test('validateObjectId middleware - calls next when valid ObjectId is provided in body', () => {
  const validId = new mongoose.Types.ObjectId().toHexString();
  const req = { params: {}, body: { chatId: validId } };
  let statusCalled = false;
  let nextCalled = false;
  const res = {
    status: () => { statusCalled = true; return res; },
    json: () => res,
  };
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId(['chatId']);
  middleware(req, res, next);

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(statusCalled, false);
});

test('validateObjectId middleware - returns 400 error when invalid ObjectId is provided in params', () => {
  const req = { params: { id: 'invalid-object-id' }, body: {} };
  let statusCode = null;
  let jsonBody = null;
  let nextCalled = false;
  const res = {
    status: (code) => { statusCode = code; return res; },
    json: (data) => { jsonBody = data; return res; },
  };
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId(['id']);
  middleware(req, res, next);

  assert.strictEqual(statusCode, 400);
  assert.deepStrictEqual(jsonBody, { error: 'Invalid id' });
  assert.strictEqual(nextCalled, false);
});

test('validateObjectId middleware - returns 400 error when invalid ObjectId is provided in body', () => {
  const req = { params: {}, body: { chatId: '12345' } };
  let statusCode = null;
  let jsonBody = null;
  let nextCalled = false;
  const res = {
    status: (code) => { statusCode = code; return res; },
    json: (data) => { jsonBody = data; return res; },
  };
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId(['chatId']);
  middleware(req, res, next);

  assert.strictEqual(statusCode, 400);
  assert.deepStrictEqual(jsonBody, { error: 'Invalid chatId' });
  assert.strictEqual(nextCalled, false);
});

test('validateObjectId middleware - calls next when optional parameter is omitted', () => {
  const req = { params: {}, body: {} };
  let statusCalled = false;
  let nextCalled = false;
  const res = {
    status: () => { statusCalled = true; return res; },
    json: () => res,
  };
  const next = () => { nextCalled = true; };

  const middleware = validateObjectId(['chatId']);
  middleware(req, res, next);

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(statusCalled, false);
});

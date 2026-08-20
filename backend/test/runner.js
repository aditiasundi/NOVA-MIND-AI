const assert = require('assert');
const { validateObjectId } = require('../middleware/validation');

function runTests() {
  console.log('Running backend validation tests...');

  // Test 1: Valid ObjectId
  {
    let req = { params: { id: '507f1f77bcf86cd799439011' }, body: {} };
    let nextCalled = false;
    let res = { status: () => res, json: () => res };
    let next = () => { nextCalled = true; };

    validateObjectId('id')(req, res, next);
    assert.strictEqual(nextCalled, true, 'Valid ObjectId should call next()');
    console.log('✓ Valid ObjectId passes validation');
  }

  // Test 2: Missing optional ObjectId parameter
  {
    let req = { params: {}, body: {} };
    let nextCalled = false;
    let res = { status: () => res, json: () => res };
    let next = () => { nextCalled = true; };

    validateObjectId('id')(req, res, next);
    assert.strictEqual(nextCalled, true, 'Missing optional ObjectId should call next()');
    console.log('✓ Missing optional ObjectId parameter passes validation');
  }

  // Test 3: Invalid ObjectId
  {
    let req = { params: { id: 'invalid-id' }, body: {} };
    let nextCalled = false;
    let statusCode = null;
    let responseBody = null;
    let res = {
      status: (s) => { statusCode = s; return res; },
      json: (b) => { responseBody = b; return res; },
    };
    let next = () => { nextCalled = true; };

    validateObjectId('id')(req, res, next);
    assert.strictEqual(nextCalled, false, 'Invalid ObjectId should not call next()');
    assert.strictEqual(statusCode, 400, 'Invalid ObjectId should return 400 status');
    assert.deepStrictEqual(responseBody, { error: 'Invalid id' }, 'Should return error message');
    console.log('✓ Invalid ObjectId correctly rejected with 400 Bad Request');
  }

  // Test 4: Invalid ObjectId in body
  {
    let req = { params: {}, body: { chatId: '123' } };
    let nextCalled = false;
    let statusCode = null;
    let responseBody = null;
    let res = {
      status: (s) => { statusCode = s; return res; },
      json: (b) => { responseBody = b; return res; },
    };
    let next = () => { nextCalled = true; };

    validateObjectId('chatId')(req, res, next);
    assert.strictEqual(nextCalled, false, 'Invalid body chatId should not call next()');
    assert.strictEqual(statusCode, 400, 'Invalid body chatId should return 400 status');
    assert.deepStrictEqual(responseBody, { error: 'Invalid chatId' }, 'Should return error message');
    console.log('✓ Invalid body chatId correctly rejected with 400 Bad Request');
  }

  console.log('All backend validation tests passed successfully!');
}

runTests();

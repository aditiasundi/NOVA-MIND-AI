const assert = require('assert');
const { validateObjectId, validateRegister, validateLogin, validateChat } = require('./middleware/validation');

function mockRes() {
  const res = {};
  res.status = function (statusCode) {
    res.statusCode = statusCode;
    return res;
  };
  res.json = function (data) {
    res.jsonData = data;
    return res;
  };
  return res;
}

console.log('Running validation tests...');

// Test 1: validateObjectId with valid 24-char hex MongoDB ObjectId
{
  const req = { params: { id: '507f1f77bcf86cd799439011' } };
  const res = mockRes();
  let nextCalled = false;

  validateObjectId('id')(req, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, true, 'Next should be called for valid ObjectId');
  assert.strictEqual(res.statusCode, undefined, 'No status code set for valid ObjectId');
  console.log('✓ Valid ObjectId test passed');
}

// Test 2: validateObjectId with invalid ObjectId string
{
  const req = { params: { id: 'invalid-id-123' } };
  const res = mockRes();
  let nextCalled = false;

  validateObjectId('id')(req, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, false, 'Next should NOT be called for invalid ObjectId');
  assert.strictEqual(res.statusCode, 400, 'Status should be 400 Bad Request');
  assert.strictEqual(res.jsonData.error, 'Invalid ID format', 'Should return error message');
  console.log('✓ Invalid ObjectId test passed');
}

// Test 3: validateRegister
{
  const req = { body: { name: 'Test', email: 'test@example.com', password: 'password123' } };
  const res = mockRes();
  let nextCalled = false;

  validateRegister(req, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, true, 'Next should be called for valid registration payload');
  console.log('✓ Valid registration payload test passed');
}

// Test 4: validateLogin
{
  const req = { body: { email: 'invalid-email', password: 'password' } };
  const res = mockRes();
  let nextCalled = false;

  validateLogin(req, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, false, 'Next should NOT be called for invalid email in login');
  assert.strictEqual(res.statusCode, 400);
  console.log('✓ Invalid login payload test passed');
}

console.log('All validation tests passed successfully!');

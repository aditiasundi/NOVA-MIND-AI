const { validateRegister, validateLogin, validateChat, validateId } = require('./middleware/validation');

// Mock req, res, next to easily test Express middleware behavior
const createMockReqRes = (body = {}, params = {}) => {
  const req = { body, params };
  const res = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.jsonData = data;
      return this;
    },
    statusCode: null,
    jsonData: null,
  };
  const next = jestMockNext();
  return { req, res, next };
};

let nextCalled = false;
const jestMockNext = () => () => {
  nextCalled = true;
};

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
};

const runTests = () => {
  console.log('--- Starting Validation Security Tests ---');

  // Test 1: validateRegister with missing fields
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ name: '', email: 'test@example.com', password: 'password123' });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 1 failed: empty name should trigger 400');
    assert(res.jsonData.error === 'Name, email, and password are required', 'Test 1 wrong error message');
    assert(!nextCalled, 'Test 1 next() should not be called');
  }

  // Test 2: validateRegister invalid email
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ name: 'Jane Doe', email: 'invalidemail', password: 'password123' });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 2 failed: invalid email should trigger 400');
    assert(res.jsonData.error === 'Please enter a valid email address', 'Test 2 wrong error message');
    assert(!nextCalled, 'Test 2 next() should not be called');
  }

  // Test 3: validateRegister password too short
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ name: 'Jane Doe', email: 'jane@example.com', password: '123' });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 3 failed: short password should trigger 400');
    assert(res.jsonData.error === 'Password must be between 6 and 72 characters', 'Test 3 wrong error message');
    assert(!nextCalled, 'Test 3 next() should not be called');
  }

  // Test 4: validateRegister password too long (DoS check)
  {
    nextCalled = false;
    const longPassword = 'a'.repeat(73);
    const { req, res, next } = createMockReqRes({ name: 'Jane Doe', email: 'jane@example.com', password: longPassword });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 4 failed: overly long password should trigger 400 to prevent bcrypt DoS');
    assert(res.jsonData.error === 'Password must be between 6 and 72 characters', 'Test 4 wrong error message');
    assert(!nextCalled, 'Test 4 next() should not be called');
  }

  // Test 5: validateRegister valid registration with trim
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ name: '  Jane Doe  ', email: ' jane@example.com ', password: 'securepassword123' });
    validateRegister(req, res, next);
    assert(nextCalled, 'Test 5 failed: valid input should call next()');
    assert(req.body.name === 'Jane Doe', 'Test 5 failed: name should be trimmed');
    assert(req.body.email === 'jane@example.com', 'Test 5 failed: email should be trimmed');
  }

  // Test 6: validateRegister string limits (name, college, department)
  {
    nextCalled = false;
    const longName = 'b'.repeat(101);
    const { req, res, next } = createMockReqRes({ name: longName, email: 'jane@example.com', password: 'securepassword123' });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 6 failed: overly long name should trigger 400');
    assert(res.jsonData.error === 'Name cannot exceed 100 characters', 'Test 6 wrong error message');
    assert(!nextCalled, 'Test 6 next() should not be called');
  }

  // Test 7: validateLogin valid input
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ email: ' jane@example.com ', password: 'securepassword123' });
    validateLogin(req, res, next);
    assert(nextCalled, 'Test 7 failed: valid login should call next()');
    assert(req.body.email === 'jane@example.com', 'Test 7 failed: login email should be trimmed');
  }

  // Test 8: validateLogin long password
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ email: 'jane@example.com', password: 'a'.repeat(73) });
    validateLogin(req, res, next);
    assert(res.statusCode === 400, 'Test 8 failed: overly long password in login should trigger 400');
    assert(res.jsonData.error === 'Password cannot exceed 72 characters', 'Test 8 wrong error message');
    assert(!nextCalled, 'Test 8 next() should not be called');
  }

  // Test 9: validateChat prompt limits
  {
    nextCalled = false;
    const longPrompt = 'c'.repeat(1001);
    const { req, res, next } = createMockReqRes({ prompt: longPrompt, mode: 'Study Mode' });
    validateChat(req, res, next);
    assert(res.statusCode === 400, 'Test 9 failed: prompt > 1000 chars should trigger 400');
    assert(res.jsonData.error === 'Chat prompt cannot exceed 1000 characters', 'Test 9 wrong error message');
    assert(!nextCalled, 'Test 9 next() should not be called');
  }

  // Test 10: validateId with invalid params id
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({}, { id: 'invalid-object-id' });
    validateId(req, res, next);
    assert(res.statusCode === 400, 'Test 10 failed: invalid req.params.id should trigger 400');
    assert(res.jsonData.error === 'Invalid ID format', 'Test 10 wrong error message');
    assert(!nextCalled, 'Test 10 next() should not be called');
  }

  // Test 11: validateId with invalid body chatId
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ chatId: 'invalid-object-id' }, {});
    validateId(req, res, next);
    assert(res.statusCode === 400, 'Test 11 failed: invalid req.body.chatId should trigger 400');
    assert(res.jsonData.error === 'Invalid Chat ID format', 'Test 11 wrong error message');
    assert(!nextCalled, 'Test 11 next() should not be called');
  }

  // Test 12: validateId with valid IDs
  {
    nextCalled = false;
    // Valid 24-character hex string for ObjectId
    const validId = '507f1f77bcf86cd799439011';
    const { req, res, next } = createMockReqRes({ chatId: validId }, { id: validId });
    validateId(req, res, next);
    assert(nextCalled, 'Test 12 failed: valid ObjectId format should call next()');
  }

  // Test 13: validateRegister with non-string fields (type check test)
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ name: 12345, email: 'test@example.com', password: 'password123' });
    validateRegister(req, res, next);
    assert(res.statusCode === 400, 'Test 13 failed: non-string name should trigger 400');
    assert(res.jsonData.error === 'Invalid input types', 'Test 13 wrong error message');
    assert(!nextCalled, 'Test 13 next() should not be called');
  }

  // Test 14: validateLogin with non-string fields (type check test)
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ email: 'test@example.com', password: { secret: 'pass' } });
    validateLogin(req, res, next);
    assert(res.statusCode === 400, 'Test 14 failed: non-string password should trigger 400');
    assert(res.jsonData.error === 'Invalid input types', 'Test 14 wrong error message');
    assert(!nextCalled, 'Test 14 next() should not be called');
  }

  // Test 15: validateChat with non-string fields (type check test)
  {
    nextCalled = false;
    const { req, res, next } = createMockReqRes({ prompt: ['hello'], mode: 'Study Mode' });
    validateChat(req, res, next);
    assert(res.statusCode === 400, 'Test 15 failed: non-string prompt should trigger 400');
    assert(res.jsonData.error === 'Chat prompt cannot be empty', 'Test 15 wrong error message');
    assert(!nextCalled, 'Test 15 next() should not be called');
  }

  console.log('--- All Security Validation Tests Passed Successfully! 🎉 ---');
};

runTests();

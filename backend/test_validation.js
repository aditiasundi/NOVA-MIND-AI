const assert = require('assert');
const { validateRegister, validateLogin, validateChat, validateId } = require('./middleware/validation');

// Mock req, res, next
const createMockReqRes = (body = {}, params = {}) => {
  const req = { body, params };
  let statusSet = 400;
  let jsonResponse = null;

  const res = {
    status(code) {
      statusSet = code;
      return this;
    },
    json(obj) {
      jsonResponse = obj;
      return this;
    }
  };

  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  return {
    req,
    res,
    next,
    wasNextCalled: () => nextCalled,
    getStatus: () => statusSet,
    getJson: () => jsonResponse
  };
};

console.log('🛡️ Starting Sentinel Security Validation Tests...');

// Test 1: validateRegister - bcrypt DoS Protection, Trimming, and Limits
try {
  // Test valid registration
  const { req, res, next, wasNextCalled } = createMockReqRes({
    name: '  Test User  ',
    email: 'test@example.com',
    password: 'securepassword123',
    college: 'A'.repeat(50),
    department: 'B'.repeat(50),
    semester: 'Semester 4'
  });
  validateRegister(req, res, next);
  assert.strictEqual(wasNextCalled(), true, 'Valid registration should call next()');
  assert.strictEqual(req.body.name, 'Test User', 'Name should be trimmed');
  assert.strictEqual(req.body.college, 'A'.repeat(50), 'College should be cleaned');
  console.log('✅ validateRegister: Valid registration passes and trims inputs');
} catch (err) {
  console.error('❌ validateRegister: Valid registration failed', err.message);
  process.exit(1);
}

try {
  // Test password too long (bcrypt DoS limit of 72)
  const { req, res, next, wasNextCalled, getStatus, getJson } = createMockReqRes({
    name: 'Test User',
    email: 'test@example.com',
    password: 'A'.repeat(73)
  });
  validateRegister(req, res, next);
  assert.strictEqual(wasNextCalled(), false, 'Too long password should not call next()');
  assert.strictEqual(getStatus(), 400, 'Too long password should return 400 status');
  assert.ok(getJson().error.includes('72 characters'), 'Should return password length error');
  console.log('✅ validateRegister: Blocks passwords longer than 72 characters (Bcrypt DoS Protection)');
} catch (err) {
  console.error('❌ validateRegister: Bcrypt DoS test failed', err.message);
  process.exit(1);
}

try {
  // Test name/college/department length limit of 100
  const { req, res, next, wasNextCalled, getStatus, getJson } = createMockReqRes({
    name: 'A'.repeat(101),
    email: 'test@example.com',
    password: 'securepassword'
  });
  validateRegister(req, res, next);
  assert.strictEqual(wasNextCalled(), false, 'Over-limit name should not call next()');
  assert.strictEqual(getStatus(), 400);
  assert.ok(getJson().error.includes('Name must not exceed 100'), 'Should return name length error');
  console.log('✅ validateRegister: Blocks overly long names (> 100 chars)');
} catch (err) {
  console.error('❌ validateRegister: Name length limit test failed', err.message);
  process.exit(1);
}

// Test 2: validateLogin
try {
  // Test valid login
  const { req, res, next, wasNextCalled } = createMockReqRes({
    email: 'login@example.com',
    password: 'password123'
  });
  validateLogin(req, res, next);
  assert.strictEqual(wasNextCalled(), true);
  console.log('✅ validateLogin: Valid login passes');
} catch (err) {
  console.error('❌ validateLogin: Valid login failed', err.message);
  process.exit(1);
}

try {
  // Test too long login password
  const { req, res, next, wasNextCalled, getStatus } = createMockReqRes({
    email: 'login@example.com',
    password: 'A'.repeat(73)
  });
  validateLogin(req, res, next);
  assert.strictEqual(wasNextCalled(), false);
  assert.strictEqual(getStatus(), 400);
  console.log('✅ validateLogin: Blocks too long login passwords');
} catch (err) {
  console.error('❌ validateLogin: Too long password failed', err.message);
  process.exit(1);
}

// Test 3: validateChat
try {
  // Test valid prompt
  const { req, res, next, wasNextCalled } = createMockReqRes({
    prompt: '  Hello AI!  ',
    mode: 'Study Mode'
  });
  validateChat(req, res, next);
  assert.strictEqual(wasNextCalled(), true);
  assert.strictEqual(req.body.prompt, 'Hello AI!', 'Prompt should be trimmed');
  console.log('✅ validateChat: Valid prompt passes and is trimmed');
} catch (err) {
  console.error('❌ validateChat: Valid prompt failed', err.message);
  process.exit(1);
}

try {
  // Test prompt too long (> 1000 characters)
  const { req, res, next, wasNextCalled, getStatus, getJson } = createMockReqRes({
    prompt: 'A'.repeat(1001),
    mode: 'Study Mode'
  });
  validateChat(req, res, next);
  assert.strictEqual(wasNextCalled(), false);
  assert.strictEqual(getStatus(), 400);
  assert.ok(getJson().error.includes('1000 characters'), 'Should enforce prompt length limit');
  console.log('✅ validateChat: Blocks prompts exceeding 1000 characters');
} catch (err) {
  console.error('❌ validateChat: Too long prompt failed', err.message);
  process.exit(1);
}

// Test 4: validateId
try {
  // Valid MongoDB ObjectId (24 hex characters)
  const validId = '507f1f77bcf86cd799439011';
  const { req, res, next, wasNextCalled } = createMockReqRes({}, { id: validId });
  validateId(req, res, next);
  assert.strictEqual(wasNextCalled(), true, 'Valid ObjectId format should pass');
  console.log('✅ validateId: Valid MongoDB ObjectId format passes');
} catch (err) {
  console.error('❌ validateId: Valid ID failed', err.message);
  process.exit(1);
}

try {
  // Invalid ObjectId format (crashes Mongoose without pre-validation)
  const invalidId = '123-not-an-object-id';
  const { req, res, next, wasNextCalled, getStatus, getJson } = createMockReqRes({}, { id: invalidId });
  validateId(req, res, next);
  assert.strictEqual(wasNextCalled(), false, 'Invalid ObjectId format should be blocked');
  assert.strictEqual(getStatus(), 400, 'Invalid ObjectId should return 400 status');
  assert.ok(getJson().error.includes('Invalid ID format'), 'Should return invalid ID format error');
  console.log('✅ validateId: Invalid ObjectId format is securely blocked (Mongoose CastError Protection)');
} catch (err) {
  console.error('❌ validateId: Invalid ID failed', err.message);
  process.exit(1);
}

console.log('🛡️ All Sentinel Security Validation Tests passed successfully!');
process.exit(0);

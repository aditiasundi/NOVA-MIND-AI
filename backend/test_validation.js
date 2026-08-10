const assert = require('assert');
const { validateRegister, validateLogin, validateChat, validateId } = require('./middleware/validation');

// Mock req, res, next
function createMockRes() {
  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    }
  };
  return res;
}

function runTest(testName, fn) {
  try {
    fn();
    console.log(`✅ Passed: ${testName}`);
  } catch (err) {
    console.error(`❌ Failed: ${testName}`);
    console.error(err);
    process.exit(1);
  }
}

// 1. Test validateRegister
runTest('validateRegister - valid input with trimming', () => {
  const req = {
    body: {
      name: '  John Doe  ',
      email: ' john@example.com ',
      password: 'securepassword',
      college: '  My College  ',
      department: '  Computer Science  '
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(req.body.name, 'John Doe');
  assert.strictEqual(req.body.email, 'john@example.com');
  assert.strictEqual(req.body.college, 'My College');
  assert.strictEqual(req.body.department, 'Computer Science');
});

runTest('validateRegister - password too long (bcrypt limit)', () => {
  const req = {
    body: {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'a'.repeat(73)
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.ok(res.body.error.includes('Password must be 72 characters or less'));
});

runTest('validateRegister - fields too long (> 100 characters)', () => {
  const req = {
    body: {
      name: 'a'.repeat(101),
      email: 'john@example.com',
      password: 'securepassword'
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.ok(res.body.error.includes('Name must be 100 characters or less'));
});

// 2. Test validateLogin
runTest('validateLogin - password too long', () => {
  const req = {
    body: {
      email: 'john@example.com',
      password: 'a'.repeat(73)
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateLogin(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.ok(res.body.error.includes('Password must be 72 characters or less'));
});

// 3. Test validateChat
runTest('validateChat - prompt too long (> 1000 characters)', () => {
  const req = {
    body: {
      prompt: 'a'.repeat(1001),
      mode: 'Study Mode'
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.ok(res.body.error.includes('Prompt must be 1000 characters or less'));
});

// 4. Test validateId
runTest('validateId - valid MongoDB ObjectId', () => {
  const req = {
    params: {
      id: '507f1f77bcf86cd799439011'
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateId(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true);
});

runTest('validateId - invalid ID', () => {
  const req = {
    params: {
      id: 'invalid-id-format'
    }
  };
  const res = createMockRes();
  let nextCalled = false;
  validateId(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.body.error, 'Invalid ID format');
});

console.log('\n🎉 All security validation tests passed successfully!');

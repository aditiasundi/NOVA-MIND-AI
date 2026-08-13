const assert = require('assert');
const {
  validateRegister,
  validateLogin,
  validateChat,
  validateBookmark,
  validateIdParam
} = require('./middleware/validation');

// Helper to create mock request, response, and next
function createMockHttp() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(obj) {
      this.body = obj;
      return this;
    }
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };
  return { res, next, getNextCalled: () => nextCalled };
}

// Group 1: validateRegister
function testValidateRegister() {
  console.log('Testing validateRegister...');

  // 1. Successful validation
  {
    const req = {
      body: {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'securePassword123',
        college: 'MIT',
        department: 'CS'
      }
    };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), true, 'Should pass valid registration');
    assert.strictEqual(req.body.name, 'John Doe');
    assert.strictEqual(req.body.college, 'MIT');
  }

  // 2. Missing fields
  {
    const req = { body: { name: 'John', email: 'john@example.com' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Name, email, and password are required' });
  }

  // 3. Invalid types (NoSQL Injection attempt)
  {
    const req = { body: { name: 'John', email: { '$ne': null }, password: 'password' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Invalid input types' });
  }

  // 4. Invalid email format
  {
    const req = { body: { name: 'John', email: 'notanemail', password: 'password' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Please enter a valid email address' });
  }

  // 5. Short password
  {
    const req = { body: { name: 'John', email: 'john@example.com', password: '123' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Password must be between 6 and 72 characters' });
  }

  // 6. Long password (Bcrypt DoS prevention)
  {
    const req = { body: { name: 'John', email: 'john@example.com', password: 'a'.repeat(73) } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Password must be between 6 and 72 characters' });
  }

  // 7. Long fields
  {
    const req = { body: { name: 'a'.repeat(101), email: 'john@example.com', password: 'password' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateRegister(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Name must not exceed 100 characters' });
  }
}

// Group 2: validateLogin
function testValidateLogin() {
  console.log('Testing validateLogin...');

  // 1. Successful validation
  {
    const req = { body: { email: 'john@example.com', password: 'password123' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateLogin(req, res, next);
    assert.strictEqual(getNextCalled(), true);
  }

  // 2. Missing fields
  {
    const req = { body: { email: 'john@example.com' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateLogin(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
  }

  // 3. Bcrypt DoS protection (long password)
  {
    const req = { body: { email: 'john@example.com', password: 'a'.repeat(74) } };
    const { res, next, getNextCalled } = createMockHttp();
    validateLogin(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Invalid credentials' });
  }
}

// Group 3: validateChat
function testValidateChat() {
  console.log('Testing validateChat...');

  // 1. Successful validation
  {
    const req = { body: { prompt: 'Hello world', mode: 'Study Mode' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateChat(req, res, next);
    assert.strictEqual(getNextCalled(), true);
  }

  // 2. Empty prompt
  {
    const req = { body: { prompt: '   ', mode: 'Study Mode' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateChat(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Chat prompt cannot be empty' });
  }

  // 4. Prompt too long
  {
    const req = { body: { prompt: 'a'.repeat(1001), mode: 'Study Mode' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateChat(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Prompt must not exceed 1000 characters' });
  }

  // 5. Invalid chatId format
  {
    const req = { body: { prompt: 'Valid prompt', mode: 'Study Mode', chatId: '123' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateChat(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Invalid chat ID' });
  }

  // 6. Valid chatId format
  {
    const req = { body: { prompt: 'Valid prompt', mode: 'Study Mode', chatId: '507f1f77bcf86cd799439011' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateChat(req, res, next);
    assert.strictEqual(getNextCalled(), true);
  }
}

// Group 4: validateBookmark
function testValidateBookmark() {
  console.log('Testing validateBookmark...');

  // 1. Successful validation
  {
    const req = { body: { chatId: '507f1f77bcf86cd799439011', content: 'Important concept' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateBookmark(req, res, next);
    assert.strictEqual(getNextCalled(), true);
  }

  // 2. Invalid chatId format
  {
    const req = { body: { chatId: '12345', content: 'Important concept' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateBookmark(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Invalid chat ID' });
  }

  // 3. Missing content
  {
    const req = { body: { chatId: '507f1f77bcf86cd799439011' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateBookmark(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Chat ID and content are required' });
  }
}

// Group 5: validateIdParam
function testValidateIdParam() {
  console.log('Testing validateIdParam...');

  // 1. Successful validation
  {
    const req = { params: { id: '507f1f77bcf86cd799439011' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateIdParam(req, res, next);
    assert.strictEqual(getNextCalled(), true);
  }

  // 2. Invalid ID format
  {
    const req = { params: { id: 'invalid-id' } };
    const { res, next, getNextCalled } = createMockHttp();
    validateIdParam(req, res, next);
    assert.strictEqual(getNextCalled(), false);
    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, { error: 'Invalid ID format' });
  }
}

// Run all test groups
try {
  testValidateRegister();
  testValidateLogin();
  testValidateChat();
  testValidateBookmark();
  testValidateIdParam();
  console.log('\nAll validation tests passed successfully!');
} catch (err) {
  console.error('\nTest failed:', err.message);
  process.exit(1);
}

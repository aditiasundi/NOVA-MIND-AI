const assert = require('assert');
const { validateRegister, validateLogin, validateChat } = require('./middleware/validation');

function mockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
  return res;
}

// 1. Test validateRegister - Password length > 72 (bcrypt DoS protection)
{
  const req = {
    body: {
      name: 'Test User',
      email: 'test@example.com',
      password: 'a'.repeat(73),
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Should not proceed with password > 72 chars');
  assert.strictEqual(res.statusCode, 400);
  assert.ok(res.body.error.includes('between 6 and 72 characters'));
}

// 2. Test validateRegister - Name length > 100
{
  const req = {
    body: {
      name: 'A'.repeat(101),
      email: 'test@example.com',
      password: 'validpassword',
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Should not proceed with name > 100 chars');
  assert.strictEqual(res.statusCode, 400);
}

// 3. Test validateRegister - Valid input
{
  const req = {
    body: {
      name: 'Valid User',
      email: 'user@example.com',
      password: 'securepassword123',
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateRegister(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true, 'Should proceed with valid register payload');
}

// 4. Test validateLogin - Password length > 72
{
  const req = {
    body: {
      email: 'user@example.com',
      password: 'p'.repeat(73),
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateLogin(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Should block login password > 72 chars');
  assert.strictEqual(res.statusCode, 400);
}

// 5. Test validateChat - Prompt length > 2000
{
  const req = {
    body: {
      prompt: 'c'.repeat(2001),
      mode: 'Study Mode',
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, false, 'Should block chat prompt > 2000 chars');
  assert.strictEqual(res.statusCode, 400);
}

// 6. Test validateChat - Valid prompt
{
  const req = {
    body: {
      prompt: 'Hello AI!',
      mode: 'Study Mode',
    },
  };
  const res = mockRes();
  let nextCalled = false;
  validateChat(req, res, () => { nextCalled = true; });

  assert.strictEqual(nextCalled, true, 'Should allow valid prompt');
}

console.log('✅ All validation unit tests passed successfully!');

// login.test.js

const login = require('./login');

describe('login function', () => {
  it('should return true for valid username and password', () => {
    // Test input
    const username = 'admin';
    const password = 'admin123';
    
    // Expected output
    const expected = true;
    
    // Call the login function
    const result = login(username, password);
    
    // Assert the result
    expect(result).toEqual(expected);
  });

  it('should return false for invalid username and password', () => {
    // Test input
    const username = 'invaliduser';
    const password = 'wrongpassword';
    
    // Expected output
    const expected = false;
    
    // Call the login function
    const result = login(username, password);
    
    // Assert the result
    expect(result).toEqual(expected);
  });
});

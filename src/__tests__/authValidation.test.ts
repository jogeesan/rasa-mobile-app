import { describe, expect, it } from '@jest/globals';
import { loginSchema, registrationSchema } from '../features/auth/authValidation';

describe('authentication validation', () => {
  it('accepts a non-empty username and password', () => {
    expect(loginSchema.safeParse({ username: 'emilys', password: 'password123' }).success).toBe(true);
  });

  it('rejects a malformed email and short password at registration', () => {
    const result = registrationSchema.safeParse({
      firstName: 'Rasa',
      lastName: 'Cook',
      username: 'cook',
      email: 'not-an-email',
      password: '123',
    });

    expect(result.success).toBe(false);
  });
});

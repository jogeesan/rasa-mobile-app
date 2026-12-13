import { AuthResponse, LoginCredentials, RegisterValues } from './authTypes';

const AUTH_BASE_URL = 'https://dummyjson.com';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const response = await fetch(`${AUTH_BASE_URL}/user/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: credentials.username.trim(),
      password: credentials.password,
      expiresInMins: 60,
    }),
  });

  const payload = (await response.json()) as AuthResponse & { message?: string };
  if (!response.ok) {
    throw new Error(payload.message ?? 'Unable to sign in. Check your details and try again.');
  }

  return payload;
}

export async function register(values: RegisterValues): Promise<void> {
  const response = await fetch(`${AUTH_BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      username: values.username.trim(),
      email: values.email.trim(),
      password: values.password,
    }),
  });

  const payload = (await response.json()) as { message?: string };
  if (!response.ok) {
    throw new Error(payload.message ?? 'Unable to create the account. Please try again.');
  }
}

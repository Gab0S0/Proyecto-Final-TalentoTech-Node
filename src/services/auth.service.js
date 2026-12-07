export function validateCredentials(email, password) {
  if (email !== 'admin@gmail.com' || password !== '123456') {
    return null;
  }

  return { id: 1, email };
}

import { validateCredentials } from '../services/auth.service.js';
import { generateToken } from '../utils/token.js';

export function login(req, res) {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ message: 'El email y la contraseña son necesarios' });
  }

  const user = validateCredentials(email, password);
  if (!user) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  try {
    const token = generateToken(user);
    return res.status(200).json({ token, user });
  } catch {
    return res.status(500).json({ message: 'No se pudo generar el token' });
  }
}

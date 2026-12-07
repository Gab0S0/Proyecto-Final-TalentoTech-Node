import jwt from 'jsonwebtoken';

export function generateToken({ id, email }) {
  return jwt.sign({ id, email }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

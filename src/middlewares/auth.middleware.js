import jwt from 'jsonwebtoken';

export function authenticateToken(req, res, next) {
  const authorization = req.get('Authorization');
  const bearer = authorization?.match(/^Bearer +(\S+)$/i);
  if (!bearer) {
    return res.status(401).json({ message: 'Se requiere un token en el formato Bearer' });
  }

  const [, token] = bearer;
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(403).json({ message: 'Token inválido o vencido' });
  }

  return next();
}

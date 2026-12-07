import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import authRoutes from './src/routes/auth.routes.js';

dotenv.config();

const { default: productsRoutes } = await import('./src/routes/products.routes.js');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use('/auth', authRoutes);
app.use('/api', productsRoutes);

app.use((_req, res) => {
  res.sendStatus(404);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

import express from 'express';
import cors from 'cors';
import cookieSession from 'cookie-session';
import { router } from './routes';

const app = express();
const port = 8000;

app.use(cors({
  origin: '*',
  allowedHeaders: ['Content-Type', 'Access', 'X-Requested-With'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(cookieSession({
  name: 'session',
  keys: ['key1', 'key2'],
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
}));

app.use(express.json());
app.use(router);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

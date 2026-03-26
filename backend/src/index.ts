import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';
import { MockAIAdapter } from '../../ai-adapters/mock';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const JWT_SECRET = 'dev_secret';
const users = [{ username: 'user', password: 'pass' }];
let messages: { id: string; user: string; text: string; timestamp: number }[] = [];

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'No token' });
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET) as { username: string };
    (req as any).user = payload.username;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

app.get('/api/messages/history', authMiddleware, (req, res) => {
  res.json(messages);
});

app.post('/api/messages/send', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const text = req.body.text;
  const msg = { id: String(Date.now()), user, text, timestamp: Date.now() };
  messages.push(msg);
  res.json(msg);
});

app.post('/api/ai/suggest', authMiddleware, (req, res) => {
  const { text } = req.body;
  const ai = new MockAIAdapter();
  res.json({ suggestions: ai.suggest(text) });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});

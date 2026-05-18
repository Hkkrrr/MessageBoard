const express = require('express');
const app = express();
const port = 3000;
process.env.PORT || 3000;

app.use(express.json());

let messages = [];
let nextId = 1;

app.get('/api/messages', (req, res) => {
  const sorted = [...messages].reverse();
  res.json(sorted);
});

app.post('/api/messages', (req, res) => {
  const { nickname, content } = req.body;

  if (!nickname || !content) {
    return res.status(400).json({ error: 'nickname and content are required' });
  }

  const newMessage = {
    id: nextId++,
    nickname,
    content,
    time: new Date().toISOString()
  };

  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
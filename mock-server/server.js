const express = require('express');
const Joi = require('joi');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

let posts = { 1: { id: 1, title: 'Existing', body: 'Existing body', userId: 1 } };

const postSchema = Joi.object({
  title: Joi.string().required(),
  body: Joi.string().required(),
  userId: Joi.number().required()
});

app.get('/users', (req, res) => {
  res.json([{ id: 1, name: 'Test User' }]);
});

app.get('/users/1', (req, res) => {
  res.json({ id: 1, name: 'Test User' });
});

app.post('/posts', (req, res) => {
  const { error, value } = postSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });
  const id = Object.keys(posts).length + 1;
  posts[id] = { id, ...value };
  res.status(201).json(posts[id]);
});

app.put('/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!posts[id]) return res.status(404).json({ error: 'Post not found' });
  const { error, value } = postSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });
  posts[id] = { id, ...value };
  res.json(posts[id]);
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Validation mock listening on', port));

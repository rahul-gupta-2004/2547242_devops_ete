const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL || 'mongodb://mongo:27017/q3db';

let db;

async function connectMongo() {
  try {
    const client = new MongoClient(mongoUrl);
    await client.connect();
    db = client.db();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection pending:', err.message);
  }
}

app.get('/', (req, res) => {
  res.status(200).json({
    service: 'node-mongo-q3',
    status: 'running',
    dbConnected: Boolean(db)
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/items', async (req, res) => {
  if (!db) {
    return res.status(503).json({ error: 'Database not connected' });
  }
  const items = await db.collection('items').find({}).toArray();
  return res.json(items);
});

app.post('/items', async (req, res) => {
  if (!db) {
    return res.status(503).json({ error: 'Database not connected' });
  }
  const result = await db.collection('items').insertOne({
    name: req.body.name || 'sample-item',
    createdAt: new Date()
  });
  return res.status(201).json({ insertedId: result.insertedId });
});

if (require.main === module) {
  connectMongo().finally(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`Server listening on port ${port}`);
    });
  });
}

module.exports = app;

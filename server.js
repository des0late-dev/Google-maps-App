const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://aryan6074:iH3u2zPozWacrHyI@cluster0.lqjk2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;
client.connect().then(() => {
  db = client.db("testdb"); 
  console.log("Connected to MongoDB");
});

app.post('/send-number', async (req, res) => {
  try {
    console.log(req.body)
    const { value } = req.body;

    if (!req.body) {
      return res.status(400).json({ error: 'Value must be a number' });
    }

    const result = await db.collection("numbers").insertOne({ value, createdAt: new Date() });
    res.json({ success: true, id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to insert number' });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on ponrt ${PORT}`));

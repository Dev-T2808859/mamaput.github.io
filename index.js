require("dotenv").config();
console.log("MONGO_URI:", process.env.MONGO_URI);
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const port = 3000;

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function startServer() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    // Example: get a reference to a database
    const db = client.db("mama-put"); // replace with your DB name

    // Example route using MongoDB
    app.get('/foods', async (req, res) => {
      const foods = await db.collection('foods').find().toArray();
      res.json(foods);
    });

    app.listen(port, () => {
      console.log(`Mama-put server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

startServer();
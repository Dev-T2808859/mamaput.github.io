const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://devtoyin:<Tem2808859>@cluster0.kgtadsk.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function connectToDatabase() {
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas!");
    return client.db(); // return the database instance
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}

module.exports = connectToDatabase;
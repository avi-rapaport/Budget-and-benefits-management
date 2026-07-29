import { MongoClient } from "mongodb";
import "dotenv/config";

let client, db;

export async function connectToMongo() {
  if (!db) {
    try {
      client = new MongoClient(process.env.MONGO_URI);
      await client.connect();
      db = client.db(process.env.MONGODB_NAME);
      console.log("Client connecting to mongo...");
    } catch (error) {
      console.error(error.message);
    }
  }
  return db;
}

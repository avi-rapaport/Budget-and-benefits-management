import { MongoClient } from "mongodb";

let client, db;

export async function connectToMongo() {
  if (!db) {
    try {
      client = new MongoClient();
      await client.connect();
      db = client.db(process.env.MONGO_DB_NAME);
      console.log("Client connecting to mongo...");
    } catch (error) {
      console.error(error.message);
    }
  }
  return db;
}

import { Collection } from "mongodb";
import { connectToMongo } from "../db/mongo.db.js";

async function getCollection() {
  const db = await connectToMongo();
  /** @type {Collection} */
  const collection = db.collection("benefits");
  return collection;
}

async function saveBenefit(data) {
  const collection = await getCollection();
  const result = await collection.insertOne(data);
  return result.insertedId.toString();
}

async function findBenefitBySoldierId(soldierId) {
  const collection = await getCollection();
  const result = await collection.findOne({
    soldierId,
  });

  return result;
}

async function updateBenefit(soldierId, newData) {
  const collection = await getCollection();
  await collection.updateOne({ soldierId }, { $set: newData });
}

export const benefitsRepo = {
  saveBenefit,
  findBenefitBySoldierId,
  updateBenefit,
};

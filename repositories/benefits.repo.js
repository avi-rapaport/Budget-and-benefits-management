import { Collection, ObjectId } from "mongodb";
import { connectToMongo } from "../db/mongo.db.js";

const db = await connectToMongo();

/** @type {Collection} */
const collection = db.collection("benefits");

async function saveBenefit(data) {
  const result = await collection.insertOne(data);
  return result.insertedId.toString();
}

async function findBenefitBYsoldierId(soldierId) {
  const result = await collection.findOne({
    soldierId,
  });

  return result;
}

async function updateBenefit(soldierId, newData) {
  await collection.updateOne({ soldierId }, { $set: { newData } });
}

export const benefitsRepo = {
  saveBenefit,
  findBenefitBYsoldierId,
  updateBenefit,
};

import clientPromise from "../lib/mongodb";
import bcrypt from "bcryptjs";

const DB_NAME = "nextjs_auth_demo";
const COLLECTION = "users";

export async function getUsersCollection() {
  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const col = db.collection(COLLECTION);
  await col.createIndex({ email: 1 }, { unique: true });
  return col;
}

export async function createUser(email, password) {
  const col = await getUsersCollection();
  const passwordHash = await bcrypt.hash(password, 10);
  const doc = { email: email.toLowerCase(), passwordHash, createdAt: new Date() };
  const result = await col.insertOne(doc);
  return { id: result.insertedId, email: doc.email };
}

export async function findUserByEmail(email) {
  const col = await getUsersCollection();
  return col.findOne({ email: email.toLowerCase() });
}

import { MongoClient, type Db } from "mongodb";

// One shared MongoDB connection for the whole app.
// In development Next.js reloads files often, so we keep the client on
// `globalThis` to avoid opening a new connection on every change.

export const hasMongo = Boolean(process.env.MONGODB_URI);

// `||` (not `??`) so an empty "MONGODB_URI=" line in .env.local also falls back.
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/kantoi";

const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

const client = globalForMongo.mongoClient ?? new MongoClient(uri, { serverSelectionTimeoutMS: 6000 });

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
}

export function getDb(): Db {
  // The database name comes from MONGODB_DB (default "kantoi").
  return client.db(process.env.MONGODB_DB ?? "kantoi");
}

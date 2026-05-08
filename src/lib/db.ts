// lib/db.ts or utils/db.ts
import mongoose from 'mongoose';

const MONGO_URL = process.env.MONGO_URL!;
if (!MONGO_URL) throw new Error("Please define MONGO_URL in your .env.local");

declare global {
  // eslint-disable-next-line no-var
  var mongoose: { conn: any, promise: any } | undefined;
}

let cached = global.mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URL, {
      bufferCommands: false, // prevent timeout from command buffering
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

if (process.env.NODE_ENV !== 'production') {
  global.mongoose = cached;
}

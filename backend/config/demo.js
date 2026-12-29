import { MongoMemoryServer } from "mongodb-memory-server-core";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

export async function startDemo() {
  const db = await MongoMemoryServer.create({
    binary: {
      systemBinary: fileURLToPath(new URL("../.demo/mongod", import.meta.url)),
      version: "7.0.14",
    },
    instance: {
      ip: "127.0.0.1",
      args: [
        "--nounixsocket",
        "--wiredTigerCacheSizeGB",
        "0.25",
        "--setParameter",
        "diagnosticDataCollectionEnabled=false",
      ],
    },
  });
  await mongoose.connect(db.getUri(), { dbName: "CampusLostFoundDB" });
}

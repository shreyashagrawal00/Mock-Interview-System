require("dotenv").config();
const mongoose = require("mongoose");

function getUri() {
  return (
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    process.env.MONGODB_URL ||
    process.env.DATABASE_URL
  );
}

async function connect() {
  const uri = getUri();
  if (!uri) {
    throw new Error(
      "MongoDB URI .env me nahi mila. MONGODB_URI (ya MONGO_URI) set karo."
    );
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  return mongoose.connection;
}

module.exports = { connect, mongoose };

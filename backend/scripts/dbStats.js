const { connect, mongoose } = require("./connect");

(async () => {
  try {
    const conn = await connect();
    console.log("Database:", conn.name);

    const collections = await conn.db.listCollections().toArray();
    if (collections.length === 0) {
      console.log("Abhi koi collection nahi hai.");
    }

    for (const c of collections) {
      const count = await conn.db.collection(c.name).countDocuments();
      console.log(`- ${c.name}: ${count} documents`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
})();

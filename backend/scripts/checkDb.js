const { connect } = require("./connect");

(async () => {
  try {
    const conn = await connect();
    console.log("MongoDB connected:", conn.name);
    process.exit(0);
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
})();

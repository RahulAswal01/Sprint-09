const mongoose = require("mongoose");

const mongooseConnection = async () => {
  try {
    const dbUrl =
      process.env.MONGOOSEURL && process.env.NODE_ENV == "production"
        ? process.env.MONGOOSEURL
        : "mongodb://127.0.0.1:27017/sprint-09";
    await mongoose.connect(dbUrl);
    console.log("db connected successfully");
  } catch (error) {
    console.log("error in connection db");
    console.log(error);
    process.exit(1);
  }
};

module.exports = mongooseConnection;

const mongoose = require("mongoose");


const mongoURI = process.env.MONGODB_URI;

async function connectMongoDb() {
  await mongoose.connect(mongoURI);
}

module.exports = connectMongoDb;
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

module.exports = connectDB;

//mongoose is a ODM

// mongoose.connect(uri, options) -- it is a async function that returns a promise. It is used to connect to the MongoDB database. The uri is the connection string that contains the information about the database, such as the username, password, and host. The options are the configuration options for the connection, such as useNewUrlParser and useUnifiedTopology. If the connection is successful, it will log "Connected to MongoDB". If there is an error, it will log the error and exit the process with a status code of 1.

const mongoose = require("mongoose");

const mongoConnect = async (url) => {
  return mongoose
    .connect(url)
    .then(() => {
      console.log("MongoDB connected successfully");
    })
    .catch((err) => console.log("MongoDB connection error: ", err));
};


module.exports = mongoConnect;
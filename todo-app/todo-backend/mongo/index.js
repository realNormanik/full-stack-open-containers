const mongoose = require("mongoose");
const Todo = require("./models/Todo");
const { MONGO_URL, MONGO_NAME } = require("../util/config");

if (MONGO_URL && !mongoose.connection.readyState) {
  mongoose.connect(MONGO_URL, { dbName: MONGO_NAME });
};

module.exports = {
  Todo
};

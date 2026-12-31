const mongoose = require("mongoose");
const Todo = require("./mongo/models/Todo");
const { MONGO_URL, MONGO_NAME } = require("./util/config");

const todos = [
  { text: "Add Redis statistics", done: true },
  { text: "Learn about containers", done: false },
  { text: "Connect the backend to MongoDB Atlas", done: true },
  { text: "Deploy the application", done: false },
  { text: "Write code", done: true }
];

const seed = async () => {
  if (!MONGO_URL || !MONGO_NAME) {
    throw new Error("MONGO_URL and MONGO_NAME must be set");
  };

  await mongoose.connect(MONGO_URL, { dbName: MONGO_NAME });

  // Removes all existing todos, so the command can be run repeatedly
  await Todo.deleteMany({});
  const inserted = await Todo.insertMany(todos);

  console.log(`Seeded ${inserted.length} todos into ${MONGO_NAME}`);
};

seed()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
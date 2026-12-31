const express = require("express");
const router = express.Router();

const configs = require("../util/config");
const redis = require("../redis");

let visits = 0;

/* GET index data. */
router.get("/", async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});

/* GET usage statistics. */
router.get("/statistics", async (_, res) => {
  const count = Number(await redis.get("added_todos")) || 0;

  res.send({ added_todos: count });
});

module.exports = router;

const MONGO_URL = process.env.MONGO_URL || undefined;
const MONGO_NAME = process.env.MONGO_NAME || undefined;
const REDIS_URL = process.env.REDIS_URL || undefined;

module.exports = {
  MONGO_URL,
  MONGO_NAME,
  REDIS_URL
};

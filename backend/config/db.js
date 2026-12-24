const mongoose = require('mongoose');

const DB_NAME = 'CampusComplaintDB';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables');
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: DB_NAME,
  });

  console.log(
    `MongoDB connected: ${conn.connection.host} (Database: ${conn.connection.name})`
  );

  return conn;
};

module.exports = connectDB;

// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGO_URI);
//     console.log(`MongoDB connected: ${conn.connection.host}`);
//   } catch (err) {
//     console.error(`MongoDB connection error: ${err.message}`);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;


const mongoose = require('mongoose');

const connectDB = async () => {
  const maskedUri = (process.env.MONGO_URI || '').replace(/:([^:@]+)@/, ':****@');
  console.log(`Connecting to: ${maskedUri}`);

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('--- FULL MongoDB connection error (for diagnosis) ---');
    console.error(err);
    console.error('------------------------------------------------------');
    process.exit(1);
  }
};

module.exports = connectDB;
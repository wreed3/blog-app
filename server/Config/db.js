const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection string
// This reads from the .env file which should NEVER be committed to git
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blog_db';

// Connection options
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

// Connect to MongoDB
const connectDB = async () => {
  try {
    // Check if MONGODB_URI is loaded
    if (!process.env.MONGODB_URI) {
      console.warn('⚠️  Warning: MONGODB_URI not found in environment variables');
      console.warn('⚠️  Using default: mongodb://localhost:27017/blog_db');
      console.warn('⚠️  Create a .env file in the server directory with your MongoDB URI');
    }

    await mongoose.connect(MONGODB_URI, options);
    console.log('✓ MongoDB connected successfully');
    console.log(`✓ Database: ${mongoose.connection.name}`);
    console.log(`✓ Host: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    console.error('\nTroubleshooting steps:');
    console.error('1. Make sure MongoDB is running (if using local)');
    console.error('2. Check your .env file exists in the server directory');
    console.error('3. Verify MONGODB_URI is correctly formatted');
    console.error('4. For Atlas: check IP whitelist and credentials\n');
    // Exit process with failure
    process.exit(1);
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected from MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose connection closed through app termination');
  process.exit(0);
});

module.exports = connectDB;
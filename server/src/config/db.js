import mongoose from 'mongoose';

export const connectDB = () => {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ciphershield', {
    serverSelectionTimeoutMS: 10000,
  }).then(() => {
    console.log(`✅ MongoDB Connected successfully!`);
  }).catch((error) => {
    console.warn(`⚠️  MongoDB connection failed: ${error.message}`);
    console.warn('   Retrying MongoDB connection in 5 seconds...');
    setTimeout(connectDB, 5000);
  });
};

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to the database.');
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected from the database.');
});

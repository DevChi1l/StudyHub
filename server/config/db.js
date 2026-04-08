const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://localhost:27017/student_dashboard', {
      // Mongoose 7+ doesn't need useNewUrlParser / useUnifiedTopology
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn('⚠️  MongoDB not available – using in-memory storage.');
    console.warn(`   Reason: ${error.message}`);
    return false;
  }
};

module.exports = connectDB;

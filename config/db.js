const mongoose = require('mongoose');
const MONGODB_URI = process.env.MONGODB_URI ;

async function connectDB(uri = MONGODB_URI) {
    try {
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
}

module.exports = { connectDB };

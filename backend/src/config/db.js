const mongoose = require('mongoose');
const Alert = require('../models/Alert');

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/trustflow';

  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI not set. Falling back to localhost MongoDB at mongodb://127.0.0.1:27017/trustflow');
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });

    const alertIndexes = await mongoose.connection.db.collection(Alert.collection.collectionName).indexes();
    const obsoleteAlertIdIndex = alertIndexes.find(
      (index) => index.key?.alertId === 1 && index.unique && !Alert.schema.path('alertId')
    );
    if (obsoleteAlertIdIndex) {
      await Alert.collection.dropIndex(obsoleteAlertIdIndex.name);
      console.log(`Removed obsolete alert index "${obsoleteAlertIdIndex.name}".`);
    }

    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
};

module.exports = connectDB;

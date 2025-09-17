'use strict';

const mongoose = require('mongoose');
const { logger } = require('../utils/logger');

let isConnected = false;

async function connectToDatabase() {
	if (isConnected) return mongoose.connection;
	const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/adaptive_care';
	mongoose.set('strictQuery', true);
	try {
		await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
		isConnected = true;
		logger.info('Connected to MongoDB');
		return mongoose.connection;
	} catch (err) {
		logger.error('MongoDB connection error', { message: err.message });
		throw err;
	}
}

module.exports = { connectToDatabase };

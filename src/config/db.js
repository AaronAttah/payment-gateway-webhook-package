const mongoose = require('mongoose');
const config = require('./env');

async function connectToDatabase() {
	if (mongoose.connection.readyState === 1) return;
	mongoose.set('strictQuery', true);
	await mongoose.connect(config.mongoUri, {
		serverSelectionTimeoutMS: 5000,
	});
	console.log('Connected to MongoDB');
}

module.exports = { connectToDatabase };



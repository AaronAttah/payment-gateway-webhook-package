const dotenv = require('dotenv');

dotenv.config();

const config = {
	nodeEnv: process.env.NODE_ENV || 'development',
	port: Number(process.env.PORT || 5000),
	mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/webhook_tester',
	publicBaseUrl: process.env.PUBLIC_BASE_URL || 'http://localhost:5000',
};

module.exports = config;



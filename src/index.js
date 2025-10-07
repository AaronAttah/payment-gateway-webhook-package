require('dotenv').config();
const http = require('http');
const { connectToDatabase } = require('./config/db');
const createApp = require('./app');

const PORT = process.env.PORT || 5001;

async function start() {
	await connectToDatabase();
	const app = createApp();
	const server = http.createServer(app);
	server.listen(PORT, () => {
		console.log(`Server running on http://localhost:${PORT}`);
	});
}

start().catch((err) => {
	console.error('Failed to start server', err);
	process.exit(1);
});



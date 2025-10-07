const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const { apiRateLimiter, hookRateLimiter } = require('./middlewares/rateLimiter');
const errorHandler = require('./middlewares/errorHandler');

const webhookRoutes = require('./routes/webhook.routes');
const hookRoutes = require('./routes/hook.routes');
const healthRoutes = require('./routes/health.routes');

function createApp() {
	const app = express();

	app.use(helmet());
	app.use(cors());
	app.use(express.json({ limit: '1mb' }));
	app.use(express.urlencoded({ extended: true }));
	app.use(morgan('dev'));

	// Rate limiting
	app.use('/api/webhook', apiRateLimiter);
	app.use('/hook', hookRateLimiter);


	// Routes
	app.use('/api', webhookRoutes);
	app.use('/api', healthRoutes);
	app.use('/', hookRoutes); // expose /hook/:webhookId without /api

	// Fallback
	app.use((req, res) => {
		return res.status(404).json({ success: false, message: 'Route not found' });
	});

	// Error handler
	app.use(errorHandler);

	return app;
}

module.exports = createApp;



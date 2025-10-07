const rateLimit = require('express-rate-limit');

const apiRateLimiter = rateLimit({
	windowMs: 60 * 1000,
	max: 10,
	standardHeaders: true,
	legacyHeaders: false,
	message: {
		success: false,
		message: 'Too many requests, please try again later.',
	},
});

const hookRateLimiter = rateLimit({
	windowMs: 60 * 1000,
	max: 30,
	standardHeaders: true,
	legacyHeaders: false,
	message: {
		success: false,
		message: 'Too many webhook hits, please slow down.',
	},
});

module.exports = { apiRateLimiter, hookRateLimiter };



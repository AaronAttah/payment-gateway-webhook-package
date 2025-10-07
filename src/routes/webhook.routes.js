const express = require('express');
const router = express.Router();

const {
	createWebhook,
	receiveHook,
	getEvents,
	deleteWebhook,
} = require('../controllers/webhook.controller');

// API routes
router.post('/webhook/create', createWebhook);
router.get('/webhook/:webhookId/events', getEvents);
router.delete('/webhook/:webhookId', deleteWebhook);

module.exports = router;



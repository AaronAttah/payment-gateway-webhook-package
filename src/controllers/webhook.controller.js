const Webhook = require('../models/Webhook.model');
const Event = require('../models/Event.model');
const { generateWebhookId } = require('../utils/generateWebhookId');
const config = require('../config/env');

async function createWebhook(req, res, next) {
	try {
		const { userId } = req.body;
		if (!userId) {
			return res.status(400).json({ success: false, message: 'userId is required' });
		}

		const webhookId = generateWebhookId();
		const webhookUrl = `${config.publicBaseUrl}/hook/${webhookId}`;
		const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

		const created = await Webhook.create({ webhookId, userId, webhookUrl, expiresAt });
		return res.status(201).json({
			success: true,
			data: { webhookId: created.webhookId, webhookUrl: created.webhookUrl, expiresAt: created.expiresAt },
			message: 'Webhook session created',
		});
	} catch (err) {
		next(err);
	}
}

async function receiveHook(req, res, next) {
	try {
		const { webhookId } = req.params;
		const webhook = await Webhook.findOne({ webhookId });
		if (!webhook) {
			return res.status(404).json({ success: false, message: 'Invalid webhook' });
		}
		if (webhook.expiresAt.getTime() < Date.now()) {
			return res.status(410).json({ success: false, message: 'Webhook expired' });
		}

		await Event.create({ webhookId, payload: req.body, headers: req.headers, receivedAt: new Date() });
		return res.status(200).json({ success: true, message: 'Event received' });
	} catch (err) {
		next(err);
	}
}

async function getEvents(req, res, next) {
	try {
		const { webhookId } = req.params;
		const webhook = await Webhook.findOne({ webhookId });
		if (!webhook) {
			return res.status(404).json({ success: false, message: 'Invalid webhook' });
		}

		const events = await Event.find({ webhookId }).sort({ createdAt: -1 });
		if(events.length === 0) {
			return res.status(202).json({ success: true, message: 'No events found' });
		}
		return res.json({ success: true, data: events, message: 'Events retrieved' });
	} catch (err) {
		next(err);
	}
}

async function deleteWebhook(req, res, next) {
	try {
		const { webhookId } = req.params;
		const deleted = await Webhook.findOneAndDelete({ webhookId });
		await Event.deleteMany({ webhookId });
		if (!deleted) {
			return res.status(404).json({ success: false, message: 'Webhook not found' });
		}
		return res.json({ success: true, message: 'Webhook deleted' });
	} catch (err) {
		next(err);
	}
}

module.exports = { createWebhook, receiveHook, getEvents, deleteWebhook };



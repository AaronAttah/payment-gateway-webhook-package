const mongoose = require('mongoose');

const WebhookSchema = new mongoose.Schema(
	{
		webhookId: { type: String, required: true, index: true, unique: true },
		userId: { type: String, required: true, index: true },
		webhookUrl: { type: String, required: true },
		expiresAt: { type: Date, required: true, index: true },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Webhook', WebhookSchema);



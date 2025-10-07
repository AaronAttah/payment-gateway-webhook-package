const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
	{
		webhookId: { type: String, required: true, index: true },
		payload: { type: Object, required: true },
		headers: { type: Object, required: true },
		receivedAt: { type: Date, required: true, default: () => new Date() },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Event', EventSchema);



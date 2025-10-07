const express = require('express');
const router = express.Router();

const { receiveHook } = require('../controllers/webhook.controller');

// Public hook receiver, no /api prefix
router.post('/hook/:webhookId', express.json({ type: '*/*' }), receiveHook);

module.exports = router;



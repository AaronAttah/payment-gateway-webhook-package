# Webhook Testing Platform

A lightweight, developer-friendly platform to help you test, store, and inspect webhooks (like Paystack, Stripe, or Remita).

## 🚀 Features

- Create session-based, temporary webhook URLs for testing.
- Capture and inspect incoming webhook payloads.
- Retrieve all received events via API.
- Built-in rate limiter for fair usage.
- Designed for expansion into premium plans (longer retention, replay, etc.).
- Supports both JavaScript and TypeScript.
- MongoDB persistence.

## 🧱 Stack

- Node.js (v18+)
- Express.js
- MongoDB (Mongoose)
- dotenv, express-rate-limit, uuid/nanoid

## 🧰 Setup

```bash
cd webhook-server
npm install
cp .env.example .env
npm run dev
```

Your API will start on http://localhost:5000.

## 📘 Available Endpoints

Method | Route | Description
--- | --- | ---
POST | /api/webhook/create | Generate a new webhook URL
POST | /hook/:webhookId | Endpoint to receive payloads
GET | /api/webhook/:webhookId/events | Retrieve received events
DELETE | /api/webhook/:webhookId | Delete test session
GET | /api/health | Server health check

## 🧩 Folder Structure

```
src/
 ├── routes/
 ├── controllers/
 ├── models/
 ├── middlewares/
 ├── config/
 ├── utils/
 └── app.js
```

## 🛠 Contribution

We welcome contributions! Fork the repository and make pull requests to the dev branch.

## 💡 Future Plans

- Authentication & API keys for each developer.
- Replay and event filtering.
- Persistent logs and dashboards.
- Premium tiers for longer retention.

## 🪙 License

MIT



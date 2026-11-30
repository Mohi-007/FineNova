# Fine Nova - WAHA (WhatsApp HTTP API) Docker Setup

> [!CAUTION]
> Always configure WAHA with a dedicated **secondary telephone number**. Never connect primary personal numbers to automated headless WhatsApp sessions to protect your account standing.

---

## 1. Quick Docker Startup

To spin up the containerized WAHA session:

```bash
cd docker
docker compose -f docker-compose.waha.yml up -d
```

Check logs and view ASCII QR code:
```bash
docker logs -f finenova_waha
```

---

## 2. Scan QR Code & Pair Secondary Phone Number

1. Open your browser to `http://localhost:3000/dashboard`.
2. Log in with credentials from `docker-compose.waha.yml`:
   - Username: `admin`
   - Password: `FineNovaWahaPassword@2026`
3. Click **Start Session** (Session name: `default`).
4. Scan the rendered QR code with your secondary Android/iOS WhatsApp device:
   - WhatsApp > Linked Devices > **Link a Device**.

---

## 3. Automated WhatsApp Status & Dispatch Updates API

Once paired, Fine Nova's backend or n8n workflow can publish WhatsApp Status updates or send dispatch notifications:

### Post Daily Product Deal to WhatsApp Status:
```http
POST http://localhost:3000/api/sendText
X-Api-Key: finenova_secret_waha_key_2026
Content-Type: application/json

{
  "chatId": "status@broadcast",
  "text": "💧 Fine Nova Deal of the Day: 100 GPD Heavy-Duty RO Booster Pump at ₹1,150 (Wholesale). Tap finenova.com to order!"
}
```

### Send Order Tracking Alert to Customer:
```http
POST http://localhost:3000/api/sendText
X-Api-Key: finenova_secret_waha_key_2026
Content-Type: application/json

{
  "chatId": "919876543210@c.us",
  "text": "Hello Kartik, your Fine Nova order #FN-ORD-2026-8841 has been dispatched via Blue Dart Express. Tracking AWB: BD-88294101."
}
```

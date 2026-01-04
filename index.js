const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Test route
app.get("/", (req, res) => {
  res.send("Bright Future Bot is live 🚀");
});

// WhatsApp webhook
app.post("/whatsapp", (req, res) => {
  const msg = (req.body.Body || "").trim().toLowerCase();
  console.log("Incoming:", msg);

  let reply =
    "👋 Welcome to *Bright Future Micro-Investment Bot*\n\n" +
    "Type *menu* to see options.";

  if (msg === "menu") {
    reply =
      "📘 *Main Menu*\n\n" +
      "1️⃣ Join Micro-School Investment\n" +
      "2️⃣ How It Works\n" +
      "3️⃣ Referral Program\n\n" +
      "Reply with a number.";
  }

  if (msg === "1") {
    reply =
      "🎓 *Micro-School Investment*\n\n" +
      "• Minimum: ₦5,000\n" +
      "• Monthly returns\n" +
      "• Supports education\n\n" +
      "Reply *join* to continue.";
  }

  if (msg === "join") {
    reply =
      "✅ Almost done!\n\n" +
      "Send *paid* after payment to confirm.";
  }

  if (msg === "paid") {
    reply =
      "🎉 Payment confirmed!\n\n" +
      "Welcome to Bright Future.\n" +
      "Type *referral* to earn more.";
  }

  if (msg === "referral") {
    reply =
      "🔗 *Referral Program*\n\n" +
      "Earn ₦500 per referral.\n" +
      "Your code: BF-123\n\n" +
      "Share & earn!";
  }

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(reply);

  res.writeHead(200, { "Content-Type": "text/xml" });
  res.end(twiml.toString());
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`⚡ Bot is running on port ${PORT}`);
});

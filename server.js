const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const twilio = require("twilio");

const app = express();
const PORT = process.env.PORT || 3000;

const accountSid = "US99dbebff76347df1be47bf4d252836a3";
const authToken = "5ea2a3c538d70ca301dd770bbf87a14b";
const fromNumber = "+18446960093";
const toNumber = "+15158025758"; // Your number

const client = twilio(accountSid, authToken);

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post("/send-text", async (req, res) => {
  const { name, phone, message } = req.body;

  try {
    await client.messages.create({
      body: `From ${name} (${phone}): ${message}`,
      from: fromNumber,
      to: toNumber
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Twilio Error:", err.message);
    res.json({ success: false });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

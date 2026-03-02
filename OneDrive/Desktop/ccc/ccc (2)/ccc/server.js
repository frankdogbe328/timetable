const express = require("express");
require("dotenv").config();
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Replace with your SMTP credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.example.com", // e.g., smtp.gmail.com
  port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post("/contact", async (req, res) => {
  const { firstName, lastName, email, company, service, budget, message } =
    req.body;
  const mailText = `New Project Brief Submission\n\nName: ${firstName} ${lastName}\nEmail: ${email}\nCompany: ${company || "N/A"}\nService Needed: ${service || "N/A"}\nBudget: ${budget || "N/A"}\nMessage: ${message}`;
  try {
    await transporter.sendMail({
      from: email,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER, // Your receiving email
      subject: `New Project Brief from ${firstName} ${lastName}`,
      text: mailText,
    });
    res.status(200).send("Message sent successfully!");
  } catch (error) {
    res.status(500).send("Error sending message.");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

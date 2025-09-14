import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors()); // allow requests from frontend

// POST endpoint to send email
app.post("/send", async (req, res) => {
  const { name, email, subject, message } = req.body;

  // configure transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "gourangasahoo712@gmail.com", // your Gmail
      pass: "mvmv rdce dijh pqnj",   // ⚠️ use App Password, not your real Gmail password
    },
  });

  const mailOptions = {
    from: {
      name: name,
      address: "gourangasahoo712@gmail.com",
    },
    to: "gourangasahoo712@gmail.com", // change to the receiver
    subject: subject,
    text: message,
    html: `
      <h2>New Message from ${name}</h2>
      <p><b>Email:</b> ${email}</p>
      <p><b>Subject:</b> ${subject}</p>
      <p><b>Message:</b> ${message}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Mail send Successfully!");
    
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});

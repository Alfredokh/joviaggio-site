const functions = require("firebase-functions");
const nodemailer = require("nodemailer");
require("dotenv").config(); // loads .env variables

exports.sendEmail = functions.https.onRequest(async (req, res) => {
    res.set("Access-Control-Allow-Origin", "https://www.joviaggio.com");
    res.set("Access-Control-Allow-Methods", "POST");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(204).send("");
    }

    const { name, email, phone, message } = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: `JoViaggio <sales@joviaggio.com>`,
        to: "sales@joviaggio.com",
        subject: "New Inquiry from Website",
        text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).send("Email sent");
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).send("Error sending email");
    }
});

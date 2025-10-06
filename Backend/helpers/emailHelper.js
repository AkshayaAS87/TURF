const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, userName) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail", // or your email provider
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App password
      },
    });

    // HTML email content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; color: #333; padding: 20px; border: 1px solid #eee; border-radius: 8px; max-width: 600px; margin: auto;">
        <h2 style="color: #2e7d32;">Welcome to TurfEase!</h2>
        <p>Hi ${userName || "there"},</p>
        <p>🎉 You have successfully created your account in <strong>TurfEase</strong>.</p>
        <p>You can now book your favorite turf easily and enjoy a seamless experience!</p>
        <a href="http://localhost:3000/login" 
           style="display: inline-block; padding: 10px 20px; background-color: #2e7d32; color: white; text-decoration: none; border-radius: 5px; margin-top: 15px;">
          Login Now
        </a>
        <p style="margin-top: 20px; font-size: 0.9rem; color: #666;">If you did not register, please ignore this email.</p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"TurfEase" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    });

    console.log("✅ HTML Email sent:", info.messageId);
  } catch (err) {
    console.error("❌ HTML Email sending error:", err);
  }
};

module.exports = sendEmail;

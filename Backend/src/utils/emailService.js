const nodemailer = require("nodemailer");

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const createTransporter = () => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });
};

const buildLeadHtml = (lead) => `
  <div style="font-family: Arial, sans-serif; background: #f8fafc; padding: 24px;">
    <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0;">
      <div style="background: #0ea5e9; color: #ffffff; padding: 20px 24px;">
        <h1 style="margin: 0; font-size: 22px;">New KeepBooks Lead</h1>
        <p style="margin: 6px 0 0; font-size: 14px;">A new consultation request has been submitted.</p>
      </div>
      <table style="width: 100%; border-collapse: collapse;">
        <tbody>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Name</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.name)}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Phone</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Email</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.email || "Not provided")}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Business Name</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.businessName || "Not provided")}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Service</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.service)}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Status</td><td style="padding: 14px 24px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.status)}</td></tr>
          <tr><td style="padding: 14px 24px; font-weight: 700; vertical-align: top;">Message</td><td style="padding: 14px 24px;">${escapeHtml(lead.message || "No message")}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
`;

const sendLeadEmail = async (lead) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.warn("Gmail credentials are missing. Skipping lead email alert.");
    return;
  }

  await transporter.sendMail({
    from: `"KeepBooks Website" <${process.env.GMAIL_USER}>`,
    to: "info@keepbooks.in",
    subject: `New Lead - ${lead.name} - ${lead.service}`,
    html: buildLeadHtml(lead),
  });
};

module.exports = { sendLeadEmail };

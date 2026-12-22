import nodemailer from "nodemailer";

export const runtime = "nodejs";

const BUSINESS_EMAIL = "contact@revaaccounting.com";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(payload.name || "").trim();
  const email = String(payload.email || "").trim();
  const phone = String(payload.phone || "").trim();
  const business = String(payload.business || "").trim();
  const employees = String(payload.employees || "").trim();
  const frequency = String(payload.frequency || "").trim();
  const message = String(payload.message || "").trim();
  const services = Array.isArray(payload.services)
    ? payload.services.map((service) => String(service).trim()).filter(Boolean)
    : [];

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid name and email address." }, { status: 400 });
  }
  if (services.length === 0) {
    return Response.json({ error: "Select at least one service." }, { status: 400 });
  }
  if ([name, email, phone, business, employees, frequency, message].some((value) => value.length > 2000)) {
    return Response.json({ error: "One or more fields are too long." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  if (!host || !user || !password) {
    return Response.json({ error: "Quote email delivery is not configured yet." }, { status: 503 });
  }

  const text = [
    "New website quote request",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Business: ${business || "Not provided"}`,
    `Number of employees: ${employees || "Not provided"}`,
    `Pay frequency: ${frequency || "Not provided"}`,
    `Services requested: ${services.join(", ")}`,
    "",
    `Additional details: ${message || "None provided"}`,
  ].join("\n");

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : port === 465,
      auth: { user, pass: password },
    });
    await transporter.sendMail({
      from: user,
      to: process.env.QUOTE_TO || BUSINESS_EMAIL,
      replyTo: email,
      subject: `Website quote request from ${name}`,
      text,
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Email delivery is temporarily unavailable." }, { status: 502 });
  }
}

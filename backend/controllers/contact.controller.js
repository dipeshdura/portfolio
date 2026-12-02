import Contact from "../models/contact.model.js";

const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function contactForm(request, response) {
  const { name, email, subject, message } = request.body ?? {};

  if (
    typeof name !== "string" || !name.trim() || name.length > 100 ||
    typeof email !== "string" || email.length > 254 || !emailFormat.test(email.trim()) ||
    typeof subject !== "string" || !subject.trim() || subject.length > 150 ||
    typeof message !== "string" || !message.trim() || message.length > 3000
  ) {
    return response.status(400).json({
      message: "Enter a name, a valid email address, a subject, and a message within the field limits.",
    });
  }

  await Contact.create({ name: name.trim(), email: email.trim(), subject: subject.trim(), message });
  return response.status(201).json({ message: "Message sent. Thank you for reaching out." });
}

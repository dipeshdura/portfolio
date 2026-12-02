import { useState } from "react";
import SocialLinks from "../../components/SocialLinks";
import { contactEmail, socialLinks } from "../../portfolio";
import { apiBaseUrl, sendContact } from "../../Hooks/useContact";
import "./contact.scss";

const fields = [
  { name: "name", label: "Name", maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", maxLength: 254, autoComplete: "email" },
  { name: "subject", label: "Subject", maxLength: 150 },
  { name: "message", label: "Message", maxLength: 3000 },
];

export default function Contact() {
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const isSending = status.type === "sending";

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const submission = Object.fromEntries(new FormData(form));
    if (Object.values(submission).some((value) => !value.trim())) {
      setStatus({ type: "error", text: "Please fill out every field." });
      return;
    }

    setStatus({ type: "sending", text: "Sending your message…" });
    try {
      await sendContact(submission);
      form.reset();
      setStatus({ type: "success", text: "Message sent. Thank you for reaching out." });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  }

  return (
    <>
      <header className="page-header">
        <h1>Contact</h1>
        <p className="lede">Get in touch about a role, a project, or a potential collaboration.</p>
      </header>
      <div className="contact-grid">
        <section className="panel contact-panel" aria-labelledby="message-title">
          <h2 id="message-title">Send a message</h2>
          {apiBaseUrl ? (
            <form className="contact-form" onSubmit={handleSubmit}>
              {fields.map(({ name, label, type = "text", maxLength, autoComplete }) => (
                <div className={name === "name" || name === "email" ? "field" : "field field-wide"} key={name}>
                  <label htmlFor={name}>{label}</label>
                  {name === "message" ? (
                    <textarea id={name} name={name} maxLength={maxLength} required readOnly={isSending} />
                  ) : (
                    <input id={name} name={name} type={type} maxLength={maxLength} autoComplete={autoComplete} required readOnly={isSending} />
                  )}
                </div>
              ))}
              <div className="form-actions field-wide">
                <button type="submit" className="button button-primary" disabled={isSending}>{isSending ? "Sending…" : "Send message"}</button>
                <p className="form-status" data-state={status.type} role="status">{status.text}</p>
              </div>
            </form>
          ) : <p className="contact-unavailable">The contact form is currently unavailable. You can connect through the links on this page.</p>}
        </section>
        {(contactEmail || socialLinks.length > 0) && (
          <aside className="panel contact-panel contact-links" aria-labelledby="connect-title">
            <h2 id="connect-title">Social and email</h2>
            {contactEmail && <a className="text-link" href={"mailto:" + contactEmail}>{contactEmail}</a>}
            <SocialLinks />
          </aside>
        )}
      </div>
    </>
  );
}

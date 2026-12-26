import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { contactSchema } from "./schema";
import { formErrors, focusFirstError } from "../../lib/formErrors";
import { ContactFAQ } from "./ContactFAQ";
const empty = { name: "", email: "", subject: "", message: "" };
export function Contact() {
  const [values, setValues] = useState({ ...empty });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  const change = (key: keyof typeof empty, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const next = formErrors(result.error);
      setErrors(next);
      focusFirstError(next, "contact");
      return;
    }
    setValues({ ...empty });
    setErrors({});
    setDone(true);
    requestAnimationFrame(() =>
      document.getElementById("contact-success")?.focus(),
    );
  }
  return (
    <div className="container contact-page">
      <div className="page-title">
        <p className="eyebrow muted">The conversation continues</p>
        <h1>A note to the studio.</h1>
        <p className="muted">
          Questions, ideas, or a little curiosity. There’s room for all of it.
        </p>
      </div>
      <div className="contact-grid">
        {done ? (
          <section
            className="contact-success"
            id="contact-success"
            tabIndex={-1}
            aria-live="polite"
          >
            <span className="confirmation-check" aria-hidden="true">
              ✓
            </span>
            <h2>A note, tried and tested.</h2>
            <p className="muted">
              You’ve reached the demo success state. Nothing was sent, and your
              form details have been cleared.
            </p>
            <Button
              onClick={() => {
                setDone(false);
                requestAnimationFrame(() =>
                  document.getElementById("contact-name")?.focus(),
                );
              }}
            >
              Try another note
            </Button>
            <Link className="text-link" to="/shop">
              Back to the collection ↗
            </Link>
          </section>
        ) : (
          <form
            className="contact-form stack"
            noValidate
            autoComplete="off"
            onSubmit={submit}
          >
            <p className="eyebrow muted">
              Demo form / Please use fictional details
            </p>
            <Input
              id="contact-name"
              label="Name"
              required
              autoComplete="off"
              maxLength={100}
              value={values.name}
              error={errors.name}
              onChange={(e) => change("name", e.target.value)}
            />
            <Input
              id="contact-email"
              label="Email address"
              required
              type="email"
              autoComplete="off"
              maxLength={254}
              value={values.email}
              error={errors.email}
              onChange={(e) => change("email", e.target.value)}
            />
            <div>
              <Select
                id="contact-subject"
                label="Subject"
                required
                value={values.subject}
                aria-invalid={!!errors.subject}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
                onChange={(e) => change("subject", e.target.value)}
              >
                <option value="">Choose a subject</option>
                {contactSchema.shape.subject.options.map((subject) => (
                  <option key={subject}>{subject}</option>
                ))}
              </Select>
              {errors.subject && (
                <p className="error-text" id="contact-subject-error">
                  {errors.subject}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-message">Your note</label>
              <textarea
                id="contact-message"
                required
                rows={6}
                maxLength={2000}
                value={values.message}
                onChange={(e) => change("message", e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
              />
              {errors.message && (
                <span id="contact-message-error" className="error-text">
                  {errors.message}
                </span>
              )}
            </div>
            <Button type="submit" disabled={!ready}>
              Try the demo form →
            </Button>
            <p className="small muted">
              Nothing is sent anywhere. Your note stays in memory until
              completion or navigation away.
            </p>
          </form>
        )}
        <ContactFAQ />
      </div>
    </div>
  );
}

import { useState } from 'react';

const emptyValues = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter an email address in the format name@example.com.';
  }
  if (!values.message.trim()) errors.message = 'Please add a message.';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const submission = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    console.info('Week 13_2 contact form submission:', submission);
    setSubmitted(true);
    setValues(emptyValues);
  }

  return (
    <div className="content-page contact-page">
      <header className="page-heading">
        <p className="eyebrow">Say hello</p>
        <h1>Let&apos;s start<br /><em>a conversation.</em></h1>
        <p>
          Have a question about a project or want to talk about web development?
          Send a note using the form below.
        </p>
      </header>

      <div className="contact-layout">
        <aside className="contact-note">
          <span className="contact-note__mark" aria-hidden="true">VP</span>
          <p className="eyebrow">A note from Vision</p>
          <h2>Good ideas grow through conversation.</h2>
          <p>
            This coursework form demonstrates controlled inputs and client-side
            validation. Submissions are logged in the browser console; no message
            is sent to a server.
          </p>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {Object.keys(errors).length > 0 && (
            <p className="form-alert form-alert--error" role="alert">
              Please review the highlighted fields.
            </p>
          )}
          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
            />
            {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
          </div>
          <button className="button button--primary contact-submit" type="submit">
            Send message <span aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-alert form-alert--success" role="status">
              Thanks for your message. Your form was submitted successfully.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

'use client';

import { FormEvent, useState } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const defaultForm: FormData = {
  name: '',
  email: '',
  message: ''
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(defaultForm);
  const [status, setStatus] = useState<string>('');

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please fill in all fields.');
      return;
    }

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isEmailValid) {
      setStatus('Please enter a valid email address.');
      return;
    }

    setStatus('Thank you! Your request has been received.');
    setFormData(defaultForm);
  };

  return (
    <section id="contact" className="section container fade-up">
      <h2 className="section-title">Contact Us</h2>
      <form className="contact-form" onSubmit={submitForm} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(event) => setFormData((value) => ({ ...value, name: event.target.value }))}
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(event) => setFormData((value) => ({ ...value, email: event.target.value }))}
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          value={formData.message}
          onChange={(event) => setFormData((value) => ({ ...value, message: event.target.value }))}
        />

        <button className="btn-primary" type="submit">
          Send Message
        </button>
        {status ? <p className="form-status">{status}</p> : null}
      </form>
    </section>
  );
}

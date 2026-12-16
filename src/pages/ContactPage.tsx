import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BotanicalCrest, BotanicalSprig } from '../components/BotanicalMotifs';
import { Reveal } from '../components/Reveal';
import './ContactPage.css';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (data: FormValues): Partial<FormValues> => {
    const nextErrors: Partial<FormValues> = {};
    if (!data.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!data.message.trim()) nextErrors.message = 'Please enter a message.';
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <section className="contact-stage surface--teal sculpted-grain">
      <BotanicalSprig className="contact-stage__sprig" />

      <div className="container contact-stage__grid">
        <Reveal className="contact-stage__info">
          <span className="kicker kicker--sage hero-stagger hero-stagger--1">
            Contact Alder &amp; Hound
          </span>
          <h1 className="heading-hero contact-stage__title hero-stagger hero-stagger--2">
            Let’s Start a{' '}
            <span className="serif-italic contact-stage__italic">Conversation.</span>
          </h1>
          <p className="lead contact-stage__lead hero-stagger hero-stagger--3">
            Reviewing the Alder &amp; Hound product concepts or brand identity? Use the interactive
            demonstration form to preview our inquiry experience.
          </p>

          <dl className="contact-stage__details">
            <div className="contact-stage__detail-item">
              <dt className="contact-stage__detail-label">General Inquiries</dt>
              <dd className="contact-stage__detail-value">hello@alderandhound.example</dd>
            </div>
            <div className="contact-stage__detail-item">
              <dt className="contact-stage__detail-label">Showcase Location</dt>
              <dd className="contact-stage__detail-value">United States · Client Demo</dd>
            </div>
          </dl>

          <div className="contact-stage__notice">
            <BotanicalCrest className="contact-stage__crest" />
            <p className="contact-stage__notice-text">
              Frontend demonstration only — no backend service is connected, and submitted details
              are handled strictly inside your browser.
            </p>
          </div>
        </Reveal>

        <Reveal className="contact-stage__card" delayMs={100}>
          {submittedData ? (
            <div className="contact-confirmation" role="status" aria-live="polite">
              <CheckCircle2
                size={32}
                className="contact-confirmation__icon"
                aria-hidden="true"
              />
              <h2 className="heading-feature contact-confirmation__title">
                Demo Form Preview Submitted
              </h2>
              <p className="contact-confirmation__body">
                Thank you, <strong>{submittedData.name}</strong>. Your inquiry regarding{' '}
                <strong>“{submittedData.subject}”</strong> was validated locally in the browser.
                Because this is a frontend-only demonstration, no message was transmitted to a
                server.
              </p>
              <button
                type="button"
                className="btn btn--outline-teal"
                onClick={() => setSubmittedData(null)}
              >
                Send Another Preview
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input${errors.name ? ' form-input--error' : ''}`}
                    placeholder="Your full name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input${errors.email ? ' form-input--error' : ''}`}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input${errors.subject ? ' form-input--error' : ''}`}
                  placeholder="How can we help?"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <p className="form-error">{errors.subject}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className={`form-input form-textarea${errors.message ? ' form-input--error' : ''}`}
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <div className="contact-form__footer">
                <button type="submit" className="btn btn--teal">
                  Submit Message
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

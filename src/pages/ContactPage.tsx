import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  'Starter architecture question',
  'Custom routing setup',
  'Design system customization',
  'General inquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const validate = (draft: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (draft.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (draft.message.trim().length < 15) {
      nextErrors.message = 'Please include at least 15 characters in your message.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      topic: values.topic,
      message: values.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({
      name: '',
      email: '',
      topic: TOPICS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#1E40AF]">Contact</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get in touch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            This page demonstrates a complete validated form workflow in React and TypeScript with accessible inline error states and immediate submission feedback.
          </p>

          <dl className="mt-10 space-y-5 border-t border-zinc-200 pt-8 text-sm">
            <div>
              <dt className="text-xs text-zinc-500">Validation rules</dt>
              <dd className="mt-1 text-slate-800">
                Required name, verified email format, and minimum message length.
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Direct route</dt>
              <dd className="mt-1 font-mono text-xs text-slate-900">/contact</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Related documentation</dt>
              <dd className="mt-1">
                <Link
                  to="/projects/validated-form-patterns"
                  className="font-medium text-[#1E40AF] hover:text-[#1D4ED8]"
                >
                  Inspect Validated Form Architecture →
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1E40AF]" />
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-900">
                      Message received
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600">
                      Thank you, {submitted.name}. Your inquiry has been validated and recorded locally for preview.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-zinc-100 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-5 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs text-zinc-500">Reply address</dt>
                    <dd className="mt-0.5 text-slate-900">{submitted.email}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-zinc-500">Topic</dt>
                    <dd className="mt-0.5 text-slate-900">{submitted.topic}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-zinc-500">Message</dt>
                    <dd className="mt-0.5 whitespace-pre-wrap text-slate-800">
                      {submitted.message}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Send another message
                  </button>
                  <Link
                    to="/"
                    className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50"
                  >
                    Return home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Morgan"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, email: event.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="alex@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, topic: event.target.value }))
                    }
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, message: event.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share a quick note about your project or routing requirements..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end border-t border-zinc-200 pt-5">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

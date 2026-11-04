'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLanguage } from './LanguageProvider';

const reasonKeys = ['job', 'freelance', 'collaboration', 'other'] as const;
type ContactReason = (typeof reasonKeys)[number];
type ContactError = 'notConfigured' | 'sendFailed' | 'connectionFailed';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const emailAddress = 'mateo.corrales.vinasco@gmail.com';

export default function Contact() {
  const { copy } = useLanguage();
  const [reason, setReason] = useState<ContactReason>('job');
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ContactError | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = emailAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = setTimeout(() => setCopied(false), 2500);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSent(false);

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
    if (!formId) {
      setError('notConfigured');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          reason: copy.contact.reasons[reason],
          subject: `${copy.contact.subjectPrefix}: ${copy.contact.reasons[reason]}`,
        }),
      });

      if (!response.ok) {
        setError('sendFailed');
        return;
      }

      setForm(initialForm);
      setReason('job');
      setIsSent(true);
    } catch {
      setError('connectionFailed');
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    'mt-2 w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#818cf8] focus:ring-2 focus:ring-[#818cf8]/20';
  const labelClassName = 'text-xs font-medium uppercase tracking-[0.18em] text-gray-400';

  return (
    <section id="contact" className="px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 border-l-4 border-[#818cf8] pl-4 text-2xl font-bold sm:text-3xl">
          {copy.contact.title}
        </h2>
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-gray-400 sm:mb-10 sm:text-base">
          {copy.contact.description}
        </p>

        <div className="rounded-2xl border border-white/10 bg-[#08090b]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8 md:p-10">
          <form className="space-y-7" onSubmit={handleSubmit}>
            <fieldset>
              <legend className={labelClassName}>{copy.contact.reason}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {reasonKeys.map((reasonKey) => {
                  const isSelected = reason === reasonKey;

                  return (
                    <button
                      key={reasonKey}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setReason(reasonKey)}
                      className={`rounded-full border px-4 py-2 text-sm transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] ${
                        isSelected
                          ? 'border-[#818cf8] bg-[#818cf8]/10 text-white shadow-[0_0_20px_rgba(129,140,248,0.12)]'
                          : 'border-white/10 text-gray-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {copy.contact.reasons[reasonKey]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                {copy.contact.name}
                <input
                  autoComplete="name"
                  className={fieldClassName}
                  name="name"
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder={copy.contact.namePlaceholder}
                  required
                  value={form.name}
                />
              </label>

              <label className={labelClassName}>
                {copy.contact.email}
                <input
                  autoComplete="email"
                  className={fieldClassName}
                  name="email"
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder={copy.contact.emailPlaceholder}
                  required
                  type="email"
                  value={form.email}
                />
              </label>
            </div>

            <label className={`block ${labelClassName}`}>
              {copy.contact.subject}
              <input
                aria-readonly="true"
                className={`${fieldClassName} cursor-not-allowed text-gray-400`}
                readOnly
                value={`${copy.contact.subjectPrefix}: ${copy.contact.reasons[reason]}`}
              />
            </label>

            <div>
              <label className={labelClassName} htmlFor="contact-message">
                {copy.contact.message}
              </label>
              <textarea
                className={`${fieldClassName} min-h-36 resize-y`}
                id="contact-message"
                maxLength={500}
                name="message"
                onChange={(event) =>
                  setForm({ ...form, message: event.target.value.slice(0, 500) })
                }
                placeholder={copy.contact.messagePlaceholder}
                required
                value={form.message}
              />
              <p aria-live="polite" className="mt-2 text-right font-mono text-xs text-gray-500">
                {form.message.length}/500
              </p>
            </div>

            {error && (
              <p className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-200" role="alert">
                {copy.contact[error]}
              </p>
            )}

            {isSent && (
              <p
                className="rounded-xl border border-[#818cf8]/25 bg-[#818cf8]/10 px-4 py-4 text-sm leading-relaxed text-indigo-100"
                role="status"
              >
                {copy.contact.sent}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:h-[56px] sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <button
                className="flex h-10 w-[180px] items-center justify-center rounded-full border border-[#818cf8] bg-[#818cf8]/10 px-5 py-2 text-xs font-medium text-indigo-100 transition-colors duration-200 hover:bg-[#818cf8]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a5adff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090b] disabled:cursor-wait disabled:opacity-70"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? copy.contact.sending : copy.contact.submit}
              </button>

              <div className="flex w-full flex-col items-start sm:w-[160px]">
                <button
                  className={`flex h-8 w-full items-center justify-start gap-2 rounded-lg border px-3 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090b] sm:w-[160px] ${
                    copied
                      ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300 focus-visible:ring-emerald-400'
                      : 'border-[#818cf8]/70 bg-[#08090b] text-indigo-100 hover:border-[#a5adff] hover:bg-[#818cf8]/10 focus-visible:ring-[#a5adff]'
                  }`}
                  aria-live="polite"
                  onClick={handleCopyEmail}
                  type="button"
                >
                  <Image className="h-3.5 w-3.5 shrink-0" src="/clipboard.svg" width={14} height={14} alt="" aria-hidden="true" />
                  <span>{copied ? copy.contact.copiedEmail : copy.contact.copyEmail}</span>
                </button>
                <span className="mt-2 w-full whitespace-nowrap text-left text-[11px] text-gray-500">
                  {copy.contact.emailDirectContact}
                </span>
              </div>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}

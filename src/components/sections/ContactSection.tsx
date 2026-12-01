import { useState, type FormEvent } from 'react';
import { m } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Info,
  Mail,
} from 'lucide-react';
import { contactConfig, personalInfo, socialLinks } from '@/src/data/site';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Textarea } from '@/src/components/ui/textarea';

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [unconnectedNoticeVisible, setUnconnectedNoticeVisible] =
    useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle'
  );

  const validate = (data: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please write a message.';
    }
    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (copyState !== 'idle') {
      setCopyState('idle');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setUnconnectedNoticeVisible(false);
      return;
    }

    setErrors({});
    setUnconnectedNoticeVisible(true);
  };

  const handleCopyDraft = async () => {
    const draft = [
      `From: ${values.name.trim()} <${values.email.trim()}>`,
      `Subject: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(draft);
      } else {
        const helper = document.createElement('textarea');
        helper.value = draft;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(helper);
        if (!copied) throw new Error('Clipboard copy unavailable');
      }
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="border-t border-border pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left column: Contact intro, profile links, optional email */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: easeEditorial }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              05. Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Contact
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.72] text-muted-foreground">
              If you would like to connect about web development, personal
              projects, or learning opportunities, feel free to reach out
              through my links or use the message form.
            </p>

            {/* Direct links & optional configured email */}
            <div className="mt-8 divide-y divide-border border-y border-border">
              {contactConfig.email && (
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-3.5 text-sm transition-colors duration-150 hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-3 text-muted-foreground group-hover:text-foreground">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Email</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground">
                    <span>{contactConfig.email}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              )}

              {socialLinks.map((social) => {
                const Icon = social.id === 'github' ? Github : Globe;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-[52px] items-center justify-between gap-4 py-3.5 text-sm transition-colors duration-150 hover:text-foreground"
                  >
                    <span className="inline-flex items-center gap-3 text-muted-foreground group-hover:text-foreground">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{social.label}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground">
                      <span>{social.handle}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Based in {personalInfo.location} · {personalInfo.universityShort}
              {!contactConfig.email && (
                <>
                  {' '}
                  · Add a public email address in{' '}
                  <span className="font-mono text-[11px] text-foreground">
                    src/data/site.ts
                  </span>{' '}
                  when ready.
                </>
              )}
            </p>
          </m.div>

          {/* Right column: Contact form */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: easeEditorial }}
            className="lg:col-span-7"
          >
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
              <div className="mb-6 flex items-start gap-3 rounded-md border border-border bg-secondary/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <p>
                  <span className="font-medium text-foreground">
                    Form not yet connected:
                  </span>{' '}
                  No email or backend submission service is configured yet. You
                  can still validate your message here and copy the draft to
                  send directly.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) =>
                        handleFieldChange('name', e.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="text-xs font-medium text-destructive"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="text-xs font-medium text-destructive"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What is your message about?"
                    value={values.subject}
                    onChange={(e) =>
                      handleFieldChange('subject', e.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button type="submit" size="lg">
                    Send Message
                  </Button>

                  <span className="text-xs text-muted-foreground">
                    Delivery endpoint not configured
                  </span>
                </div>

                {unconnectedNoticeVisible && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-md border border-border bg-secondary/50 p-4 text-xs leading-relaxed text-muted-foreground"
                  >
                    <p className="font-medium text-foreground">
                      Message not sent — submission service is not connected yet.
                    </p>
                    <p className="mt-1">
                      This portfolio does not currently have a backend email
                      service configured, so nothing was transmitted. You can
                      copy your formatted draft below or connect an email
                      endpoint when ready.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopyDraft}
                      >
                        {copyState === 'copied' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Draft Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message Draft</span>
                          </>
                        )}
                      </Button>

                      {copyState === 'failed' && (
                        <span className="text-xs text-destructive">
                          Clipboard access was blocked — select and copy your
                          message from the fields above.
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

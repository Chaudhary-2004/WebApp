import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactPageProps {
  onNavigate: (hash: string) => void;
  onNotify: (msg: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
  challenge: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  challenge?: string;
}

export function ContactPage({ onNavigate, onNotify }: ContactPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
    challenge: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  // Deterministic simple arithmetic spam check
  const challengeNums = useMemo(() => ({ a: 4, b: 3, sum: 7 }), []);

  const copyValue = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`Copied ${label}.`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify('Clipboard copy unavailable.');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please write at least 12 characters so I have enough context.';
    }
    if (form.challenge.trim() !== String(challengeNums.sum)) {
      next.challenge = `Please enter ${challengeNums.a} + ${challengeNums.b} to verify you are human.`;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Silent honeypot trap for automated spam bots
    if (form.honeypot.trim().length > 0) {
      onNotify('Submission ignored.');
      return;
    }

    // Cooldown spam throttle (10s)
    const now = Date.now();
    if (now - lastSubmitAt < 10_000) {
      onNotify('Please wait a few seconds before submitting again.');
      return;
    }

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const formatted = [
      `From: ${form.name.trim()} <${form.email.trim()}>`,
      `Subject: ${form.subject.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    setSubmittedPayload(formatted);
    setLastSubmitAt(now);
    onNotify('Message validated and prepared.');
  };

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
      challenge: '',
    });
    setErrors({});
    setSubmittedPayload(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20 space-y-10">
      {/* Header */}
      <header className="space-y-3">
        <div className="text-xs font-mono text-[var(--accent-primary)]">
          {PROFILE.availability}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
          Contact
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          Reach out for Software Development Engineer opportunities, technical interviews, systems or AI/ML collaborations, or project questions.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.25fr] items-start">
        {/* Left: Direct channels */}
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] divide-y divide-[var(--border-subtle)] overflow-hidden">
            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-4 p-4 sm:p-5 hover:bg-[var(--bg-card-hover)] transition-colors group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <Linkedin className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-muted)]">LinkedIn</div>
                  <div className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                    {PROFILE.linkedinDisplay}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Professional profile &amp; messaging
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0 mt-1" />
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-4 p-4 sm:p-5 hover:bg-[var(--bg-card-hover)] transition-colors group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <Github className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-muted)]">GitHub</div>
                  <div className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                    {PROFILE.githubDisplay}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Source code &amp; repositories
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0 mt-1" />
            </a>

            {/* Email (pending confirmation) */}
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
              <div className="flex items-start gap-3.5 min-w-0">
                <Mail className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-muted)]">Email</div>
                  {PROFILE.email ? (
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent-primary)] break-all"
                    >
                      {PROFILE.email}
                    </a>
                  ) : (
                    <>
                      <div className="text-sm font-mono text-[var(--text-secondary)]">
                        {PROFILE.emailPlaceholder}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">
                        Placeholder retained until you share the exact email from your resume.
                      </div>
                    </>
                  )}
                </div>
              </div>
              {PROFILE.email && (
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email, 'email address')}
                  className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {/* Phone */}
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
              <div className="flex items-start gap-3.5 min-w-0">
                <Phone className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs text-[var(--text-muted)]">Phone</div>
                  <div className="text-sm font-mono text-[var(--text-main)] tabular-nums">
                    {PROFILE.phone}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('phone', PROFILE.phone, 'phone number')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors shrink-0"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-start gap-3.5 p-4 sm:p-5">
              <MapPin className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">Location</div>
                <div className="text-sm text-[var(--text-main)]">{PROFILE.location}</div>
              </div>
            </div>
          </div>

          {/* Resume shortcut */}
          <button
            type="button"
            onClick={() => onNavigate('#/resume')}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] p-4 flex items-center justify-between gap-3 text-left transition-colors group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              <div>
                <div className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors">
                  Download Resume PDF
                </div>
                <div className="text-xs text-[var(--text-muted)] font-mono">
                  {PROFILE.resumeFilename}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
          </button>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7">
          {submittedPayload ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-lg font-semibold text-[var(--text-main)]">
                    Message validated and formatted
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    Because this portfolio is currently running without a configured mail delivery server or confirmed destination email address, your message has been validated and prepared below so you can copy and send it via LinkedIn or email.
                  </p>
                </div>
              </div>

              <pre className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] text-xs font-mono text-[var(--text-secondary)] whitespace-pre-wrap break-words">
                {submittedPayload}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => copyValue('msg', submittedPayload, 'formatted message')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors"
                >
                  {copiedKey === 'msg' ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Formatted Message</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)]"
                >
                  <span>Message on LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] px-2 py-2"
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  Send a Message
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  All fields validated client-side with honeypot and verification spam protection.
                </p>
              </div>

              {/* Hidden honeypot for bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(e) => setForm((f) => ({ ...f, honeypot: e.target.value }))}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, subject: e.target.value }));
                    if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }));
                  }}
                  placeholder="SDE Internship / Technical Discussion / Collaboration"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, message: e.target.value }));
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                  }}
                  placeholder="Share role details, timeline, or question..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="max-w-xs">
                <label
                  htmlFor="contact-challenge"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Spam check: What is {challengeNums.a} + {challengeNums.b}?
                </label>
                <input
                  id="contact-challenge"
                  type="text"
                  inputMode="numeric"
                  required
                  value={form.challenge}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, challenge: e.target.value }));
                    if (errors.challenge) setErrors((err) => ({ ...err, challenge: undefined }));
                  }}
                  placeholder="Enter number"
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                {errors.challenge && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.challenge}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>Prepare Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

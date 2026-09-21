import { useMemo, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";
import { useFinePointer } from "../hooks/useFinePointer";

/**
 * Point this at your form backend when ready (e.g. Formspree:
 * "https://formspree.io/f/yourFormId"). While it's empty the form
 * simulates a successful send so the UX is fully testable.
 */
const FORM_ENDPOINT = "";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FieldName = keyof FormValues;
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Hard caps mirrored as maxLength on the inputs — bounds every payload. */
const LIMITS: Record<FieldName, number> = {
  name: 80,
  email: 120,
  message: 2000,
};

/** Abort a hung form request instead of leaving the UI stuck on "sending". */
const SEND_TIMEOUT_MS = 10_000;

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = "Please tell me your name (at least 2 characters).";
  } else if (name.length > LIMITS.name) {
    errors.name = `Names cap out at ${LIMITS.name} characters.`;
  }
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) {
    errors.email = "That email doesn't look quite right yet.";
  }
  if (message.length < 10) {
    errors.message = "Give me at least 10 characters to work with.";
  } else if (message.length > LIMITS.message) {
    errors.message = `Keep it under ${LIMITS.message} characters.`;
  }
  return errors;
}

const initialValues: FormValues = { name: "", email: "", message: "" };

export default function Contact() {
  const finePointer = useFinePointer();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid || status === "sending") return;

    setStatus("sending");
    try {
      if (FORM_ENDPOINT) {
        const payload: FormValues = {
          name: values.name.trim().slice(0, LIMITS.name),
          email: values.email.trim().slice(0, LIMITS.email),
          message: values.message.trim().slice(0, LIMITS.message),
        };
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
        });
        if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
      } else {
        // Demo mode: simulate network latency so the sending state is visible
        await new Promise((resolve) => setTimeout(resolve, 1400));
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(initialValues);
    setTouched({});
    setStatus("idle");
  };

  const fieldState = (field: FieldName) => {
    const showError = Boolean(touched[field] && errors[field]);
    const showValid = Boolean(touched[field] && !errors[field] && values[field]);
    return { showError, showValid };
  };

  const inputClasses = (field: FieldName) => {
    const { showError, showValid } = fieldState(field);
    const base =
      "w-full rounded-xl border bg-ink-900/80 px-4 py-3.5 text-base text-mist-100 placeholder:text-mist-500 outline-none transition-colors duration-300 focus:border-flare-cyan/70";
    if (showError) return `${base} border-rose-500/60`;
    if (showValid) return `${base} border-emerald-400/50`;
    return `${base} border-white/10 hover:border-white/20`;
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-x-clip py-28">
      <div
        className="absolute bottom-0 left-1/2 h-[24rem] w-[40rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-flare-cyan/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <SectionHeading
          eyebrow="SQUAD FINDER · NO LOGIN REQUIRED"
          title="Squad up with me."
          description="Internships, research collaborations, open-source ideas, or just a good conversation about agents — send an invite, guests always welcome."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.75fr]">
          {/* --- Form / success panel --- */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl p-7 md:p-9"
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 240, damping: 20 }}
                  className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <svg viewBox="0 0 52 52" className="h-20 w-20" aria-hidden="true">
                    <defs>
                      <linearGradient id="check-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#e0912f" />
                        <stop offset="100%" stopColor="#f4b860" />
                      </linearGradient>
                    </defs>
                    <motion.circle
                      cx="26"
                      cy="26"
                      r="24"
                      fill="none"
                      stroke="url(#check-grad)"
                      strokeWidth="2.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    <motion.path
                      d="M15 27l8 8 15-16"
                      fill="none"
                      stroke="url(#check-grad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.45, duration: 0.4, ease: "easeOut" }}
                    />
                  </svg>
                  <h3 className="mt-6 font-display text-2xl font-medium text-mist-100">
                    Invite sent — squad up soon!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist-300">
                    Thanks for reaching out, {values.name.split(" ")[0] || "guest"}.
                    I usually accept invites within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm text-mist-100 transition-colors hover:border-flare-cyan/60"
                  >
                    Send another invite
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {(
                      [
                        { name: "name", label: "Your name", type: "text", placeholder: "Ada Lovelace" },
                        { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
                      ] as const
                    ).map((field) => {
                      const { showError, showValid } = fieldState(field.name);
                      return (
                        <div key={field.name}>
                          <label
                            htmlFor={field.name}
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-mist-500"
                          >
                            {field.label}
                          </label>
                          <div className="relative">
                            <input
                              id={field.name}
                              name={field.name}
                              type={field.type}
                              value={values[field.name]}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              placeholder={field.placeholder}
                              maxLength={LIMITS[field.name]}
                              className={inputClasses(field.name)}
                              aria-invalid={showError}
                              aria-describedby={showError ? `${field.name}-error` : undefined}
                              autoComplete={field.name === "email" ? "email" : "name"}
                            />
                            {showValid && (
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-400"
                              >
                                <Check className="h-4 w-4" aria-hidden="true" />
                              </motion.span>
                            )}
                          </div>
                          <AnimatePresence>
                            {showError && (
                              <motion.p
                                id={`${field.name}-error`}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-2 overflow-hidden text-xs text-rose-400"
                              >
                                {errors[field.name]}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-mist-500"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell me about your project, team, or that agent idea keeping you up at night…"
                      maxLength={LIMITS.message}
                      className={`${inputClasses("message")} resize-none`}
                      aria-invalid={fieldState("message").showError}
                      aria-describedby={
                        fieldState("message").showError ? "message-error" : "message-hint"
                      }
                    />
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <AnimatePresence mode="wait">
                        {fieldState("message").showError ? (
                          <motion.p
                            key="err"
                            id="message-error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-xs text-rose-400"
                          >
                            {errors.message}
                          </motion.p>
                        ) : (
                          <p id="message-hint" className="text-xs text-mist-500">
                            Markdown welcome. Links appreciated.
                          </p>
                        )}
                      </AnimatePresence>
                      <span
                        className={`shrink-0 font-mono text-xs ${
                          values.message.trim().length >= 10
                            ? "text-emerald-400"
                            : "text-mist-500"
                        }`}
                      >
                        {values.message.trim().length} chars
                      </span>
                    </div>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="mt-4 text-sm text-rose-400">
                      Something went wrong sending that. Try again, or email me
                      directly at{" "}
                      <a href={`mailto:${profile.email}`} className="underline">
                        {profile.email}
                      </a>
                      .
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={
                      status === "sending" || !finePointer ? undefined : { scale: 1.03 }
                    }
                    whileTap={status === "sending" ? undefined : { scale: 0.97 }}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-mist-100 px-8 py-4 text-sm font-semibold text-ink-950 transition-opacity disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending invite…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send squad invite
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* --- Direct contact sidebar --- */}
          <motion.aside
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <a
              href={`mailto:${profile.email}`}
              className="glass group rounded-3xl p-7 transition-colors duration-500 hover:border-flare-violet/40"
            >
              <Mail className="h-6 w-6 text-flare-cyan" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-semibold text-mist-100">
                Prefer email?
              </h3>
              <p className="mt-1 break-all text-sm text-mist-300 transition-colors group-hover:text-flare-cyan">
                {profile.email}
              </p>
            </a>

            <div className="glass rounded-3xl p-7">
              <MapPin className="h-6 w-6 text-flare-pink" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-semibold text-mist-100">
                {profile.location}
              </h3>
              <p className="mt-1 text-sm text-mist-300">{profile.availability}</p>
              <p className="hud mt-3">SERVER: ASIA · PING &lt; 24H</p>
            </div>

            <div className="glass rounded-3xl p-7">
              <h3 className="font-display text-lg font-semibold text-mist-100">
                Elsewhere
              </h3>
              <div className="mt-4 flex gap-3">
                {[
                  { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
                  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
                  { label: "X (Twitter)", href: profile.socials.x, Icon: XIcon },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mist-300 transition-all duration-300 hover:-translate-y-1 hover:border-flare-cyan/50 hover:text-mist-100"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

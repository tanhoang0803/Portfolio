"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SOCIAL_LINKS } from "@/constants/social";

const INPUT_CLASS =
  "w-full px-3 py-2.5 rounded border border-border bg-background text-base text-foreground placeholder:text-muted hover:border-muted transition-colors";
const LABEL_CLASS = "block text-sm font-medium mb-1.5";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setState("success");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-28 px-4 sm:px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Get in touch</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted max-w-[45ch]">
              I&apos;m open to full-time and freelance roles. Send a message here or
              email me directly.
            </p>
            <a
              href="mailto:hoangquoctan.1996@gmail.com"
              className="mt-6 inline-block py-2 text-lg font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2 break-all"
            >
              hoangquoctan.1996@gmail.com
            </a>
            <div className="mt-4 flex flex-wrap gap-x-6">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            {state === "success" ? (
              <div role="status" className="flex flex-col items-start gap-3">
                <CheckCircle2 size={32} className="text-accent" aria-hidden="true" />
                <p className="text-lg font-bold">Message sent</p>
                <p className="text-muted">
                  Thanks for writing. I&apos;ll reply by email.
                </p>
                <button
                  onClick={() => setState("idle")}
                  className="py-2 font-medium text-accent underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className={LABEL_CLASS}>
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={LABEL_CLASS}>
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className={LABEL_CLASS}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="message" className={LABEL_CLASS}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>

                {state === "error" && (
                  <div role="alert" className="flex items-start gap-2 text-sm text-error">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
                    The message didn&apos;t send. Try again, or email me directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn bg-primary text-white hover:bg-[#1d4ed8] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {state === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

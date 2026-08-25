import { motion, useReducedMotion } from "framer-motion";
import { type FormEvent, useState } from "react";
import { Button } from "./Button";

// TODO: replace with the deployed Google Apps Script Web App URL.
const CONTACT_ENDPOINT = "";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [status, setStatus] = useState<SubmitStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    if (!CONTACT_ENDPOINT) {
      // Stub: no endpoint configured yet. Log locally so the flow is
      // visibly wired up without erroring for the visitor.
      console.info("[Contact] Stub submit — configure CONTACT_ENDPOINT.", {
        name: data.get("name"),
        email: data.get("email"),
        message: data.get("message"),
      });
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("submitting");
    try {
      // text/plain avoids a CORS preflight against the Apps Script endpoint.
      await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-navy py-16 sm:py-20"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2
            id="contact-heading"
            className="text-center font-sans text-2xl font-semibold tracking-[0.15em] text-cream sm:text-3xl"
          >
            CONTACT
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-sm text-cream/70">
            Have a question or just want to say hello? Send a message below.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-cream/85">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="mt-1.5 block w-full rounded-lg border-0 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-gold"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-cream/85">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 block w-full rounded-lg border-0 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-gold"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-cream/85">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1.5 block w-full resize-y rounded-lg border-0 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-gold"
              />
            </div>

            <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-between">
              <Button type="submit" variant="primary" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Send Message"}
              </Button>

              <div role="status" aria-live="polite" className="text-sm">
                {status === "success" && (
                  <span className="text-gold">Thanks — your message was sent.</span>
                )}
                {status === "error" && (
                  <span className="text-red-300">
                    Something went wrong. Please try again.
                  </span>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

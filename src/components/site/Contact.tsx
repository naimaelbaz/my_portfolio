import { useState } from "react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  return (
    <section id="contact" className="bg-linear-to-b from-clay to-clay-deep py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
        <Reveal className="text-center font-display text-3xl text-ink sm:text-4xl md:relative md:top-10">
          CONTACT ME
        </Reveal>
        <Reveal className="mt-6 rounded-4xl bg-clay-deep/70 p-5 sm:p-10 md:mt-0 md:contactme-card md:rounded-none md:px-[6cqw] md:pb-[5cqw] md:pt-[9cqw]">
          <form
            className="mx-auto max-w-2xl space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              setStatus("idle");
              setErrorMessage("");
              setSending(true);

              try {
                const response = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    name: data.get("name"),
                    email: data.get("email"),
                    message: data.get("message"),
                    website: data.get("website"),
                  }),
                });
                const result = (await response.json()) as { error?: string };

                if (!response.ok) {
                  throw new Error(
                    result.error ?? "Your message could not be sent. Please try again.",
                  );
                }

                form.reset();
                setStatus("success");
              } catch (error) {
                setStatus("error");
                setErrorMessage(
                  error instanceof Error
                    ? error.message
                    : "Your message could not be sent. Please try again.",
                );
                console.error("Contact form submission failed:", error);
              } finally {
                setSending(false);
              }
            }}
          >
            <label
              aria-hidden="true"
              className="absolute left-[-10000px] h-px w-px overflow-hidden"
            >
              <span>Leave this field empty</span>
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="block">
              <span className="sr-only">Name</span>
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="Name"
                className="w-full rounded-full border border-cream/20 bg-clay/60 px-6 py-4 text-base text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email"
                className="w-full rounded-full border border-cream/20 bg-clay/60 px-6 py-4 text-base text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell me about your project"
                className="w-full resize-y rounded-3xl border border-cream/20 bg-clay/60 px-6 py-4 text-base text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={sending}
                className="min-w-36 rounded-full bg-copper px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </div>
            <p aria-live="polite" className="text-center text-sm text-cream/85">
              {status === "success" && "Your message was sent. Thank you for reaching out!"}
              {status === "error" && errorMessage}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

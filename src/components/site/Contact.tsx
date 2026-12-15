import { useState } from "react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sending, setSending] = useState(false);

  return (
    <section id="contact" className="bg-gradient-to-b from-clay to-clay-deep py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
        <h2 className="text-center font-display text-3xl text-ink sm:text-4xl md:relative md:top-10">
          CONTACT ME
        </h2>
        <Reveal className="mt-6 rounded-4xl bg-clay-deep/70 p-5 sm:p-10 md:mt-0 md:contactme-card md:rounded-none md:px-[6cqw] md:pb-[5cqw] md:pt-[9cqw]">
          <form
            className="mx-auto max-w-2xl space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              const data = new FormData(e.currentTarget);
              const name = String(data.get("name") ?? "");
              const email = String(data.get("email") ?? "");
              const message = String(data.get("message") ?? "");
              const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
              const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
              window.location.href = `mailto:naima.elbaz@gmail.com?subject=${subject}&body=${body}`;
              setSending(false);
            }}
          >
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
                {sending ? "Opening email..." : "Send Message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

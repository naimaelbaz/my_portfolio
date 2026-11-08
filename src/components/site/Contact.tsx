import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sending, setSending] = useState(false);

  return (
    <section id="contact" className="bg-gradient-to-b from-clay to-clay-deep py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
        {/* <Reveal className="rounded-4xl bg-clay-deep/70 p-7 sm:p-12"> */}
          <h2 className="text-center md:relative md:top-10 font-display text-3xl text-black sm:text-4xl">
            CONTACT ME
          </h2>
        <Reveal className="rounded-4xl bg-clay-deep/70 p-7 sm:p-12 md:contactme-card md:rounded-none md:px-[6cqw] md:pb-[5cqw] md:pt-[9cqw]">

          <form
            className="mt-9 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              const form = e.currentTarget;
              setTimeout(() => {
                setSending(false);
                form.reset();
                toast.success("Message sent — I'll get back to you soon!");
              }, 600);
            }}
          >
            <label className="block">
              <span className="sr-only">Name</span>
              <input
                required
                name="name"
                placeholder="Name"
                className="w-full rounded-full border border-cream/20 bg-clay/60 px-6 py-4 text-sm text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                required
                type="email"
                name="email"
                placeholder="Email"
                className="w-full rounded-full border border-cream/20 bg-clay/60 px-6 py-4 text-sm text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Message"
                className="w-full rounded-3xl border border-cream/20 bg-clay/60 px-6 py-4 text-sm text-cream placeholder:text-cream/50 focus:border-copper focus:outline-none"
              />
            </label>
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-copper px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

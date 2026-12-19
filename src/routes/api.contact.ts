import { createFileRoute } from "@tanstack/react-router";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!request.headers.get("content-type")?.includes("application/json")) {
          return Response.json({ error: "Expected a JSON request." }, { status: 415 });
        }

        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }

        if (!payload || typeof payload !== "object") {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }

        const body = payload as Record<string, unknown>;
        // Silently accept bot submissions caught by the hidden honeypot field.
        if (typeof body["website"] === "string" && body["website"].trim()) {
          return Response.json({ ok: true });
        }

        const name = typeof body["name"] === "string" ? body["name"].trim() : "";
        const email = typeof body["email"] === "string" ? body["email"].trim() : "";
        const message = typeof body["message"] === "string" ? body["message"].trim() : "";

        if (
          !name ||
          name.length > MAX_NAME_LENGTH ||
          !email ||
          email.length > MAX_EMAIL_LENGTH ||
          !EMAIL_PATTERN.test(email) ||
          !message ||
          message.length > MAX_MESSAGE_LENGTH
        ) {
          return Response.json(
            { error: "Please check the form fields and try again." },
            { status: 400 },
          );
        }

        const apiKey = process.env["RESEND_API_KEY"];
        const from = process.env["RESEND_FROM_EMAIL"];
        const to = process.env["CONTACT_EMAIL"];

        if (!apiKey || !from || !to) {
          console.error(
            "Contact email is not configured. Set RESEND_API_KEY, RESEND_FROM_EMAIL, and CONTACT_EMAIL.",
          );
          return Response.json(
            { error: "The contact form is not configured yet." },
            { status: 503 },
          );
        }

        try {
          const resendResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: [to],
              reply_to: email,
              subject: `Portfolio inquiry from ${name.replace(/[\r\n]/g, " ")}`,
              text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            }),
          });

          if (!resendResponse.ok) {
            console.error("Resend rejected a contact message:", resendResponse.status);
            return Response.json(
              { error: "Your message could not be sent right now. Please try again later." },
              { status: 502 },
            );
          }

          return Response.json({ ok: true });
        } catch (error) {
          console.error("Failed to send contact email:", error);
          return Response.json(
            { error: "Your message could not be sent right now. Please try again later." },
            { status: 502 },
          );
        }
      },
    },
  },
});

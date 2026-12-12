"use client"

import { startTransition, useActionState, useState } from "react"
import { submitContact, type ContactState } from "./actions"

const field =
  "w-full rounded-xl border bg-black/24 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28 focus:border-[#f2a321]/60"

export default function ContactForm({ subject, message }: { subject: string; message: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" })
  // Envoi par onSubmit (et non <form action>) : avec action, React 19 vide tous les champs après chaque envoi,
  // y compris quand la validation échoue. Champs contrôlés pour garder la saisie.
  const [values, setValues] = useState({ name: "", email: "", subject, message })
  const bind = (k: keyof typeof values) => ({
    name: k,
    value: values[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [k]: e.target.value })),
  })
  const errors = state.status === "invalid" ? state.errors : {}

  if (state.status === "sent") {
    return (
      <div className="mt-6 rounded-2xl border border-[#f2a321]/30 bg-[#f2a321]/[0.08] p-6" role="status">
        <div className="text-lg font-semibold text-white">Thank you, your message has been sent.</div>
        <p className="mt-2 text-sm leading-7 text-white/65">The club will get back to you by email as soon as possible.</p>
      </div>
    )
  }

  const err = (k: keyof typeof errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs text-[#ff8a80]">
        {errors[k]}
      </p>
    ) : null
  const border = (k: keyof typeof errors) => (errors[k] ? "border-[#e5534b]/70" : "border-white/8")

  return (
    <form
      className="mt-6 grid gap-4"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => action(data))
      }}
    >
      {/* Piège à robots : invisible pour les humains. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <input {...bind("name")} autoComplete="name" required placeholder="Full name" aria-label="Full name"
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
          className={`${field} ${border("name")}`} />
        {err("name")}
      </div>
      <div>
        <input {...bind("email")} type="email" autoComplete="email" required placeholder="Email address" aria-label="Email address"
          aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
          className={`${field} ${border("email")}`} />
        {err("email")}
      </div>
      <div>
        <input {...bind("subject")} placeholder="Subject" aria-label="Subject"
          className={`${field} ${border("subject")}`} />
        {err("subject")}
      </div>
      <div>
        <textarea {...bind("message")} required placeholder="Your message" aria-label="Message"
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} min-h-36 ${border("message")}`} />
        {err("message")}
      </div>

      {state.status === "error" && (
        <p className="rounded-xl border border-[#e5534b]/40 bg-[#e5534b]/10 px-4 py-3 text-sm text-white/80" role="alert">
          Sorry, the message could not be sent. Please try again, or write to us directly at{" "}
          <a href="mailto:engagez@punjabfc.fr" className="underline">engagez@punjabfc.fr</a>.
        </p>
      )}

      <button type="submit" disabled={pending}
        className="rounded-sm bg-[#f2a321] px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black transition hover:brightness-110 disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  )
}

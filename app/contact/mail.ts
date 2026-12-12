// Formulaire de contact : validation et envoi par le SMTP Hostinger de la boîte du club.
// Seul SMTP_PASSWORD est obligatoire (.env.local, et variables d'environnement de l'hébergeur).
// Facultatifs, avec ces valeurs par défaut : SMTP_HOST=smtp.hostinger.com  SMTP_PORT=465
//   SMTP_USER=engagez@punjabfc.fr  CONTACT_TO=(SMTP_USER)
import nodemailer from "nodemailer"

export type ContactInput = { name: string; email: string; subject: string; message: string }
export type FieldErrors = Partial<Record<keyof ContactInput, string>>

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 }
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/

export function validateContact(raw: Record<string, unknown>): { data?: ContactInput; errors?: FieldErrors } {
  const get = (k: keyof ContactInput) => String(raw[k] ?? "").trim()
  const data: ContactInput = { name: get("name"), email: get("email"), subject: get("subject"), message: get("message") }
  const errors: FieldErrors = {}

  if (!data.name) errors.name = "Please enter your name."
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address."
  if (data.message.length < 10) errors.message = "Your message is a bit short (10 characters minimum)."
  for (const k of Object.keys(LIMITS) as (keyof ContactInput)[]) {
    if (data[k].length > LIMITS[k]) errors[k] = `Too long (${LIMITS[k]} characters maximum).`
  }
  // Pas de retour à la ligne dans les champs qui finissent dans les en-têtes de l'email.
  if (/[\r\n]/.test(data.name + data.email + data.subject)) errors.name ??= "Invalid characters."

  return Object.keys(errors).length ? { errors } : { data }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export async function sendContactEmail(data: ContactInput) {
  const {
    SMTP_HOST = "smtp.hostinger.com",
    SMTP_PORT = "465",
    SMTP_USER = "engagez@punjabfc.fr",
    SMTP_PASSWORD,
  } = process.env
  if (!SMTP_PASSWORD) throw new Error("SMTP_PASSWORD manquant (.env.local)")
  const to = process.env.CONTACT_TO || SMTP_USER
  const port = Number(SMTP_PORT)

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  })

  const subject = data.subject || "Message depuis le site"
  await transport.sendMail({
    // Expéditeur = la boîte du club (seule adresse que Hostinger autorise) ; « Répondre » écrit au visiteur.
    from: { name: `${data.name} via punjabfc.fr`, address: SMTP_USER },
    to,
    replyTo: { name: data.name, address: data.email },
    subject: `[Site] ${subject}`,
    text: `Nom : ${data.name}\nEmail : ${data.email}\nSujet : ${subject}\n\n${data.message}\n\n--\nEnvoyé depuis le formulaire de contact du site. Répondre à cet email écrit directement à ${data.email}.`,
    html: `<p><b>Nom :</b> ${escapeHtml(data.name)}<br><b>Email :</b> <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a><br><b>Sujet :</b> ${escapeHtml(subject)}</p>
<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
<p style="color:#888;font-size:12px">Envoyé depuis le formulaire de contact du site. Répondre à cet email écrit directement à ${escapeHtml(data.email)}.</p>`,
  })
}

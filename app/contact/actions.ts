"use server"

import { sendContactEmail, validateContact, type FieldErrors } from "./mail"

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "sent" }
  | { status: "error" }

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Anti-robots : champ caché qu'un humain ne voit pas, donc ne remplit jamais.
  // (Pas de minuterie : elle bloquait de vrais visiteurs, par exemple après une erreur de saisie.)
  if (formData.get("website")) return { status: "sent" } // on ne dit rien au robot

  const { data, errors } = validateContact(Object.fromEntries(formData))
  if (!data) return { status: "invalid", errors: errors! }

  try {
    await sendContactEmail(data)
    return { status: "sent" }
  } catch (e) {
    console.error("[contact] envoi impossible :", (e as Error).message)
    return { status: "error" }
  }
}

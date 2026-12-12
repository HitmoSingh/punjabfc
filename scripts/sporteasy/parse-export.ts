import ExcelJS from "exceljs"
import { findSlug } from "./aliases"
import type { SportEasyPlayer } from "./types"

const COLUMNS = [
  "Nom",
  "Prénom",
  "Matchs joués",
  "Matchs gagnés",
  "Matchs nuls",
  "Matchs perdus",
  "Buts",
  "Passes décisives",
  "Star du match",
  "Note moyenne",
  "Note max",
  "Note min",
  "Cartons jaunes",
  "Cartons rouges",
  "Cartons blancs",
  "Cartons bleus",
] as const

type Col = (typeof COLUMNS)[number]

/** « SINGH » → « Singh », « ben hamoudi » → « Ben Hamoudi », « . » → « ». */
export function tidyName(s: string) {
  const t = s.trim()
  if (/^[.\-_\s]*$/.test(t)) return ""
  return t
    .toLowerCase()
    .replace(/(^|[\s\-'])(\p{L})/gu, (_, sep: string, c: string) => sep + c.toUpperCase())
}

function cellText(v: ExcelJS.CellValue): string {
  if (v == null) return ""
  if (typeof v === "object" && "richText" in v) return v.richText.map((r) => r.text).join("")
  if (typeof v === "object" && "result" in v) return String(v.result ?? "")
  return String(v)
}

function num(v: ExcelJS.CellValue): number | null {
  const t = cellText(v).replace(",", ".").trim()
  if (t === "") return null
  const n = Number(t)
  if (!Number.isFinite(n)) throw new Error(`valeur non numérique : « ${t} »`)
  return n
}

/** Saison lue dans le nom de fichier : …_season_2026-2027-1_… → « 2026-2027 ». */
export function seasonFromFilename(name: string): string | null {
  return name.match(/season_(\d{4}-\d{4})/)?.[1] ?? null
}

export async function parseExport(file: string): Promise<{ players: SportEasyPlayer[]; unmatched: string[] }> {
  const wb = new ExcelJS.Workbook()
  await wb.xlsx.readFile(file)
  const ws = wb.worksheets[0]
  if (!ws) throw new Error("export vide (aucune feuille)")

  const header = (ws.getRow(1).values as ExcelJS.CellValue[]).slice(1).map((v) => cellText(v).trim())
  const index = {} as Record<Col, number>
  for (const col of COLUMNS) {
    const i = header.indexOf(col)
    if (i < 0) throw new Error(`colonne « ${col} » absente de l'export (format SportEasy modifié ?)`)
    index[col] = i + 1
  }

  const players: SportEasyPlayer[] = []
  const unmatched: string[] = []

  for (let r = 2; r <= ws.rowCount; r++) {
    const row = ws.getRow(r)
    const get = (c: Col) => row.getCell(index[c]).value
    const lastName = cellText(get("Nom")).trim()
    const firstName = cellText(get("Prénom")).trim()
    if (!lastName && !firstName) continue

    const n = (c: Col) => {
      try {
        return num(get(c)) ?? 0
      } catch (e) {
        throw new Error(`ligne ${r}, ${c} : ${(e as Error).message}`)
      }
    }
    const avg = num(get("Note moyenne"))
    const max = num(get("Note max"))
    const min = num(get("Note min"))
    const rated = max != null && avg != null && avg > 0

    const displayName = [tidyName(firstName), tidyName(lastName)].filter(Boolean).join(" ")
    const slug = findSlug(firstName, lastName)
    if (!slug) unmatched.push(displayName)

    players.push({
      slug,
      firstName: tidyName(firstName),
      lastName: tidyName(lastName),
      displayName,
      played: n("Matchs joués"),
      wins: n("Matchs gagnés"),
      draws: n("Matchs nuls"),
      losses: n("Matchs perdus"),
      goals: n("Buts"),
      assists: n("Passes décisives"),
      motm: n("Star du match"),
      rating: rated ? { avg, max, min: min ?? max } : null,
      cards: {
        yellow: n("Cartons jaunes"),
        red: n("Cartons rouges"),
        white: n("Cartons blancs"),
        blue: n("Cartons bleus"),
      },
    })
  }

  if (players.length === 0) throw new Error("export sans aucun joueur")
  return { players, unmatched }
}

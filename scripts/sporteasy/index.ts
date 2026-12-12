/**
 * Robot SportEasy → site.
 *
 *   npm run sporteasy                  connexion, export des stats et du calendrier des 2 équipes
 *   npm run sporteasy -- --headed      idem, navigateur visible (pour voir ce qu'il fait)
 *   npm run sporteasy -- --debug       garde captures, HTML et réponses réseau dans .sporteasy-debug/
 *   npm run sporteasy -- --from-files ~/Downloads
 *                                      sans connexion : relit des exports .xlsx déjà téléchargés
 *
 * Identifiants dans .env.local (jamais versionné) :
 *   SPORTEASY_EMAIL, SPORTEASY_PASSWORD
 *
 * Stats joueurs : export Excel de /stats/all/players (filtre « Tous les rôles »).
 * Matchs et scores : API JSON interne de SportEasy (celle qu'utilise leur site), appelée
 * avec la session du robot.
 *
 * Règle d'or : le robot ne casse jamais le site. Une équipe n'est réécrite que si toutes ses
 * données sont valides ; sinon l'ancien fichier reste en place, l'erreur va dans meta.json,
 * le code de sortie vaut 1 et une notification macOS prévient.
 */
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs"
import { mkdtemp } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { chromium, type APIRequestContext, type Page } from "playwright"
import { parseExport, seasonFromFilename } from "./parse-export"
import type { SportEasyMatch, SportEasyMeta, SportEasyTeamData, TeamId } from "./types"

const ROOT = path.resolve(__dirname, "../..")
const OUT_DIR = path.join(ROOT, "app/data/sporteasy")
const DEBUG_DIR = path.join(ROOT, ".sporteasy-debug")
const LOGIN_URL = "https://app.sporteasy.net/fr/login/"
const API = "https://api.sporteasy.net/v2.1"

const TEAMS: {
  id: TeamId
  name: string
  url: string
  exportPrefix: string
  /** Identifiant de l'équipe dans l'API SportEasy. */
  apiId: number
}[] = [
  {
    id: "fc-punjab",
    name: "Fc Punjab",
    url: "https://fc-punjab1.sporteasy.net",
    exportPrefix: "stats_fc-punjab_",
    apiId: 3393189,
  },
  {
    id: "mondayassos",
    name: "MondayAssos",
    url: "https://punjab-fc-mondayassos.sporteasy.net",
    exportPrefix: "stats_punjab-fc-mondayassos_",
    apiId: 4117626,
  },
]

// ---------- options ----------
const args = process.argv.slice(2)
const HEADED = args.includes("--headed")
const DEBUG = args.includes("--debug")
const fromIdx = args.indexOf("--from-files")
const FROM_FILES = fromIdx >= 0 ? path.resolve(args[fromIdx + 1]?.replace(/^~/, process.env.HOME ?? "~") ?? ".") : null

const envFile = path.join(ROOT, ".env.local")
if (existsSync(envFile)) process.loadEnvFile(envFile)

// ---------- utilitaires ----------
const log = (...m: unknown[]) => console.log("[sporteasy]", ...m)

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(readFileSync(file, "utf8")) as T
  } catch {
    return null
  }
}

function writeJsonAtomic(file: string, data: unknown) {
  const tmp = `${file}.tmp`
  writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n")
  renameSync(tmp, file)
}

function notify(message: string) {
  if (process.platform !== "darwin" || process.env.CI) return
  try {
    execFileSync("osascript", [
      "-e",
      `display notification ${JSON.stringify(message)} with title "Robot SportEasy" sound name "Basso"`,
    ])
  } catch {
    /* tant pis */
  }
}

async function debugSnapshot(page: Page, name: string) {
  if (!DEBUG) return
  mkdirSync(DEBUG_DIR, { recursive: true })
  await page.screenshot({ path: path.join(DEBUG_DIR, `${name}.png`), fullPage: true }).catch(() => {})
  writeFileSync(path.join(DEBUG_DIR, `${name}.html`), await page.content().catch(() => ""))
}

/** Premier élément visible parmi plusieurs façons de le trouver. */
async function firstVisible(page: Page, candidates: ReturnType<Page["locator"]>[], timeout = 10_000) {
  const end = Date.now() + timeout
  while (Date.now() < end) {
    for (const c of candidates) {
      const el = c.first()
      if (await el.isVisible().catch(() => false)) return el
    }
    await page.waitForTimeout(300)
  }
  return null
}

async function dismissCookies(page: Page) {
  const btn = await firstVisible(
    page,
    [page.getByRole("button", { name: /^\s*(tout accepter|accepter( et fermer)?|j'accepte|accept all|ok)\s*$/i })],
    2_000,
  )
  await btn?.click().catch(() => {})
}

// ---------- étapes en ligne ----------
async function login(page: Page) {
  const email = process.env.SPORTEASY_EMAIL
  const password = process.env.SPORTEASY_PASSWORD
  if (!email || !password) throw new Error("SPORTEASY_EMAIL ou SPORTEASY_PASSWORD manquant dans .env.local")

  await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" })
  await dismissCookies(page)

  const emailField = await firstVisible(page, [
    page.getByLabel(/e-?mail/i),
    page.locator('input[type="email"], input[name*="mail" i], input[name="username"]'),
  ])
  const passField = await firstVisible(page, [page.getByLabel(/mot de passe/i), page.locator('input[type="password"]')])
  if (!emailField || !passField) {
    await debugSnapshot(page, "login-form")
    throw new Error("formulaire de connexion introuvable")
  }
  await emailField.fill(email)
  await passField.fill(password)

  const submit = await firstVisible(page, [
    page.getByRole("button", { name: /se connecter/i }),
    page.locator('button[type="submit"], input[type="submit"]'),
  ])
  if (!submit) throw new Error("bouton « Se connecter » introuvable")
  await submit.click()

  try {
    await page.waitForURL((u) => !u.pathname.includes("/login"), { timeout: 30_000 })
  } catch {
    await debugSnapshot(page, "login-failed")
    throw new Error("connexion refusée (identifiants faux, captcha ou page modifiée)")
  }
  log("connecté")
}

/** Filtre « Filtrer par » → « Tous les rôles » (par défaut : « Joueur », qui oublie des joueurs). */
async function selectAllRoles(page: Page) {
  const control = page.locator("xpath=//*[@id='StatsTable']/preceding::*[contains(@class,'select__control')][1]")
  if ((await control.innerText().catch(() => "")).includes("Tous les rôles")) return
  await control.click()
  await page.locator(".select__option", { hasText: /^Tous les rôles$/ }).click()
  await page.waitForLoadState("networkidle")
  if (!(await control.innerText()).includes("Tous les rôles")) throw new Error("filtre « Tous les rôles » non appliqué")
}

async function downloadExport(page: Page, team: (typeof TEAMS)[number], dir: string): Promise<string> {
  await page.goto(`${team.url}/stats/all/players`, { waitUntil: "networkidle" })
  await dismissCookies(page)
  await selectAllRoles(page)
  await debugSnapshot(page, `${team.id}-stats`)

  const exportBtn = await firstVisible(page, [
    page.getByRole("button", { name: /export/i }),
    page.getByRole("link", { name: /export/i }),
    page.locator('[title*="xport" i], [aria-label*="xport" i], [data-tooltip*="xport" i], [data-tip*="xport" i]'),
    page.getByText(/^\s*exporter\s*$/i),
    // Bouton icône sans texte, juste à droite du filtre « Filtrer par : Joueur », avant le tableau.
    page.locator("xpath=//*[@id='StatsTable']/preceding::button[.//*[local-name()='svg']][1]"),
  ])
  if (!exportBtn) throw new Error("bouton « Exporter » introuvable sur la page des stats")

  let download
  try {
    ;[download] = await Promise.all([page.waitForEvent("download", { timeout: 8_000 }), exportBtn.click()])
  } catch {
    // L'export ouvre peut-être un menu (Excel / CSV).
    const item = await firstVisible(page, [page.getByText(/excel|xlsx/i), page.getByRole("menuitem")], 3_000)
    if (!item) {
      await debugSnapshot(page, `${team.id}-export-failed`)
      throw new Error("le clic sur « Exporter » n'a déclenché aucun téléchargement")
    }
    ;[download] = await Promise.all([page.waitForEvent("download", { timeout: 20_000 }), item.click()])
  }

  const file = path.join(dir, download.suggestedFilename())
  await download.saveAs(file)
  log(`${team.name} : export reçu (${download.suggestedFilename()})`)
  return file
}

type ApiSide = {
  score: string | null
  is_home: boolean | null
  is_current_team: boolean
  short_name: string
  full_name: string
  match_outcome: "victory" | "defeat" | "draw" | string | null
}
type ApiEvent = {
  id: number
  name: string
  start_at: string
  is_cancelled: boolean
  is_sportive: boolean
  is_past: boolean
  category: { type: string; localized_name: string } | null
  location: { name?: string; formatted_address?: string } | null
  opponent_left: ApiSide | null
  opponent_right: ApiSide | null
}

async function apiGet<T>(request: APIRequestContext, url: string): Promise<T> {
  const res = await request.get(url, { headers: { accept: "application/json" } })
  if (!res.ok()) throw new Error(`API SportEasy : HTTP ${res.status()} sur ${url.replace(API, "")}`)
  return (await res.json()) as T
}

const OUTCOME: Record<string, SportEasyMatch["result"]> = { victory: "W", defeat: "L", draw: "D", tie: "D" }

function toMatch(ev: ApiEvent): SportEasyMatch | null {
  const sides = [ev.opponent_left, ev.opponent_right]
  const us = sides.find((o) => o?.is_current_team)
  const them = sides.find((o) => o && !o.is_current_team)
  if (!us || !them) return null
  const num = (v: string | null) => (v == null || v === "" || Number.isNaN(Number(v)) ? null : Number(v))
  const scoreFor = num(us.score)
  const scoreAgainst = num(them.score)
  let result = us.match_outcome ? (OUTCOME[us.match_outcome] ?? null) : null
  if (!result && scoreFor != null && scoreAgainst != null)
    result = scoreFor > scoreAgainst ? "W" : scoreFor < scoreAgainst ? "L" : "D"
  return {
    id: String(ev.id),
    date: new Date(ev.start_at).toISOString(),
    title: ev.name,
    competition: ev.category?.localized_name ?? null,
    competitionType: ev.category?.type ?? null,
    opponent: them.short_name || them.full_name,
    home: us.is_home,
    location: ev.location?.name || ev.location?.formatted_address || null,
    played: ev.is_past && scoreFor != null,
    scoreFor,
    scoreAgainst,
    result: scoreFor == null ? null : result,
  }
}

/** Tous les matchs de la saison en cours, mois par mois. Renvoie aussi le nom de la saison. */
async function fetchMatches(request: APIRequestContext, team: (typeof TEAMS)[number]) {
  const seasons = await apiGet<{ results: { name: string; current: boolean; start_date: string; end_date: string }[] }>(
    request,
    `${API}/teams/${team.apiId}/seasons/`,
  )
  // Attention : le « slug_name » des saisons est trompeur (2025-2026 s'appelle « 2026-2027 »), on se fie à « current ».
  const season = seasons.results.find((s) => s.current)
  if (!season) throw new Error("aucune saison en cours dans SportEasy")

  const matches: SportEasyMatch[] = []
  const end = new Date(season.end_date)
  for (let d = new Date(season.start_date.slice(0, 7) + "-01"); d <= end; d.setMonth(d.getMonth() + 1)) {
    const url = `${API}/teams/${team.apiId}/events/?month=${d.getMonth() + 1}&year=${d.getFullYear()}&web=1`
    const page = await apiGet<{ results: ApiEvent[] }>(request, url)
    if (DEBUG) writeFileSync(path.join(DEBUG_DIR, `${team.id}-events-${d.toISOString().slice(0, 7)}.json`), JSON.stringify(page, null, 1))
    for (const ev of page.results) {
      if (!ev.is_sportive || ev.is_cancelled) continue
      const m = toMatch(ev)
      if (m) matches.push(m)
    }
  }
  const unique = [...new Map(matches.map((m) => [m.id, m])).values()]
  return { season: season.name, matches: unique.sort((a, b) => a.date.localeCompare(b.date)) }
}

// ---------- mode hors ligne ----------
function latestLocalExport(dir: string, prefix: string): string {
  const files = readdirSync(dir)
    .filter((f) => f.startsWith(prefix) && f.endsWith(".xlsx"))
    .map((f) => path.join(dir, f))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)
  if (!files[0]) throw new Error(`aucun fichier ${prefix}*.xlsx dans ${dir}`)
  return files[0]
}

// ---------- programme principal ----------
async function main() {
  mkdirSync(OUT_DIR, { recursive: true })
  if (DEBUG) mkdirSync(DEBUG_DIR, { recursive: true })
  const metaFile = path.join(OUT_DIR, "meta.json")
  const prevMeta = readJson<SportEasyMeta>(metaFile)
  const now = new Date().toISOString()

  const meta: SportEasyMeta = { lastRun: now, ok: true, teams: {} as SportEasyMeta["teams"] }
  for (const t of TEAMS) {
    meta.teams[t.id] = {
      lastSuccess: prevMeta?.teams?.[t.id]?.lastSuccess ?? null,
      error: null,
      warnings: [],
      unmatched: [],
    }
  }

  const tmp = await mkdtemp(path.join(tmpdir(), "sporteasy-"))
  const browser = FROM_FILES ? null : await chromium.launch({ headless: !HEADED })
  const context = browser ? await browser.newContext({ locale: "fr-FR", acceptDownloads: true }) : null
  const page = context ? await context.newPage() : null

  let loginError: string | null = null
  if (page) {
    try {
      await login(page)
    } catch (e) {
      loginError = (e as Error).message
    }
  }

  for (const team of TEAMS) {
    const status = meta.teams[team.id]
    const outFile = path.join(OUT_DIR, `${team.id}.json`)
    const previous = readJson<SportEasyTeamData>(outFile)
    try {
      if (loginError) throw new Error(loginError)

      const xlsx = FROM_FILES ? latestLocalExport(FROM_FILES, team.exportPrefix) : await downloadExport(page!, team, tmp)
      const season = seasonFromFilename(path.basename(xlsx))
      if (!season) throw new Error(`saison illisible dans le nom de l'export : ${path.basename(xlsx)}`)
      const { players, unmatched } = await parseExport(xlsx)
      status.unmatched = unmatched

      if (!/role_all/.test(path.basename(xlsx)))
        status.warnings.push(`export filtré par rôle (${path.basename(xlsx)}) : des joueurs peuvent manquer`)

      let matches: SportEasyMatch[] | null = previous?.season === season ? previous.matches : null
      if (context) {
        try {
          const res = await fetchMatches(context.request, team)
          if (res.season !== season) throw new Error(`saison du calendrier (${res.season}) ≠ saison de l'export (${season})`)
          matches = res.matches
        } catch (e) {
          status.warnings.push(`calendrier non mis à jour : ${(e as Error).message}`)
        }
      } else {
        status.warnings.push("mode --from-files : calendrier non mis à jour")
      }

      const data: SportEasyTeamData = {
        team: team.id,
        name: team.name,
        url: team.url,
        season,
        updatedAt: now,
        players,
        matches,
      }
      writeJsonAtomic(outFile, data)
      status.lastSuccess = now
      log(
        `${team.name} : ${players.length} joueurs, ${matches?.length ?? "?"} matchs` +
          (unmatched.length ? ` · hors site : ${unmatched.join(", ")}` : ""),
      )
      for (const w of status.warnings) log(`${team.name} : ⚠ ${w}`)
    } catch (e) {
      // Première ligne seulement : les messages Playwright contiennent tout un journal.
      status.error = (e as Error).message.split("\n")[0]
      meta.ok = false
      log(`${team.name} : ÉCHEC, anciennes données conservées. ${status.error}`)
      if (page) await debugSnapshot(page, `${team.id}-error`)
    }
  }

  await browser?.close()
  writeJsonAtomic(metaFile, meta)

  if (!meta.ok) {
    const failed = TEAMS.filter((t) => meta.teams[t.id].error).map((t) => t.name)
    notify(`Échec pour ${failed.join(", ")}. Le site garde les dernières données.`)
    process.exitCode = 1
  }
}

main().catch((e) => {
  console.error("[sporteasy] erreur inattendue :", e)
  notify("Erreur inattendue du robot. Le site garde les dernières données.")
  process.exitCode = 1
})

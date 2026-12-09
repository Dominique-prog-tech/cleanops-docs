// De instellingen van CleanOps voor de gedeelde filmmotor (adm-appkit/tools/filmgenerator, LEESMIJ.md) — sinds 26/10/2026.
// Playwright uit de bouwuitvoer van de Host, zoals beelden.mjs (app.mjs → PAKKET.playwright).
export { chromium } from '/Users/dominique/projects/adm-cleanops/src/Host/CleanOps.Host.Web/bin/Debug/net10.0/.playwright/package/index.mjs';
export { BASIS, stemGeheim, bunnyGeheim, appToestand } from './aansturing.mjs';
export { FILMS } from './draaiboek.mjs';
export const MAP = new URL('./', import.meta.url).pathname;

// ── DE RONDLEIDING NEEMT OP ALS EEN GEWONE KANTOORGEBRUIKER, NIET ALS OPERATOR (09/12/2026) ───────────────────────────────────
// Zoals CreditSoft (creditsoft-docs/tools/films-instellingen.mjs): de handleidingfilms draaien als de ontwikkelbeheerder, en die is
// operator — klantpil "Demo" in de kopbalk en een klantkeuze. De rondleiding gaat naar prospects, en de opdracht van content-hub
// (rondleiding-film.md, Dominique 09/12/2026) zegt: als een gewone kantoorgebruiker, zonder demopil. Dat is Demo kantoor
// (kantoor@ruimdienst-demo.be, rol Beheerder van de klant demo, gekoppeld op het ontwikkelplatform CLEANOPS-DEV; journaal 07/11).
// ⚠️ NIET de demo-kantoorgebruiker van de app (DemoOffice, kantoor.<code>@demo.cleanops.eu): die is "enkel app" en het web weigert hem.
// Het wachtwoord is een lokaal testwachtwoord in user-secrets van de Host (Film:Gebruiker, Film:Wachtwoord), nooit in git.
// ⚠️ Geen stille terugval op de beheerder: ontbreekt het geheim, dan stopt de ronde.
import { gebruiker as beheerder, wachtwoord as beheerderWw, meldAanFilm } from './aansturing.mjs';
import { PAKKET } from './app.mjs';
import { geheim } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/aansturing.mjs';
const RONDLEIDING = process.argv.includes('--uitvoering=rondleiding');
const kantoor = RONDLEIDING ? { naam: geheim(PAKKET.secrets, 'Film:Gebruiker'), ww: geheim(PAKKET.secrets, 'Film:Wachtwoord') } : null;
if (RONDLEIDING && (!kantoor.naam || !kantoor.ww))
  throw new Error('Film:Gebruiker / Film:Wachtwoord ontbreken in user-secrets van de Host: de rondleiding neemt NIET op als beheerder.');
export const gebruiker = RONDLEIDING ? kantoor.naam : beheerder;
export const wachtwoord = RONDLEIDING ? kantoor.ww : beheerderWw;
// Een kantoorgebruiker hoort bij één klant: geen klantkeuze.
export const meldAan = (page, user, ww, kiesTenant) => meldAanFilm(page, user, ww, RONDLEIDING ? false : kiesTenant);
// Demo kantoor staat niet bij de medewerkers, dus het planbord toont "U staat niet bij de medewerkers … Mezelf inplanbaar maken"
// (SelfPlanningCard). Wegklikken onthoudt de browser in localStorage; de motor begint elke film met een verse browser. Daarom hier,
// vóór elke pagina: verborgen, zoals na één klik op het kruisje. Niets in de databank.
export const extraInitScripts = RONDLEIDING ? [() => localStorage.setItem('cleanops.zelfInplannen.verborgen', '1')] : [];
// Voor bunny.mjs: de metadata bij elke video. Eén Bunny-library per pakket (Bunny:LibraryId in user-secrets).
export const PRODUCT = 'CleanOps';
export const BRON = 'cleanops-docs/tools/films.mjs';
// Voor `bunny.mjs naar-website`: de websitefilms als JSON IN deze repo, zoals Nimble; content-hub zet ze op cleanops-website
// (route nog af te spreken met content-hub, gevraagd 26/10/2026).
export const WEBSITE_FILMS = new URL('./website-films.json', import.meta.url).pathname;

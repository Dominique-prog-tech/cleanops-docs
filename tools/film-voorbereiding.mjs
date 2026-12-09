// ── DE VOORBEREIDING VAN DE RONDLEIDINGSFILM (09/12/2026) ─────────────────────────────────────────────────────────────
//
// Wat de film `cleanops` (draaiboek.mjs, uitvoering `rondleiding`) nodig heeft en wat de demovulling BEWUST niet zet. Draai dit na
// elke "Demo vullen" (node tools/demo-vullen.mjs) en vóór de opname van een taal:
//
//   node tools/film-voorbereiding.mjs
//
// Alles via de schermen, als Demo kantoor (Film:Gebruiker in user-secrets van de Host), zoals een kantoor het zelf zou doen:
//   1. De bedrijfsfiche: een tarief voor het werk ter plaatse (de app stelt de uren enkel voor met een uurtarief of starttarief,
//      hoofdstuk 4) en de wachttijd tussen twee rappels op 0 (zodat de rappel die de demo vandaag boekt meteen "toe is aan een
//      volgende rappel" op het dashboard, hoofdstuk 8). De demo laat het uurtarief bewust leeg (Dominique, 09/11/2026), en 14 dagen
//      wachttijd is de gewone instelling; daarom hier, en enkel lokaal.
//   2. De factuur voor Hoeve Ter Beke (de Peppol-klant van de demo), geboekt en nog niet verstuurd: de film verstuurt ze (hoofdstuk 6).
// Wat NIET hier staat en met de hand gebeurt: de app-clips in de simulator (draaiboek.mjs, toonClip). Het meerwerk van hoofdstuk 5
// (het voorstel in concept en de online aanvaarde offerte) komt sinds 09/12/2026 uit "Demo vullen" (VerzinMeerwerkUitDeAppAsync).

import { chromium } from './films-instellingen.mjs';
import { PAKKET, BASIS } from './app.mjs';
import { geheim, meldAan } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/aansturing.mjs';

const UURTARIEF = /^11\b.*Uitgevoerde werken/;          // reference.charges 11 "Uitgevoerde werken", eenheid UUR (demo)
const gebruiker = geheim(PAKKET.secrets, 'Film:Gebruiker'), ww = geheim(PAKKET.secrets, 'Film:Wachtwoord');
if (!gebruiker || !ww) throw new Error('Film:Gebruiker / Film:Wachtwoord ontbreken in user-secrets van de Host');

const b = await chromium.launch();
const p = await (await b.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } })).newPage();
await meldAan(p, BASIS, gebruiker, ww, false);
await p.goto(`${BASIS}/culture/set?c=nl-BE&redirectUri=%2F`); await p.waitForLoadState('networkidle');
const veld = (naam) => p.locator('.dxbl-fl-item').filter({ hasText: naam });

// 1 · De bedrijfsfiche
await p.goto(`${BASIS}/beheer/bedrijfsfiche`); await p.waitForLoadState('networkidle');
await veld(/^\s*Tarief werk ter plaatse/).locator('.dxbl-edit-btn-dropdown').first().click(); await p.waitForTimeout(600);
await p.getByRole('option', { name: UURTARIEF }).first().click(); await p.waitForTimeout(400);
await veld(/Wachttijd tussen twee rappels/).locator('input').first().click();
await p.keyboard.press('Meta+A'); await p.keyboard.type('0'); await p.keyboard.press('Tab'); await p.waitForTimeout(400);
await p.getByRole('button', { name: /^Bewaren$/ }).first().click(); await p.waitForTimeout(2000);
await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(800);
const tarief = await veld(/^\s*Tarief werk ter plaatse/).locator('input').first().inputValue();
const wacht = await veld(/Wachttijd tussen twee rappels/).locator('input').first().inputValue();
console.log(`Bedrijfsfiche: tarief werk ter plaatse "${tarief}", wachttijd tussen twee rappels ${wacht}`);
if (!UURTARIEF.test(tarief) || wacht.trim() !== '0') throw new Error('de bedrijfsfiche staat na het bewaren niet zoals gevraagd');

// 2 · De factuur voor Hoeve Ter Beke
await p.goto(`${BASIS}/facturatie`);
const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Hoeve Ter Beke' }).first();
if (!(await r.waitFor({ state: 'visible', timeout: 15000 }).then(() => true, () => false)))
  throw new Error('Hoeve Ter Beke staat niet in Facturatie: is de demo vers gevuld?');
await r.getByRole('button', { name: /^Factureren…$/ }).click();
const v = p.locator('.dxbl-modal:visible, [role=dialog]:visible').filter({ hasText: /\S/ }).last();
await v.getByRole('button', { name: /^Factuur boeken$/ }).click(); await p.waitForTimeout(800);
await p.getByRole('alertdialog').getByRole('button', { name: /^Boeken$/ }).click();
await p.waitForURL(/\/facturen\//, { timeout: 20000 });
const titel = p.getByText(/^Factuur 2026\d{4}$/).first(); await titel.waitFor({ timeout: 15000 });
console.log(`Hoeve Ter Beke: ${(await titel.innerText()).trim()} geboekt, nog niet verstuurd`);
await b.close();

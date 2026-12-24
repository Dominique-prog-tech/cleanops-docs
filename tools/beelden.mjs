// De handleidingbeelden van CleanOps, in NL en FR, uit de DEMO-tenant — beslist door Dominique op 29/09/2026.
//
//   node tools/beelden.mjs              alle beelden
//   node tools/beelden.mjs tarie        enkel de beelden waarvan de naam "tarie" bevat
//
// Vereist: de app draait lokaal (preview, https://localhost:7245) en de tenant "demo" bestaat en is gevuld
// (Platformbeheer → Conversie → Demo vullen, enkel zichtbaar in de demo).
//
// Naar het model van creditsoft-docs/tools/beelden.mjs, op de GEDEELDE kern (adm-appkit/tools/beeldgenerator):
//  - schermBesluit: een foutmelding, "geen toegang" of een te leeg scherm is nooit een beeld;
//  - vormBesluit:   wijkt de afmeting af van het bestaande beeld, dan NIET overschrijven maar melden;
//  - ontbrekendeTermen: staat wat de alt-tekst belooft ook op het scherm?
// ⚠️ "Een generator is niet af als hij werkt. Hij is af als hij WEIGERT wanneer hij het niet zeker weet." (kern-README)
//
// Beelden: docs/images/<naam>.png (NL) en <naam>-fr.png (FR). De pagina verwijst ernaar met een relatief pad:
//   ![volle zin](../images/tarieven-lijst.png "Korte titel")
// Een beeld zonder recept, of een recept zonder verwijzing in de pagina, wordt gemeld.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PAKKET } from './app.mjs';
import { BASIS, DEMO, meldAan, appToestand } from './aansturing.mjs';
const PAKKET_REPO_HOOFD = '/Users/dominique/projects/adm-cleanops';
import { NIET_SCHERMTEKST_BASIS, altTermen, ontbrekendeTermen, pngMaat, vormBesluit, schermBesluit }
  from '/Users/dominique/projects/adm-appkit/tools/beeldgenerator/kern.mjs';

// ⚠️ Vanaf CleanOps 0.5.134 (DevExpress 26.2.3) schrijft een lijst geen role="gridcell" meer op haar cellen. getByRole('gridcell', …) werkt nog (Playwright leidt
//    de rol af uit <td> in <table role="grid">), de CSS-zoeker [role=gridcell] niet. Gebruik daarom de gegevensrij: [role=row][data-visible-index] (24/12/2026).
const { chromium } = await import(PAKKET.playwright);

const HIER = new URL('.', import.meta.url).pathname;
const DOCS = join(HIER, '..', 'docs');
const BEELDEN = join(DOCS, 'images');
const filter = process.argv[2] ?? null;
const BREED = 1440, HOOG = 900;

// Wat NIET op een beeld hoort: het versienummer, de klok, schuifbalken (zie creditsoft-docs: VERBERG_VERSIE).
const VERBERG = '.nav-version, .adm-klok-vast, .dxbl-scroll-viewer-vert-scroll-bar, .dxbl-scroll-viewer-hor-scroll-bar'
  + ' { visibility: hidden !important; }'
  + '::-webkit-scrollbar, ::-webkit-scrollbar-track, ::-webkit-scrollbar-thumb { background: transparent !important; }';

// De weergave Uren van het planbord (CO-138): de knop Uren, en daarna Dag of Week. De sleutels zijn die van PlanningLayout.Key.
async function naarUren(p, stand) {
  await p.getByRole('button', { name: /^(Uren|Heures)$/ }).first().click();
  await p.locator('[data-uren-balk]').waitFor({ state: 'visible' });
  await p.locator(`[data-uren-stand="${stand}"]`).first().click();
  await p.waitForTimeout(800);
}
async function kiesDag(p, nr) { await p.locator('[data-dagtab]').nth(nr).click(); await p.waitForTimeout(800); }

// De week met het werk van de demo (23/11/2026). "Demo vullen" zet het in de week NA het vullen; weken later staat het in het verleden, en
// een vaste klik op "Volgende week" vond het niet meer (TimeoutError op het planbord, 23/11). Eerst de volgende week, dan terug, week per week
// tot vier weken: zonder werk geen beeld (het merkteken blijft de grendel), maar een oudere demo is geen reden om te weigeren.
async function naarDemoWeek(p) {
  // ⚠️ Na elke klik wachten tot de WEEK veranderd is (23/12/2026): het werk van de vorige week staat er nog tot het bord hertekend is, en dan
  // meldde de lus "gevonden" en toonde het beeld een lege week.
  const week = () => p.evaluate(() => document.querySelector('main').innerText.match(/\d{2}\/\d{2}\/\d{4} – \d{2}\/\d{2}\/\d{4}/)?.[0] ?? null);
  const klik = async naam => {
    let voor = null;
    for (let i = 0; i < 40 && !(voor = await week()); i++) await p.waitForTimeout(250);
    if (!voor) throw new Error('geen week gevonden op het planbord');
    await p.getByRole('button', { name: naam }).first().click();
    for (let i = 0; i < 40; i++) { if (await week() !== voor) { await p.waitForTimeout(800); return; } await p.waitForTimeout(250); }
    throw new Error('de week op het planbord veranderde niet na de klik');
  };
  // De browser onthoudt de weergave (CO-138): na een beeld in Uren stond hier enkel één dag, en dan is het werk van de week niet te vinden.
  await p.getByRole('button', { name: /^(Per medewerker|Par collaborateur)$/ }).first().click();
  await klik(/^(Volgende week|Semaine suivante) ▶$/);
  for (let i = 0; i <= 4; i++) {
    if (await p.getByText(/Mestkelder ledigen/).first().waitFor({ timeout: 4000 }).then(() => true, () => false)) return;
    await klik(/^◀ (Vorige week|Semaine précédente)$/);
  }
  await p.getByText(/Mestkelder ledigen/).first().waitFor();   // gooit met de gewone melding
}

// ── De recepten ──────────────────────────────────────────────────────────────────────────────────────────────
// naam · route · (optioneel) wat er na het openen gebeurt · (optioneel) magKortZijn met reden.
const tekstTaal = (nl, fr) => new RegExp(`${nl}|${fr}`);
// ⚠️ ELK RECEPT DRAAGT EEN MERKTEKEN (verwacht): een tekst die op DAT scherm staat en niet op het vorige. Het script
// WACHT erop en weigert het beeld zonder. Op 29/09/2026 heette een beeld "tarief-fiche" en toonde het de LIJST: de URL
// was al veranderd, het scherm nog niet hertekend — en geen enkele controle zag het, want de alt-controle had niets
// te meten (zie hieronder).
const SCHOTEN = [
  // Het dashboard (06/10/2026). Het merkteken is de uitleg ONDER de omzetgrafiek: die staat er pas als de grafieken geladen zijn —
  // de kaart erboven draagt haar titel ook tijdens het laden ("…"), en dan zou het beeld lege kaarten tonen.
  { naam: 'dashboard', route: '/', hoogte: 1180, verwacht: tekstTaal("Facturen min creditnota's", 'Factures moins notes de crédit') },
  // Tweestapsverificatie (passkeys aan sinds 12/10/2026): het scherm in zijn BEGINSTAND. De ontwikkelbeheerder heeft ze uit; ze
  // aanzetten voor een beeld zou zijn aanmelding wijzigen, dus de QR-code en de passkeys staan enkel in de tekst.
  { naam: 'tweestapsverificatie', route: '/account/2fa',
    verwacht: tekstTaal('Tweestapsverificatie staat uit', 'La vérification en deux étapes est désactivée'),
    magKortZijn: 'het scherm telt in zijn beginstand een uitleg, een melding en één knop' },
  { naam: 'tarieven-lijst', route: '/beheer/tarieven', verwacht: tekstTaal('Nieuw tarief', 'Nouveau tarif') },
  { naam: 'tarieven-tonen', route: '/beheer/tarieven', verwacht: tekstTaal('Ook gearchiveerd', 'Aussi archivés'),
    // Sinds 22/10/2026 de korte filterwoorden "Actief / Ook gearchiveerd" op elke beheerlijst.
    na: async p => { await p.getByText(/^(Actief|Actifs)$/).first().click(); } },
  { naam: 'tarief-fiche', route: '/beheer/tarieven', verwacht: tekstTaal('Tekst op de factuur', 'Texte sur la facture'),
    na: async p => { await openRij(p, DEMO.tarief); } },
  { naam: 'tarief-logboek', route: '/beheer/tarieven', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => { await openRij(p, DEMO.tarief); await p.getByText(tekstTaal('^Logboek$', '^Historique$')).first().click(); },
    magKortZijn: 'een logboek met twee regels is kort, en dat is juist' },
  // Het potlood bij de keuzelijst Tarief (CleanOps 0.5.57, vraag prospect Toon 09/11/2026): de tarievenlijst in een popup boven de
  // contractfiche. ⚠️ Het merkteken is de KOP van de popup ("Tarieven"): die tekst staat nergens op de contractfiche zelf, dus zonder
  // popup geen beeld. Het recept klikt NOOIT op Nieuw tarief of een rij: dat zou een tarief kiezen of maken in de demo.
  { naam: 'tarief-potlood', route: '/contracten', verwacht: tekstTaal('^Tarieven$', '^Tarifs$'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant);
      await p.getByText(tekstTaal('Volgende beurten', 'Prochains passages')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.locator('.adm-lookup-potlood').first().click();
      await p.locator('.adm-lookup-beheer .dxbl-grid').first().waitFor({ state: 'visible', timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // Factuurteksten: een lijst met een pop-upvenster (vier velden, geen fiche) en het logboek als zijlade.
  { naam: 'factuurteksten-lijst', route: '/beheer/factuurteksten', verwacht: tekstTaal('Nieuwe tekst', 'Nouveau texte') },
  { naam: 'factuurtekst-venster', route: '/beheer/factuurteksten',
    verwacht: tekstTaal('Wettelijke vermelding bij 6 % btw', 'Mention légale TVA 6 %'),
    na: async p => { await p.getByRole('row').filter({ hasText: DEMO.factuurtekst }).first().dblclick(); } },
  // Het journaal van ÉÉN tekst (Journaal-rail zoals Nimble en CreditSoft): eerst de rij aanklikken, dan de strook openen.
  { naam: 'factuurteksten-journaal', route: '/beheer/factuurteksten', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => {
      // ⚠️ De CEL met exact die code, niet hasText op de rij: dat is een hoofdletterongevoelige deeltekst, en "VOORW" zit
      // ook in "aannemingsvoorwaarden" van rij 9999 — die kwam eerst en werd aangeklikt (29/09/2026).
      await p.getByRole('gridcell', { name: DEMO.gewijzigdeFactuurtekst, exact: true }).first().click();
      // ⚠️ Op de KLASSE van de zijlade-strook en niet op de naam: /logboek|journal/ ving in het Frans eerst een ander
      // element. En enkel klikken als ze ZICHTBAAR is: het paneel onthoudt dat het open stond (DrawerId), en dan is
      // de strook weg — de Franse ronde liep daarop vast.
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
    } },
  // Mailteksten en Mailafzenders (mailpakket, vrijgave 07/10/2026). De demo heeft GEEN eigen tekst (standaardteksten, wat een nieuwe klant
  // ziet) maar wel een afzender op Factuur en Creditnota: die naam in de kolom Afzender is het merkteken dat de demo gevuld is.
  { naam: 'mailteksten-lijst', route: '/beheer/mailteksten', verwacht: /Ruimdienst Demo facturatie/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // De fiche van Factuur, op het tabblad van de taal van het scherm (NL: Nederlands staat al open; FR: Français aanklikken).
  // ⚠️ Beide taaltabbladen staan in de DOM, en in de Franse ronde draagt het VERBORGEN tabblad Nederlands dezelfde badge "Texte standard
  // de CleanOps" — eerst in de DOM, dus het merkteken van de hoofdlus (eerste treffer, zichtbaar) faalde (07/10/2026). Daarom wacht het
  // recept zelf op een ZICHTBARE badge, en is het merkteken de terugknop, die maar één keer op het scherm staat.
  { naam: 'mailtekst-fiche', route: '/beheer/mailteksten/invoice', verwacht: tekstTaal('← Mailteksten', "← Textes d'e-mail"),
    na: async (p, taal) => {
      if (taal.startsWith('fr')) await p.getByText(/^Français$/).first().click();
      await wachtOpZichtbaar(p, tekstTaal('Standaardtekst van CleanOps', 'Texte standard de CleanOps'));
      await p.waitForTimeout(800);
    } },
  // ⚠️ De kolom ADM One vult zich NA het tonen (de hub wordt nagevraagd): wachten tot "wordt nagevraagd…" weg is. De demo-afzender draagt
  // een verzonnen domein, dus ADM One zegt "niet aanvaard" — en de melding boven de lijst legt uit wat dat betekent.
  // ⚠️ Merkteken = die status, NIET het adres: de verborgen journaalstrook draagt het adres van de eerste rij in haar titel, en die kwam
  // eerst (07/10/2026, zelfde val als facturen-lijst). De status bewijst bovendien dat ADM One geantwoord heeft.
  { naam: 'mailafzenders-lijst', route: '/beheer/mailafzenders', verwacht: tekstTaal('niet aanvaard', 'non approuvée'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
      await p.waitForFunction(() => !/wordt nagevraagd…|vérification…/.test(document.querySelector('main')?.innerText ?? ''), null, { timeout: 15000 });
    } },
  // Klanten (vrijgave 30/09/2026): lijst, fiche en een uitvoeringsadres — uit de tien demoklanten
  // (DemoDataGenerator.VerzinKlantenAsync). Het merkteken van de lijst is het LABEL "geblokkeerd": dat staat enkel naast
  // Garage Demo & Zonen, dus het bewijst dat de demo gevuld is en de lijst hertekend.
  { naam: 'klanten-lijst', route: '/klanten', verwacht: tekstTaal('geblokkeerd', 'bloqué'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // ⚠️ HOGER dan de standaard: de opmerkingen staan onderaan het tabblad Fiche, en die horen op het beeld.
  // ⚠️ PER TAAL EEN ANDERE KLANT: de Franse ronde neemt de Franstalige voorbeeldklant, anders staan er Nederlandse
  // opmerkingen en instructies op een Frans beeld (handleiding-schrijfregels §4, gezien op 30/09/2026).
  { naam: 'klant-fiche', route: '/klanten', verwacht: tekstTaal('Opmerkingen', 'Remarques'), hoogte: 1260,
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant); } },
  { naam: 'klant-adres', route: '/klanten', verwacht: tekstTaal('Bereikbaarheid', 'Accessibilité'), hoogte: 1180,
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
      await p.getByText(/^(Adressen|Adresses) \(/).first().click();
      await p.getByRole('row').filter({ hasText: fr ? DEMO.klantAdresTelefoonFr : DEMO.klantAdresTelefoon }).first().dblclick();
      await p.waitForURL(/\/adres\/[0-9a-f-]{36}$/, { timeout: 15000 });
    } },
  // Adressen samenvoegen en verplaatsen, en het tabblad Werkorders van een adres (vrijgave 08/10/2026). De vensters worden enkel
  // GEOPEND, nooit bevestigd: de beeldronde verandert niets aan de demo. Per taal de eigen voorbeeldklant, zoals klant-adres.
  // ⚠️ Het samenvoegvenster: de twee DUBBELE adressen van de voorbeeldklant (DemoDataGenerator: het tweede heeft een e-mail die het
  // eerste mist en een ander telefoonnummer) — zo staan "Aangevuld" én "Gaat niet mee" op het beeld; dat laatste is het merkteken.
  { naam: 'klant-adressen-samenvoegen', route: '/klanten', verwacht: tekstTaal('Gaat niet mee', 'Ne sera pas repris'), hoogte: 1000,
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
      await p.getByText(/^(Adressen|Adresses) \(/).first().click();
      const dubbel = p.getByRole('row').filter({ hasText: fr ? 'Rue des Tilleuls' : 'Kortrijksesteenweg' });
      await dubbel.first().waitFor();
      for (let i = 0; i < 2; i++) { await dubbel.nth(i).getByRole('checkbox').first().click({ force: true }); await p.waitForTimeout(300); }
      await p.getByRole('button', { name: fr ? 'Fusionner…' : 'Samenvoegen…' }).click();
    } },
  // Het verplaatsvenster: het uitgewerkte adres (contract en werkorders) naar een andere demoklant, gekozen in de klantzoeker. Het
  // merkteken is de zin "Gaat mee naar" — die verschijnt pas NA de keuze van de klant.
  { naam: 'klant-adres-verplaatsen', route: '/klanten', verwacht: tekstTaal('Gaat mee naar', 'Vont à'),
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
      await p.getByText(/^(Adressen|Adresses) \(/).first().click();
      const rij = p.getByRole('row').filter({ hasText: fr ? DEMO.klantAdresTelefoonFr : DEMO.klantAdresTelefoon }).first();
      await rij.waitFor();
      await rij.getByRole('checkbox').first().click({ force: true });
      await p.getByRole('button', { name: fr ? 'Déplacer vers un client…' : 'Verplaatsen naar klant…' }).click();
      const zoeker = p.locator('.dxbl-popup:not(.dxbl-popup-hidden) input').first();
      await zoeker.fill(fr ? 'Dubois' : 'Zonnedal');
      await p.getByText(fr ? 'choisir' : 'kies', { exact: true }).first().click();
    } },
  // Het tabblad Werkorders van het uitgewerkte adres: de werkorders van het contract van de voorbeeldklant hangen eraan.
  { naam: 'klant-adres-werkorders', route: '/klanten', verwacht: tekstTaal('Instructies', 'Instructions'),
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
      await p.getByText(/^(Adressen|Adresses) \(/).first().click();
      await p.getByRole('row').filter({ hasText: fr ? DEMO.klantAdresTelefoonFr : DEMO.klantAdresTelefoon }).first().dblclick();
      await p.waitForURL(/\/adres\/[0-9a-f-]{36}$/, { timeout: 15000 });
      await p.getByText(/^(Werkorders|Ordres de travail) \(/).first().click();
    } },
  // Het memovenster op de klantfiche (07/10/2026): de memo MET herinneringsdatum (DemoDataGenerator.VerzinMemosAsync), zodat het vinkje
  // Afgehandeld op het beeld staat. Per taal de eigen voorbeeldklant, zoals klant-fiche.
  { naam: 'klant-memo', route: '/klanten', verwacht: tekstTaal('Memo — ', 'Mémo — '),
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
      await p.getByRole('tab', { name: /^(Journaal|Journal)$/ }).click();   // sinds 22/10/2026 onder het tabblad Journaal
      await p.getByText(/^(Memo's|Mémos) \(/).first().click();
      await p.getByRole('row').filter({ hasText: fr ? 'Le syndic demande' : 'Vraagt een offerte' }).first().dblclick();
      await p.waitForTimeout(500);
    } },
  // Medewerkers (vrijgave 30/09/2026): lijst, fiche, het tabblad Verlof en het verlofvenster — uit de tien demomedewerkers
  // (DemoDataGenerator.VerzinMedewerkersAsync). ⚠️ PER TAAL EEN ANDERE MEDEWERKER, zoals bij Klanten: de verlofomschrijvingen
  // van Julien Lambert zijn Frans.
  // ⚠️ Het merkteken van de lijst is de TWEEDE rij (Pieter Claeys), niet de voorbeeldmedewerker: die staat bovenaan, is dus de
  // gefocuste rij, en draagt daarmee óók de titel van de VERBORGEN journaalstrook — getByText(...).first() nam die en wachtte
  // vergeefs tot ze zichtbaar werd (30/09/2026).
  { naam: 'medewerkers-lijst', route: '/medewerkers', verwacht: /Pieter Claeys/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // ⚠️ HOGER dan de standaard: het blok Inzet en werkregime staat onderaan het tabblad Fiche, en dat hoort op het beeld.
  // ⚠️ 1260 sinds 02/10/2026: de rij "Kleur in de planning" kwam erbij, en op 1180 viel ze half onder de knopbalk (gemeten).
  { naam: 'medewerker-fiche', route: '/medewerkers', verwacht: tekstTaal('Inzet en werkregime', 'Affectation et régime de travail'),
    hoogte: 1260,
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.medewerkerFr : DEMO.medewerker); } },
  // ⚠️ Het merkteken is een OMSCHRIJVING in het raster, niet de tabtitel: die staat er al vóór de periodes geladen zijn.
  { naam: 'medewerker-verlof', route: '/medewerkers', verwacht: tekstTaal('Herfstverlof', "Congé d'automne"),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.medewerkerFr : DEMO.medewerker);
      await p.getByText(/^(Verlof|Congés) \(/).first().click();
    } },
  // Het venster van een BESTAANDE periode: dan staan de velden ingevuld en het aantal verlofdagen eronder (4 voor een week van
  // vier werkdagen). ⚠️ Het merkteken is de KOP van het venster, niet een veldnaam: "Omschrijving" staat ook als kolomkop.
  { naam: 'medewerker-verlof-venster', route: '/medewerkers', verwacht: tekstTaal('Verlof wijzigen', 'Modifier le congé'),
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await openRij(p, fr ? DEMO.medewerkerFr : DEMO.medewerker);
      await p.getByText(/^(Verlof|Congés) \(/).first().click();
      await p.getByRole('row').filter({ hasText: fr ? "Congé d'automne" : 'Herfstverlof' }).first().dblclick();
    } },
  // App-toegang (vrijgave van de app, 25/10/2026): enkel het BLOK, als element. De demo voor de handleiding krijgt bewust geen app-account
  // (DemoDriver: enkel in een proef), dus het beeld toont de beginstand met de knop om toegang te geven — de eerste stap van de uitleg.
  { naam: 'medewerker-app-toegang', route: '/medewerkers', verwacht: tekstTaal('Geen app-toegang', "Pas d'accès à l'app"),
    element: '#app-toegang',
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.medewerkerFr : DEMO.medewerker); } },
  // Leveranciers (vrijgave 05/10/2026, module Aankoop laag 1): lijst, fiche en logboek — uit de zes demoleveranciers
  // (VerzinLeveranciersAsync). ⚠️ Het merkteken van de lijst is de TWEEDE rij (Garage Desmet), om dezelfde reden als bij de
  // medewerkers: de eerste rij is gefocust en draagt ook de titel van de verborgen journaalstrook.
  { naam: 'leveranciers-lijst', route: '/leveranciers', verwacht: /Garage Desmet/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // Hoger dan de standaard: de blokken Betaling en Opmerkingen staan onderaan het tabblad Fiche. ⚠️ 1300 en niet 1180: daarop viel het
  // blok Opmerkingen half onder de knopbalk (gezien op het eerste beeld, 05/10/2026).
  { naam: 'leverancier-fiche', route: '/leveranciers', verwacht: tekstTaal('Standaard btw-code', 'Code TVA par défaut'),
    hoogte: 1300,
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.leverancierFr : DEMO.leverancier); } },
  // Het tabblad Aankoopdocumenten (module Aankoop laag 3, 06/10/2026): saldo, Betaling ingeven en de documenten. NL Rioolservice Zeeland
  // (een deelbetaling: Totaal en Openstaand verschillen), FR Pompes Delhaye — NIET de voorbeeldleverancier Filterhandel Vandamme: die
  // is in de demo volledig betaald, en dan staat de knop Betaling ingeven er niet.
  { naam: 'leverancier-aankoopdocumenten', route: '/leveranciers', verwacht: tekstTaal('Openstaand saldo', 'Solde ouvert'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.leverancierFr : 'Rioolservice Zeeland BV');
      await p.getByText(/^(Aankoopdocumenten|Documents d'achat) \(/).first().click();
    } },
  { naam: 'leverancier-logboek', route: '/leveranciers', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.leverancierFr : DEMO.leverancier);
      await p.getByRole('tab', { name: /^(Journaal|Journal)$/ }).click();   // sinds 22/10/2026 onder het tabblad Journaal
      await p.getByText(tekstTaal('^Logboek$', '^Historique$')).first().click();
    } },
  // Aankoopfacturen (vrijgave 06/10/2026, module Aankoop laag 2): de lijst en de fiche met twee btw-tarieven — uit de zes demo-
  // aankoopfacturen (VerzinAankoopfacturenAsync). Merkteken van de lijst: een TWEEDE rij (de eerste is gefocust, zie leveranciers).
  { naam: 'aankoopfacturen-lijst', route: '/aankoopfacturen', verwacht: /IJzerwaren De Clercq/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'aankoopfactuur-fiche', route: '/aankoopfacturen', verwacht: tekstTaal('Tarief toevoegen', 'Ajouter un taux'),
    hoogte: 1100,
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.aankoopFr : DEMO.aankoop); } },
  // De proefzending (Aankoop laag 6, 06/10/2026), zoals factuur-proef: het venster met een voorbeeldadres, NIET verstuurd — het
  // merkteken is de uitleg in het venster.
  { naam: 'aankoopfactuur-proef', route: '/aankoopfacturen', verwacht: tekstTaal('blijft wijzigbaar', 'reste modifiable'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.aankoopFr : DEMO.aankoop);
      await p.getByRole('button', { name: /^(Proef naar de boekhouding…|Essai vers la comptabilité…)$/ }).click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      const veld = venster.locator('input').first();
      await veld.click(); await veld.fill('aankoop@kantoor-demo.be'); await p.keyboard.press('Tab');
      await p.evaluate(() => document.activeElement?.blur());
    } },
  // Bestand naar de boekhouder (vraag van Nonstop, 25/11/2026): het venster met één opgeladen bestand. ⚠️ Het bestand komt NIET uit Demo
  // vullen: laad in de demo eerst via dit venster kasticket-shell.pdf op (Leverancier Shell, Datum 24/11/2026, Omschrijving Diesel
  // bestelwagen). Zonder dat bestand weigert het merkteken het beeld. De melding "de export staat uit" verbergt het recept: de demo heeft
  // de aankoopexport uit, een klant die deze knop gebruikt heeft ze aan en ziet die melding niet. Het recept laadt niets op.
  { naam: 'aankoopfacturen-bestand', route: '/aankoopfacturen', verwacht: /kasticket-shell\.pdf/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
      // Sinds 25/11/2026 één menu Boekhouding met dit venster en Naar de boekhouding…
      await p.getByRole('button', { name: /^(Boekhouding|Comptabilité)$/ }).first().click();
      await p.getByRole('menuitem', { name: /^(Bestand naar de boekhouder…|Fichier pour le comptable…)$/ }).click();
      await p.addStyleTag({ content: '[data-bestanden-reden] { display: none !important; }' });
    } },
  // Binnengekomen documenten (vrijgave 06/10/2026, Aankoop laag 4). De documenten komen uit de ONTWIKKEL-INBOX van de app
  // (PeppolDevelopmentInbox: enkel in Development, met de vlag Peppol:OntwikkelInbox) — vier voor de demo. ⚠️ Herstart de preview vóór
  // deze beelden als er al documenten verwerkt werden: de ontwikkel-inbox onthoudt wat bevestigd is tot de app herstart, en een
  // verwerkt document staat niet meer in de lijst. Merkteken van de lijst: Rioolinspectie Noord bv, de onbekende leverancier.
  { naam: 'binnengekomen-documenten-lijst', route: '/binnengekomen-documenten', verwacht: /Rioolinspectie Noord/ },
  // Verwerken van het document van Pompes Delhaye (twee tarieven): de voorgevulde fiche met de kaart Peppol-document. Verwerken
  // bewaart een kopie van het document, maar maakt nog geen factuur — het beeld laat niets achter dat een volgend beeld verandert.
  { naam: 'peppol-verwerken', route: '/binnengekomen-documenten', hoogte: 1000,
    verwacht: tekstTaal('Pompe de relevage', 'Pompe de relevage'),
    na: async p => { await verwerk(p, /Pompes Delhaye/); } },
  { naam: 'peppol-leverancier-aanmaken', route: '/binnengekomen-documenten',
    verwacht: tekstTaal('Leverancier aanmaken', 'Créer le fournisseur'),
    na: async p => { await verwerk(p, /Rioolinspectie Noord/); } },
  // Openstaande posten leveranciers (vrijgave 06/10/2026, module Aankoop laag 3): gegroepeerd per leverancier met het saldo. Merkteken:
  // Rioolservice Zeeland, de deelbetaling uit de demo (VerzinLeveranciersBetalingenAsync).
  { naam: 'openstaande-posten-leveranciers-lijst', route: '/openstaande-posten-leveranciers', verwacht: /Rioolservice Zeeland/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // Betalingsvoorstel (vrijgave 06/10/2026, Aankoop laag 5): het voorstel van de demo (VerzinBetalingsvoorstelAsync: drie open
  // documenten bij drie leveranciers), het venster Nieuw voorstel, en het SEPA-venster in zijn twee stappen. Pompes Delhaye heeft een
  // IBAN en een gestructureerde mededeling (één overschrijving); IJzerwaren De Clercq en Rioolservice Zeeland hebben geen IBAN en
  // staan als overgeslagen in het venster. Merkteken van de lijst: Rioolservice Zeeland, NIET de eerste rij (die is gefocust).
  { naam: 'betalingsvoorstel-lijst', route: '/betalingsvoorstel', verwacht: /Rioolservice Zeeland/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'betalingsvoorstel-nieuw', route: '/betalingsvoorstel', verwacht: tekstTaal('Tot de vervaldag', "Jusqu'à l'échéance"),
    na: async p => {
      await p.getByRole('button', { name: /^(Nieuw voorstel|Nouvelle proposition)$/ }).first().click();
      // Geen focus op het beeld: anders staat de dag van de datum blauw geselecteerd (gezien 06/10/2026).
      await p.getByText(/Tot de vervaldag|Jusqu'à l'échéance/).first().waitFor();
      // ⚠️ Het venster zet de focus pas NA het tekenen in het datumveld: eerst daarop wachten, dan pas wegnemen (een eerste versie
      // nam de focus te vroeg weg en het beeld toonde de dag nog blauw).
      await p.waitForFunction(() => document.activeElement?.tagName === 'INPUT', null, { timeout: 5000 }).catch(() => {});
      await p.evaluate(() => document.activeElement?.blur());
    } },
  { naam: 'betalingsvoorstel-sepa', route: '/betalingsvoorstel', verwacht: tekstTaal('staan niet in het bestand', 'ne figurent pas dans le fichier'),
    na: async p => {
      await p.getByRole('button', { name: /^(SEPA-bestand|Fichier SEPA)$/ }).first().click();
      await p.getByText(/staan niet in het bestand|ne figurent pas dans le fichier/).first().waitFor();
      // ⚠️ Het venster zet de focus pas NA het tekenen in het datumveld: eerst daarop wachten, dan pas wegnemen (een eerste versie
      // nam de focus te vroeg weg en het beeld toonde de dag nog blauw).
      await p.waitForFunction(() => document.activeElement?.tagName === 'INPUT', null, { timeout: 5000 }).catch(() => {});
      await p.evaluate(() => document.activeElement?.blur());
      // ⚠️ 23/11/2026: sinds de lijst per overschrijving (AB-8) zet het datumveld de focus en de selectie van de dag pas NA die eerste blur
      // terug — het beeld toonde "23" blauw. Even wachten, opnieuw wegnemen, en de selectie leegmaken.
      await p.waitForTimeout(600);
      await p.evaluate(() => { document.activeElement?.blur(); window.getSelection()?.removeAllRanges(); });
    } },
  // Stap 2: na een klik op de downloadknop. ⚠️ Het downloaden zelf wordt TEGENGEHOUDEN (preventDefault in de capture-fase): de app
  // ziet de klik en toont de bevestiging, maar er komt geen bestand — en "Markeer als betaald" wordt NIET aangeklikt, anders verdwijnt
  // het voorstel van de demo uit de volgende beelden.
  { naam: 'betalingsvoorstel-betaald', route: '/betalingsvoorstel', verwacht: tekstTaal('Markeer als betaald', 'Marquer comme payés'),
    na: async p => {
      await p.getByRole('button', { name: /^(SEPA-bestand|Fichier SEPA)$/ }).first().click();
      await p.evaluate(() => document.addEventListener('click', e => {
        if (e.target instanceof Element && e.target.closest('a[download]')) e.preventDefault();
      }, true));
      await p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last()
        .getByRole('link', { name: /^(SEPA-bestand downloaden|Télécharger le fichier SEPA)$/ }).click({ timeout: 15000 });
    } },
  // Verlofsaldi (vrijgave 02/10/2026): de lijst en het venster van één medewerker — uit de demo (VerzinMedewerkersAsync:
  // toekenningen voor dit en vorig jaar, Lies Maes enkel vorig jaar, Nina's brugdag op 0 dagen). ⚠️ Vul de demo opnieuw vóór
  // deze beelden: "2025 overnemen" in een test vult Lies, en dan klopt het beeld niet meer met de tekst.
  // ⚠️ Het merkteken van de lijst is NIET de eerste rij (Bart De Smet): die is gefocust en draagt de titel van de verborgen
  // journaalstrook — dezelfde val als bij Medewerkers.
  { naam: 'verlofsaldi-lijst', route: '/verlofsaldi', verwacht: /Pieter Claeys/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // Het venster: per taal de eigen voorbeeldmedewerker, zodat zijn boekingen in de taal van het beeld staan. Merkteken = de kop
  // van het boekingenblok, die enkel in het venster staat ("Omschrijving" staat ook in de lijst van andere schermen).
  { naam: 'verlofsaldo-venster', route: '/verlofsaldi', verwacht: tekstTaal('Boekingen van', 'Réservations de'),
    na: async (p, taal) => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
      await p.getByRole('row').filter({ hasText: taal === 'fr-BE' ? DEMO.medewerkerFr : DEMO.medewerker }).first().dblclick();
    } },
  // Verlofkalender (03/10/2026). Het rooster op de VORIGE maand: daar staan in de demo alle soorten (ziekte, ander, een halve dag);
  // deze maand enkel verlof. ⚠️ Het merkteken is een gekleurde ZIEKTE-cel en niet de paginatitel — die staat ook boven een lege maand.
  { naam: 'verlofkalender-rooster', route: '/verlofkalender', verwacht: /Tom Verbeke/,
    na: async p => {
      await p.getByRole('button', { name: /^(Vorige maand|Mois précédent)$/ }).click();
      await p.locator('.vk-tabel tbody .vk-ziekte').first().waitFor({ timeout: 15000 });
    } },
  // Slepen over vier vrije dagen van Tom Verbeke (de 12e tot de 15e van deze maand) opent het venster met die periode. Met de MUIS van
  // Playwright, in stappen, zodat elke cel haar mouseenter krijgt. ⚠️ Het recept klikt NOOIT op Opslaan.
  { naam: 'verlofkalender-boeken', route: '/verlofkalender', verwacht: tekstTaal('Verlof boeken — Tom Verbeke', 'Réserver un congé — Tom Verbeke'),
    na: async p => {
      const rij = p.locator('.vk-tabel tbody tr').filter({ hasText: 'Tom Verbeke' }).first();
      await rij.waitFor({ timeout: 15000 });
      const cel = async n => { const b = await rij.locator('td').nth(n).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
      // De eerste reeks van VIER gewone werkdagen (een cel zonder klasse: geen verlof, ziekte of vrije dag). Geen vaste dagen meer: de
      // demo zet haar verlof en ziekte RELATIEF tegenover vandaag, dus ze schuiven mee — 22/10/2026 raakte 5–9 de ziekte, 26/10/2026 raakte
      // 12–15 ze opnieuw (ziekte 12–13). td 0 is de naam; td n is dag n van de maand.
      const vrij = await rij.locator('td').evaluateAll(tds => tds.map(td => td.className.trim() === ''));
      let begin = -1;
      for (let n = 1; n + 3 < vrij.length && begin < 0; n++) if (vrij[n] && vrij[n + 1] && vrij[n + 2] && vrij[n + 3]) begin = n;
      if (begin < 0) throw new Error('geen vier opeenvolgende vrije werkdagen voor Tom Verbeke in deze maand');
      const van = await cel(begin), tot = await cel(begin + 3);
      await p.mouse.move(van.x, van.y); await p.mouse.down();
      await p.mouse.move(tot.x, tot.y, { steps: 12 }); await p.waitForTimeout(300);
      await p.mouse.up();
    } },
  // De lijst: merkteken = Nina Van Hecke, met haar brugdag op 0 dagen. Sinds 22/10/2026 ZONDER waarschuwing: die dag (een donderdag)
  // werkt ze volgens haar regime niet, en enkel een 0 op een werkdag is een gat (LeaveBalanceRules.OpEenWerkdag).
  { naam: 'verlofkalender-lijst', route: '/verlofkalender/lijst', verwacht: /Nina Van Hecke/ },
  // Verlofaanvragen uit de app (demopunt 4, 26/10/2026). De demo legt per taal een wachtende aanvraag (DemoDataGenerator.VerzinMedewerkersAsync):
  // het merkteken is de opmerking van de Franse, die enkel op deze lijst staat. Het venster: per taal de eigen voorbeeldmedewerker, zodat
  // de opmerking in de taal van het beeld staat. ⚠️ Het recept klikt NOOIT op Goedkeuren of Weigeren: dat boekt verlof in de demo.
  { naam: 'verlofaanvragen-lijst', route: '/verlofaanvragen', verwacht: /Visite familiale/ },
  { naam: 'verlofaanvraag-venster', route: '/verlofaanvragen',
    verwacht: tekstTaal('Verlofaanvraag — Tom Verbeke', 'Demande de congé — Julien Lambert'),
    na: async (p, taal) => {
      await p.getByRole('row').filter({ hasText: taal === 'fr-BE' ? DEMO.medewerkerFr : DEMO.medewerker }).first().dblclick();
    } },
  // Werkorders (vrijgave 02/10/2026): lijst, fiche (bovenaan en het blok Facturatie), een nieuwe werkorder en de leveringsbon —
  // uit de demo (DemoDataGenerator.VerzinContractenEnWerkordersAsync). ⚠️ PER TAAL EEN ANDERE WERKORDER, zoals bij Klanten: de
  // Franse ronde neemt die van Résidence Les Tilleuls, anders staan er Nederlandse instructies op een Frans beeld — en de
  // leveringsbon volgt de taal van de werkorder, niet die van het scherm.
  // ⚠️ Sinds werklijst A3 (09/10/2026) staat de kolom Werf standaard verborgen: het merkteken is de klant, niet de werfnaam.
  { naam: 'werkorders-lijst', route: '/werkorders', verwacht: /Tuincentrum De Linde/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'werkorder-fiche', route: '/werkorders', verwacht: tekstTaal('Instructies werknemer', 'Instructions au collaborateur'),
    hoogte: 1180,
    na: async (p, taal) => { await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf); } },
  // Het blok Facturatie staat onderaan de fiche (werkpunt C12): ernaartoe schuiven, het merkteken is een veld uit dat blok.
  { naam: 'werkorder-facturatie', route: '/werkorders', verwacht: tekstTaal('Klantreferentie', 'Référence client'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      // ⚠️ Wachten tot de fiche staat, en dan in de pagina schuiven: een locator die vóór de laatste hertekening gevonden werd,
      // hangt niet meer in de DOM (02/10/2026, "Element is not attached").
      await p.getByText(tekstTaal('^Klantreferentie$', '^Référence client$')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.waitForTimeout(500);
      await p.evaluate(() => [...document.querySelectorAll('h2')].find(h => /^(Facturatie|Facturation)$/.test(h.textContent.trim()))
        ?.scrollIntoView({ block: 'start' }));
    } },
  // Het tabblad Tijd (vrijgave van de app, 25/10/2026): de demo zet op de uitgewerkte werkorder een verplaatsing en een registratie met de
  // hand (DemoDataGenerator, "De tijd op de twee uitgewerkte werkorders"). Het merkteken is die OMSCHRIJVING, niet de tabtitel: die staat er
  // al vóór het raster geladen is.
  { naam: 'werkorder-tijd', route: '/werkorders', verwacht: tekstTaal('Teller vergeten te stoppen', "Oublié d'arrêter le chrono"),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      // ⚠️ De titel is "Tijd" ZONDER aantal tot het tabblad open is: het aantal komt pas wanneer het raster geladen is (25/10/2026).
      await p.getByText(/^(Tijd|Temps)( \(\d+\))?$/).filter({ visible: true }).first().click();
    } },
  // Getekend door de klant (demopunt 7, 26/10/2026): de kaart bovenaan de werkorderfiche. Sinds 26/10/2026 tekent de demo zelf
  // (DemoDataGenerator.VerzinHandtekeningenAsync): de twee camera-inspecties, 900151 bij Tuincentrum De Linde (NL) en 900152 bij Résidence
  // Les Tilleuls (FR). Ze komen NA de nummering van de andere werkorders, dus hun nummer verschuift niet.
  { naam: 'werkorder-getekend', route: '/werkorders', verwacht: tekstTaal('Getekend door de klant', 'Signé par le client'),
    na: async (p, taal) => { await openWerkorder(p, taal === 'fr-BE' ? '900152' : '900151'); } },
  // Attesten (module Attesten, vrijgave 08/10/2026). De demo draagt attesten bij de twee uitgewerkte werkorders
  // (DemoDataGenerator.VerzinAttestenAsync): de Nederlandstalige (Tuincentrum De Linde) twee, slib en vet; de Franstalige
  // (Résidence Les Tilleuls) één. Beide te factureren, dus zichtbaar bij "nog niet gefactureerd". De lijst toont geen werf: de rij
  // kiezen op de KLANT.
  { naam: 'attesten-lijst', route: '/attesten', verwacht: tekstTaal('Attesten van werkorder', "Attestations de l'ordre de travail"),
    na: async (p, taal) => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
      await kiesAttestKlant(p, taal);
    },
    magKortZijn: 'de demo telt twee werkorders met een attest' },
  { naam: 'werkorder-attesten', route: '/werkorders', verwacht: tekstTaal('Nieuw attest', 'Nouvelle attestation'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      await p.getByText(/^(Attesten|Attestations) \(\d+\)$/).first().click();
    },
    magKortZijn: 'een werkorder draagt een of twee attesten' },
  // ?facturatie=0 (alle): de lijst opent op "nog niet gefactureerd", en de werkorder van de Franse voorbeeldklant (900115) werd in de
  // demo op 14/10/2026 gefactureerd — zonder deze filter staat Résidence Les Tilleuls niet in de lijst (gemeten 21/10/2026).
  { naam: 'attest-fiche', route: '/attesten?facturatie=0', verwacht: tekstTaal('Werfopmerking', 'Remarque chantier'),
    na: async (p, taal) => { await openAttest(p, taal); } },
  // ⚠️ Wachten op het BEELD van de pagina in de kijker (zie factuur-afdruk).
  { naam: 'attest-afdruk', route: '/attesten?facturatie=0', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu avant impression'),
    na: async (p, taal) => {
      await openAttest(p, taal);
      await p.getByRole('button', { name: /^(Afdrukvoorbeeld|Aperçu)$/ }).first().click();
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  // Mailen: de demo gaf Tuincentrum De Linde een ATTESTadres, dus Aan = het attestadres en Cc = het hoofdadres. De demo-attesten staan
  // op "verzonden", dus eerst de vraag "Al verzonden — toch mailen?". ⚠️ Het recept klikt NOOIT op Versturen.
  { naam: 'attest-mailen', route: '/attesten?facturatie=0', verwacht: tekstTaal('Bijlage: attest-', 'Pièce jointe : attestation-'),
    na: async (p, taal) => {
      await openAttest(p, taal);
      await p.getByRole('button', { name: /^(Mailen…|Envoyer par e-mail…)$/ }).first().click();
      await bevestigIndienGevraagd(p, /^(Mailen|Envoyer par e-mail)$/);
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // Cameraverslagen (vrijgave 12/10/2026). De demo draagt bij de twee uitgewerkte werkorders een verslag met een foto, op het
  // uitgewerkte adres en eraan gekoppeld, en bij elke voorbeeldklant een uitgevoerde camera-inspectie ZONDER verslag (het rode
  // signaal). Per taal de eigen voorbeeldklant, zoals klant-adres. ⚠️ Geen enkel recept bewaart, koppelt of verstuurt: de
  // vensters worden enkel GEOPEND.
  { naam: 'klant-adres-cameraverslagen', route: '/klanten', verwacht: tekstTaal('Nieuw cameraverslag', 'Nouveau rapport caméra'),
    na: async (p, taal) => { await openAdresCameraverslagen(p, taal); },
    magKortZijn: 'een adres draagt een of enkele cameraverslagen' },
  // Het merkteken is de knop Afdrukvoorbeeld: "Vaststellingen" staat ook als kolom op het tabblad waar we vandaan komen.
  { naam: 'cameraverslag-fiche', route: '/klanten', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu'),   // de FR-knop heet "Aperçu" sinds 0.5.12
    na: async (p, taal) => { await openCameraverslag(p, taal); } },
  // ⚠️ Wachten op het BEELD van de pagina in de kijker (zie factuur-afdruk): de foto staat IN het document.
  { naam: 'cameraverslag-afdruk', route: '/klanten', verwacht: tekstTaal('Doorsturen per mail', 'Envoyer par courriel'),
    na: async (p, taal) => {
      await openCameraverslag(p, taal);
      await p.getByRole('button', { name: /^(Afdrukvoorbeeld|Aperçu)$/ }).first().click();
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  // Mailen: Aan = het hoofdadres van de klant; de foto staat vooraf aangevinkt onder "Ook meesturen". HOGER dan de standaard, zoals
  // factuur-mailen: met de keuze eronder valt de voet anders onder de rand. ⚠️ Het recept klikt NOOIT op Versturen.
  { naam: 'cameraverslag-mailen', route: '/klanten', verwacht: tekstTaal('Bijlage: cameraverslag-', 'Pièce jointe : rapport-camera-'), hoogte: 1040,
    na: async (p, taal) => {
      await openCameraverslag(p, taal);
      await p.getByRole('button', { name: /^(Mailen…|Envoyer par e-mail…)$/ }).first().click();
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // De regel Cameraverslag op de UITGEWERKTE werkorder: het gekoppelde verslag met de drie knoppen. Ze staat onder de vinkjes, dus
  // ernaartoe schuiven (zoals werkorder-facturatie); het merkteken is de knop die er enkel met een gekoppeld verslag staat.
  { naam: 'werkorder-cameraverslag', route: '/werkorders', verwacht: tekstTaal('Ontkoppelen', 'Détacher'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      await p.getByRole('button', { name: /^(Ontkoppelen|Détacher)$/ }).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.waitForTimeout(500);
      await p.evaluate(() => [...document.querySelectorAll('button')].find(b => /^(Ontkoppelen|Détacher)$/.test(b.innerText.trim()))
        ?.scrollIntoView({ block: 'center' }));
    } },
  // Het keuzevenster, op de camera-inspectie ZONDER verslag: het biedt het verslag van het uitgewerkte adres aan. Enkel geopend.
  { naam: 'werkorder-cameraverslag-kiezen', route: '/werkorders', verwacht: tekstTaal('Een cameraverslag kiezen', 'Choisir un rapport caméra'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.cameraInspectieFr : DEMO.cameraInspectie);
      await p.getByRole('button', { name: /^(Kiezen…|Choisir…)$/ }).first().click();
    } },
  // Het factuurvenster van de voorbeeldklant: de uitgewerkte werkorder met het groene "cameraverslag", de camera-inspectie met het
  // rode "cameraverslag ontbreekt — maken" (het merkteken). ⚠️ Het recept klikt NOOIT op "Factuur boeken".
  { naam: 'factureren-cameraverslag', route: '/facturatie',
    verwacht: tekstTaal('cameraverslag ontbreekt — maken', "rapport caméra manquant — l'établir"),
    na: async (p, taal) => {
      await p.getByRole('row').filter({ hasText: taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant }).first()
        .getByRole('button', { name: /^(Factureren…|Facturer…)$/ }).click();
    } },
  // Een nieuwe werkorder begint op de klantfiche: de knop onderaan.
  { naam: 'werkorder-nieuw', route: '/klanten', verwacht: tekstTaal('Waar en wanneer', 'Où et quand'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant);
      await p.getByRole('button', { name: tekstTaal('^Nieuwe werkorder$', '^Nouvel ordre de travail$') }).first().click();
      await p.waitForURL(/\/werkorders\/nieuw\//, { timeout: 15000 });
    } },
  { naam: 'leveringsbon', route: '/werkorders', verwacht: tekstTaal('Handtekening klant', 'Signature client'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      await p.getByRole('button', { name: tekstTaal('^Leveringsbon$', '^Bon de livraison$') }).first().click();
      await p.waitForURL(/\/leveringsbon$/, { timeout: 15000 });
    } },
  // Contracten (vrijgave 02/10/2026): lijst, fiche met de volgende beurten, en het tabblad Werkorders.
  { naam: 'contracten-lijst', route: '/contracten', verwacht: new RegExp(DEMO.contractLijst),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // ⚠️ HOGER dan de standaard: op 900 viel de onderrand van het kader met de volgende beurten net weg (02/10/2026).
  // hoogte 1000 → 1480 (11/11/2026): Opmerkingen staat nu onder het blok Contract (vraag prospect Toon), en de volgende beurten zakten onder
  // de rand van het beeld — "verwacht" vond de tekst in de pagina, maar ze stond niet op het beeld.
  // Hoogte 1620 sinds 17/12/2026 (CO-25): de demo zet er bijkomende lijnen op, en op 1480 viel de regel onder Volgende beurten af.
  { naam: 'contract-fiche', route: '/contracten', verwacht: tekstTaal('Volgende beurten', 'Prochains passages'), hoogte: 1620,
    na: async (p, taal) => { await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant); } },
  // Mailen vanuit de opvolging (12/10/2026): het mailvenster van een contract — ZONDER bijlage. NL: Sporthal De Ring, het contract
  // waarvan de opvolgdatum bereikt is; FR: Résidence Les Tilleuls (Franse mailtekst). ⚠️ Het recept klikt NOOIT op Versturen.
  { naam: 'contract-mailen', route: '/contracten', verwacht: tekstTaal('Mailen — Contract', 'Envoyer par e-mail — Contrat'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.contractLijst);
      await p.getByText(tekstTaal('Volgende beurten', 'Prochains passages')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Mailen…|Envoyer par e-mail…)$/ }).first().click();
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // ⚠️ Het merkteken is een KOLOMKOP van het raster: de tabtitel "Werkorders (7)" staat er al vóór het raster geladen is.
  { naam: 'contract-werkorders', route: '/contracten', verwacht: tekstTaal('Factuurnr', 'N° facture'),
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant);
      await p.getByText(/^(Werkorders|Ordres de travail) \(/).first().click();
    } },
  // Planning (vrijgave 02/10/2026): het planbord, de planningslijst, een selectie en de afdruk — uit de planningsweek van de demo
  // (DemoDataGenerator: de week NA die waarop het bord opent, met elk tijdsdeel, de signalen en een handplaatsing). ⚠️ Vul de
  // demo opnieuw vóór deze beelden: een sleep- of selectieproef verzet de werkorders.
  // ⚠️ Het merkteken is een OMSCHRIJVING uit die week ("Mestkelder ledigen"), niet de weekknop: de lopende week staat er al
  // vóór de klik, en zonder merkteken uit de volgende week fotografeert het recept de verkeerde week.
  // ⚠️ De weekknop op NAAM met anker: de knop "Vandaag" draagt als titel "...de volgende week", en een losse /Volgende week/
  // kan die nemen.
  // Klant verwittigd (08/11/2026): de demo kent enkel NOK, en dan toont het beeld niet wat OK is. Zet er zoveel op OK tot het er
  // TWEE zijn: zo blijft het juist bij een tweede run (een vaste klik zou ze terug omdraaien). Het schrijft in de demo, niet elders.
  { naam: 'planning-bord', route: '/planning', verwacht: /Mestkelder ledigen/, hoogte: 1140,
    na: async p => {
      await naarDemoWeek(p);
      for (let i = 0; i < 4 && await p.locator('button[data-verwittigd][data-ok="true"]').count() < 2; i++) {
        const voor = await p.locator('button[data-verwittigd][data-ok="true"]').count();
        await p.locator('button[data-verwittigd][data-ok="false"]').first().click();
        await p.waitForFunction(n => document.querySelectorAll('button[data-verwittigd][data-ok="true"]').length > n, voor, { timeout: 10000 });
      }
    } },
  // De weergave Uren (CO-138, 23/12/2026): de maandag van de demoweek, met de losbeurt van Tom. De browser onthoudt de weergave voor alle
  // recepten samen: daarom zet naarDemoWeek het bord eerst op "Per medewerker".
  { naam: 'planning-uren', route: '/planning', verwacht: tekstTaal('Lossen: Demo Waterzuivering', 'Déchargement : Demo Waterzuivering'), hoogte: 1020,
    na: async p => { await naarDemoWeek(p); await naarUren(p, 'uren'); await kiesDag(p, 0); } },
  { naam: 'planning-uren-week', route: '/planning', verwacht: tekstTaal('Lossen: Demo Waterzuivering', 'Déchargement : Demo Waterzuivering'), hoogte: 1020,
    na: async p => {
      await naarDemoWeek(p); await naarUren(p, 'uren-week');   // de eerste medewerker (Tom) staat vanzelf gekozen
    } },
  { naam: 'planning-beschikbare-uren', route: '/planning', verwacht: tekstTaal('Enkel voor deze dag', 'Pour ce jour uniquement'),
    na: async p => { await naarDemoWeek(p); await naarUren(p, 'uren'); await kiesDag(p, 0); await p.locator('[data-daguren^="Tom Verbeke"]').first().click(); } },
  // Het voertuig van de dag (CO-141, 24/12/2026), ingevuld maar NIET bewaard. Het gekozen voertuig is het vaste van iemand anders, en daarom
  // staat de melding erbij die de pagina uitlegt: zonder melding geen beeld.
  { naam: 'planning-voertuig-dag', route: '/planning', verwacht: tekstTaal('heeft dit voertuig ook', 'a aussi ce véhicule'),
    na: async p => {
      await naarDemoWeek(p);
      await p.locator('[data-voertuigkeuze^="Tom Verbeke|"]').first().click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      await venster.waitFor({ state: 'visible' }); await p.waitForTimeout(800);
      await venster.locator('input').nth(2).click(); await p.keyboard.press('Alt+ArrowDown'); await p.waitForTimeout(600);
      await p.locator('[class*="list-box-item"], [role="option"]').filter({ hasText: '1-DEM-001' }).first().click();
      await venster.locator('[data-dubbel-voertuig]').first().waitFor({ state: 'visible', timeout: 10000 });
      await p.evaluate(() => document.activeElement?.blur()); await p.waitForTimeout(400);
    } },
  // Een nieuwe losbeurt, ingevuld maar NIET bewaard: de verwerker brengt zijn standaardtijd en instructie mee.
  { naam: 'planning-losbeurt', route: '/planning', verwacht: tekstTaal('Nieuwe losbeurt', 'Nouveau déchargement'),
    na: async p => {
      await naarDemoWeek(p);
      await p.locator('[data-nieuwe-losbeurt]').first().click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      await venster.waitFor({ state: 'visible' }); await p.waitForTimeout(800);
      const kies = async (nr, naam) => {
        await venster.locator('input').nth(nr).click(); await p.keyboard.press('Alt+ArrowDown'); await p.waitForTimeout(600);
        await p.locator('[class*="list-box-item"], [role="option"]').filter({ hasText: naam }).first().click(); await p.waitForTimeout(500);
      };
      await kies(0, 'Demo Waterzuivering nv'); await kies(1, 'Tom Verbeke');
      const dag = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return [d.getDate(), d.getMonth() + 1].map(x => String(x).padStart(2, '0')).join('') + d.getFullYear(); });
      await venster.locator('input').nth(2).click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(dag); await p.keyboard.press('Tab');
      await venster.getByRole('button', { name: /^\+ (Link|Lien)$/ }).click(); await p.waitForTimeout(400);
      const link = venster.locator('[data-losbeurt-links] input');
      await link.nth(0).fill('Aanmeldformulier'); await link.nth(1).fill('https://www.example.com/aanmelden'); await link.nth(1).press('Tab');
      await p.evaluate(() => document.activeElement?.blur()); await p.waitForTimeout(400);
    } },
  // Het paneel van de snelle werkorder (04/11/2026), met een nieuwe klant: dat toont de velden die de planner aan de telefoon invult.
  { naam: 'planning-paneel', route: '/planning', verwacht: tekstTaal('Telefoon of gsm', 'Téléphone ou GSM'),
    na: async p => {
      // De week met het werk van de demo, zoals het beeld van het bord (naarDemoWeek sinds 23/12/2026: een vaste klik op "Volgende week"
      // vond het werk niet meer zodra de demo een week oud was).
      await naarDemoWeek(p);
      await p.getByRole('button', { name: /^(Nieuwe werkorder|Nouvel ordre de travail)$/ }).first().click();
      await p.getByPlaceholder(/klantnummer|numéro de client/).first().fill('Bakkerij Peeters');
      await p.getByRole('button', { name: /^(Nieuwe klant:|Nouveau client :)/ }).first().click();
    } },
  { naam: 'planning-lijst', route: '/planning/lijst', verwacht: /Mestkelder ledigen/,
    // ⚠️ Sinds werklijst C14 (09/10/2026) een periodeknop met pijlen "← Vorige | Volgende →" i.p.v. het weeklabel.
    na: async p => { await p.getByRole('button', { name: /^(Volgende|Suivant) →$/ }).first().click(); } },
  // Twee werkorders van TWEE medewerkers (Tom en Julien): dan staat ook Wisselen aan. Het merkteken is de teller van de
  // selectiebalk, die enkel met een selectie verschijnt.
  // ⚠️ De teller van de fundering zegt "2 geselecteerd" — zonder dubbelpunt (gemeten 09/10/2026; sinds welke AppKit-versie is niet
  // nagegaan); het merkteken "2 geselecteerd:" verscheen dus niet meer. In het Frans enkel het begin: de exacte vorm daar is niet nagemeten.
  { naam: 'planning-selectie', route: '/planning/lijst', verwacht: tekstTaal('2 geselecteerd\\b', '2 sélectionné'),
    na: async p => {
      await p.getByRole('button', { name: /^(Volgende|Suivant) →$/ }).first().click();
      await p.getByText('Mestkelder ledigen').first().waitFor({ state: 'visible', timeout: 15000 });
      for (const werk of ['Kolken parking reinigen', 'Débouchage cuisine'])
        await p.getByRole('row').filter({ hasText: werk }).first().locator('td.dxbl-grid-selection-cell .dxbl-checkbox').click();
    } },
  // ⚠️ Wachten op het BEELD van de pagina in de kijker, niet op de titel van het venster: die staat er al terwijl de PDF nog
  // gemaakt wordt, en dan toont het beeld een lege kijker met een laadteken.
  { naam: 'planning-afdruk', route: '/planning/lijst', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu avant impression'),
    na: async p => {
      await p.getByRole('button', { name: /^(Volgende|Suivant) →$/ }).first().click();
      await p.getByText('Mestkelder ledigen').first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Afdrukken|Imprimer)$/ }).first().click();
      // Sinds 22/10/2026 een menu met twee documenten en Excel: de planning zelf.
      await p.getByRole('menuitem', { name: /^(Planning per datum en medewerker|Planning par date et collaborateur)$/ }).click();
      await p.locator('img.dxbrv-report-preview-content-img').first().waitFor({ state: 'visible', timeout: 30000 });
      // ⚠️ Enkel het beeld zelf: het laadpaneel (.dxbrv-page-loading-panel) blijft ook NA het laden zichtbaar in de DOM
      // staan (gemeten 02/10/2026: tien seconden lang inline-block, opacity 1, met de pagina al op het scherm).
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  // Ploegen (vrijgave 02/10/2026): het overzicht, het ploegvenster, een gekozen naam (slepen) en de afdruk — uit de ploegen van de
  // planningsweek in de demo. ⚠️ Vul de demo opnieuw vóór deze beelden, en maak ze op een WEEKDAG: Ploegen opent op de lopende
  // week, de planningsweek rekent vanaf het planbord (in het weekend al de volgende) — op zaterdag of zondag vallen ze uiteen.
  // Het merkteken van het overzicht is een DAGOPMERKING uit die week: de lopende week staat er al vóór de klik.
  { naam: 'ploegen-overzicht', route: '/ploegen', verwacht: /Keuring vrachtwagen 1-DEM-002/,
    na: async p => { await p.getByRole('button', { name: /^(Volgende week|Semaine suivante) [→▶]$/ }).first().click(); } },
  // De ploeg van DONDERDAG: dan werkt Nina volgens haar regime niet, en toont het venster het label "volgens regime vrij".
  { naam: 'ploeg-venster', route: '/ploegen', verwacht: tekstTaal('Ploeg wijzigen', "Modifier l'équipe"),
    na: async p => {
      await p.getByRole('button', { name: /^(Volgende week|Semaine suivante) [→▶]$/ }).first().click();
      await p.getByText(/Keuring vrachtwagen 1-DEM-002/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.locator('[data-ploeg]').filter({ hasText: 'JLA, KDW' }).first().click();
    } },
  // Het klik-alternatief van het slepen: een naam gekozen, de ploegen en lege cellen van die dag omlijnd. Bart staat dinsdag vrij.
  { naam: 'ploegen-slepen', route: '/ploegen', verwacht: tekstTaal('gekozen —', 'choisi —'),
    na: async p => {
      await p.getByRole('button', { name: /^(Volgende week|Semaine suivante) [→▶]$/ }).first().click();
      await p.getByText(/Keuring vrachtwagen 1-DEM-002/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.locator('[data-naam^="BDS|"]').first().click();
    } },
  // ⚠️ Wachten op het BEELD van de pagina in de kijker (zie planning-afdruk).
  { naam: 'ploegen-afdruk', route: '/ploegen', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu avant impression'),
    na: async p => {
      await p.getByRole('button', { name: /^(Volgende week|Semaine suivante) [→▶]$/ }).first().click();
      await p.getByText(/Keuring vrachtwagen 1-DEM-002/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Afdrukken|Imprimer)$/ }).first().click();
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  // Werkbonnen (vrijgave 02/10/2026): de bonnen van de planningsweek van de demo (Volgende week, op een WEEKDAG — zie Ploegen).
  // Het merkteken is de omschrijving van een demowerkorder: op Vandaag staat er geen enkele bon, dus ze bewijst de klik.
  { naam: 'werkbonnen-overzicht', route: '/werkbonnen', verwacht: /Olie-afscheider nakijken/,
    na: async p => {
      await p.getByText(/^(Vandaag|Aujourd'hui)$/).first().click();
      await p.getByRole('button', { name: /^(Volgende week|Semaine prochaine)$/ }).first().click();
    } },
  // Offertes (vrijgave 02/10/2026): de vier demo-offertes (DemoDataGenerator.VerzinOffertesAsync). Het merkteken van de lijst is
  // een demoklant die enkel in de offertes staat (de lijst toont de zoeknaam, in hoofdletters). De fiche is die van Tuincentrum De
  // Linde, twee versies: haar merkteken is de klant MET nummer, zoals enkel de fiche hem toont (KlantZoeker.KlantTekst).
  // Sinds 03/10/2026 tonen de lijsten de NAAM van de klant en niet de zoeknaam (CustomerDisplay) — het merkteken volgt.
  { naam: 'offertes-lijst', route: '/offertes', verwacht: /Sporthal De Ring/ },
  // ⚠️ Op de OMSCHRIJVING en niet op de klant (09/12/2026): sinds de demo ook twee meerwerkoffertes bij De Linde maakt (nummers 5
  // en 6, dus bovenaan), opende "de eerste rij van De Linde" het verkeerde. Zo ook offerte-mails en offerte-versies hieronder.
  { naam: 'offerte-fiche', route: '/offertes', verwacht: /Tuincentrum De Linde · (nr|n°)/,
    na: async p => { await openRij(p, 'Ruimen septische put en vetput'); } },
  // Mailen (mailpakket laag 4, 07/10/2026): het venster op de CONCEPT-offerte van Camping Zonnedal (hoofdadres als Aan, het
  // facturatieadres als cc-vinkje). Een Nederlandstalige klant, dus ook in de Franse ronde de Nederlandse bijlagenaam. ⚠️ Het recept
  // klikt NOOIT op Versturen.
  { naam: 'offerte-mailen', route: '/offertes', verwacht: tekstTaal('Bijlage: offerte-', 'Pièce jointe : offerte-'),
    na: async p => {
      await openRij(p, 'CAMPING ZONNEDAL');
      await p.getByRole('button', { name: /^(Mailen…|Envoyer par e-mail…)$/ }).first().click({ timeout: 15000 });
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // Het tabblad Mails op de verstuurde offerte van De Linde (versie 2): de mail die de demo in het logboek zette (afgeleverd, met de PDF).
  { naam: 'offerte-mails', route: '/offertes', verwacht: tekstTaal('Afgeleverd', 'Remis'),
    na: async p => {
      await openRij(p, 'Ruimen septische put en vetput');
      await p.getByText(/Tuincentrum De Linde · (nr|n°)/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('tab', { name: /^(Journaal|Journal)$/ }).click();   // sinds 22/10/2026 onder het tabblad Journaal
      await p.getByText(/^(Mails|E-mails)$/).first().click();
    } },
  { naam: 'offerte-versies', route: '/offertes', verwacht: tekstTaal('actueel', 'actuelle'),
    na: async p => {
      await openRij(p, 'Ruimen septische put en vetput');
      await p.getByText(/Tuincentrum De Linde · (nr|n°)/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByText(/^(Versies|Versions) \(2\)$/).first().click();
    } },
  // Offerte online (06/12/2026). Sinds 17/12/2026 (CO-7) zet "Demo vullen" offerte 3 (Camping Zonnedal, concept) ZELF online, zonder
  // antwoord (DemoDataGenerator.VerzinOffertesAsync). Tot dan moest dat met de hand, en elke Demo vullen wiste het. ⚠️ NIET de offerte
  // "Wortels uit de afvoer frezen": die is al online AANVAARD, en dan toont het venster enkel nog het antwoord, zonder "Bekijk zoals
  // de klant" (gemeten 17/12). ⚠️ Het recept klikt NOOIT op Online zetten, Opnieuw voorleggen of Intrekken.
  // offerte-online-aanvaard komt sinds 09/12/2026 wél uit "Demo vullen": het meerwerk "Wortels uit de afvoer frezen" bij De Linde, met
  // een verzonnen link en het antwoord van "Els Peeters" via de echte dienst (DemoDataGenerator.VerzinMeerwerkUitDeAppAsync). Tot dan
  // stond dat antwoord met de hand op offerte 1 v2.
  { naam: 'offerte-online', route: '/offertes', verwacht: tekstTaal('Bekijk zoals de klant', 'Voir comme le client'),
    na: async p => {
      await openRij(p, 'CAMPING ZONNEDAL');
      await p.getByText(/Camping Zonnedal · (nr|n°)/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).click();
      await p.getByRole('menuitem', { name: /^(Offerte online…|Devis en ligne…)$/ }).click();
      // "Geopend" komt live van ADM One (time-out 4 s): wachten, maar zonder die regel is het venster nog altijd juist.
      await p.locator('[data-online="geopend"]').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
      await p.waitForTimeout(600);
    } },
  { naam: 'offerte-online-aanvaard', route: '/offertes',
    verwacht: tekstTaal('Online aanvaard door Els Peeters', 'Accepté en ligne par Els Peeters'),
    na: async p => { await openRij(p, 'Wortels uit de afvoer frezen'); } },
  // Facturatie + Facturen (vrijgave 02/10/2026): de demofacturen komen uit de ECHTE factuurmotor
  // (DemoDataGenerator.VerzinFacturenAsync): 20260001 Camping Zonnedal (nl), 20260002 Dubois Marie (fr), 20260003 voorschot Hoeve
  // Ter Beke, 20260004 Sporthal De Ring + creditnota 20269001 (werkorder terug te factureren). Te factureren blijven: De Linde en
  // Les Tilleuls (de voorbeeldwerven van Werkorders — NIET factureren), Hoeve Ter Beke, Sporthal De Ring.
  // ⚠️ Het venster-recept klikt NOOIT op "Factuur boeken".
  { naam: 'facturatie-lijst', route: '/facturatie', verwacht: /Tuincentrum De Linde/i },
  { naam: 'factureren-venster', route: '/facturatie', verwacht: tekstTaal('Factuur boeken', 'Comptabiliser la facture'),
    na: async p => {
      await p.getByRole('row').filter({ hasText: /Sporthal De Ring/i }).first()
        .getByRole('button', { name: /^(Factureren…|Facturer…)$/ }).click();
    } },
  // Het merkteken van de lijst is de CREDITNOTA: die staat er enkel met de gevulde demo. De journaalstrook eerst dicht.
  // ⚠️ EXACT (^…$): de verborgen journaalstrook draagt de titel "Creditnota 20269001" (de eerste rij is geselecteerd), en
  // getByText(/20269001/).first() nam dat onzichtbare element — zie feestdagen-lijst (02/10/2026).
  { naam: 'facturen-lijst', route: '/facturen', verwacht: /^20269001$/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // De fiche en de afdruk per taal een factuur in DIE taal: de afdruk volgt de taal van de factuur, niet die van het scherm.
  // De proefzending (05/10/2026): het venster met een voorbeeldadres, NIET verstuurd — het merkteken is de uitleg in het venster.
  { naam: 'factuur-proef', route: '/facturen', verwacht: tekstTaal('Het wordt niet gemarkeerd', "Il n'est pas marqué"),
    na: async (p, taal) => {
      await openRij(p, taal.startsWith('fr') ? '20260002' : '20260001');
      // Sinds CleanOps 0.5.12 (21/10/2026) onder Meer… / Plus….
      await p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).click();
      await p.getByRole('menuitem', { name: /^(Proef naar de boekhouding…|Essai vers la comptabilité…)$/ }).click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      const veld = venster.locator('input').first();
      await veld.click(); await veld.fill('boekhouder@kantoor-demo.be'); await p.keyboard.press('Tab');
    } },
  { naam: 'factuur-fiche', route: '/facturen', verwacht: tekstTaal('Btw-opbouw', 'Ventilation de la TVA'),
    na: async (p, taal) => { await openRij(p, taal.startsWith('fr') ? '20260002' : '20260001'); } },
  // ⚠️ Wachten op het BEELD van de pagina in de kijker (zie planning-afdruk).
  { naam: 'factuur-afdruk', route: '/facturen', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu avant impression'),
    na: async (p, taal) => {
      await openRij(p, taal.startsWith('fr') ? '20260002' : '20260001');
      await p.getByText(tekstTaal('Btw-opbouw', 'Ventilation de la TVA')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Afdrukvoorbeeld|Aperçu)$/ }).first().click();
      // ⚠️ Sinds de mailvrijgave (07/10/2026) is 20260001 in de demo GEMAILD: dan vraagt de fiche eerst "Al verstuurd — toch openen?".
      await bevestigIndienGevraagd(p, /^(Openen|Ouvrir)$/);
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  // Mailen (mailpakket, vrijgave 07/10/2026). NL: factuur 20260001 van Camping Zonnedal — de demo gaf die klant een FACTURATIEadres,
  // dus het venster toont Aan = facturatie en het hoofdadres als cc-vinkje; ze is al gemaild, dus eerst de vraag "Al verstuurd". FR:
  // 20260002 van Dubois Marie (Franse tekst, nog niet verstuurd). ⚠️ Het recept klikt NOOIT op Versturen.
  // ⚠️ HOGER dan de standaard (12/10/2026): onder de bijlage staat nu de werkbon van de werkorder om aan te vinken, en op 900 px
  // viel de voet met Versturen dan onder de rand.
  { naam: 'factuur-mailen', route: '/facturen', verwacht: tekstTaal('Bijlage: factuur-', 'Pièce jointe : facture-'), hoogte: 1040,
    na: async (p, taal) => {
      await openRij(p, taal.startsWith('fr') ? '20260002' : '20260001');
      await p.getByText(tekstTaal('Btw-opbouw', 'Ventilation de la TVA')).first().waitFor({ state: 'visible', timeout: 15000 });
      // Sinds laag 6 (07/10/2026) heet de knop Versturen… en kiest CleanOps zelf: deze klanten staan niet op Peppol, dus het mailvenster —
      // met bovenaan de reden.
      await p.getByRole('button', { name: /^(Versturen…|Envoyer…)$/ }).first().click();
      await bevestigIndienGevraagd(p, /^(Mailen|Envoyer par e-mail)$/);
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // Peppol versturen (mailpakket laag 6, 07/10/2026). Factuur 20260003 van Hoeve Ter Beke: haar ondernemingsnummer staat in
  // Peppol:OntwikkelDeelnemers (appsettings.Development.json), dus de ontwikkelgrendel zegt "op het netwerk" en simuleert de aflevering.
  // ⚠️ Het lijst-recept VERSTUURT (via de grendel — in Development vertrekt nooit iets): het venster-recept moet ervóór draaien, en na het
  // lijst-recept is 20260003 verstuurd. Vul de demo opnieuw vóór een tweede ronde.
  // ⚠️ vroeg: dit beeld wordt in BEIDE talen genomen vóór al de rest (12/10/2026). Tot dan nam de Franse ronde het pas NA het
  // lijst-recept van de Nederlandse ronde: het Franse beeld toonde "Déjà envoyé" met enkel Annuler, onder een alt-tekst die van
  // "le bouton Envoyer" sprak — en de alt-controle zweeg, want "Envoyer" staat ook in de titel van het venster.
  { naam: 'factuur-peppol', route: '/facturen', verwacht: tekstTaal('Toch mailen…', 'Envoyer par e-mail quand même…'), vroeg: true,
    na: async p => {
      await openRij(p, '20260003');
      await p.getByText(tekstTaal('Btw-opbouw', 'Ventilation de la TVA')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Versturen…|Envoyer…)$/ }).first().click();
      await p.getByText(/^(Via Peppol naar|Par Peppol à)/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.waitForTimeout(500);
    } },
  { naam: 'verzonden-via-peppol-lijst', route: '/facturen', verwacht: tekstTaal('Afgeleverd', 'Remis'),
    na: async p => {
      await openRij(p, '20260003');
      await p.getByText(tekstTaal('Btw-opbouw', 'Ventilation de la TVA')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('button', { name: /^(Versturen…|Envoyer…)$/ }).first().click();
      await p.getByText(/^(Via Peppol naar|Par Peppol à)/).first().waitFor({ state: 'visible', timeout: 15000 });
      // De tweede taal vindt 20260003 al verstuurd: dan staat Versturen uit, en sluit het venster gewoon.
      const versturen = p.locator('.dxbl-modal-footer button, .dxbl-popup-footer button').filter({ hasText: /^(Versturen|Envoyer)$/ }).first();
      if (await versturen.isEnabled().catch(() => false)) {
        await versturen.click();
        await p.getByText(/(Aangeboden aan het Peppol-netwerk|Proposé au réseau Peppol)/).first().waitFor({ timeout: 15000 });
      } else {
        await p.keyboard.press('Escape');
      }
      await p.goto(new URL('/verzonden-via-peppol', p.url()).toString());
      await p.getByText(/^(Afgeleverd|Remis)$/).first().waitFor({ state: 'visible', timeout: 15000 });
    } },
  // Niet-afgeleverde mails (vrijgave 12/10/2026). De demo zet vier voorbeeldmails in haar maillog (DemoDataGenerator +
  // DevelopmentMailSamples: de ontwikkelgrendel antwoordt ervoor, want het ontwikkelplatform heeft bij ADM One geen mails): een
  // creditnota (Geweigerd) en een offerte (Mislukt) van Nederlandstalige klanten, een cameraverslag (Spam) en een al afgevinkte
  // factuur van Franstalige klanten. Eén lijst voor het hele bedrijf, dus in beide talen dezelfde rijen. Het merkteken is de
  // creditnota: die staat er enkel met de voorbeelden. ⚠️ Geen enkel recept vinkt af.
  { naam: 'niet-afgeleverde-mails-lijst', route: '/niet-afgeleverde-mails', verwacht: tekstTaal('Creditnota 2026', 'Note de crédit 2026'),
    magKortZijn: 'de demo telt drie mails die nog op te volgen zijn' },
  // Dezelfde lijst met het filter Gezien op "Gezien en niet gezien": de afgevinkte factuur staat er dan bij, met wie en wanneer.
  // Het merkteken is die afvinkregel ("· Demo").
  { naam: 'niet-afgeleverde-mails-gezien', route: '/niet-afgeleverde-mails', verwacht: /·\s*Demo/,
    na: async (p, taal) => {
      const fr = taal === 'fr-BE';
      await p.getByText(tekstTaal('Creditnota 2026', 'Note de crédit 2026')).first().waitFor({ state: 'visible', timeout: 15000 });
      // Het filter is een knop (adm-filter-btn) met haar keuzes als knoppen in een uitklaplijst (adm-menu-item) — geen <select>,
      // dus geen rol "option" (12/10 gemeten: een klik op die rol wachtte dertig seconden op niets).
      await p.locator('button.adm-filter-btn').filter({ hasText: fr ? /^\s*Vu\s*:/ : /^\s*Gezien\s*:/ }).first().click();
      await p.locator('button.adm-menu-item').filter({ hasText: fr ? /^\s*Vu et pas encore vu\s*$/ : /^\s*Gezien en niet gezien\s*$/ }).first().click();
    },
    magKortZijn: 'de demo telt vier voorbeeldmails' },
  // Het tabblad Mails: de mail die de demo voor 20260001 in het logboek zette (afgeleverd, met de PDF). In beide talen dezelfde factuur —
  // de enige gemailde. Merkteken = de status, die staat er pas als het tabblad zijn lijst toont.
  { naam: 'factuur-mails', route: '/facturen', verwacht: tekstTaal('Afgeleverd', 'Remis'),
    na: async p => {
      await openRij(p, '20260001');
      await p.getByText(tekstTaal('Btw-opbouw', 'Ventilation de la TVA')).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.getByRole('tab', { name: /^(Journaal|Journal)$/ }).click();   // sinds 22/10/2026 onder het tabblad Journaal
      await p.getByText(/^(Mails|E-mails)$/).first().click();
    } },
  // Nieuwe factuur (B2, 03/10/2026): klant kiezen zoals bij een nieuwe offerte, dan het venster met twee vrije lijnen.
  // Per taal een klant in die taal (de tarieven en factuurteksten volgen de klant). ⚠️ Het recept klikt NOOIT op "Factuur boeken".
  { naam: 'factuur-nieuw', route: '/facturen', verwacht: tekstTaal('Factuur boeken', 'Comptabiliser la facture'),
    na: async (p, taal) => {
      const fr = taal.startsWith('fr');
      await p.getByRole('button', { name: /^(Nieuwe factuur|Nouvelle facture)$/ }).click();
      await p.getByPlaceholder(/Naam of klantnummer|Nom ou numéro de client/).fill(fr ? 'Dubois Marie' : 'Camping Zonnedal');
      await p.getByRole('button', { name: /^(kies|choisir)$/ }).first().click({ timeout: 15000 });
      await p.waitForURL(/\/facturen\/nieuw\//, { timeout: 15000 });
      await p.getByText(tekstTaal('Factuur boeken', 'Comptabiliser la facture')).first().waitFor({ timeout: 15000 });
      await p.locator('textarea').first().fill(fr ? 'Nettoyage supplémentaire après la tempête du 28/09' : 'Extra reinigingsbeurt na de storm van 28/09');
      await vulLijn(p, 0, 0, fr ? { oms: 'Nettoyage des vitres extérieures', aantal: 2, eenheid: 'H', prijs: 45, btw: '21P' }
                               : { oms: 'Ramen buiten, alle verdiepingen', aantal: 2, eenheid: 'UUR', prijs: 45, btw: '21P' });
      await p.getByRole('button', { name: /^(\+ Regel toevoegen|\+ Ajouter une ligne)$/ }).click();
      await vulLijn(p, 0, 1, { oms: fr ? 'Déplacement' : 'Verplaatsing', aantal: 1, prijs: 25, btw: '21P' });
    } },
  // Heropenen (03/10/2026): factuur 20260002 (Dubois Marie) is in de demo de enige gewone factuur die nog open ligt — 20260001 is
  // gerappelleerd, 20260003 een voorschot, 20260004 gecrediteerd. Dus voor beide talen dezelfde factuur. Een vrije lijn erbij, zodat
  // beide blokken (werkorders en vrije lijnen) gevuld zijn. ⚠️ Het recept klikt NOOIT op "Wijzigingen boeken".
  { naam: 'factuur-heropenen', route: '/facturen', verwacht: tekstTaal('Wijzigingen boeken', 'Comptabiliser les modifications'),
    na: async (p, taal) => {
      const fr = taal.startsWith('fr');
      await openRij(p, '20260002');
      // Sinds CleanOps 0.5.12 (21/10/2026) onder Meer… / Plus….
      await p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).click();
      await p.getByRole('menuitem', { name: /^(Heropenen…|Rouvrir…)$/ }).click({ timeout: 15000 });
      await p.waitForURL(/\/facturen\/wijzigen\//, { timeout: 15000 });
      await p.getByText(tekstTaal('Vrije lijnen', 'Lignes libres')).first().waitFor({ timeout: 15000 });
      await p.getByRole('button', { name: /^(\+ Regel toevoegen|\+ Ajouter une ligne)$/ }).click();
      await vulLijn(p, 1, 0, { oms: fr ? 'Déplacement' : 'Verplaatsing', aantal: 1, prijs: 25, btw: '21P' });
    } },
  // Openstaande posten (vrijgave 03/10/2026): in de demo is de factuur van Camping Zonnedal vervallen en kreeg ze één rappel
  // (DemoDataGenerator.VerzinFacturenAsync), dus de volgende is graad 2. ⚠️ Het merkteken is de klantnaam EXACT (^…$): de verborgen
  // journaalstrook draagt "VERK 20260001 · Camping Zonnedal" in haar titel (zie facturen-lijst). ⚠️ Vul de demo opnieuw vóór deze
  // beelden: wie een rappel inboekte, verandert de graad op de brief. Het rappel-recept boekt NIETS in (het sluit het voorbeeld niet).
// Sinds laag 5 (07/10/2026) is die eerste rappel GEMAILD (DemoDataGenerator.VerzinRappelMailAsync): het tabblad Mails van de post toont
// de factuurmail en de rappel. Het mail-recept klikt NOOIT op Versturen.
  { naam: 'openstaande-posten-lijst', route: '/openstaande-posten', verwacht: /^Camping Zonnedal$/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'openstaande-posten-rappel', route: '/openstaande-posten', verwacht: tekstTaal('Afdrukvoorbeeld', 'Aperçu avant impression'),
    na: async p => {
      const rij = p.getByRole('row').filter({ hasText: 'CAMPING ZONNEDAL' }).first();
      await rij.waitFor({ timeout: 15000 });
      await rij.locator('input[type=checkbox], .dxbl-checkbox').first().click();
      await p.getByRole('button', { name: /^(Rappel afdrukken…|Imprimer un rappel…)$/ }).click();
      await p.waitForFunction(() => {
        const img = document.querySelector('img.dxbrv-report-preview-content-img');
        return img && img.complete && img.naturalWidth > 0;
      }, null, { timeout: 30000 });
      await p.waitForTimeout(800);
    } },
  { naam: 'openstaande-posten-rappel-mailen', route: '/openstaande-posten', verwacht: tekstTaal('Bijlage: herinnering-', 'Pièce jointe : herinnering-'),
    na: async p => {
      const rij = p.getByRole('row').filter({ hasText: 'CAMPING ZONNEDAL' }).first();
      await rij.waitFor({ timeout: 15000 });
      await rij.locator('input[type=checkbox], .dxbl-checkbox').first().click();
      await p.getByRole('button', { name: /^(Rappel mailen…|Rappel par e-mail…)$/ }).click();
      await p.locator('#mailvenster-editor .dxbl-html-editor, #mailvenster-editor [contenteditable]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(800);
    } },
  // ⚠️ De journaalstrook OPEN (de lijst-recepten sluiten ze) en op het tabblad Mails — dat staat NA het logboek (PostMailsJournaalTab), dus
  // de strook opent op Logboek en het recept kiest Mails in het keuzemenu bovenaan.
  { naam: 'openstaande-posten-mails', route: '/openstaande-posten', verwacht: tekstTaal('Afgeleverd', 'Remis'),
    na: async p => {
      const rij = p.getByRole('row').filter({ hasText: 'CAMPING ZONNEDAL' }).first();
      await rij.waitFor({ timeout: 15000 });
      await rij.locator('td').nth(3).click();
      const rail = p.locator('.adm-detail-drawer__rail').first();
      if (await rail.isVisible()) await rail.click();
      await p.locator('.adm-journaal-switch .adm-section-switch-btn').first().click();
      // ⚠️ Het keuzemenu is een DevExpress-uitklapper ELDERS in de pagina (popup-portal), niet onder de knop: zoek op de rol.
      await p.getByRole('menuitem', { name: /^\s*(Mails|E-mails)\s*$/ }).click();
    } },
  // Op te volgen memo's (07/10/2026): de demo heeft drie memo's die op te volgen zijn, dus de lijst opent met drie rijen en het menu
  // draagt een 3. Het merkteken is de memo van Camping Zonnedal: die staat er enkel met een gevulde demo. De journaalstrook dicht.
  // Een gemengde lijst, ook op het Franse beeld: de klanten schrijven elk in hun taal, zoals bij een tweetalig ruimbedrijf.
  { naam: 'op-te-volgen-memos-lijst', route: '/op-te-volgen-memos', verwacht: /de uitbater betaalt de openstaande factuur/,
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'openstaande-posten-gegevens', route: '/openstaande-posten', verwacht: tekstTaal('Rappelgegevens —', 'Données de rappel —'),
    na: async p => {
      const rij = p.getByRole('row').filter({ hasText: 'CAMPING ZONNEDAL' }).first();
      await rij.waitFor({ timeout: 15000 });
      await rij.locator('input[type=checkbox], .dxbl-checkbox').first().click();
      await p.getByRole('button', { name: /^(Rappelgegevens…|Données de rappel…)$/ }).click();
    } },
  // Feestdagen (vrijgave 30/09/2026): de lijst van het huidige jaar (wettelijke feestdagen uit ADM One + de demo-sluiting
  // 28–31/12) en het venster van die sluitingsdag. Het merkteken is de SLUITINGSDAG: die staat er enkel met een gevulde demo,
  // de feestdagen staan er altijd. ⚠️ De journaalstrook eerst dicht (zie klanten-lijst).
  // ⚠️ Het merkteken is de BADGE "sluitingsdag" in de kolom Soort, niet de naam: "Collectieve sluiting" staat ook in het
  // logboek van de verborgen journaalstrook, en getByText(...).first() nam dat onzichtbare element (30/09/2026).
  { naam: 'feestdagen-lijst', route: '/beheer/feestdagen', verwacht: tekstTaal('^sluitingsdag$', '^jour de fermeture$'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'feestdag-venster', route: '/beheer/feestdagen', verwacht: tekstTaal('Sluitingsdag wijzigen', 'Modifier le jour de fermeture'),
    na: async (p, taal) => {
      await p.getByRole('gridcell', { name: taal === 'fr-BE' ? DEMO.sluitingsdagFr : DEMO.sluitingsdag, exact: true }).first().dblclick();
    } },
  // Voertuigen: lijst + FICHE (blokken, tabbladen) + onderhoudsvenster + journaal-rail op de lijst + de herinnering.
  // ⚠️ De journaal-lade eerst DICHT: ze onthoudt dat ze open stond (DrawerId), en na het journaalbeeld toonde het Franse
  // lijstbeeld haar open en het Nederlandse niet (29/09/2026).
  { naam: 'voertuigen-lijst', route: '/beheer/voertuigen', verwacht: tekstTaal('Nieuw voertuig', 'Nouveau véhicule'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  // ⚠️ Het merkteken is de TITEL van het keuringsblok: die staat enkel op de fiche, niet op de lijst.
  { naam: 'voertuig-fiche', route: '/beheer/voertuigen', verwacht: tekstTaal('Inschrijving en keuring', 'Immatriculation et contrôle'),
    na: async p => { await openRij(p, DEMO.voertuigKeuring); } },
  // ⚠️ Het merkteken is de KOP van het venster, niet "Controlepunten": die staat ook als kolomkop op het tabblad.
  { naam: 'voertuig-onderhoud', route: '/beheer/voertuigen', verwacht: tekstTaal('Onderhoudsbeurt bewerken', "Modifier l'entretien"),
    na: async p => {
      await openRij(p, DEMO.voertuig);
      await p.getByText(tekstTaal('^Onderhoud$', '^Entretien$')).first().click();
      await p.getByRole('row').filter({ hasText: 'Periodiek onderhoud' }).first().dblclick();
    } },
  { naam: 'voertuigen-journaal', route: '/beheer/voertuigen', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => {
      await p.getByRole('gridcell', { name: DEMO.voertuig, exact: true }).first().click();
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
      // ⚠️ Het journaal van een voertuig opent op BIJLAGEN (leeg in de demo); het logboek is het tweede tabblad. Enkel
      // wisselen als het logboek nog niet getoond wordt — het paneel onthoudt zijn laatste tabblad.
      await p.waitForTimeout(800);
      if (!(await p.getByText(tekstTaal('^Gewijzigd$', '^Modifié$')).first().isVisible())) {
        await p.getByText(/^(Bijlagen|Pièces jointes)$/).last().click();
        await p.getByText(/^(Logboek|Historique)$/).last().click();
      }
    } },
  // (De keuringsmelding op de startpagina is sinds 06/10/2026 de tegel "voertuigen te keuren" op het dashboard — geen eigen beeld meer.)
  // Bedrijfsfiche: één fiche, één beeld. ⚠️ HOGER dan de standaard (hoogte): op 900 px vielen Logo en Rappels half weg
  // (29/09/2026). Het merkteken is daarom "Rappels"-tekst onderaan, niet de kop bovenaan.
  // ⚠️ 1240 sinds het blok Boekhouding (05/10/2026): gemeten op 1440 breed eindigt het blok op 1122 px en begint de knoppenbalk op
  // 1155 — op 1180 viel het half weg. Het vinkje en een voorbeeldadres worden INGEVULD maar niet bewaard: zo toont het beeld de functie.
  // ⚠️ 1400 sinds de aankoopfacturen (06/10/2026, Aankoop laag 6): het blok Boekhouding kreeg een tweede vinkje met adres en uitleg.
  // ⚠️ 1700 sinds het blok Peppol (mailpakket laag 6, 07/10/2026).
  // ⚠️ 2060 sinds de blokken Btw en Uren en starttarief in de app (09/11/2026): gemeten eindigt Peppol op 2002 px.
  // ⚠️ 2260 sinds het blok Planning met uren (CO-138, 23/12/2026): het duwde Btw boven uit beeld.
  { naam: 'bedrijfsfiche', route: '/beheer/bedrijfsfiche', hoogte: 2260,
    verwacht: tekstTaal('Adres voor de aankoopfacturen', "Adresse pour les factures d'achat"),
    na: async p => {
      await p.getByText(/^(Facturen en creditnota's elke dag naar het boekhoudkantoor sturen|Envoyer chaque jour les factures et notes de crédit au bureau comptable)$/).first().click();
      const veld = p.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Adres van het boekhoudkantoor|Adresse du bureau comptable)$/ }) }).locator('input').first();
      await veld.click(); await veld.fill('boekhouding@kantoor-demo.be'); await p.keyboard.press('Tab');
      await p.getByText(/^(Aankoopfacturen elke dag naar het boekhoudkantoor sturen|Envoyer chaque jour les factures d'achat au bureau comptable)$/).first().click();
      const aankoop = p.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Adres voor de aankoopfacturen|Adresse pour les factures d'achat)$/ }) }).locator('input').first();
      await aankoop.click(); await aankoop.fill('aankoop@kantoor-demo.be'); await p.keyboard.press('Tab');
      await p.evaluate(() => document.activeElement?.blur());
    } },
  // De blokken Btw en Uren en starttarief in de app (vragen 2 tot 4 Nederlandse prospect, 09/11/2026). De demo vult ze NIET in (zonder
  // instelling stelt de app niets voor, zoals bij elke klant): het recept kiest ze, met de drie urentarieven die de demo wel aanmaakt
  // (DemoStandardSet.AppHourCharges), en BEWAART NIET. Een DevExpress-keuzelijst: klik, Alt+ArrowDown, typ, klik op de optie.
  { naam: 'bedrijfsfiche-app', route: '/beheer/bedrijfsfiche', verwacht: tekstTaal('Uren en starttarief in de app', "Heures et tarif de démarrage dans l'app"),
    na: async p => {
      const uren = p.locator('[data-uren-in-de-app]');
      await uren.waitFor({ state: 'visible', timeout: 20000 });
      await p.waitForTimeout(800);
      const kies = async (veld, optie, typ) => {
        await veld.click();
        await p.keyboard.press('Alt+ArrowDown');
        await p.waitForTimeout(600);
        // Eerst leegmaken: staat er al een tarief, dan typte het recept erachter en vond het niets ("Geen gegevens", 09/11/2026).
        if (typ) { await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(typ); await p.waitForTimeout(800); }
        await p.locator('[class*="list-box-item"], [role="option"]').filter({ hasText: optie }).first().click();
        await p.waitForTimeout(400);
      };
      await kies(p.locator('[data-standaard-btw] input').first(), /^\s*21P/);
      const veld = uren.locator('input');
      await kies(veld.nth(0), /^\s*WERK —/, 'WERK');
      await kies(veld.nth(1), /^\s*VERPU —/, 'VERPU');
      await kies(veld.nth(3), /^\s*START —/, 'START');
      await veld.nth(4).fill('30');
      await veld.nth(4).press('Tab');
      await p.evaluate(() => document.activeElement?.blur());
      await p.waitForTimeout(400);
      await p.evaluate(() => document.querySelector('[data-standaard-btw]')?.scrollIntoView({ block: 'center' }));
      await p.waitForTimeout(400);
    } },
  // Het blok Planning met uren (CO-138): ingevuld en NIET bewaard.
  { naam: 'bedrijfsfiche-planning-uren', route: '/beheer/bedrijfsfiche', verwacht: tekstTaal('Planning met uren', 'Planning avec heures'),
    na: async p => {
      const blok = p.locator('[data-planning-uren]').first();
      await blok.waitFor({ state: 'visible', timeout: 20000 }); await p.waitForTimeout(800);
      const veld = blok.locator('input');
      for (const [nr, waarde] of [[0, '0700'], [1, '1700'], [2, '15']]) {
        await veld.nth(nr).click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(waarde); await p.keyboard.press('Tab'); await p.waitForTimeout(300);
      }
      await p.evaluate(() => { document.activeElement?.blur(); document.querySelector('[data-planning-uren]').scrollIntoView({ block: 'center' }); });
      await p.waitForTimeout(400);
    } },
  // Het blok Huisstijl van de documenten (CO-91, vraag van Pim — 17/12/2026). De demo heeft GEEN huisstijl (zonder instelling blijven de
  // documenten grijs, zoals bij elke klant): het recept vult een kleur en een voettekst in en BEWAART NIET, zodat het voorbeeld eronder
  // de functie toont. Velden op hun id (InputId), niet op hun plaats.
  { naam: 'bedrijfsfiche-huisstijl', route: '/beheer/bedrijfsfiche', verwacht: tekstTaal('Huisstijl van de documenten', 'Style des documents'),
    na: async (p, taal) => {
      const fr = taal.startsWith('fr');
      const kleur = p.locator('#huisstijl-accent');
      await kleur.waitFor({ state: 'visible', timeout: 20000 });
      await p.waitForTimeout(600);
      await kleur.fill('#1A6B3C'); await kleur.press('Tab');
      const voet = p.locator('#huisstijl-voet');
      await voet.fill(fr ? 'Joignable 24h/24 pour les débouchages urgents · www.ruimdienst-demo.be'
                         : '24/7 bereikbaar voor dringende ontstoppingen · www.ruimdienst-demo.be');
      await voet.press('Tab');
      await p.evaluate(() => document.activeElement?.blur());
      await p.waitForTimeout(400);
      await p.evaluate(() => document.querySelector('.co-huisstijl')?.scrollIntoView({ block: 'center' }));
      await p.waitForTimeout(400);
    } },
  // Het blok Leveringsbon (CO-6, 17/12/2026): het overzichtsbeeld stopt bij Peppol (hoogte 2060), dus een eigen beeld, zoals de
  // huisstijl en de attesten. De demo laat de standaard staan (Begin- en einduur); het recept wijzigt niets.
  { naam: 'bedrijfsfiche-leveringsbon', route: '/beheer/bedrijfsfiche', verwacht: tekstTaal('Uren op de leveringsbon', 'Heures sur le bon de livraison'),
    na: async p => {
      const blok = p.locator('[data-leveringsbon-uren]');
      await blok.waitFor({ state: 'visible', timeout: 20000 });
      await p.waitForTimeout(400);
      await p.evaluate(() => document.querySelector('[data-leveringsbon-uren]')?.scrollIntoView({ block: 'center' }));
      await p.waitForTimeout(400);
    } },
  // Basistabellen: zelfde vorm; het scherm opent op de lijst Contracttypes.
  // Het blok Verwerkingsattesten (vrijgave attesten, 08/10/2026), onderaan de fiche: ernaartoe schuiven. De demo vult het
  // registratienummer en de ondertekenaar in (DemoDataGenerator).
  { naam: 'bedrijfsfiche-attesten', route: '/beheer/bedrijfsfiche', verwacht: tekstTaal('Ondertekenaar attesten', 'Signataire des attestations'),
    na: async p => {
      await p.getByText(/^(Ondertekenaar attesten|Signataire des attestations)$/).first().waitFor({ state: 'visible', timeout: 15000 });
      await p.waitForTimeout(400);
      await p.evaluate(() => [...document.querySelectorAll('h6')].find(h => /^(Verwerkingsattesten|Attestations de traitement)$/.test(h.textContent.trim()))
        ?.scrollIntoView({ block: 'center' }));
      await p.waitForTimeout(400);
    } },
  // Het scherm opent op de lijst Contracttypes; de knop heet sinds 22/10/2026 "Nieuw" (was "Nieuw item") — het merkteken is de lijstnaam.
  // ⚠️ Journaal eerst dicht (15/12/2026): het Franse beeld erfde de open stand van het NL-journaalbeeld en brak de werkbalk over twee regels.
  { naam: 'basistabellen-lijst', route: '/beheer/basistabellen', verwacht: tekstTaal('Contracttypes', 'Types de contrat'),
    na: async p => { await sluitJournaal(p); } },
  // Het venster op een WERKZAAMHEID (CO-82, 15/12/2026): enkel daar staan Volgorde én Prioriteit selectie, de velden die de pagina uitlegt.
  { naam: 'basistabel-venster', route: '/beheer/basistabellen', verwacht: tekstTaal('Prioriteit selectie', 'Priorité de sélection'),
    na: async (p, taal) => {
      const fr = taal.startsWith('fr');
      await sluitJournaal(p);
      await p.getByRole('button', { name: fr ? 'Types de contrat' : 'Contracttypes' }).first().click();
      await p.getByRole('button', { name: fr ? 'Travaux' : 'Werkzaamheden', exact: true }).click();
      await p.waitForTimeout(800);
      await p.getByRole('gridcell', { name: DEMO.werkzaamheid, exact: true }).first().dblclick();
    } },
  { naam: 'basistabellen-journaal', route: '/beheer/basistabellen', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => {
      await p.getByRole('gridcell', { name: DEMO.basistabel, exact: true }).first().click();
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
    } },
  // Btw-codes: zelfde vorm (lijst + venster + journaal van één code).
  // ⚠️ Journaal eerst dicht (05/10/2026): het Franse beeld erfde de open stand van het journaalbeeld en toonde de nieuwe kolommen niet.
  { naam: 'btw-codes-lijst', route: '/beheer/btw-codes', verwacht: tekstTaal('Nieuwe btw-code', 'Nouveau code TVA'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'btw-code-venster', route: '/beheer/btw-codes', verwacht: tekstTaal('Btw-code bewerken', 'Modifier le code TVA'),
    na: async p => { await p.getByRole('gridcell', { name: DEMO.btwCode, exact: true }).first().dblclick(); } },
  { naam: 'btw-codes-journaal', route: '/beheer/btw-codes', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => {
      await p.getByRole('gridcell', { name: DEMO.btwCode, exact: true }).first().click();
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
    } },
  // Eenheden (04/10/2026): zelfde vorm als de btw-codes, plus de keuzelijst op de tariefiche — daar kiest u ze.
  { naam: 'eenheden-lijst', route: '/beheer/eenheden', verwacht: tekstTaal('Nieuwe eenheid', 'Nouvelle unité'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'eenheid-venster', route: '/beheer/eenheden', verwacht: tekstTaal('Eenheid bewerken', "Modifier l'unité"),
    na: async p => { await p.getByRole('gridcell', { name: DEMO.eenheid, exact: true }).first().dblclick(); } },
  { naam: 'eenheden-journaal', route: '/beheer/eenheden', verwacht: tekstTaal('Aangemaakt', 'Créé'),
    na: async p => {
      await p.getByRole('gridcell', { name: DEMO.eenheid, exact: true }).first().click();
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
    },
    magKortZijn: 'het journaal van een eenheid die enkel aangemaakt is, telt één regel' },
  // ⚠️ Het merkteken is een OPTIE van de open lijst ("ST. — Stuks"), niet het label Eenheid: dat staat er ook met de lijst dicht.
  // Openen met de PIJL van de keuzelijst: een klik in het invoerveld opent ze niet (gemeten 04/10/2026).
  { naam: 'eenheid-keuze', route: '/beheer/tarieven', verwacht: tekstTaal('ST. — Stuks', 'ST. — Pièces'),
    na: async p => {
      await openRij(p, DEMO.tarief);
      await p.getByText(tekstTaal('^Tekst op de factuur$', '^Texte sur la facture$')).first().waitFor({ timeout: 15000 });
      const veld = p.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Eenheid|Unité)$/ }) }).locator('dxbl-combo-box').first();
      await veld.locator('button:not(.dxbl-edit-btn-clear)').last().click();
    } },
  // De drie lijsten van de attesten (vrijgave 08/10/2026): lijst + venster, zoals Eenheden. De demo verzint ze
  // (DemoDataGenerator.VerzinAttestenAsync): vier producten, drie verwerkingen, twee verwerkingsbedrijven.
  { naam: 'attest-producten-lijst', route: '/beheer/attest-producten', verwacht: tekstTaal('Nieuw product', 'Nouveau produit'),
    na: sluitJournaal, magKortZijn: 'de demo telt vier producten' },
  { naam: 'attest-product-venster', route: '/beheer/attest-producten', verwacht: tekstTaal('Product bewerken', 'Modifier le produit'),
    na: async p => { await p.getByRole('gridcell', { name: 'Vet uit vetafscheider', exact: true }).first().dblclick(); } },
  { naam: 'verwerkingen-lijst', route: '/beheer/verwerkingen', verwacht: tekstTaal('Nieuwe verwerking', 'Nouveau traitement'),
    na: sluitJournaal, magKortZijn: 'de demo telt drie verwerkingen' },
  { naam: 'verwerking-venster', route: '/beheer/verwerkingen', verwacht: tekstTaal('Verwerking bewerken', 'Modifier le traitement'),
    na: async p => { await p.getByRole('gridcell', { name: 'SLIB', exact: true }).first().dblclick(); } },
  { naam: 'verwerkingsbedrijven-lijst', route: '/beheer/verwerkingsbedrijven', verwacht: tekstTaal('Nieuw verwerkingsbedrijf', 'Nouvelle entreprise'),
    na: sluitJournaal, magKortZijn: 'de demo telt twee verwerkingsbedrijven' },
  { naam: 'verwerkingsbedrijf-venster', route: '/beheer/verwerkingsbedrijven',
    verwacht: tekstTaal('Verwerkingsbedrijf bewerken', "Modifier l'entreprise de traitement"),
    na: async p => { await p.getByRole('gridcell', { name: 'Demo Waterzuivering nv', exact: true }).first().dblclick(); } },
  { naam: 'verwerkingsbedrijf-lossen', route: '/beheer/verwerkingsbedrijven', verwacht: tekstTaal('Lossen bij Demo Waterzuivering', 'Déchargement chez Demo Waterzuivering'),
    na: async p => { await p.locator('[data-lossen="Demo Waterzuivering nv"]').first().click(); } },
  // Dagboeken (05/10/2026): lijst + venster, zoals Eenheden.
  { naam: 'dagboeken-lijst', route: '/beheer/dagboeken', verwacht: tekstTaal('Nieuw dagboek', 'Nouveau journal'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'dagboek-venster', route: '/beheer/dagboeken', verwacht: tekstTaal('Dagboek bewerken', 'Modifier le journal'),
    na: async p => { await p.getByRole('gridcell', { name: 'KBC', exact: true }).first().dblclick(); } },
  // Rekeningplan (05/10/2026): lijst + venster zoals Dagboeken, en de keuzelijst Verkooprekening op de klantfiche — daar kiest u
  // de rekening. De demo neemt het plan over van de bron; elk demobedrijf draagt de eerste rekening (DemoDataGenerator).
  { naam: 'rekeningplan-lijst', route: '/beheer/rekeningplan', verwacht: tekstTaal('Nieuwe rekening', 'Nouveau compte'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    },
    magKortZijn: 'het rekeningplan telt twee rekeningen, zoals de bron' },
  { naam: 'rekening-venster', route: '/beheer/rekeningplan', verwacht: tekstTaal('Rekening bewerken', 'Modifier le compte'),
    na: async p => { await p.getByRole('gridcell', { name: '701100', exact: true }).first().dblclick(); } },
  // ⚠️ Het merkteken is een OPTIE van de open lijst (de TWEEDE rekening), niet het label: dat staat er ook met de lijst dicht, en de
  // eerste rekening staat als waarde al in het veld. Openen met de PIJL, zoals bij eenheid-keuze.
  { naam: 'rekening-keuze', route: '/klanten', verwacht: tekstTaal('701200 — Verkopen', '701200 — Ventes'), hoogte: 1180,
    na: async (p, taal) => {
      await openRij(p, taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant);
      await p.getByText(tekstTaal('^Opmerkingen$', '^Remarques$')).first().waitFor({ timeout: 15000 });
      const veld = p.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Verkooprekening|Compte de vente)$/ }) }).locator('dxbl-combo-box').first();
      await veld.locator('button:not(.dxbl-edit-btn-clear)').last().click();
    } },
  // Documentnummers (05/10/2026): de lijst (de demo zet het volgende offertenummer op 101, dus er staat een "ingesteld") en het
  // venster van de factuurreeks. ⚠️ Het merkteken van het venster is de uitlegregel onder de velden: de knop "Volgend nummer
  // instellen" staat er ook met het venster dicht.
  { naam: 'documentnummers-lijst', route: '/beheer/documentnummers', verwacht: tekstTaal('ingesteld', 'défini'),
    magKortZijn: 'drie reeksen van dit jaar, zoals de demo ze heeft' },
  { naam: 'documentnummer-venster', route: '/beheer/documentnummers', verwacht: tekstTaal('Het nummer blijft tussen', 'Le numéro reste entre'),
    na: async p => { await p.getByRole('row').filter({ hasText: /Factuur|Facture/ }).first().dblclick(); } },
  // Betalingen (05/10/2026): de lijst, het venster Betaling ingeven (klant Camping Zonnedal, één post op saldo) en het detail van
  // de afpunting van Sporthal De Ring (twee documenten). De demobetalingen komen uit DemoDataGenerator.VerzinBetalingenAsync.
  { naam: 'betalingen-lijst', route: '/betalingen', verwacht: tekstTaal('HOEVE TER BEKE', 'HOEVE TER BEKE'),
    na: async p => {
      const dicht = p.locator('.adm-detail-drawer__btn').first();
      if (await dicht.isVisible()) await dicht.click();
    } },
  { naam: 'betaling-venster', route: '/betalingen', verwacht: tekstTaal('Totaal van de betaling', 'Total du paiement'),
    na: async p => {
      await p.getByRole('button', { name: /^(Betaling ingeven|Saisir un paiement)$/ }).first().click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      // ⚠️ De klantzoeker op zijn PLACEHOLDER: sinds 06/10/2026 staan klant en leverancier in één veld "Betaling van", en het opschrift
      // "Klant" waarop dit recept zocht, bestaat niet meer.
      await venster.getByPlaceholder(/Naam of klantnummer|Nom ou numéro de client/).first().fill('Camping');
      await venster.getByText(/^(kies|choisir)$/i).first().click({ timeout: 15000 });
      await venster.getByRole('button', { name: /^(Saldo|Solde)$/ }).first().click({ timeout: 15000 });
      // Een volledig ingevuld voorbeeld: dagboek KBC en een uittrekselnummer. ⚠️ Het nummer TYPEN: een gemaskeerd veld neemt
      // fill() niet aan (gemeten 05/10/2026).
      await venster.locator('dxbl-combo-box').first().locator('button:not(.dxbl-edit-btn-clear)').last().click();
      await p.getByRole('option', { name: /^KBC/ }).click();
      await venster.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Nummer uittreksel|Numéro de l'extrait)$/ }) }).locator('input').first().click();
      await p.keyboard.press('ControlOrMeta+A'); await p.keyboard.type('146'); await p.keyboard.press('Tab');
      // Geen focus op het beeld: anders staat de tekst van een keuzelijst blauw geselecteerd (gezien 06/10/2026).
      await p.evaluate(() => document.activeElement?.blur());
    } },
  { naam: 'betaling-detail', route: '/betalingen', verwacht: tekstTaal('Vereffend document', 'Document soldé'),
    na: async p => { await p.locator('.dxbl-grid-table tbody tr', { hasText: 'SPORTHAL DE RING' }).first().dblclick(); } },
  // Betalingen aan leveranciers (module Aankoop laag 3, 06/10/2026): het venster met "Betaling van: Leverancier". NL Rioolservice
  // Zeeland (deels betaald in de demo: 800 open), FR Pompes Delhaye (de Franstalige voorbeeldleverancier, onbetaald). Merkteken: de
  // kolom Nr leverancier, die enkel bij een leverancier in het venster staat.
  { naam: 'betaling-leverancier-venster', route: '/betalingen', verwacht: tekstTaal('Nr leverancier', 'N° fournisseur'),
    na: async (p, taal) => {
      await p.getByRole('button', { name: /^(Betaling ingeven|Saisir un paiement)$/ }).first().click();
      const venster = p.locator('.dxbl-popup:not(.dxbl-popup-hidden)').last();
      // Dagboek KBC en een uittrekselnummer, zoals bij het klantvenster. ⚠️ Het nummer TYPEN (gemaskeerd veld, zie hierboven).
      await venster.locator('dxbl-combo-box').first().locator('button:not(.dxbl-edit-btn-clear)').last().click();
      await p.getByRole('option', { name: /^KBC/ }).click();
      await venster.locator('.dxbl-fl-item', { has: p.locator('label', { hasText: /^(Nummer uittreksel|Numéro de l'extrait)$/ }) }).locator('input').first().click();
      await p.keyboard.press('ControlOrMeta+A'); await p.keyboard.type('149'); await p.keyboard.press('Tab');
      // Betaling van: Leverancier — de tweede keuzelijst van het venster.
      await venster.locator('dxbl-combo-box').nth(1).locator('button:not(.dxbl-edit-btn-clear)').last().click();
      await p.getByRole('option', { name: /^(Leverancier|Fournisseur)$/ }).click();
      // De leverancier: typen in de derde keuzelijst en de optie kiezen.
      const lev = taal === 'fr-BE' ? DEMO.leverancierFr : 'Rioolservice Zeeland BV';
      await venster.locator('dxbl-combo-box').nth(2).locator('input').first().click();
      await p.keyboard.type(lev.split(' ')[0]);
      await p.getByRole('option', { name: new RegExp(lev) }).first().click({ timeout: 15000 });
      await venster.getByRole('button', { name: /^(Saldo|Solde)$/ }).first().click({ timeout: 15000 });
      await p.evaluate(() => document.activeElement?.blur());
    } },
  // Betalingstermijnen: zelfde vorm als Factuurteksten (lijst + venster + journaal van één termijn).
  { naam: 'betalingstermijnen-lijst', route: '/beheer/betalingstermijnen', verwacht: tekstTaal('Nieuwe termijn', 'Nouvelle condition') },
  { naam: 'betalingstermijn-venster', route: '/beheer/betalingstermijnen', verwacht: tekstTaal('Voorbeeld:', 'Exemple :'),
    na: async p => { await p.getByRole('gridcell', { name: DEMO.termijn, exact: true }).first().dblclick(); } },
  { naam: 'betalingstermijnen-journaal', route: '/beheer/betalingstermijnen', verwacht: tekstTaal('Gewijzigd', 'Modifié'),
    na: async p => {
      await p.getByRole('gridcell', { name: DEMO.termijn, exact: true }).first().click();
      const strook = p.locator('.adm-detail-drawer__rail').first();
      if (await strook.isVisible()) await strook.click();
    } },
  // Prullenbak: de demo legt er een klant en twee medewerkers in (één met 01/01/2000, de zin uit de handleiding).
  { naam: 'prullenbak', route: '/prullenbak', verwacht: new RegExp(DEMO.prullenbakKlant) },
  // Actielogboek: ⚠️ ZOEKEN op "Demo" is geen versiering maar de grendel. De operator die het beeld maakt, ziet het HELE
  // logboek, ook de regels van Van Parys (echte kentekens, echte offertes). De demovuller schrijft vijf regels onder de
  // gebruiker "Demo"; het recept wacht tot ELKE zichtbare rij "Demo" draagt, en weigert anders het beeld (29/09/2026).
  { naam: 'actielogboek', route: '/beheer/audit', verwacht: new RegExp(DEMO.prullenbakKlant),
    na: async p => {
      // ⚠️ NIET de globale zoekbalk bovenaan ("Zoeken… ⌘K", sinds de AppKit-bump van 0.5.117 als eerste in de DOM): die opent het
  //    zoekvenster van de hele app, en de lijst bleef dan ongefilterd — elk werkorderbeeld faalde (gemeten 17/12/2026).
  const zoek = p.getByPlaceholder(/^(Zoeken|Rechercher)…$/).filter({ visible: true }).first();
      await zoek.fill('Demo'); await zoek.press('Enter');
      await p.waitForFunction(() => {
        // De rijen die OP HET BEELD komen (binnen de hoogte van het venster): dat is wat gepubliceerd wordt. Lager op de pagina staan
        // oudere regels van vorige vullingen (22/10/2026: "admin" vanaf rij 35 van 50) — die komen niet op het beeld.
        const rijen = [...document.querySelectorAll('[role=row][data-visible-index]')]
          .filter(r => r.getBoundingClientRect().top < window.innerHeight);
        // ⚠️ Streng: ELKE rij "Demo". Sinds 22/10/2026 schrijft de demo ook de regels van de diensten die ze aanroept op naam van "Demo"
        // (DemoDataGenerator.DemoAuditRecorder); oudere "admin"-regels van vorige vullingen staan lager, de nieuwste eerst.
        return rijen.length > 0 && rijen.every(r => r.innerText.includes('Demo'));
      }, null, { timeout: 15000 });
    } },
  // Platformbeheer (de hub): ⚠️ een ELEMENT, enkel de tegels van Stamgegevens. De operator die het beeld maakt, ziet ook
  // Gebruikers en de groep Overzetting en platform — schermen die een klant NOOIT ziet (29/09/2026).
  { naam: 'platformbeheer-stamgegevens', route: '/beheer', verwacht: tekstTaal('Betalingstermijnen', 'Conditions de paiement'),
    element: 'main .tiles' },
  // Rollen: het fundering-scherm. ⚠️ Een ELEMENT (de drie kolommen) en niet de pagina: bovenaan staat een tenant-keuzelijst
  // die enkel een ADM-operator ziet — een klant nooit. Die lijst staat bij het openen op "— kies een tenant —", ook als
  // de demo de actieve tenant is; eerst de demo kiezen, dan de rol Financieel (29/09/2026). De demo heeft geen
  // gebruikers, dus de rechterkolom zegt "Nog geen gebruikers in deze tenant".
  { naam: 'rollen-financieel', route: '/beheer/rollen', verwacht: tekstTaal('Rechten — Financieel', 'Droits — Financieel'),
    element: 'main .row:has(h3)',
    na: async p => {
      await p.locator('main select').first().selectOption({ label: 'Demo (demo)' });
      await p.getByText('Financieel', { exact: true }).first().click();
    } },
  // Functies (demopunt 2, 26/10/2026): een ELEMENT, de schakelaars met de uitleg. Alles staat aan in de demo — zo ziet een
  // bedrijf het scherm de eerste keer.
  { naam: 'functies', route: '/beheer/functies', verwacht: tekstTaal('Altijd aan:', 'Toujours actifs'),
    // Hoger dan de standaard: met het blok "In de app" is het element 1017 px hoog, en wat onder het venster valt wordt wit.
    element: 'main [data-functies]', hoogte: 1200 },
  // ── De open plekken van 27/10/2026 (Dominique: "vul de ontbrekende schermafbeeldingen aan") ────────────────────────────────────
  // Beheer › Betaalwijzen en Tijdsdelen: de lijst en het venster. Het merkteken van de lijst is een FRANSE naam: die kolom staat er in
  // beide talen, en ze verschijnt pas als het raster geladen is (de kop en de knoppen staan er eerder).
  { naam: 'betaalwijzen-lijst', route: '/beheer/betaalwijzen', verwacht: /Ultérieurement/ },
  { naam: 'betaalwijze-venster', route: '/beheer/betaalwijzen', verwacht: tekstTaal('Financieel dagboek', 'Journal financier'),
    na: async p => { await p.getByRole('gridcell', { name: 'Cash', exact: true }).filter({ visible: true }).first().dblclick(); } },
  { naam: 'tijdsdelen-lijst', route: '/beheer/tijdsdelen', verwacht: /Journée entière/ },
  { naam: 'tijdsdeel-venster', route: '/beheer/tijdsdelen', verwacht: tekstTaal('Tijdsdeel bewerken', 'Modifier la partie de la journée'),
    na: async p => { await p.getByRole('gridcell', { name: 'Anders', exact: true }).filter({ visible: true }).first().dblclick(); } },
  // Betalingen per betaalwijze: de demo zet Cash (met het bedrag uit het veld) en Achteraf op twee werkorders van deze maand
  // (DemoDataGenerator, 27/10/2026). Het merkteken is dat bedrag: het staat er pas als de rijen er zijn.
  { naam: 'betalingen-per-betaalwijze', route: '/betalingen/betaalwijzen', verwacht: /90,75/ },
  { naam: 'omzet-overzicht', route: '/omzet', verwacht: /Pieter Claeys/ },
  // Cameraverslagen op "Te factureren" + "Verslag ontbreekt": dezelfde link als de dashboardtegel (DashboardLinks.CameraReportsMissing).
  { naam: 'cameraverslagen-lijst', route: '/cameraverslagen?facturatie=2&verslag=1', verwacht: /Camera-inspectie na ontstopping/ },
  // Notities: de demo zet een notitie van de uitvoerder op de twee voorbeeldwerkorders (Bart De Smet NL, Julien Lambert FR). Het
  // merkteken is de AUTEUR: "door …" staat er pas als de medewerkers geladen zijn.
  { naam: 'werkorder-notities', route: '/werkorders', verwacht: tekstTaal('door Bart De Smet', 'par Julien Lambert'),
    na: async (p, taal) => {
      await openWerkorder(p, taal === 'fr-BE' ? DEMO.werfFr : DEMO.werf);
      await p.getByText(/^(Notities|Notes)( \(\d+\))?$/).filter({ visible: true }).first().click();
    },
    magKortZijn: 'een tabblad met één notitie is kort, en dat is juist' },
];

// ⚠️ Een werkorder opent met ?terug=… achter haar id (de filters van de lijst reizen mee), dus de URL eindigt NIET op het id
// en openRij wacht vergeefs (02/10/2026, vier keer een time-out).
// ⚠️ Sinds werklijst A3 (09/10/2026) staat de kolom Werf standaard VERBORGEN: de rij is niet meer te herkennen aan haar werfnaam. De
// zoekbalk zoekt er wel op (EfWorkOrderQuery: SiteName), en elke demowerf komt precies één keer voor — dus zoeken, wachten op die ENE
// rij, en ze openen. Meer of minder dan één rij is geen beeld maar een time-out.
async function openWerkorder(p, werf) {
  // ⚠️ Het ZICHTBARE zoekveld (26/10/2026): de journaalstrook van de geselecteerde rij draagt "Zoeken in de bijlagen…" zodra die rij
  //    bijlagen heeft, en staat in de DOM vóór het zoekveld van de lijst. Sinds de demo 900152 laat tekenen (bovenste rij, met een bon),
  //    nam .first() dat verborgen veld en wachtte fill 30 s — elk werkorderbeeld faalde.
  // ⚠️ NIET de globale zoekbalk bovenaan ("Zoeken… ⌘K", sinds de AppKit-bump van 0.5.117 als eerste in de DOM): die opent het
  //    zoekvenster van de hele app, en de lijst bleef dan ongefilterd — elk werkorderbeeld faalde (gemeten 17/12/2026).
  const zoek = p.getByPlaceholder(/^(Zoeken|Rechercher)…$/).filter({ visible: true }).first();
  await zoek.fill(werf); await zoek.press('Enter');
  await p.waitForFunction(() =>
    document.querySelectorAll('[role=row][data-visible-index]').length === 1, null, { timeout: 15000 });
  await p.locator('[role=row][data-visible-index]').first().dblclick();
  await p.waitForURL(/\/werkorders\/[0-9a-f-]{36}(\?|$)/, { timeout: 15000 });
}

// Een vrije lijn invullen in het venster Nieuwe factuur / Heropenen. ⚠️ De btw-code met het TOETSENBORD (pijl omlaag + Enter): een klik
// op de uitklapoptie faalde in Playwright met "outside of the viewport" (03/10/2026). De prijs met selecteren + typen + Tab: een
// DxSpinEdit neemt de waarde pas bij het verlaten over.
async function vulLijn(p, tabel, rij, { oms, aantal, eenheid, prijs, btw }) {
  const inp = p.locator('table').nth(tabel).locator('tbody tr').nth(rij).locator('input');
  await inp.nth(1).fill(oms); await inp.nth(1).press('Tab');
  for (const [i, w] of [[2, aantal], [4, prijs]]) {
    // ⚠️ WACHTEN na de klik (21/10/2026): een DxSpinEdit met DisplayFormat wisselt bij de focus van "€ 0,05" naar "0,045", via de
    //    server. Een selectie die vóór die wissel gemaakt is, valt weg, en het getypte komt ACHTER de oude waarde ("0,045045" → € 0,05).
    //    Zo stond op 21/10 de prijs op € 0,00 en in een tweede run het aantal in het vak Eenheid. 400 ms is ruim voor de wissel.
    await inp.nth(i).click(); await p.waitForTimeout(400); await inp.nth(i).press('ControlOrMeta+a'); await inp.nth(i).type(String(w)); await inp.nth(i).press('Tab');
    await p.waitForTimeout(200);
  }
  if (eenheid) { await inp.nth(3).fill(eenheid); await inp.nth(3).press('Tab'); }
  await inp.nth(5).click(); await inp.nth(5).fill(btw); await p.waitForTimeout(500);
  await inp.nth(5).press('ArrowDown'); await inp.nth(5).press('Enter'); await p.waitForTimeout(300);
}

// "Verwerken" op de rij van een binnengekomen document: de voorgevulde aankoopfactuur opent (/aankoopfacturen/nieuw?peppol=…).
async function verwerk(p, leverancier) {
  await p.getByRole('row').filter({ hasText: leverancier }).first().getByText(tekstTaal('^Verwerken$', '^Traiter$')).click();
  await p.waitForURL(/\/aankoopfacturen\/nieuw\?peppol=/, { timeout: 15000 });
}

// Wacht tot MINSTENS ÉÉN element met deze tekst zichtbaar is — voor een scherm waar dezelfde tekst ook in een verborgen deel staat (een
// tabblad dat niet open is), zodat ".first()" het onzichtbare kan nemen. Gooit na 15 s: het recept faalt dan, en dat hoort zo.
async function wachtOpZichtbaar(p, tekst) {
  const kandidaten = p.getByText(tekst);
  for (let i = 0; i < 30; i++) {
    for (const el of await kandidaten.all()) if (await el.isVisible()) return;
    await p.waitForTimeout(500);
  }
  throw new Error(`geen zichtbaar element met ${tekst}`);
}

// Een bevestigingsvraag (DevExpress-dialoog) beantwoorden ALS ze er staat — met de knop die de handeling doorzet. Staat er geen vraag,
// dan gebeurt er niets: de vraag komt enkel bij een document dat al verstuurd is.
async function bevestigIndienGevraagd(p, knop) {
  const ja = p.locator('.dxbl-modal:not(.dxbl-popup-hidden), .dx-overlay-content').getByRole('button', { name: knop }).first();
  try { await ja.waitFor({ state: 'visible', timeout: 2500 }); await ja.click(); } catch { /* geen vraag */ }
}

// De strook Journaal dicht, zodat de lijst de volle breedte krijgt (zelfde handeling als bij Eenheden).
async function sluitJournaal(p) {
  const dicht = p.locator('.adm-detail-drawer__btn').first();
  if (await dicht.isVisible()) await dicht.click();
}

// Lijst Attesten: de uitgewerkte demowerkorder van de juiste taal kiezen, op haar klant.
async function kiesAttestKlant(p, taal) {
  await p.getByRole('gridcell', { name: taal === 'fr-BE' ? DEMO.klantFr : DEMO.klant, exact: true }).first().click();
  await p.getByText(/^(Attesten van werkorder|Attestations de l'ordre de travail) /).first().waitFor({ timeout: 15000 });
  await p.waitForTimeout(800);
}

// Het eerste attest van die werkorder openen (het slib van de septische put), op zijn eigen fiche.
async function openAttest(p, taal) {
  await kiesAttestKlant(p, taal);
  await p.getByRole('gridcell', { name: 'Slib septische put', exact: true }).first().dblclick();
  await p.waitForURL(/\/attesten\/[0-9a-f-]{36}/, { timeout: 15000 });
}

// Het tabblad Cameraverslagen van het uitgewerkte adres van de voorbeeldklant (per taal de eigen klant) — dezelfde weg als
// klant-adres-werkorders. Wacht op de knop van het tabblad: de URL verandert niet bij het wisselen van tabblad.
async function openAdresCameraverslagen(p, taal) {
  const fr = taal === 'fr-BE';
  await openRij(p, fr ? DEMO.klantFr : DEMO.klant);
  await p.getByText(/^(Adressen|Adresses) \(/).first().click();
  await p.getByRole('row').filter({ hasText: fr ? DEMO.klantAdresTelefoonFr : DEMO.klantAdresTelefoon }).first().dblclick();
  await p.waitForURL(/\/adres\/[0-9a-f-]{36}$/, { timeout: 15000 });
  await p.getByText(/^(Cameraverslagen|Rapports caméra) \(/).first().click();
  await p.getByRole('button', { name: /^(Nieuw cameraverslag|Nouveau rapport caméra)$/ }).first().waitFor({ state: 'visible', timeout: 15000 });
}

// De fiche van het cameraverslag van dat adres: de rij is herkenbaar aan de eerste woorden van haar vaststellingen.
async function openCameraverslag(p, taal) {
  await openAdresCameraverslagen(p, taal);
  await p.getByRole('row').filter({ hasText: taal === 'fr-BE' ? DEMO.cameraverslagFr : DEMO.cameraverslag }).first().dblclick();
  await p.waitForURL(/\/cameraverslagen\/[0-9a-f-]{36}/, { timeout: 15000 });
}

async function openRij(p, tekst) {
  await p.getByRole('row').filter({ hasText: tekst }).first().dblclick();
  // De URL alleen is NIET genoeg: Blazor wisselt de URL vóór het scherm hertekend is. Het merkteken van het recept
  // (verwacht) is de echte wachtgrens.
  // Met of zonder "?…" erachter: een lijst met een filter of zoekterm geeft haar terugweg mee (gezien 23/12/2026).
  await p.waitForURL(/\/[0-9a-f-]{36}(\?|$)/, { timeout: 15000 });
}

// ── De alt-teksten uit de pagina's: per beeld de zin die de pagina belooft ────────────────────────────────────
function altUitPaginas() {
  const alt = {};
  const loop = map => {
    for (const e of readdirSync(map, { withFileTypes: true })) {
      const pad = join(map, e.name);
      if (e.isDirectory()) { if (e.name !== 'images') loop(pad); continue; }
      if (!e.name.endsWith('.md')) continue;
      for (const m of readFileSync(pad, 'utf8').matchAll(/!\[([^\]]*)\]\((?:\.\.\/)*images\/([^)"\s]+)\.png/g))
        alt[m[2]] ??= m[1];
    }
  };
  loop(DOCS);
  return alt;
}

// ── De ronde ────────────────────────────────────────────────────────────────────────────────────────────────
const ALT = altUitPaginas();
const toestand = appToestand();
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: BREED, height: HOOG }, deviceScaleFactor: 2, ignoreHTTPSErrors: true });
const page = await ctx.newPage();

// ⚠️ Aanmelden ZONDER tenantkeuze, dan eerst de taal op Nederlands, dan pas de demo kiezen. De taalvoorkeur hoort bij
// de GEBRUIKER: stond ze op Frans (iemand keek net een Frans scherm na), dan heette de knop "Utiliser" en vond de
// gedeelde meldAan zijn "Gebruiken" niet (29/09/2026). Vandaar ook de knoptekst in beide talen.
await meldAan(page, false);
await page.goto(`${BASIS}/culture/set?c=nl-BE`); await page.waitForLoadState('networkidle');
await page.goto(`${BASIS}/tenants`);
try { await page.waitForSelector('table', { timeout: 20000 }); }
catch { console.error('⛔ Geen tenant-lijst na het aanmelden — vermoedelijk is de aanmelding mislukt.'); process.exit(2); }
await page.locator('tr', { has: page.locator('td', { hasText: /^\s*demo\s*$/ }) }).first()
  .getByText(/Gebruiken|Utiliser/).click();
await page.waitForLoadState('networkidle');

// ⛔ DE GRENDEL: nooit beelden uit een echte tenant. Na de tenantkeuze moet de demo ÉCHT actief zijn — meldAan zelf
// controleert dat niet (hij klikt de rij met "demo" en gaat verder).
await page.goto(`${BASIS}/beheer/conversie`); await page.waitForLoadState('networkidle');
const actief = await page.locator('main').innerText();
if (!/Actieve tenant:\s*demo\b|Tenant actif\s*:\s*demo\b/i.test(actief)) {
  console.error('⛔ De actieve tenant is niet "demo". Nooit beelden uit een echte tenant maken. Gestopt; niets geschreven.');
  await browser.close(); process.exit(2);
}

const geschreven = [], mislukt = [], geweigerd = [], altMissers = [];
// ⚠️ TWEE RONDES PER TAAL: eerst de recepten met `vroeg` (in beide talen), dan al de rest. Een vroeg recept toont een toestand die
// een later recept VERBRUIKT — het Peppol-venster vóór het versturen, dat het lijst-recept daarna echt verstuurt (via de grendel).
const RONDES = [true, false].flatMap(vroeg => ['nl-BE', 'fr-BE'].map(taal => ({ taal, schoten: SCHOTEN.filter(s => Boolean(s.vroeg) === vroeg) })));
for (const { taal, schoten } of RONDES) {
  if (schoten.length === 0 || (filter && !schoten.some(s => s.naam.includes(filter)))) continue;
  await page.goto(`${BASIS}/culture/set?c=${taal}`); await page.waitForLoadState('networkidle');
  const achter = taal.startsWith('fr') ? '-fr' : '';
  for (const s of schoten) {
    if (filter && !s.naam.includes(filter)) continue;
    const bestand = `${s.naam}${achter}`;
    try {
      // Een recept mag een eigen hoogte vragen (hoogte) — anders valt een lange fiche onderaan weg.
      await page.setViewportSize({ width: BREED, height: s.hoogte ?? HOOG });
      await page.goto(`${BASIS}${s.route}`); await page.waitForLoadState('networkidle');
      await page.waitForTimeout(600);
      // De taal gaat mee: een recept mag per taal een ander demorecord kiezen (klanten: Nederlands- en Franstalige klant).
      if (s.na) await s.na(page, taal);
      // .filter({ visible: true }) (22/10/2026): het EERSTE element met de tekst kan een verborgen kopie zijn (een dicht keuzemenu, de
      // kolomkiezer) — dan wachtte .first() vergeefs terwijl het merkteken wel op het scherm stond (Basistabellen: "Contracttypes").
      try { await page.getByText(s.verwacht).filter({ visible: true }).first().waitFor({ state: 'visible', timeout: 15000 }); }
      catch { mislukt.push(`${bestand} — het merkteken ${s.verwacht} verscheen niet: dit is niet het beloofde scherm`); continue; }
      await page.waitForTimeout(400);
      await page.addStyleTag({ content: VERBERG }).catch(() => {});
      await page.mouse.move(0, (s.hoogte ?? HOOG) - 1);   // geen zweeftoestand van de muis op het beeld

      // Een recept mag één ELEMENT fotograferen (element) in plaats van de pagina: dan meten de alt-controle en het
      // schermbesluit ook enkel dat element. Voor een melding die tussen andere blokken staat die niet in de handleiding
      // horen — de testfase-meldingen op de startpagina (29/09/2026, Voertuigen).
      const doelElement = s.element ? page.locator(s.element).first() : null;
      const tekst = await (doelElement ?? page.locator('body')).innerText();
      const besluit = schermBesluit({ tekst, isElementSchot: Boolean(doelElement), magKortZijn: Boolean(s.magKortZijn) });
      if (!besluit.ok) { mislukt.push(`${bestand} — ${besluit.reden}`); continue; }

      const alt = ALT[bestand];
      if (alt) {
        // ⚠️ De kern toetst enkel woorden met een HOOFDLETTER. Levert een alt er geen enkele op, dan meet de controle
        // niets — en dat is geen "in orde" (29/09/2026: vier alt-teksten in kleine letters, nul termen, nul meldingen).
        if (altTermen(alt, NIET_SCHERMTEKST_BASIS).length === 0)
          altMissers.push(`${bestand} — de alt-tekst draagt geen enkele schermterm met een hoofdletter; de controle meet niets`);
        // De veldwaarden staan niet in innerText (DevExpress): lees ze mee, zoals de kern vraagt.
        const waarden = await (doelElement ?? page).locator('input, textarea').evaluateAll(els => els.map(e => e.value).join('\n'));
        const mist = ontbrekendeTermen(alt, `${tekst}\n${waarden}`, NIET_SCHERMTEKST_BASIS);
        if (mist.length) altMissers.push(`${bestand} — de alt-tekst belooft ${mist.join(', ')}, niet op het scherm`);
      }

      const png = doelElement ? await doelElement.screenshot() : await page.screenshot();
      const doel = join(BEELDEN, `${bestand}.png`);
      const vorm = vormBesluit({
        bestaandeMaat: existsSync(doel) ? pngMaat(readFileSync(doel)) : null,
        nieuweMaat: pngMaat(png), isElementSchot: Boolean(doelElement),
      });
      if (vorm.besluit === 'weigeren') { geweigerd.push(`${bestand} — ${vorm.reden}`); continue; }
      writeFileSync(doel, png);
      geschreven.push(bestand);
    } catch (e) {
      mislukt.push(`${bestand} — ${String(e).split('\n')[0].slice(0, 160)}`);
    }
  }
}
// De taalvoorkeur hoort bij de gebruiker: laat haar NIET op Frans staan, anders ziet wie daarna in de app werkt een
// Frans scherm (29/09/2026).
await page.goto(`${BASIS}/culture/set?c=nl-BE`).catch(() => {});
await browser.close();

// ── Verantwoording: elk recept in een pagina, elke verwijzing met een beeld ─────────────────────────────────
const zonderVerwijzing = SCHOTEN.flatMap(s => [s.naam, `${s.naam}-fr`]).filter(n => !(n in ALT));
// Beelden die NIET uit dit script komen, met de reden. Een lijst van NAMEN en geen voorvoegsel: een later recept dat met "app-" begint,
// moet de controle nog wel krijgen.
// - De mobiele app (docs/app/, 25/10/2026): schermafdrukken uit de simulator, dezelfde als de winkelbeelden in adm-cleanops-flutter
//   (store/schermafbeeldingen), verkleind. Dit script stuurt enkel de backoffice in een browser aan.
// - 26/10/2026: de tabletreeks voor de vier pagina's onder docs/app/, uit de eigen simulator "CleanOps iPad 13" (2064 x 2752, op de helft:
//   1032 x 1376), met de demochauffeur Tom Verbeke. app-werkorder viel weg: de planning op een tablet toont de werkorder ernaast.
// De beelden van de mobiele app (`app-…`) komen uit de simulator, niet uit dit script. Tot 07/11/2026 stond hier een lijst met
// namen; die miste er toen twintig, waardoor elk nieuw app-beeld als "verwijzing zonder recept" meldde. Het voorvoegsel kan niet verouderen.
const buitenScript = n => n.startsWith('app-');
const zonderRecept = Object.keys(ALT).filter(n => !buitenScript(n) && !SCHOTEN.some(s => n === s.naam || n === `${s.naam}-fr`));

// ⚠️ De terugval op de hoofdkloon zweeg: op 26/10/2026 liep de preview in een worktree en meldde het verslag een commit van 08/10.
// Bestaan er worktrees en is CLEANOPS_REPO niet gezet, dan is de genoemde commit misschien niet die van de draaiende app.
const worktrees = join(PAKKET_REPO_HOOFD, '.claude', 'worktrees');
if (!process.env.CLEANOPS_REPO && existsSync(worktrees) && readdirSync(worktrees).length > 0)
  console.log(`⚠️  CLEANOPS_REPO is niet gezet en er bestaan worktrees (${readdirSync(worktrees).join(', ')}) — draait de preview in één ervan, `
    + 'dan hoort de commit hieronder bij de hoofdkloon en NIET bij de app op het beeld.');
console.log(`\nApp: ${toestand.sha?.slice(0, 7) ?? '?'}${toestand.vuil ? ' (werkmap VUIL — het beeld toont niet-vastgelegde code)' : ''} · tenant demo`);
console.log(`✅ ${geschreven.length} beeld(en) geschreven`);
for (const [kop, lijst] of [['❌ MISLUKT', mislukt], ['⛔ GEWEIGERD (vorm)', geweigerd], ['⚠️ ALT-TEKST', altMissers],
                             ['⚠️ RECEPT ZONDER VERWIJZING IN EEN PAGINA', zonderVerwijzing],
                             ['⚠️ VERWIJZING ZONDER RECEPT', zonderRecept]]) {
  if (lijst.length) { console.log(`\n${kop} (${lijst.length}):`); for (const r of lijst) console.log(`   ${r}`); }
}
process.exit(mislukt.length || geweigerd.length ? 1 : 0);

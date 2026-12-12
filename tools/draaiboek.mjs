// ── HET DRAAIBOEK VAN CLEANOPS (sinds 26/10/2026) ─────────────────────────────────────────────────────────────
//
// De handleidingfilms van CleanOps, voor de gedeelde motor (adm-appkit/tools/filmgenerator). Dominique koos op 26/10/2026
// vijf films, één per keten (schrijfregels §4b): aan de slag · van werkorder tot factuur · de planning · periodieke
// contracten · cameraverslagen. De eerste is de proeffilm, met de macOS-stem als plaatshouder (`--stem=say`).
//
// ⚠️ Elk merkteken bewijst DATA, niet enkel het scherm (schrijfregels §4b): een klant, een werkordernummer of een memo
// uit de demo (DemoDataGenerator in adm-cleanops). Een paginatitel staat ook boven een lege lijst.
//
// ⚠️ NL en FR zijn twee films over twee demoklanten: Tuincentrum De Linde (NL) en Résidence Les Tilleuls (FR), zoals de
// beelden (app.mjs → DEMO). Een scène kiest haar klant met `fr(p)`: de taal van de pagina, niet een argument.
//
// ⚠️ "Aan de slag" BEWAART NIETS. De scène 'bewaren' wijzigt de naam enkel om de vraag "Toch weggaan?" te tonen; de film
// eindigt met die wijziging onbewaard, en de browser sluit.

import { existsSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik, tabblad } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';

// De taal van de pagina (CleanOps zet <html lang> op de schermtaal).
// ⚠️ Een tabblad draagt zijn tekst TWEE keer in textContent ("Journal\n      Journal"): een patroon met ^…$ matcht nooit
// (repetitie 26/10/2026). Zoek op het BEGIN: /^\s*Naam\b/.
const fr = async (p) => (await p.evaluate(() => document.documentElement.lang)).startsWith('fr');

// De demoklant, medewerker en het werk zonder datum per taal (DemoDataGenerator): NL = Tuincentrum De Linde en Tom Verbeke,
// FR = Résidence Les Tilleuls en Julien Lambert.
const demo = async (p) => (await fr(p))
  ? { naam: 'Résidence Les Tilleuls', kort: 'Tilleuls', mw: 'Julien Lambert', zonderDatum: 'Hoeve Ter Beke', blokVoor: 'Lies Maes', blok: 'Formation VCA',
      vaststelling: 'Canalisation dégagée après le débouchage ; ni fissure ni affaissement.' }
  : { naam: 'Tuincentrum De Linde', kort: 'Linde', mw: 'Tom Verbeke', zonderDatum: 'Janssens Koen', blokVoor: 'Kevin De Wilde', blok: 'Opleiding VCA',
      vaststelling: 'Leiding vrij na de ontstopping; geen breuk of verzakking.' };

// Wachten tot het zoekveld van een lijst de focus HEEFT (niet op een timer — zie de scène 'lijst' van "Aan de slag").
const zoekveldKlaar = async (p) => {
  await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
  await p.waitForFunction(() => document.activeElement?.tagName === 'INPUT', null, { timeout: 10000 });
  await p.waitForTimeout(400);
};

// Het zichtbare venster (DevExpress laat gesloten vensters in de DOM staan).
const venster = (p) => p.locator('.dxbl-modal:visible, [role=dialog]:visible').filter({ hasText: /\S/ }).last();

// Een rij in een lijst, op een tekst die erin staat.
// De dagroute in de rondleiding: enkel met de Google-sleutel op de hub (zie de scène 'dagroute'). Gemeten 09/12/2026: nog niet;
// 12/12/2026 wel (CO-38 klaar, CO-80): de lokale app kreeg 4 adressen, 136 km optimaal tegen 150 km in planningsvolgorde.
const DAGROUTE_KLAAR = true;
const rij = (p, tekst) => p.locator('.dxbl-grid-table tbody tr:visible', { hasText: tekst }).first();


// ── Hulp voor de rondleiding (film `cleanops`, 09/12/2026) ─────────────────────────────────────────────────────────────
// De schermtaal uit de cultuurcookie, zoals bij CreditSoft. Een kaart of tabletclip is een file://-pagina zonder <html lang> van de
// app, dus fr(p) kan daar niet. Geen terugval: een onbekende waarde laat de scène vallen.
async function taalUitCookie(p) {
  const k = (await p.context().cookies()).find(c => c.name === '.AspNetCore.Culture');
  const w = decodeURIComponent(k?.value ?? '');
  if (/fr-BE/.test(w)) return 'fr';
  if (/nl-BE/.test(w)) return 'nl';
  throw new Error(`taal van de opname onbekend (cultuurcookie: "${w}")`);
}

// De link op de slotkaart: het gesprek van twintig minuten. Vaste adressen op cleanops.eu, live sinds 09/12/2026 17:26 (content-hub,
// cleanops-website c9ad39d: 302 naar /demo/ en /fr/demo/). Zonder https:// en zonder slash op het einde: leesbaar en over te tikken.
const RONDLEIDING_LINK = { nl: 'www.cleanops.eu/gesprek', fr: 'www.cleanops.eu/fr/entretien' };
const KAARTEN = new URL('./filmkaarten/', import.meta.url).pathname;
async function toonKaart(p, soort) {
  const taal = await taalUitCookie(p);
  await p.goto(`file://${KAARTEN}kaart.html?soort=${soort}&taal=${taal}&link=${encodeURIComponent(RONDLEIDING_LINK[taal])}`);
  await p.locator('.kaart[data-klaar="ja"]').waitFor({ timeout: 5000 });
  await p.mouse.move(1900, 1060);                          // de cursor uit het midden van de kaart
  await p.waitForTimeout(900);                             // de kaart schuift in (0,9 s)
}

// De app op een tablet: een clip uit de iPad-simulator in filmclips/tablet.html (zie daar). Per scène en per taal één clip,
// `<naam>-<taal>.mp4`. Een ontbrekende clip is een FOUT, geen lege scène: de ronde stopt en zegt welke.
// Een clip maken (de app draait in de simulator, als Tom Verbeke, in de taal van de film):
//   xcrun simctl io <udid> recordVideo --codec=h264 --force ruw.mp4          (stoppen met Ctrl-C)
//   ffmpeg -i ruw.mp4 -vf "fps=30,scale=1376:1032:flags=lanczos" -c:v libx264 -crf 16 -pix_fmt yuv420p -an filmclips/app-dag-nl.mp4
// ⚠️ De simulator neemt op met een wisselende beeldsnelheid (± 6 b/s bij stilstand) en een draai-tag: fps=30 en scale zetten dat recht.
const CLIPS = new URL('./filmclips/', import.meta.url).pathname;
// `doel` (seconden, optioneel): een clip die langer is dan zijn scène speelt sneller af (hoogstens ×2,2), anders valt de
// handeling weg onder de volgende scène. Zet er een `aanloop` bij zodat de stem midden in de handeling valt.
async function toonClip(p, naam, doel) {
  const clip = `${naam}-${await taalUitCookie(p)}.mp4`;
  if (!existsSync(`${CLIPS}${clip}`)) throw new Error(`tabletclip ${clip} ontbreekt in ${CLIPS} — eerst opnemen in de simulator`);
  await p.goto(`file://${CLIPS}tablet.html?clip=${encodeURIComponent(clip)}`);
  await p.locator('#merk').filter({ hasText: /tabletclip-(klaar|FOUT)/ }).waitFor({ state: 'attached', timeout: 10000 });
  if (/FOUT/.test(await p.locator('#merk').textContent())) throw new Error(`tabletclip ${clip} speelt niet`);
  await p.mouse.move(1900, 1060);
  const duur = await p.evaluate(() => document.getElementById('v').duration);
  const tempo = doel ? Math.min(2.2, Math.max(1, duur / doel)) : 1;
  await p.evaluate(t => window.speelClip(t), tempo);
  await p.waitForTimeout(400);
}

// De gegevens van de rondleiding per taal (DemoDataGenerator, sinds 09/12/2026 met Toms dag van vandaag). NL: Tuincentrum De Linde
// (gsm 0471 23 45 67, contract met uitvoerder Pieter Claeys); FR: Dubois Marie aan de lijn (gsm 0478 12 34 56) en Résidence Les
// Tilleuls voor het contract en de facturatie. Het planbord en de dagroute zijn in beide talen die van Tom Verbeke.
const rondleiding = async (p) => (await taalUitCookie(p)) === 'fr'
  ? { zoek: '0478 12', aanDeLijn: 'Dubois Marie', omschrijving: 'La fosse septique déborde', instructies: 'Appeler en arrivant, la clé est chez la voisine.',
      klant: 'Résidence Les Tilleuls', kort: 'Tilleuls' }
  : { zoek: '0471 23', aanDeLijn: 'Tuincentrum De Linde', omschrijving: 'Wateroverlast: de put loopt over', instructies: 'Bellen bij aankomst, de sleutel ligt aan het onthaal.',
      klant: 'Tuincentrum De Linde', kort: 'Linde' };

// De dag op het planbord als in data-cel ("Tom Verbeke|09/12"), naar de klok van de Mac — dezelfde als die van de lokale app.
// ⚠️ In het WEEKEND de maandag erna (12/12/2026, CO-80): de demo zet "Toms dag van vandaag" op Werkdag(vandaag), zaterdag en zondag
// schuiven naar maandag (DemoDataGenerator.Werkdag), en het bord opent dan al op de volgende week. Met de kale datum vond de
// dagroute-scène op een zaterdag geen knop.
const bordDag = (d = new Date()) => {
  const w = new Date(d); w.setDate(w.getDate() + (w.getDay() === 6 ? 2 : w.getDay() === 0 ? 1 : 0));
  return `${String(w.getDate()).padStart(2, '0')}/${String(w.getMonth() + 1).padStart(2, '0')}`;
};

export const FILMS = [
  // ── 1. AAN DE SLAG (proeffilm, 26/10/2026) ─────────────────────────────────────────────────────────────────────
  // De eerste rondleiding: wat iedereen ziet die CleanOps voor het eerst opent.
  ['aan-de-slag', {
    pagina: 'dashboard',
    titel: {
      nl: 'Aan de slag met CleanOps: het dashboard, het menu, de lijsten, de fiches en de hulp',
      fr: 'Premiers pas avec CleanOps : le tableau de bord, le menu, les listes, les fiches et l’aide',
    },
    omschrijving: {
      nl: 'De eerste rondleiding: het dashboard met uw bedragen, het werk van de dag en wat aandacht vraagt, het menu, werken '
        + 'in een lijst (zoeken, kolommen, exporteren), een klantfiche met haar journaal, wat er gebeurt met niet-bewaarde '
        + 'wijzigingen, en de hulp bij elk scherm.',
      fr: 'La première visite guidée : le tableau de bord avec vos montants, le travail du jour et ce qui demande attention, le '
        + 'menu, le travail dans une liste (rechercher, colonnes, exporter), une fiche client et son journal, ce qui se passe '
        + 'avec des modifications non enregistrées, et l’aide sur chaque écran.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'dashboard', kop: { nl: 'Het dashboard', fr: 'Le tableau de bord' },
        doe: async (p) => { await p.goto(`${BASIS}/`); await p.waitForLoadState('networkidle'); },
        merk: /Hoeve Ter Beke/,
        nl: 'Na het aanmelden opent CleanOps op het dashboard. Bovenaan staan vier bedragen: wat vervallen is bij klanten, wat u deze maand factureerde en ontving, en wat u nog aan leveranciers betaalt.',
        fr: 'Après la connexion, CleanOps s’ouvre sur le tableau de bord. En haut, quatre montants : ce qui est échu chez les clients, ce que vous avez facturé et encaissé ce mois-ci, et ce qui reste à payer aux fournisseurs.' },

      { naam: 'werk', kop: { nl: 'Het werk van de dag', fr: 'Le travail du jour' },
        doe: async (p) => { await beweegNaar(p, p.getByText('Tuincentrum De Linde').first()); },
        merk: /Tuincentrum De Linde/,
        nl: 'Daaronder staat het werk: wat vandaag op de planning staat, wat nog ingepland moet worden, en welke werkorders klaarstaan om te factureren, per klant.',
        fr: 'En dessous, le travail : ce qui est planifié aujourd’hui, ce qui doit encore être planifié, et les ordres de travail prêts à facturer, par client.' },

      { naam: 'aandacht', kop: { nl: 'Wat aandacht vraagt', fr: 'Ce qui demande attention' },
        // ⚠️ Op een NAAM, niet op een werkordernummer: de nummers verschuiven met de dag waarop de demo gevuld wordt (27/10/2026).
        doe: async (p) => { await beweegNaar(p, p.getByText('Ruimen septische put en vetput').first()); },
        merk: /Ruimen septische put en vetput/,
        nl: 'Ernaast staat wat aandacht vraagt: offertes om op te volgen, cameraverslagen die nog gemaakt moeten worden, voertuigen die gekeurd moeten worden, en wie er vandaag afwezig is.',
        fr: 'À côté, ce qui demande attention : les offres à suivre, les rapports caméra à rédiger, les véhicules à faire contrôler, et qui est absent aujourd’hui.' },

      { naam: 'menu', kop: { nl: 'Het menu', fr: 'Le menu' },
        doe: async (p) => {
          await beweegNaar(p, p.locator('.sidebar').getByText(/^(Werk|Travail)$/i).first());
          await p.waitForTimeout(900);
          // Op het dashboard zijn de groepen dicht: CRM openklappen, zodat de volgende scène Klanten kan kiezen.
          await klik(p, p.locator('.sidebar').getByText(/^CRM$/i).first());
          await p.locator('.sidebar').getByRole('link', { name: /^(Klanten|Clients)$/ }).first().waitFor({ state: 'visible', timeout: 10000 });
        },
        merk: /Hoeve Ter Beke/,
        nl: 'Links staat het menu, per domein: CRM met uw klanten en medewerkers, het werk, de verkoop en de aankoop. Een getal naast een groep zegt wat er op u wacht.',
        fr: 'À gauche se trouve le menu, par domaine : le CRM avec vos clients et collaborateurs, le travail, les ventes et les achats. Un chiffre à côté d’un groupe indique ce qui vous attend.' },

      { naam: 'lijst', kop: { nl: 'Zoeken in een lijst', fr: 'Rechercher dans une liste' },
        doe: async (p) => {
          await klik(p, p.locator('.sidebar').getByRole('link', { name: /^(Klanten|Clients)$/ }).first());
          await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
          // De cursor staat al in het zoekveld: typen zonder eerst te klikken, precies wat de zin belooft. ⚠️ Wachten tot het
          // veld de focus HEEFT, niet op een timer: na 0,8 s gingen de letters verloren (repetitie 26/10/2026), en dan toont
          // de lijst haar eerste pagina, zonder de demoklant.
          await p.waitForFunction(() => document.activeElement?.tagName === 'INPUT', null, { timeout: 10000 });
          await p.waitForTimeout(400);
          await p.keyboard.type((await fr(p)) ? 'Tilleuls' : 'Linde', { delay: 110 });
          await p.waitForTimeout(1500);
        },
        merk: /Kortrijksesteenweg|Rue des Tilleuls/,   // straat en huisnummer staan in APARTE kolommen (repetitie 26/10)
        nl: 'Elke lijst werkt hetzelfde. De cursor staat meteen in het zoekveld: u typt, en de lijst krimpt terwijl u typt. Zoeken mag op naam, adres, telefoon of btw-nummer.',
        fr: 'Toutes les listes fonctionnent de la même façon. Le curseur est déjà dans le champ de recherche : vous tapez, et la liste se réduit au fur et à mesure. Vous pouvez chercher sur le nom, l’adresse, le téléphone ou le numéro de TVA.' },

      { naam: 'werkbalk', kop: { nl: 'Kolommen en exporteren', fr: 'Colonnes et export' },
        doe: async (p) => {
          await beweegNaar(p, p.getByTitle(/^(Kolommen kiezen|Choisir les colonnes)$/).first());
          await p.waitForTimeout(900);
          await beweegNaar(p, p.getByTitle(/^(Exporteren|Exporter)$/).first());
        },
        merk: /Kortrijksesteenweg|Rue des Tilleuls/,
        nl: 'Bovenaan de lijst kiest u welke kolommen u ziet, en neemt u de lijst mee naar Excel.',
        fr: 'En haut de la liste, vous choisissez les colonnes affichées, et vous emportez la liste dans Excel.' },

      { naam: 'fiche', kop: { nl: 'Een klantfiche', fr: 'Une fiche client' },
        doe: async (p) => {
          const r = rij(p, (await fr(p)) ? 'Résidence Les Tilleuls' : 'Tuincentrum De Linde');
          await beweegNaar(p, r); await r.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        // De tellers op de tabbladen bewijzen data: een lege klant toont (0).
        merk: /(Adressen|Adresses) \([1-9]/,
        nl: 'Een dubbelklik opent de fiche, als een volledige pagina. De tabbladen bovenaan tonen wat bij deze klant hoort: de adressen, de contracten, de offertes en de facturen.',
        fr: 'Un double-clic ouvre la fiche, en pleine page. Les onglets en haut montrent ce qui appartient à ce client : les adresses, les contrats, les offres et les factures.' },

      { naam: 'journaal', kop: { nl: 'Het journaal', fr: 'Le journal' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Journaal|Journal)\b/)); await p.waitForTimeout(1500); },
        merk: /onderhoud van de vetput|passer avant 10 h/,
        nl: 'In het journaal staan de memo’s, de bijlagen en het logboek van wie wat wijzigde. Zo weet iedereen hetzelfde over de klant.',
        fr: 'Le journal regroupe les mémos, les pièces jointes et l’historique de qui a modifié quoi. Ainsi, chacun en sait autant sur le client.' },

      { naam: 'bewaren', kop: { nl: 'Bewaren', fr: 'Enregistrer' },
        doe: async (p) => {
          await klik(p, tabblad(p, /^\s*Fiche\b/));
          await p.waitForTimeout(800);
          // Een wijziging zonder te bewaren, enkel om de vraag te tonen. Er wordt NIETS bewaard.
          const naam = p.locator('.adm-fiche input:visible').first();
          await klik(p, naam); await p.keyboard.press('End'); await p.keyboard.type(' ', { delay: 100 });
          await p.waitForTimeout(600);
          await klik(p, p.getByText(/^← (Klanten|Clients)$/).first());
        },
        merk: /Toch weggaan|quand même/i,
        nl: 'Onderaan bewaart u. Gaat u weg met wijzigingen die nog niet bewaard zijn, dan vraagt CleanOps het eerst. Er gaat niets ongemerkt verloren.',
        fr: 'En bas, vous enregistrez. Si vous quittez avec des modifications non enregistrées, CleanOps vous le demande d’abord. Rien ne se perd sans que vous le sachiez.' },

      { naam: 'hulp', kop: { nl: 'Hulp bij elk scherm', fr: 'De l’aide sur chaque écran' },
        doe: async (p) => {
          await klik(p, p.getByRole('button', { name: /^(Blijven|Rester)$/ }).first());
          await p.waitForTimeout(700);
          await klik(p, p.locator('[title="Hulp bij dit scherm"], [title="Aide pour cet écran"]').first());
          await p.waitForTimeout(1500);
        },
        merk: /janssens gent/,
        nl: 'Het vraagteken bovenaan opent de hulp bij elk scherm: wat u er kunt doen, met een link naar de volledige handleiding.',
        fr: 'Le point d’interrogation en haut ouvre l’aide sur chaque écran : ce que vous pouvez y faire, avec un lien vers le manuel complet.' },
    ],
  }],

  // ══ WEBSITEFILMS (27/10/2026, Dominique: "graag uitvoeren"; voorstel van content-hub) ════════════════════════════
  // Drie films ENKEL voor cleanops-website: zonder stem, de zin in beeld, NL/FR/EN (het Engels toont een Nederlands scherm
  // met Engelse tekst — de app spreekt geen Engels), ±45 s. Een websitefilm POSITIONEERT: landen en één zin, NIETS bewaren
  // (dus ook geen afhankelijkheid van de volgorde van de handleidingfilms). Eigen films en geen uitvoering van een
  // handleidingfilm, zodat de omschrijving bij de websiteversie past (les van Nimble, content-hub 26/10).
  // ⚠️ Positionering (content-hub merken/cleanops/positionering.md): GEEN mobiele app noemen, niets beloven dat de handleiding
  // niet beschrijft, geen Peppol "onbeperkt". Route naar de site: `node tools/bunny.mjs naar-website` → tools/website-films.json,
  // content-hub neemt het byte-gelijk over van origin/main.

  // ── W1. CLEANOPS IN HET KORT (de startpagina) ──────────────────────────────────────────────────────────────────
  ['cleanops-overzicht', {
    pagina: null,
    titel: {
      nl: 'CleanOps in het kort: de alles-in-één tool voor uw ruimdienst',
      fr: 'CleanOps en bref : l’outil tout-en-un pour votre service de curage',
      en: 'CleanOps at a glance: the all-in-one tool for your drain cleaning business',
    },
    omschrijving: {
      nl: 'Een kort overzicht van CleanOps voor ruim- en rioolreinigingsdiensten: het dashboard, onderhoudscontracten die zelf '
        + 'hun werkorders maken, het planbord, de werkbonnen per chauffeur, verwerkingsattesten met EURAL-code en de facturatie.',
      fr: 'Un bref aperçu de CleanOps pour les services de curage et de débouchage : le tableau de bord, des contrats d’entretien '
        + 'qui créent eux-mêmes leurs ordres, le tableau de planning, les bons de travail par chauffeur, les attestations avec code '
        + 'EURAL et la facturation.',
      en: 'A short overview of CleanOps for drain and sewer cleaning businesses: the dashboard, maintenance contracts that create '
        + 'their own work orders, the planning board, work sheets per driver, waste certificates with EURAL code, and invoicing.',
    },
    uitvoeringen: {
      website: { stem: false, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }, { ui: 'nl-BE', tekst: 'en' }] },
    },
    scenes: [
      { naam: 'dashboard', kop: { nl: 'Het dashboard', fr: 'Le tableau de bord', en: 'The dashboard' },
        doe: async (p) => { await p.goto(`${BASIS}/`); await p.waitForLoadState('networkidle'); },
        merk: /Hoeve Ter Beke/,
        website: { nl: 'Elke ochtend ziet u wat er vandaag gebeurt, en wat aandacht vraagt.',
                   fr: 'Chaque matin, vous voyez ce qui se passe aujourd’hui, et ce qui demande attention.',
                   en: 'Every morning you see what is happening today, and what needs attention.' } },

      { naam: 'contracten', kop: { nl: 'Onderhoudscontracten', fr: 'Contrats d’entretien', en: 'Maintenance contracts' },
        doe: async (p) => { await p.goto(`${BASIS}/contracten`); await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ timeout: 15000 }); },
        merk: /Vidange fosse septique/,
        website: { nl: 'Onderhoudscontracten met een vaste frequentie maken zelf hun werkorders.',
                   fr: 'Les contrats d’entretien à fréquence fixe créent eux-mêmes leurs ordres de travail.',
                   en: 'Maintenance contracts on a fixed schedule create their own work orders.' } },

      { naam: 'planning', kop: { nl: 'Het planbord', fr: 'Le tableau de planning', en: 'The planning board' },
        doe: async (p) => { await p.goto(`${BASIS}/planning`); await p.waitForSelector('.pb-bord', { timeout: 15000 }); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'Het planbord verdeelt het werk over uw ploegen, dag per dag.',
                   fr: 'Le tableau de planning répartit le travail entre vos équipes, jour par jour.',
                   en: 'The planning board spreads the work across your crews, day by day.' } },

      { naam: 'werkbonnen', kop: { nl: 'De werkbonnen', fr: 'Les bons de travail', en: 'Work sheets' },
        doe: async (p) => { await p.goto(`${BASIS}/werkbonnen`); await p.waitForLoadState('networkidle'); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'Elke chauffeur krijgt zijn werkbon voor de dag.',
                   fr: 'Chaque chauffeur reçoit son bon de travail du jour.',
                   en: 'Every driver gets a work sheet for the day.' } },

      { naam: 'attesten', kop: { nl: 'Verwerkingsattesten', fr: 'Attestations de traitement', en: 'Waste certificates' },
        doe: async (p) => { await p.goto(`${BASIS}/attesten`); await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ timeout: 15000 }); },
        merk: /20 03 04/,
        website: { nl: 'Verwerkingsattesten met EURAL-code, klaar voor uw klant.',
                   fr: 'Des attestations de traitement avec code EURAL, prêtes pour votre client.',
                   en: 'Waste treatment certificates with EURAL code, ready for your customer.' } },

      { naam: 'facturatie', kop: { nl: 'Facturatie', fr: 'Facturation', en: 'Invoicing' },
        doe: async (p) => { await p.goto(`${BASIS}/facturatie`); await rij(p, 'Résidence Les Tilleuls').waitFor({ timeout: 15000 }); },
        merk: /Résidence Les Tilleuls/,
        website: { nl: 'En uitgevoerd werk wordt in een paar klikken een factuur.',
                   fr: 'Et le travail exécuté devient une facture en quelques clics.',
                   en: 'And completed work becomes an invoice in a few clicks.' } },
    ],
  }],

  // ── W2. PLANNING EN PLOEGEN (functiepagina planning-en-ploegen) ───────────────────────────────────────────────
  ['planning-en-ploegen', {
    pagina: null,
    titel: {
      nl: 'Planning en ploegen in CleanOps: het planbord voor uw ruimdienst',
      fr: 'Planning et équipes dans CleanOps : le tableau de planning de votre service de curage',
      en: 'Planning and crews in CleanOps: the planning board for your drain cleaning business',
    },
    omschrijving: {
      nl: 'Het planbord van CleanOps: de week van al uw ploegen, elke werkorder op haar dag met tijdsdeel en klant, werk zonder '
        + 'datum dat u zo inplant, vrije blokken voor een opleiding of de garage, en de werkbon per chauffeur.',
      fr: 'Le tableau de planning de CleanOps : la semaine de toutes vos équipes, chaque ordre à son jour avec la partie de journée '
        + 'et le client, le travail sans date à planifier, des blocs libres pour une formation ou le garage, et le bon par chauffeur.',
      en: 'The CleanOps planning board: the week of all your crews, every work order on its day with time slot and customer, '
        + 'unscheduled work you plan in, free blocks for training or the garage, and a work sheet per driver.',
    },
    uitvoeringen: {
      website: { stem: false, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }, { ui: 'nl-BE', tekst: 'en' }] },
    },
    scenes: [
      { naam: 'week', kop: { nl: 'De week', fr: 'La semaine', en: 'The week' },
        doe: async (p) => { await p.goto(`${BASIS}/planning`); await p.waitForSelector('.pb-bord', { timeout: 15000 }); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'Het planbord toont de week van al uw ploegen.',
                   fr: 'Le tableau de planning montre la semaine de toutes vos équipes.',
                   en: 'The planning board shows the week of all your crews.' } },

      { naam: 'kaart', kop: { nl: 'Elke werkorder op haar dag', fr: 'Chaque ordre à son jour', en: 'Every job on its day' },
        doe: async (p) => { await beweegNaar(p, p.locator('.pb-bord .pb-kaart', { hasText: 'Tuincentrum De Linde' }).first()); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'Elke werkorder staat op haar dag, met het tijdsdeel en de klant.',
                   fr: 'Chaque ordre de travail est à son jour, avec la partie de journée et le client.',
                   en: 'Every work order sits on its day, with the time slot and the customer.' } },

      { naam: 'zonder-datum', kop: { nl: 'Werk zonder datum', fr: 'Travail sans date', en: 'Unscheduled work' },
        doe: async (p) => { await beweegNaar(p, p.locator('.pb-voorraad .pb-vkaart').first()); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'Werk zonder datum plant u in met twee klikken.',
                   fr: 'Le travail sans date se planifie en deux clics.',
                   en: 'Unscheduled work is planned in with two clicks.' } },

      { naam: 'lijst', kop: { nl: 'De lijstweergave', fr: 'La vue liste', en: 'The list view' },
        doe: async (p) => { await p.goto(`${BASIS}/planning/lijst`); await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ timeout: 15000 }); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'In de lijst wijst u meerdere werkorders tegelijk toe.',
                   fr: 'Dans la liste, vous attribuez plusieurs ordres à la fois.',
                   en: 'In the list, you assign several work orders at once.' } },

      { naam: 'werkbonnen', kop: { nl: 'De werkbon per chauffeur', fr: 'Le bon par chauffeur', en: 'A work sheet per driver' },
        doe: async (p) => { await p.goto(`${BASIS}/werkbonnen`); await p.waitForLoadState('networkidle'); },
        merk: /Kolken parking reinigen/,
        website: { nl: 'En elke chauffeur krijgt zijn werkbon, in de volgorde van de dag.',
                   fr: 'Et chaque chauffeur reçoit son bon de travail, dans l’ordre de la journée.',
                   en: 'And every driver gets a work sheet, in the order of the day.' } },
    ],
  }],

  // ── W3. VERWERKINGSATTESTEN (functiepagina verwerkingsattesten) ───────────────────────────────────────────────
  ['verwerkingsattesten', {
    pagina: null,
    titel: {
      nl: 'Verwerkingsattesten in CleanOps: met EURAL-code, als pdf naar de klant',
      fr: 'Attestations de traitement dans CleanOps : avec code EURAL, en pdf au client',
      en: 'Waste certificates in CleanOps: with EURAL code, as a PDF for your customer',
    },
    omschrijving: {
      nl: 'Verwerkingsattesten in CleanOps: bij elke werkorder die een attest vraagt ziet u of het er is, met product, hoeveelheid, '
        + 'herkomst, EURAL-code en verwerkingsbedrijf, en het attest gaat als pdf naar uw klant.',
      fr: 'Les attestations de traitement dans CleanOps : pour chaque ordre qui en demande une, vous voyez si elle existe, avec '
        + 'produit, quantité, origine, code EURAL et entreprise de traitement, et l’attestation part en pdf chez votre client.',
      en: 'Waste certificates in CleanOps: for every work order that needs one you see whether it exists, with product, quantity, '
        + 'origin, EURAL code and treatment company, and the certificate goes to your customer as a PDF.',
    },
    uitvoeringen: {
      website: { stem: false, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }, { ui: 'nl-BE', tekst: 'en' }] },
    },
    scenes: [
      { naam: 'lijst', kop: { nl: 'Welke werkorders een attest vragen', fr: 'Les ordres qui demandent une attestation', en: 'Jobs that need a certificate' },
        // ⚠️ De werkorder van de EIGEN demoklant kiezen: de lijst begint bij Résidence Les Tilleuls, en dan toonde ook de Nederlandse
        // en de Engelse film een Franstalig attest (27/10/2026). De Engelse film draait op een Nederlands scherm → De Linde.
        doe: async (p) => {
          await p.goto(`${BASIS}/attesten`);
          const r = rij(p, (await demo(p)).naam);
          await r.waitFor({ timeout: 15000 });
          await klik(p, r);
          await p.waitForTimeout(1200);
        },
        merk: /20 03 04/,
        website: { nl: 'Bij elke werkorder die een attest vraagt, ziet u of het er al is.',
                   fr: 'Pour chaque ordre qui demande une attestation, vous voyez si elle existe déjà.',
                   en: 'For every work order that needs a certificate, you see whether it is there.' } },

      { naam: 'eural', kop: { nl: 'Met EURAL-code', fr: 'Avec code EURAL', en: 'With EURAL code' },
        doe: async (p) => { await beweegNaar(p, p.getByText('20 03 04').first()); },
        merk: /20 03 04/,
        website: { nl: 'Per attest het product, de hoeveelheid, de herkomst en de EURAL-code.',
                   fr: 'Par attestation, le produit, la quantité, l’origine et le code EURAL.',
                   en: 'Per certificate: the product, the quantity, the origin and the EURAL code.' } },

      { naam: 'attest', kop: { nl: 'Het attest', fr: 'L’attestation', en: 'The certificate' },
        doe: async (p) => {
          const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: '20 03 04' }).first();
          await beweegNaar(p, r); await r.dblclick();
          await p.waitForURL(/\/attesten\/[0-9a-f-]{36}/, { timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        merk: /(Attest|Attestation) \d{6}\/\d/,
        website: { nl: 'Het verwerkingsbedrijf en de verwerking komen uit uw eigen lijsten.',
                   fr: 'L’entreprise et le mode de traitement viennent de vos propres listes.',
                   en: 'The treatment company and method come from your own lists.' } },

      { naam: 'pdf', kop: { nl: 'Als pdf naar de klant', fr: 'En pdf au client', en: 'As a PDF for the customer' },
        doe: async (p) => {
          await klik(p, p.locator('main').getByRole('button', { name: /^(Afdrukvoorbeeld|Aperçu)$/ }).first());
          await p.waitForTimeout(4000);
        },
        merk: /(Attest|Attestation) \d{6}\/\d/,
        website: { nl: 'Het attest wordt een pdf, die u meteen naar uw klant mailt.',
                   fr: 'L’attestation devient un pdf, que vous envoyez aussitôt à votre client.',
                   en: 'The certificate becomes a PDF that you email straight to your customer.' } },
    ],
  }],

  // ⚠️ DE VOLGORDE IS EEN VOORWAARDE (27/10/2026). Een ronde draait de films na elkaar op DEZELFDE demo, en drie ervan
  // BEWAREN: de planning (een werkorder inplannen, een blok), de cameraverslagen (een verslag) en de factuurfilm (een factuur).
  // Het cameraverslag haalt het signaal "ontbreekt" weg in Facturatie, en de factuur haalt de klant uit Facturatie — dus de
  // cameraverslagen vóór de factuurfilm, en de factuurfilm als LAATSTE. Neem op na een VERS gevulde demo onder de klok van
  // 2 november (preview "cleanops-klok-vullen"), met de preview "cleanops-klok-film" (9 november), NL en FR in één ronde.

  // ── 2. DE PLANNING ─────────────────────────────────────────────────────────────────────────────────────────────────
  ['de-planning', {
    pagina: 'planning',
    titel: {
      nl: 'De planning in CleanOps: het planbord, inplannen, vrije blokken en de lijstweergave',
      fr: 'Le planning dans CleanOps : le tableau, planifier, les blocs libres et la vue liste',
    },
    omschrijving: {
      nl: 'Het planbord per week en medewerker: de werkorders in hun volgorde en tijdsdeel, werk zonder datum inplannen, een vrij '
        + 'blok voor een opleiding of de garage, en de lijstweergave om toe te wijzen, de dagroute te openen en af te drukken.',
      fr: 'Le tableau de planning par semaine et par collaborateur : les ordres dans leur ordre et leur partie de journée, planifier '
        + 'le travail sans date, un bloc libre pour une formation ou le garage, et la vue liste pour attribuer, ouvrir la tournée '
        + 'du jour et imprimer.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'bord', kop: { nl: 'Het planbord', fr: 'Le tableau de planning' },
        doe: async (p) => { await p.goto(`${BASIS}/planning`); await p.waitForSelector('.pb-bord', { timeout: 15000 }); await p.waitForTimeout(800); },
        merk: /Kolken parking reinigen/,
        nl: 'Het planbord toont een week: een rij per medewerker, een kolom per dag, met de werkorders in de volgorde waarin ze afgewerkt worden.',
        fr: 'Le tableau de planning montre une semaine : une ligne par collaborateur, une colonne par jour, avec les ordres de travail dans l’ordre où ils seront exécutés.' },

      { naam: 'kaart', kop: { nl: 'Een werkorder op het bord', fr: 'Un ordre sur le tableau' },
        doe: async (p) => { const d = await demo(p); await beweegNaar(p, p.locator('.pb-bord .pb-kaart', { hasText: d.naam }).first()); },
        merk: /Kolken parking reinigen/,
        nl: 'Elke kaart toont de klant, het werk en het tijdsdeel: eerste werk, voormiddag, of een vast uur. Uitgevoerd werk kleurt groen en ligt vast.',
        fr: 'Chaque carte montre le client, le travail et la partie de journée : premier travail, matinée, ou une heure fixe. Le travail exécuté devient vert et ne bouge plus.' },

      { naam: 'inplannen', kop: { nl: 'Werk inplannen', fr: 'Planifier le travail' },
        doe: async (p) => {
          const d = await demo(p);
          const telling = () => p.locator('.pb-voorraad .pb-telling').textContent().then(s => Number(s.trim()));
          const voor = await telling();
          await klik(p, p.locator('.pb-vkaart', { hasText: d.zonderDatum }).first());
          await p.waitForTimeout(700);
          await klik(p, p.locator(`[data-cel="${d.mw}|11/11"]`));
          // ⚠️ Wachten tot de teller "Zonder datum" ÉÉN lager staat. Niet als merkteken: in de tekst van de pagina staat de teller
          // tegen het volgende element ("Zonder datum 1900152…"), dus een regex met \b vond nooit een woordgrens (repetitie 27/10/2026).
          await p.waitForFunction(n => Number(document.querySelector('.pb-voorraad .pb-telling')?.textContent.trim()) === n, voor - 1, { timeout: 10000 });
          await p.waitForTimeout(1000);
        },
        merk: /Kolken parking reinigen/,
        nl: 'Links staat het werk zonder datum. U klikt een werkorder aan en dan de dag van een medewerker, of u sleept ze erheen, en ze staat ingepland.',
        fr: 'À gauche se trouve le travail sans date. Vous cliquez sur un ordre puis sur le jour d’un collaborateur, ou vous le faites glisser, et il est planifié.' },

      { naam: 'blok', kop: { nl: 'Een vrij blok', fr: 'Un bloc libre' },
        doe: async (p) => {
          const d = await demo(p);
          // ⚠️ De plusknop is ONZICHTBAAR tot de muis boven het vak hangt (.pb-cel:hover .pb-plus): eerst het vak, dan de knop.
          await beweegNaar(p, p.locator(`[data-cel="${d.blokVoor}|12/11"]`));
          await p.waitForTimeout(400);
          await klik(p, p.locator(`[data-plus="${d.blokVoor}|12/11"]`));
          const v = venster(p);
          await v.locator('input').nth(3).waitFor({ state: 'visible', timeout: 10000 });
          await klik(p, v.locator('input').nth(3));
          await p.keyboard.type(d.blok, { delay: 90 });
          await p.waitForTimeout(500);
          await klik(p, v.getByRole('button', { name: /^(Bewaren|Enregistrer)$/ }));
          await p.waitForTimeout(1500);
        },
        merk: /Opleiding VCA|Formation VCA/,
        nl: 'Met een vrij blok houdt u een dag vrij zonder werkorder: een opleiding, of het voertuig in de garage. Het staat op het bord en op de afgedrukte planning.',
        fr: 'Avec un bloc libre, vous réservez une journée sans ordre de travail : une formation, ou le véhicule au garage. Il apparaît sur le tableau et sur le planning imprimé.' },

      { naam: 'lijst', kop: { nl: 'De lijstweergave', fr: 'La vue liste' },
        doe: async (p) => {
          await klik(p, p.getByText(/^(Lijstweergave|Vue liste)$/).first());
          await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        merk: /Kolken parking reinigen/,
        nl: 'De lijstweergave toont hetzelfde werk als een lijst. Daar wijst u meerdere werkorders tegelijk toe, opent u de dagroute van een chauffeur, en drukt u de planning af.',
        fr: 'La vue liste montre le même travail sous forme de liste. Vous y attribuez plusieurs ordres à la fois, ouvrez la tournée du jour d’un chauffeur, et imprimez le planning.' },
    ],
  }],

  // ── 3. PERIODIEKE CONTRACTEN ───────────────────────────────────────────────────────────────────────────────────────
  // Bewaart niets: "Werkorders nu aanmaken" wordt enkel getoond.
  ['periodieke-contracten', {
    pagina: 'contracten',
    titel: {
      nl: 'Periodieke contracten in CleanOps: het ritme, de volgende beurten en de werkorders die eruit komen',
      fr: 'Les contrats périodiques dans CleanOps : le rythme, les prochains passages et les ordres qui en découlent',
    },
    omschrijving: {
      nl: 'Een contract legt vast wat er hoe vaak gebeurt. CleanOps toont de volgende beurten en maakt de werkorders zelf aan, '
        + 'gepland op het tijdsdeel en bij de uitvoerder van het contract. Met de opvolging zet u een contract on hold of plant u '
        + 'een contact met de klant.',
      fr: 'Un contrat fixe ce qui se fait et à quelle fréquence. CleanOps montre les prochains passages et crée lui-même les ordres '
        + 'de travail, planifiés sur la partie de journée et chez l’exécutant du contrat. Avec le suivi, vous mettez un contrat en '
        + 'attente ou planifiez un contact avec le client.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'lijst', kop: { nl: 'De contracten', fr: 'Les contrats' },
        doe: async (p) => { await p.goto(`${BASIS}/contracten`); await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 }); await p.waitForTimeout(800); },
        merk: /Vidange fosse septique/,
        nl: 'In Contracten staan de periodieke opdrachten van uw klanten: wat er gebeurt, hoe vaak, en wanneer de laatste beurt was.',
        fr: 'Les contrats regroupent les missions périodiques de vos clients : ce qui se fait, à quelle fréquence, et quand a eu lieu le dernier passage.' },

      { naam: 'contract', kop: { nl: 'Een contract', fr: 'Un contrat' },
        doe: async (p) => {
          const r = rij(p, (await demo(p)).naam);
          await beweegNaar(p, r); await r.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        merk: /(Werkorders|Ordres de travail) \([1-9]/,
        nl: 'Een dubbelklik opent het contract: de omschrijving, het type en het tarief, en het adres waar het werk gebeurt.',
        fr: 'Un double-clic ouvre le contrat : la description, le type et le tarif, et l’adresse où le travail a lieu.' },

      { naam: 'ritme', kop: { nl: 'Ritme en planning', fr: 'Rythme et planification' },
        doe: async (p) => { await beweegNaar(p, p.locator('.adm-fiche').getByText(/^(Ritme en planning|Rythme.*)$/).first()); },
        merk: /\d{2}\/\d{2}\/2027/,
        nl: 'Onder Ritme en planning kiest u hoe vaak: elke week, om de zoveel maanden, of jaarlijks, op een vaste dag. Met een tijdsdeel en een uitvoerder komt het werk meteen gepland binnen.',
        fr: 'Sous Rythme et planification, vous choisissez la fréquence : chaque semaine, tous les quelques mois, ou chaque année, à jour fixe. Avec une partie de journée et un exécutant, le travail arrive directement planifié.' },

      { naam: 'beurten', kop: { nl: 'De volgende beurten', fr: 'Les prochains passages' },
        doe: async (p) => { await beweegNaar(p, p.locator('.adm-fiche').getByText(/\d{2}\/\d{2}\/2027/).first()); },
        merk: /\d{2}\/\d{2}\/2027/,
        nl: 'Daaronder ziet u meteen de volgende beurten. Elke nacht maakt CleanOps de werkorders aan voor wat binnenkort moet gebeuren, zonder dat iemand eraan hoeft te denken.',
        fr: 'Juste en dessous, vous voyez les prochains passages. Chaque nuit, CleanOps crée les ordres de travail pour ce qui doit se faire bientôt, sans que personne doive y penser.' },

      { naam: 'werkorders', kop: { nl: 'De werkorders van het contract', fr: 'Les ordres du contrat' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Werkorders|Ordres de travail)\b/)); await p.waitForTimeout(1500); },
        merk: /\d{2}\/\d{2}\/2026/,
        nl: 'Op het tabblad Werkorders staan alle opdrachten die uit dit contract kwamen, uitgevoerd of nog gepland.',
        fr: 'L’onglet Ordres de travail reprend toutes les missions issues de ce contrat, exécutées ou encore planifiées.' },

      { naam: 'opvolging', kop: { nl: 'De opvolging', fr: 'Le suivi' },
        doe: async (p) => {
          await klik(p, tabblad(p, /^\s*(Contract|Contrat)\b/));
          await p.waitForTimeout(900);
          await beweegNaar(p, p.locator('.adm-fiche').getByText(/^(On hold|En pause)$/).first());
        },
        merk: /\d{2}\/\d{2}\/2027/,
        nl: 'Moet een contract even wachten, dan zet u het on hold. Met een opvolgdatum verschijnt het op tijd in de lijst, om de klant te contacteren.',
        fr: 'Si un contrat doit patienter, vous le mettez en pause. Avec une date de suivi, il apparaît à temps dans la liste, pour contacter le client.' },
    ],
  }],

  // ── 4. CAMERAVERSLAGEN ─────────────────────────────────────────────────────────────────────────────────────────────
  // ⚠️ BEWAART een cameraverslag per taal, bij de camera-inspectie zonder verslag van de demoklant. VÓÓR de factuurfilm.
  ['cameraverslagen', {
    pagina: 'cameraverslagen',
    titel: {
      nl: 'Cameraverslagen in CleanOps: van camera-inspectie tot verslag voor de klant',
      fr: 'Les rapports caméra dans CleanOps : de l’inspection caméra au rapport pour le client',
    },
    omschrijving: {
      nl: 'Bij een camera-inspectie hoort een verslag. CleanOps wijst aan waar het ontbreekt, vult een nieuw verslag in met het adres '
        + 'en de werkorder, en maakt er een pdf van om naar de klant te mailen. Daarna kan de werkorder op de factuur.',
      fr: 'Une inspection caméra s’accompagne d’un rapport. CleanOps indique où il manque, prépare un nouveau rapport avec l’adresse et '
        + 'l’ordre de travail, et en fait un pdf à envoyer au client. L’ordre peut ensuite être facturé.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'lijst', kop: { nl: 'De camera-inspecties', fr: 'Les inspections caméra' },
        doe: async (p) => { await p.goto(`${BASIS}/cameraverslagen`); await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 }); await p.waitForTimeout(800); },
        merk: /Camera-inspectie na ontstopping/,
        nl: 'Cameraverslagen toont elke camera-inspectie, met of zonder verslag. Bij een uitgevoerde inspectie zonder verslag staat ontbreekt; ook het dashboard en de facturatie wijzen erop.',
        fr: 'Les rapports caméra montrent chaque inspection, avec ou sans rapport. Une inspection exécutée sans rapport porte la mention manquant ; le tableau de bord et la facturation le signalent aussi.' },

      { naam: 'nieuw', kop: { nl: 'Een nieuw verslag', fr: 'Un nouveau rapport' },
        doe: async (p) => {
          const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: (await demo(p)).naam }).filter({ hasText: /ontbreekt|manquant/ }).first();
          await beweegNaar(p, r); await r.dblclick();
          await p.locator('main textarea').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(1000);
        },
        merk: /Kortrijksesteenweg 100|Rue des Tilleuls 14/,
        nl: 'Een dubbelklik opent een nieuw verslag, al ingevuld: het adres, de klant, en de werkorder waaraan het gekoppeld wordt.',
        fr: 'Un double-clic ouvre un nouveau rapport, déjà rempli : l’adresse, le client, et l’ordre de travail auquel il sera lié.' },

      { naam: 'vaststellingen', kop: { nl: 'De vaststellingen', fr: 'Les constatations' },
        doe: async (p) => {
          await klik(p, p.locator('main textarea').first());
          await p.keyboard.type((await demo(p)).vaststelling, { delay: 45 });
          await p.waitForTimeout(600);
        },
        merk: /Kortrijksesteenweg 100|Rue des Tilleuls 14/,
        nl: 'U noteert de datum, de medewerker, en wat de camera toonde.',
        fr: 'Vous notez la date, le collaborateur, et ce que la caméra a montré.' },

      { naam: 'bewaren', kop: { nl: 'Bewaren', fr: 'Enregistrer' },
        doe: async (p) => {
          await klik(p, p.locator('main').getByRole('button', { name: /^(Bewaren|Enregistrer)$/ }).first());
          await p.waitForTimeout(2500);
        },
        // De kop wordt "Cameraverslag van 09/11/2026": de datum staat er pas NA het bewaren (vaste klok, 9 november).
        merk: /09\/11\/2026/,
        nl: 'Na het bewaren voegt u in het journaal de foto’s en de beelden toe. Het verslag hangt aan het adres: de volgende keer ziet u wat er vorige keer gevonden werd.',
        fr: 'Après l’enregistrement, vous ajoutez les photos et les images dans le journal. Le rapport est lié à l’adresse : la prochaine fois, vous voyez ce qui a été trouvé la fois précédente.' },

      { naam: 'afdruk', kop: { nl: 'Het verslag voor de klant', fr: 'Le rapport pour le client' },
        doe: async (p) => {
          await klik(p, p.locator('main').getByRole('button', { name: /^(Afdrukvoorbeeld|Aperçu.*)$/ }).first());
          await p.waitForTimeout(4000);
        },
        merk: /09\/11\/2026/,
        nl: 'Het afdrukvoorbeeld toont het verslag als pdf, en met Mailen gaat het naar de klant. Een cameraverslag is een apart document, naast de factuur.',
        fr: 'L’aperçu montre le rapport en pdf, et avec Envoyer il part chez le client. Un rapport caméra est un document à part, à côté de la facture.' },

      { naam: 'facturatie', kop: { nl: 'Klaar om te factureren', fr: 'Prêt à facturer' },
        doe: async (p) => {
          await p.keyboard.press('Escape');
          await p.goto(`${BASIS}/facturatie`);
          const d = await demo(p);
          const r = rij(p, d.naam);
          await r.waitFor({ state: 'visible', timeout: 15000 });
          await klik(p, r.getByRole('button', { name: /^(Factureren…|Facturer…)$/ }));
          await venster(p).waitFor({ state: 'visible', timeout: 10000 });
          await p.waitForTimeout(1200);
        },
        merk: /Camera-inspectie na ontstopping|Inspection caméra après débouchage/,
        nl: 'In Facturatie is het signaal weg: de camera-inspectie heeft haar verslag, en kan op de factuur.',
        fr: 'Dans la facturation, le signal a disparu : l’inspection caméra a son rapport, et peut être facturée.' },
    ],
  }],

  // ── 5. VAN WERKORDER TOT FACTUUR ───────────────────────────────────────────────────────────────────────────────────
  // ⚠️ BEWAART een factuur per taal (de klant verdwijnt daarna uit Facturatie). ALTIJD DE LAATSTE film van een ronde.
  ['van-werkorder-tot-factuur', {
    pagina: 'werkorders',
    titel: {
      nl: 'Van werkorder tot factuur in CleanOps: de werkorder, de attesten en de factuur',
      fr: 'De l’ordre de travail à la facture dans CleanOps : l’ordre, les attestations et la facture',
    },
    omschrijving: {
      nl: 'Een uitgevoerde werkorder met wie, waar en wat, de facturatiegegevens en de verwerkingsattesten met hun EURAL-code. '
        + 'Daarna in Facturatie: per klant wat klaarstaat, de werkorders aanvinken en de factuur boeken, met het afdrukvoorbeeld.',
      fr: 'Un ordre de travail exécuté avec qui, où et quoi, les données de facturation et les attestations de traitement avec leur '
        + 'code EURAL. Ensuite, dans la facturation : par client ce qui est prêt, cocher les ordres et comptabiliser la facture, '
        + 'avec l’aperçu.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'lijst', kop: { nl: 'De werkorders', fr: 'Les ordres de travail' },
        doe: async (p) => { await p.goto(`${BASIS}/werkorders`); await zoekveldKlaar(p); },
        merk: /Tuincentrum De Linde/,
        nl: 'In Werkorders staan al uw opdrachten: de klant, de status, de geplande en de uitgevoerde dag, en het tarief. Bovenaan filtert u op status en periode.',
        fr: 'Les ordres de travail regroupent toutes vos missions : le client, le statut, le jour planifié et le jour d’exécution, et le tarif. En haut, vous filtrez par statut et par période.' },

      { naam: 'werkorder', kop: { nl: 'Een werkorder', fr: 'Un ordre de travail' },
        doe: async (p) => {
          const d = await demo(p);
          await p.keyboard.type(d.kort, { delay: 110 });
          await p.waitForTimeout(1500);
          const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: d.naam }).filter({ hasText: '187,50' }).first();
          await beweegNaar(p, r); await r.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        merk: /(Attesten|Attestations) \([1-9]/,
        nl: 'U zoekt de klant en opent een uitgevoerde werkorder. Bovenaan staat wie het werk deed, met welk voertuig, en wanneer.',
        fr: 'Vous cherchez le client et ouvrez un ordre exécuté. En haut figurent qui a fait le travail, avec quel véhicule, et quand.' },

      { naam: 'facturatie', kop: { nl: 'Wat er gefactureerd wordt', fr: 'Ce qui est facturé' },
        doe: async (p) => { await beweegNaar(p, p.locator('.adm-fiche').getByText(/^(Tarief|Tarif)$/).first()); },
        merk: /(Attesten|Attestations) \([1-9]/,
        nl: 'Onderaan staat wat er gefactureerd wordt: het tarief, het aantal en de eenheidsprijs. Wat de medewerker ter plaatse ontving, staat apart.',
        fr: 'En bas figure ce qui est facturé : le tarif, la quantité et le prix unitaire. Ce que le collaborateur a reçu sur place figure à part.' },

      { naam: 'attesten', kop: { nl: 'De attesten', fr: 'Les attestations' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Attesten|Attestations)\b/)); await p.waitForTimeout(1500); },
        merk: /20 03 04/,
        nl: 'Op het tabblad Attesten staan de verwerkingsattesten: wat er opgehaald werd, hoeveel, met de EURAL-code en het verwerkingsbedrijf.',
        fr: 'L’onglet Attestations reprend les attestations de traitement : ce qui a été enlevé, en quelle quantité, avec le code EURAL et l’entreprise de traitement.' },

      { naam: 'te-factureren', kop: { nl: 'Te factureren', fr: 'À facturer' },
        doe: async (p) => { await p.goto(`${BASIS}/facturatie`); await rij(p, 'Résidence Les Tilleuls').waitFor({ state: 'visible', timeout: 15000 }); await p.waitForTimeout(800); },
        merk: /Résidence Les Tilleuls/,
        nl: 'Uitgevoerd werk komt vanzelf in Facturatie terecht, per klant: hoeveel werkorders er klaarstaan, en voor welk bedrag.',
        fr: 'Le travail exécuté arrive de lui-même dans la facturation, par client : combien d’ordres sont prêts, et pour quel montant.' },

      { naam: 'venster', kop: { nl: 'De werkorders aanvinken', fr: 'Cocher les ordres' },
        doe: async (p) => {
          const r = rij(p, (await demo(p)).naam);
          await klik(p, r.getByRole('button', { name: /^(Factureren…|Facturer…)$/ }));
          await venster(p).waitFor({ state: 'visible', timeout: 10000 });
          await p.waitForTimeout(1200);
        },
        merk: /Camera-inspectie na ontstopping|Inspection caméra après débouchage/,
        nl: 'Factureren opent de werkorders van die klant. Bij elke werkorder staat wat erbij hoort, zoals een attest of een cameraverslag. U vinkt aan wat mee moet.',
        fr: 'Facturer ouvre les ordres de ce client. Chaque ordre indique ce qui l’accompagne, comme une attestation ou un rapport caméra. Vous cochez ce qui doit suivre.' },

      { naam: 'boeken', kop: { nl: 'De factuur boeken', fr: 'Comptabiliser la facture' },
        doe: async (p) => {
          await klik(p, venster(p).getByRole('button', { name: /^(Factuur boeken|Comptabiliser la facture)$/ }));
          await p.waitForTimeout(900);
          // ⚠️ De bevestiging is een BERICHTVENSTER met role=alertdialog, geen dialog: venster() vindt ze niet (repetitie 27/10/2026).
          await klik(p, p.getByRole('alertdialog').getByRole('button', { name: /^(Boeken|Comptabiliser)$/ }));
          await p.waitForURL(/\/facturen\//, { timeout: 20000 });
          await p.waitForTimeout(3500);
        },
        merk: /(Factuur|Facture) 2026\d{4}/,
        nl: 'Factuur boeken geeft de factuur haar nummer. CleanOps opent ze meteen, met het afdrukvoorbeeld om ze te mailen of te downloaden.',
        fr: 'Comptabiliser donne son numéro à la facture. CleanOps l’ouvre aussitôt, avec l’aperçu pour l’envoyer par e-mail ou la télécharger.' },
    ],
  }],
  // ── DE RONDLEIDING (09/12/2026) ────────────────────────────────────────────────────────────────────────────────────
  // ± 3½ min voor een prospect die ja zei op een eerste contact, meegestuurd in een persoonlijk bericht. Scenario:
  // content-hub/merken/cleanops/rondleiding-film.md, NL en FR goedgekeurd door Dominique op 09/12/2026. ⚠️ DE ZINNEN STAAN ER
  // LETTERLIJK; wijzig ze daar, niet hier. Een scenarioalinea is over meerdere scènes verdeeld, op een zinsgrens (in hoofdstuk 2 één
  // keer op een komma: slepen / verwittigd), omdat de stem pas begint als de handeling klaar is.
  //
  // Opnemen:  node tools/films.mjs cleanops --uitvoering=rondleiding [--taal=fr]
  // Als Demo kantoor, niet als beheerder: zie films-instellingen.mjs. Merkkaart en slotkaart: filmkaarten/kaart.html.
  // De app (hoofdstuk 3, 4 en het begin van 5): clips uit de iPad-simulator in filmclips/tablet.html — zie toonClip hierboven.
  //
  // ⚠️ VÓÓR ELKE TAAL EEN VERSE DEMO ("Demo vullen"), want de film wijzigt gegevens (een werkorder ingepland, een klant op OK,
  //    een factuur verstuurd), en daarna de voorbereiding: tools/film-voorbereiding.mjs (uurtarief en rappelwachttijd op de
  //    bedrijfsfiche, de factuur voor Hoeve Ter Beke, de app-clips). Het werkorderpaneel van hoofdstuk 1 bewaart NIETS.
  ['cleanops', {
    pagina: null,                                  // hoort op cleanops.eu/rondleiding/, niet in de handleiding
    titel: {
      nl: 'Rondleiding door CleanOps: van het telefoontje tot de factuur, en de volgende beurt',
      fr: 'Visite guidée de CleanOps : du coup de téléphone jusqu’à la facture, et le prochain passage',
    },
    omschrijving: {
      nl: 'Een rondleiding door CleanOps: een klant belt, het werk komt op het planbord, de ploeg werkt ter plaatse met de app, de '
        + 'klant tekent, meerwerk wordt een offerte, het kantoor factureert, en een contract brengt de volgende beurt.',
      fr: 'Une visite de CleanOps : un client appelle, le travail arrive sur le tableau de planning, l’équipe travaille sur place avec '
        + 'l’application, le client signe, les travaux supplémentaires deviennent un devis, le bureau facture, et un contrat amène le '
        + 'prochain passage.',
    },
    uitvoeringen: {
      rondleiding: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }] },
    },
    scenes: [
      { naam: 'opening', kop: { nl: 'Opening', fr: 'Ouverture' },
        doe: async (p) => { await toonKaart(p, 'opening-merk'); },
        merk: /CleanOps/,
        rondleiding: {
          nl: 'CleanOps is software voor ruim- en rioolreinigingsdiensten in België en Nederland. In een paar minuten ziet u hoe een opdracht erin loopt: van het telefoontje tot de factuur.',
          fr: 'CleanOps est un logiciel pour les entreprises de débouchage et d’assainissement, en Belgique et aux Pays-Bas. En quelques minutes, vous allez voir comment une intervention y avance : du coup de téléphone jusqu’à la facture.',
        } },

      // 1 · Een klant belt — het paneel Nieuwe werkorder, NIET bewaard (de scène 'bord' sluit het met Weggaan).
      { naam: 'nieuw', kop: { nl: 'Een klant belt', fr: 'Un client appelle' },
        doe: async (p) => {
          await p.goto(`${BASIS}/planning`); await p.waitForSelector('.pb-bord', { timeout: 15000 }); await p.waitForTimeout(900);
          await klik(p, p.getByRole('button', { name: /^(Nieuwe werkorder|Nouvel ordre de travail)$/ }));
          await p.getByPlaceholder(/Naam, telefoon of klantnummer|Nom, téléphone ou numéro de client/).first().waitFor({ state: 'visible', timeout: 10000 });
          await p.waitForTimeout(500);
        },
        merk: /Voor welke klant\?|Pour quel client \?/,
        rondleiding: {
          nl: 'Alles begint met een telefoontje.',
          fr: 'Tout commence par un coup de téléphone.',
        } },
      { naam: 'klant', kop: { nl: 'Een klant belt', fr: 'Un client appelle' },
        doe: async (p) => {
          const r = await rondleiding(p);
          await klik(p, p.getByPlaceholder(/Naam, telefoon of klantnummer|Nom, téléphone ou numéro de client/).first());
          await p.keyboard.type(r.zoek, { delay: 80 });
          const kies = p.getByRole('button', { name: /^(kies|choisir)$/ }).first();
          await kies.waitFor({ state: 'visible', timeout: 10000 }); await p.waitForTimeout(700);
          await klik(p, kies); await p.waitForTimeout(900);
          await klik(p, p.locator('.dxbl-fl-item', { hasText: /^\s*(Omschrijving|Description)/ }).locator('input').first());
          await p.keyboard.type(r.omschrijving, { delay: 28 });
          await klik(p, p.locator('.dxbl-fl-item', { hasText: /Instructies werknemer|Instructions au collaborateur/ }).locator('textarea').first());
          await p.keyboard.type(r.instructies, { delay: 20 });
          await p.waitForTimeout(400);
        },
        merk: /Tuincentrum De Linde|Dubois Marie/,
        rondleiding: {
          nl: 'Zonder het planbord te verlaten, vindt u de klant op zijn telefoonnummer en noteert u het werk: een omschrijving voor de factuur, instructies voor de chauffeur.',
          fr: 'Sans quitter le tableau de planning, vous retrouvez le client par son numéro et vous notez le travail : une description pour la facture, des instructions pour le chauffeur.',
        } },
      { naam: 'dringend', kop: { nl: 'Een klant belt', fr: 'Un client appelle' },
        doe: async (p) => { await klik(p, p.getByText(/^(Dringend|Urgent)$/).first()); await p.waitForTimeout(600); },
        merk: /Dringend|Urgent/,
        rondleiding: {
          nl: 'Moet het snel, dan vinkt u Dringend aan.',
          fr: 'Si c’est pressé, vous cochez Urgent.',
        } },

      // 2 · De planning
      { naam: 'bord', kop: { nl: 'De planning', fr: 'Le planning' },
        doe: async (p) => {
          // Het paneel dicht ZONDER bewaren: Annuleren vraagt "Niet bewaard — Toch weggaan?".
          await klik(p, p.getByRole('button', { name: /^(Annuleren|Annuler)$/ }).last());
          const weg = p.getByRole('button', { name: /^(Weggaan|Quitter)$/ });
          if (await weg.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) { await p.waitForTimeout(400); await klik(p, weg); }
          await p.waitForTimeout(700);
          await beweegNaar(p, p.locator('.pb-kenteken', { hasText: '1-DEM-002' }).first());
        },
        merk: /1-DEM-002/,                               // het kenteken onder Tom Verbeke: data, geen schermtitel
        rondleiding: {
          nl: 'Op het planbord ziet u de week, per medewerker en zijn voertuig.',
          fr: 'Le tableau de planning montre la semaine, par collaborateur et par véhicule.',
        } },
      { naam: 'slepen', kop: { nl: 'De planning', fr: 'Le planning' },
        // Janssens Koen (Nog in te plannen) naar Pieter Claeys, op de eerste dag na vandaag die het bord toont (anders vandaag).
        doe: async (p) => {
          const telling = () => p.locator('.pb-voorraad .pb-telling').textContent().then(t => Number(t.trim()));
          const voor = await telling();
          const cellen = await p.locator('[data-cel^="Pieter Claeys|"]').evaluateAll(a => a.map(x => x.dataset.cel));
          const vandaag = `Pieter Claeys|${bordDag()}`;
          const doel = cellen[cellen.indexOf(vandaag) + 1] ?? vandaag;
          const kaart = p.locator('.pb-vkaart', { hasText: 'Janssens Koen' }).first();
          await beweegNaar(p, kaart);
          await kaart.dragTo(p.locator(`[data-cel="${doel}"]`));
          await p.waitForFunction(n => Number(document.querySelector('.pb-voorraad .pb-telling')?.textContent.trim()) === n, voor - 1, { timeout: 10000 });
          await p.waitForTimeout(800);
        },
        merk: /Afvoer keuken ontstoppen/,
        rondleiding: {
          nl: 'U sleept het werk naar een dag,',
          fr: 'Vous glissez le travail vers un jour,',
        } },
      { naam: 'verwittigd', kop: { nl: 'De planning', fr: 'Le planning' },
        // Van Damme Els staat in de demo op NOK (DemoDataGenerator, Toms dag van vandaag); één klik zet haar op OK.
        doe: async (p) => {
          const knop = p.locator('.pb-kaart', { hasText: 'Van Damme Els' }).locator('[data-verwittigd][data-ok="false"]').first();
          await beweegNaar(p, knop); await p.waitForTimeout(500);
          await klik(p, knop);
          await p.locator('.pb-kaart', { hasText: 'Van Damme Els' }).locator('[data-verwittigd][data-ok="true"]').first().waitFor({ timeout: 10000 });
          await p.waitForTimeout(600);
        },
        merk: /Van Damme Els/,
        rondleiding: {
          nl: 'en ziet op elke kaart of de klant verwittigd is.',
          fr: 'et chaque carte indique si le client a été averti.',
        } },
      // ⚠️ ACHTER DAGROUTE_KLAAR (09/12/2026): zonder Google-sleutel op de hub valt de scène, en een opname mag niet afhangen van een
      // omgevingsvariabele in een kladmap. Staat de sleutel er (adm-platform/docs/api-routes.md, GoogleRoutes:ApiKey), zet dan
      // DAGROUTE_KLAAR bovenaan op true en neem opnieuw op.
      ...(DAGROUTE_KLAAR ? [
      { naam: 'dagroute', kop: { nl: 'De planning', fr: 'Le planning' },
        // ⚠️ OPTIMALE ROUTE VRAAGT DE GOOGLE-SLEUTEL OP DE HUB (adm-platform/docs/api-routes.md: zonder sleutel geeft elke aanvraag 503).
        //    Gemeten 09/12/2026: de hub antwoordde nog NotConfigured; sinds 12/12/2026 rekent hij (CO-38). Valt de sleutel ooit weg, dan
        //    toont het venster "De routeberekening is nog niet ingesteld", verschijnt [data-dagroute-totaal] niet en faalt de opname hier.
        doe: async (p) => {
          await klik(p, p.locator(`[data-route="Tom Verbeke|${bordDag()}"]`));
          await p.locator('[data-dagroute-knop="optimaal"]').waitFor({ state: 'visible', timeout: 10000 }); await p.waitForTimeout(900);
          await klik(p, p.locator('[data-dagroute-knop="optimaal"]'));
          await p.locator('[data-dagroute-totaal]').waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(700);
        },
        merk: /Dagroute van Tom Verbeke|Itinéraire de Tom Verbeke/,   // de koppen van DagrouteVenster.razor (Kop), letterlijk
        rondleiding: {
          nl: 'De dagroute zet de adressen van een chauffeur in de kortste volgorde.',
          fr: 'L’itinéraire optimal met les adresses d’un chauffeur dans l’ordre le plus court.',
        } },
      ] : []),

      // 3 · Op de baan — de app, als Tom Verbeke (clips uit de simulator)
      { naam: 'app-dag', kop: { nl: 'Op de baan', fr: 'Sur le terrain' },
        doe: async (p) => { await toonClip(p, 'app-dag'); },
        merk: /tabletclip-klaar/,
        rondleiding: {
          nl: 'De ploeg ziet haar dag in de app, met de route naar elke klant.',
          fr: 'L’équipe voit sa journée dans l’application, avec l’itinéraire vers chaque client.',
        } },
      { naam: 'app-teller', kop: { nl: 'Op de baan', fr: 'Sur le terrain' },
        doe: async (p) => { await toonClip(p, 'app-teller'); },
        merk: /tabletclip-klaar/, aanloop: 1.5,
        rondleiding: {
          nl: 'Ter plaatse loopt de teller.',
          fr: 'Sur place, le chrono tourne.',
        } },
      { naam: 'app-attest', kop: { nl: 'Op de baan', fr: 'Sur le terrain' },
        doe: async (p) => { await toonClip(p, 'app-attest', 11); },
        merk: /tabletclip-klaar/, aanloop: 4,
        rondleiding: {
          nl: 'De medewerker neemt foto\'s, vult het verwerkingsattest in en schrijft het cameraverslag.',
          fr: 'Le collaborateur prend des photos, remplit l’attestation de traitement et rédige le rapport caméra.',
        } },
      { naam: 'app-offline', kop: { nl: 'Op de baan', fr: 'Sur le terrain' },
        doe: async (p) => { await toonClip(p, 'app-offline', 9); },
        merk: /tabletclip-klaar/, aanloop: 3,
        rondleiding: {
          nl: 'Ook zonder bereik, in een kelder: alles vertrekt zodra er weer verbinding is.',
          fr: 'Même sans réseau, au fond d’une cave : tout part dès que la connexion revient.',
        } },

      // 4 · De klant tekent — ⚠️ het urenvoorstel vraagt een uurtarief of starttarief op de bedrijfsfiche (film-voorbereiding.mjs).
      { naam: 'app-uren', kop: { nl: 'De klant tekent', fr: 'Le client signe' },
        doe: async (p) => { await toonClip(p, 'app-uren'); },
        merk: /tabletclip-klaar/, aanloop: 1.5,
        rondleiding: {
          nl: 'Is het werk klaar, dan stelt de app de uren voor uit de gemeten tijd.',
          fr: 'Le travail terminé, l’application propose les heures à partir du temps mesuré.',
        } },
      { naam: 'app-nakijken', kop: { nl: 'De klant tekent', fr: 'Le client signe' },
        // Doel 9 en aanloop 4 (09/12/2026): met de echte Franse stem (4,5 s) stopte de clip op doel 10 / aanloop 3 net vóór "Signer".
        doe: async (p) => { await toonClip(p, 'app-nakijken', 9); },
        merk: /tabletclip-klaar/, aanloop: 4,
        rondleiding: {
          nl: 'De klant kijkt alles na, ook de tekst voor zijn factuur, en tekent op het toestel.',
          fr: 'Le client vérifie tout, y compris le texte de sa facture, et signe sur l’écran.',
        } },
      { naam: 'app-getekend', kop: { nl: 'De klant tekent', fr: 'Le client signe' },
        doe: async (p) => { await toonClip(p, 'app-getekend', 10); },
        merk: /tabletclip-klaar/, aanloop: 2.5,
        rondleiding: {
          nl: 'Meteen is er een getekende leveringsbon, en staat de werkorder klaar om te factureren.',
          fr: 'Un bon de livraison signé est créé aussitôt, et l’ordre de travail est prêt à être facturé.',
        } },

      // 5 · Meerwerk — het voorstel komt uit de app-clip (Tom stelt het voor bij Tuincentrum De Linde); op kantoor wordt het een offerte.
      { naam: 'app-meerwerk', kop: { nl: 'Meerwerk', fr: 'Les travaux supplémentaires' },
        doe: async (p) => { await toonClip(p, 'app-meerwerk', 10); },
        merk: /tabletclip-klaar/, aanloop: 3.5,
        rondleiding: {
          nl: 'Ziet de ploeg werk dat niet in de opdracht stond, dan stelt ze het voor in de app, met foto\'s.',
          fr: 'Si l’équipe découvre un travail qui n’était pas prévu, elle le propose dans l’application, photos à l’appui.',
        } },
      { naam: 'meerwerk-offerte', kop: { nl: 'Meerwerk', fr: 'Les travaux supplémentaires' },
        // De offerte in Concept die het voorstel uit de app werd (Demo vullen: Toms gebroken deksel, de tekst van de app-clip); het menu
        // Meer… open op "Offerte online…" (niet aangeklikt).
        doe: async (p) => {
          await p.goto(`${BASIS}/offertes/meerwerk`); await p.waitForLoadState('networkidle');
          const r = rij(p, 'Tuincentrum De Linde');
          await r.waitFor({ state: 'visible', timeout: 15000 }); await beweegNaar(p, r); await r.dblclick();
          // Wachten op de structuur (de herkomstregel). ⚠️ De merk hieronder draagt \s+ en niet een spatie: een regex loopt over de RUWE
          // tekst, en daar staan tussen "op" en "werkorder" een regeleinde en twintig spaties uit de Razor-opmaak (het scherm toont er
          // één). Met een spatie: 0 treffers en de scène viel (gemeten 09/12/2026).
          await p.locator('[data-herkomst="app"]').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(800);
          await klik(p, p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).first()); await p.waitForTimeout(500);
          await beweegNaar(p, p.getByText(/^(Offerte online…|Devis en ligne…)$/).first());
        },
        merk: /Meerwerk uit de app op\s+werkorder|Supplément de l.app sur\s+l.ordre de travail/,
        rondleiding: {
          nl: 'Op kantoor wordt het een offerte: u vult de prijzen in en zet ze online.',
          fr: 'Au bureau, cela devient un devis : vous complétez les prix et vous le mettez en ligne.',
        } },
      { naam: 'online-aanvaard', kop: { nl: 'Meerwerk', fr: 'Les travaux supplémentaires' },
        // De online aanvaarde offerte ("Wortels uit de afvoer frezen", door Els Peeters) komt uit Demo vullen (VerzinMeerwerkUitDeAppAsync).
        doe: async (p) => {
          await p.keyboard.press('Escape');
          await p.goto(`${BASIS}/offertes`); await zoekveldKlaar(p);
          const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Tuincentrum De Linde' }).filter({ hasText: /Aanvaard|Accepté/ }).first();
          await beweegNaar(p, r); await r.dblclick();
          await p.getByText(/Online aanvaard door|Accepté en ligne par/).first().waitFor({ timeout: 15000 });
          await p.waitForTimeout(800);
          await klik(p, p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).first()); await p.waitForTimeout(500);
          await beweegNaar(p, p.getByText(/^(Werkorder maken|Créer un ordre de travail)$/).first());
        },
        merk: /Online aanvaard door|Accepté en ligne par/,
        rondleiding: {
          nl: 'De klant aanvaardt ze met zijn naam, en u maakt er een nieuwe werkorder van.',
          fr: 'Le client l’accepte en indiquant son nom, et vous en faites un nouvel ordre de travail.',
        } },

      // 6 · Factureren
      { naam: 'facturatie', kop: { nl: 'Factureren', fr: 'La facturation' },
        doe: async (p) => {
          await p.keyboard.press('Escape');
          await p.goto(`${BASIS}/facturatie`);
          const r = rij(p, (await rondleiding(p)).klant);
          await r.waitFor({ state: 'visible', timeout: 15000 }); await p.waitForTimeout(600); await beweegNaar(p, r);
        },
        merk: /Tuincentrum De Linde|Résidence Les Tilleuls/,
        rondleiding: {
          nl: 'Op Facturatie staat per klant het uitgevoerde werk.',
          fr: 'Dans Facturation, le travail exécuté est classé par client.',
        } },
      { naam: 'ontbreekt', kop: { nl: 'Factureren', fr: 'La facturation' },
        doe: async (p) => {
          await klik(p, rij(p, (await rondleiding(p)).klant).getByRole('button', { name: /^(Factureren…|Facturer…)$/ }));
          await venster(p).waitFor({ state: 'visible', timeout: 10000 }); await p.waitForTimeout(900);
          await beweegNaar(p, venster(p).getByText(/cameraverslag ontbreekt|rapport caméra manquant/).first());
        },
        merk: /cameraverslag ontbreekt|rapport caméra manquant/,
        rondleiding: {
          nl: 'Ontbreekt er een attest of een cameraverslag, dan ziet u dat in het rood.',
          fr: 'S’il manque une attestation ou un rapport caméra, vous le voyez en rouge.',
        } },
      { naam: 'versturen', kop: { nl: 'Factureren', fr: 'La facturation' },
        // De factuur voor Hoeve Ter Beke (Peppol, 0208:0123457145) zet film-voorbereiding.mjs klaar. In Development simuleert CleanOps
        // de aflevering: er vertrekt niets.
        doe: async (p) => {
          await p.keyboard.press('Escape'); await p.waitForTimeout(400);
          await p.goto(`${BASIS}/facturen`); await zoekveldKlaar(p);
          const r = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Hoeve Ter Beke' }).first();
          await beweegNaar(p, r); await r.dblclick();
          await klik(p, p.getByRole('button', { name: /^(Versturen…|Envoyer…)$/ }).first());
          await p.getByText(/Via Peppol versturen|Envoyer par Peppol/).first().waitFor({ timeout: 15000 });
          await p.waitForTimeout(700);
        },
        merk: /Via Peppol versturen|Envoyer par Peppol/,
        rondleiding: {
          nl: 'Versturen kiest zelf de weg: via Peppol naar een onderneming op het netwerk, anders per mail met de pdf.',
          fr: 'Envoyer choisit lui-même la voie : par Peppol vers une entreprise présente sur le réseau, sinon par e-mail avec le PDF.',
        } },
      { naam: 'afgeleverd', kop: { nl: 'Factureren', fr: 'La facturation' },
        doe: async (p) => {
          // De knop in het venster heet "Versturen"; het venster zelf "Via Peppol versturen — Factuur …" (PeppolVenster).
          await klik(p, venster(p).getByRole('button', { name: /^(Versturen|Envoyer)$/ }));
          await p.getByText(/Peppol\s*:\s*(Afgeleverd|Remis)/).first().waitFor({ timeout: 20000 });
          await p.waitForTimeout(900);
        },
        merk: /Peppol\s*:\s*(Afgeleverd|Remis)/,
        rondleiding: {
          nl: 'Het attest kan mee met de factuurmail.',
          fr: 'L’attestation peut partir avec la facture.',
        } },

      // 7 · De volgende beurt — het voorbeeldcontract met uitvoerder Pieter Claeys (DemoDataGenerator, 09/12/2026)
      { naam: 'contract', kop: { nl: 'De volgende beurt', fr: 'Le prochain passage' },
        doe: async (p) => {
          // Eerst zoeken: zonder zoekterm stond de rij van De Linde wel in de tabel, maar niet "zichtbaar" voor Playwright (repetitie 09/12/2026).
          const d = await rondleiding(p);
          await p.goto(`${BASIS}/contracten`); await zoekveldKlaar(p);
          await p.keyboard.type(d.kort, { delay: 110 }); await p.waitForTimeout(1200);
          const r = rij(p, d.klant);
          await beweegNaar(p, r); await r.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 }); await p.waitForTimeout(900);
          await beweegNaar(p, p.locator('.adm-fiche').getByText(/^(Ritme en planning|Rythme.*)$/).first());
        },
        // De berekende volgende beurten: data. De uitvoerder (Pieter Claeys) staat in een invoerveld, en dat leest een merkteken niet.
        merk: /(Volgende beurten|Prochains passages)\s*:\s*\d{2}\/\d{2}\/20\d{2}/,
        rondleiding: {
          nl: 'Komt u geregeld terug, voor een put of een vetput, dan legt een contract het ritme vast.',
          fr: 'Si vous revenez régulièrement, pour une fosse ou un dégraisseur, un contrat fixe la fréquence.',
        } },
      { naam: 'beurten', kop: { nl: 'De volgende beurt', fr: 'Le prochain passage' },
        doe: async (p) => { await beweegNaar(p, p.locator('.adm-fiche').getByText(/\d{2}\/\d{2}\/20\d{2}/).last()); },
        merk: /\d{2}\/\d{2}\/20\d{2}/,
        rondleiding: {
          nl: 'CleanOps maakt de werkorders voor de komende beurten zelf, telkens negentig dagen vooruit.',
          fr: 'CleanOps crée lui-même les ordres de travail des prochains passages, toujours quatre-vingt-dix jours à l’avance.',
        } },
      { naam: 'uitvoerder', kop: { nl: 'De volgende beurt', fr: 'Le prochain passage' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Werkorders|Ordres de travail)\b/)); await p.waitForTimeout(1300); },
        merk: /PCL|Pieter Claeys/,
        rondleiding: {
          nl: 'Met een vaste uitvoerder staan ze meteen in zijn rij op het planbord.',
          fr: 'Avec un exécutant attitré, ils arrivent directement sur sa ligne du planning.',
        } },

      // 8 · Elke ochtend — ⚠️ "Toe aan een volgende rappel" is enkel gevuld met rappelwachttijd 0 (film-voorbereiding.mjs).
      { naam: 'dashboard', kop: { nl: 'Elke ochtend', fr: 'Chaque matin' },
        doe: async (p) => { await p.goto(`${BASIS}/`); await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200); },
        merk: /Camping Zonnedal/,                        // de post die toe is aan een volgende rappel: data
        rondleiding: {
          nl: 'En elke ochtend toont het dashboard wat er ligt: het werk van vandaag, wat nog ingepland moet worden, wat te factureren is, en wie toe is aan een volgende rappel.',
          fr: 'Et chaque matin, le tableau de bord montre ce qui vous attend : le travail du jour, ce qui reste à planifier, ce qui est à facturer, et qui est prêt pour un rappel suivant.',
          // ⚠️ UITSPRAAK (10/12/2026): de huisstem zei "rappppel". De ondertitel blijft "rappel"; enkel de stem leest dit.
          uitspraak: { nl: 'En elke ochtend toont het dashboard wat er ligt: het werk van vandaag, wat nog ingepland moet worden, wat te factureren is, en wie toe is aan een volgende rappèl.' },
        } },

      // 9 · Slot
      { naam: 'slot', kop: { nl: 'Slot', fr: 'Fin' },
        doe: async (p) => { await toonKaart(p, 'slot'); },
        merk: /CleanOps/,
        aanloop: 1.2, adem: 2.5,
        rondleiding: {
          nl: 'De alles-in-één tool voor uw ruimdienst. Wilt u zien hoe dit voor uw bedrijf werkt? Plan een gesprek van twintig minuten.',
          fr: 'L’outil tout-en-un pour votre entreprise de débouchage. Vous voulez voir ce que cela donnerait chez vous ? Prenons vingt minutes pour en parler.',
        } },
    ],
  }],
];

# Context voor Claude — CleanOps Documentatie

Deze file leid je telkens wanneer je in deze repo werkt. Lees hem voor je begint.

## Doel van deze repo

De officiële handleiding van **CleanOps**, een Delphi-platform voor
schoonmaak- en afvalverwerkingsbedrijven in België. Het beheert het volledige
werkproces: planning, opdrachten, CRM, attesten (voor afvalverwerking),
facturatie, boekhouding en aankoopdocumenten.

## Doelpubliek

**Externe klanten die het CleanOps-platform afnemen** — uitbaters en personeel
van schoonmaak- en afvalverwerkingsbedrijven. Professionals in hun vakgebied,
geen IT-developers.

### Implicaties voor schrijfstijl
- **U-vorm**, professioneel maar toegankelijk.
- **Korte zinnen**, één gedachte per zin.
- **Vakjargon mag** (verwerking, attest, rappel), maar uitleg waar nodig
  via de begrippenlijst.
- **Geen IT-jargon** zonder context.
- **Concreet en actiegericht**: "Klik op X", "Vul Y in".

## Bronnen op deze machine — LET OP: migratie in uitvoering

CleanOps migreert momenteel van het Delphi/UniGUI-platform naar een nieuwe
.NET 10/Blazor-app (repo `adm-cleanops`). **Welke bron autoritair is, hangt af
van of het onderdeel al gemigreerd is:**

### Voor een AL GEMIGREERD onderdeel (staat effectief in `adm-cleanops`)
- **Autoritieve bron = de nieuwe .NET/Blazor-app zelf.** Start hem lokaal
  (`dotnet run --project src/Host/CleanOps.Host.Web` in `~/projects/adm-cleanops`,
  of vraag de gebruiker) en documenteer wat je **effectief in de UI ziet** —
  velden, knoppen, flow. De migratie is **geen 1-op-1-kopie**: sommige
  schermen zijn bewust herbouwd met een andere opzet dan Delphi (bv. Offertes,
  Planning). Ga NOOIT uit van het Delphi-scherm zodra het onderdeel gemigreerd is.
- Check eerst `~/projects/adm-cleanops/CLAUDE.md` en het projectgeheugen
  (indien toegankelijk) om te weten wat al gemigreerd is.

### Voor een NOG NIET gemigreerd onderdeel
- **Delphi-source blijft de bron**, als voorlopige/verwachte functionaliteit:
  - **Pad**: `D:\@newProjects\platform-cleanops-delphi\`
  - **Repo**: ADM-Concept/platform-cleanops-delphi (private)
- Markeer zulke pagina's expliciet als **voorlopig** (bv. een `!!! info`-blok
  "Beschrijft de huidige Delphi-versie; kan wijzigen bij de migratie naar het
  nieuwe platform.") zodat een lezer weet dat dit nog kan veranderen.

**Bij elk docs-onderwerp: lees eerst de juiste bron (nieuwe app of Delphi,
zie boven) voor je schrijft.** Verzin nooit functionaliteit — markeer
onzekerheden met `[TODO: bevestigen met source of gebruiker]`.

### Belangrijke regel rond Delphi-source
**NOOIT** Write of Edit gebruiken op `.pas` of `.dfm` bestanden — Windows-1252/
ANSI encoding zou beschadigd raken. Alleen Read.

## Sleutel-source-bestanden

| Vraag over... | Lees... |
|---|---|
| Menu-structuur, sidebar | `uSidebarStyling.pas` — functie `GetCleanOpsSidebar` |
| Hoofdvenster, hoofdform | `Main.pas` / `Main.dfm` |
| Login-flow | `Login.pas` / `Login.dfm` |
| Data-laag algemeen | `MainModule.pas` / `MainModule.dfm` |
| Financiële data-laag | `DM_Financial.pas` / `DM_Financial.dfm` |
| Algemene datamodule | `DM_Common.pas` / `DM_Common.dfm` |
| Ruimdienst-specifieke data | `DM_Ruimdienst.pas` / `DM_Ruimdienst.dfm` |
| Database-schema | `database-schema.sql` |
| Globale constants/enums | `ProjectConstants.pas` |

## Modulestructuur (matchend met sidebar)

De docs-navigatie volgt **één-op-één de sidebar** van het platform:

1. **Aan de slag** — installatie, eerste aanmelding, interface, dashboard
2. **Werkzaamheden** — contracten, opdrachten, planning, personeel
3. **CRM** — klanten, leveranciers, medewerkers, verlofbeheer
4. **Attesten** — afvalverwerking-attesten, producten, verwerkingsbedrijven
5. **Facturatie** — offertes, facturen, rappels, openstaande posten
6. **Boekhouding** — boekjaren, dagboeken, betalingen, rekeningsplan
7. **Aankoopdocumenten** — ingave, betalingsvoorstellen
8. **Beheer** — bedrijfsprofiel, instellingen, stamgegevens, gebruikers
9. **Mijn gebruiker** — platform-overzicht, support, sessie afsluiten
10. **Concepten** — begrippenlijst, workflow-overzicht

## Docs ↔ app-koppeling

Elke handleiding-pagina hoort bij een route in `adm-cleanops` via
`CleanOpsHelpProvider.cs` (`src/Host/CleanOps.Host.Web/Help/`). Vandaag enkel de
permanent Operator-only schermen (geen bèta-module in validatie):

| App-route | Docs-slug | HelpProvider-prefix |
|---|---|---|
| `/beheer/conversie` | *(geen — enkel korte uitleg, geen link)* | `beheer/conversie` |
| `/tenants` | *(geen — enkel korte uitleg, geen link)* | `tenants` |
| `/beheer/gebruikers` | *(geen — enkel korte uitleg, geen link)* | `beheer/gebruikers` |

URL-patroon zodra een pagina een slug krijgt: `https://docs.cleanops.eu[/fr]/{slug}/`.

**Alleen klare pagina's staan in `mkdocs.yml` → `nav`** (en dus live op
docs.cleanops.eu). Het volledige skelet uit de Delphi-scan blijft op schijf staan
onder `docs/` tot het vervangen is, maar komt niet in de nav.

**Definition of done per vrijgegeven scherm** (afgesproken met Dominique
09/08/2026, playbook §7a — de handleiding groeit mee met de vrijgave, niet
vooraf): een module is pas "klaar" als **alle vier** kloppen:

1. Entry in `CleanOpsHelpProvider.cs` (NL + FR).
2. Docs-pagina (`.md` + `.fr.md`) volledig ingevuld — geen `TODO`-markers meer.
3. De pagina staat in `mkdocs.yml` → `nav`.
4. **De beelden staan erin, NL én FR**, gemaakt met `tools/beelden.mjs` uit de demo-tenant (zie *Screenshots*).
   Sinds 29/09/2026 volgt de vrijgave de checklist in `adm-cleanops/docs/vrijgave-overzicht.md`: zijlade,
   handleiding, screenshots, codecontrole en de visuele controle van Dominique.

## Vaktermen die uitleg verdienen

- **Attest** — wettelijk verplicht document bij afvalverwerking, bevestigt
  ontvangst, verwerking en wettelijke conformiteit.
- **Werkorder / opdracht** — uitvoerbare taak voor een team op een locatie.
- **Verwerking / verwerkingsbedrijf** — proces en partij die afval verwerkt.
- **Rappel** — herinnering aan klant voor openstaande factuur.
- **Peppol** — Europees netwerk voor elektronische facturatie.
- **Schuldbemiddeling** — wettelijke procedure rond invordering.
- **Boekjaar** — administratief jaar van bedrijfsadministratie.

## Terminologie — consistent gebruiken

- "klant" / "klanten" (niet: debiteur, afnemer)
- "leverancier" (niet: crediteur)
- "medewerker" / "personeel" (niet: werknemer in handleiding-tekst)
- "opdracht" / "werkorder" (afhankelijk van context — opdracht is gebruiker-vriendelijker)
- "factuur" (niet: rekening)
- "rappel" / "herinnering" (rappel is courant in Belgische context)

## Conventies voor docs

### Bestandsstructuur
- `docs/` — alle markdown-pagina's
- `docs/images/` — alle screenshots
- Map- en bestandsnamen: **kleine letters, koppeltekens, geen accenten**

### Screenshots
- Formaat: PNG voor UI met tekst, JPG voor foto's
- Resolutie: venster 1440 × 900, verdubbeld (deviceScaleFactor 2) voor scherpte — zoals CreditSoft; het script
  zet dat vast
- Alt-text altijd beschrijvend
- **Beelden komen ALTIJD uit de demo-tenant (`demo`), nooit uit een klant** — Van Parys en D'Hollander dragen
  echte klantnamen en deze site is publiek (vlootregel, `adm-appkit/docs/handleiding-schrijfregels.md` §4).
- **Beslist door Dominique op 29/09/2026: de beelden worden GEGENEREERD**, zoals bij CreditSoft. Hier stond "ik maak
  zelf geen screenshots; Dominique levert ze" — dat is vervangen.
  1. Lokaal: de preview draait (`https://localhost:7245`), de tenant `demo` bestaat en is gevuld
     (Platformbeheer → Conversie → *Demo vullen*, enkel zichtbaar in de demo).
  2. `node tools/beelden.mjs [filter]` — alle recepten in NL en FR naar `docs/images/<naam>.png` en `<naam>-fr.png`.
     Loopt de preview uit een worktree, zet dan `CLEANOPS_REPO=<pad>` zodat het verslag de juiste commit noemt.
  3. Het script WEIGERT: een andere tenant dan de demo, een foutscherm, een scherm zonder het merkteken van het recept
     (`verwacht`), een afwijkende beeldvorm. Een alt-tekst die iets belooft wat niet op het scherm staat, of die geen
     enkele schermterm met een hoofdletter draagt, wordt gemeld.
- Een nieuw beeld = een recept in `tools/beelden.mjs` (naam, route, merkteken) + een verwijzing in de pagina.
  Ontbreekt het beeld nog, dan markeer je de plek in de pagina met `<!-- AFBEELDING: … -->`.
- **Alt-tekst: de schermwoorden met een hoofdletter**, zoals ze op het scherm staan ("met Code, Taal en Omschrijving") —
  de controle toetst enkel woorden met een hoofdletter.

### Markdown
- **Kopblok met `description:`** bovenaan elke pagina, in NL én FR: één zin van hoogstens 160 tekens die zegt wat de
  pagina behandelt, met het woord waarop iemand zou zoeken. Dat is wat een zoekmachine onder de titel toont (de site
  is sinds 10/10/2026 indexeerbaar). Elke pagina een EIGEN zin; `adm-cleanops` bewaakt het (`HandleidingSiteTests`).
- **De openingspagina vult zichzelf** (24/12/2026): *Alle onderwerpen* komt bij elke bouw uit de `nav:`. Een nieuwe pagina hoeft er dus
  niet bij; een nieuw **tabblad** vraagt een `icoon` en een `zin` in de kop van `index.md` en `index.fr.md`, onder `onderwerpen:`, anders
  weigert de bouw. Uitleg: `adm-appkit/docs/docs-site-vormgeving.md`, *Het onthaal*.
- Eén `# H1` per pagina (de paginatitel).
- `## H2` voor hoofdsecties, `### H3` voor subsecties.
- Admonitions (`!!! tip`, `!!! warning`, `!!! info`, `!!! danger`) volgens
  Material-syntax.

### Links
- Tussen pagina's: relatieve paden met `.md` extensie.
- **Een dode link laat de bouw falen**: de uitrol draait `mkdocs build --strict` met `validation:` in `mkdocs.yml`
  (pagina én `#anker`). Wat er werkelijk online staat — ook de beelden en de externe links — meet
  `python3 tools/linkcheck.py`.
- Een pagina hernoemen of verplaatsen vraagt een OMLEIDING: het oude adres staat in de zoekmachines.
- Naar afbeeldingen: **relatief**, zoals de andere docs-sites: `![volle zin](../images/bestand.png "Korte titel")`
  vanuit `docs/beheer/`, `images/bestand.png` vanuit `docs/`. Het Franse beeld heet `bestand-fr.png`.

### Vormgeving — vloot-afspraak

De drie docs-sites (CreditSoft, Nimble, CleanOps) delen één opzet. De afspraak én de drie gemeten
valkuilen staan in **`~/projects/adm-appkit/docs/docs-site-vormgeving.md`** — lees dat vóór je iets aan
de vorm wijzigt, en **stem een wijziging af met de andere twee**.

Kort: merkkleur uit `logo.svg`, header wit in licht en zwart in donker, en drie valkuilen die er alle
drie uitzien alsof alles klopt (een `:root`-regel die niet werkt, een palet dat op twee plaatsen staat,
en meten binnen een seconde na een themawissel). **Niet hier overschrijven — verwijs ernaar.**

## TODO-markers — conventie

```markdown
!!! info "TODO"
    Beschrijving van wat hier nog ingevuld moet worden.
    Bron in source: `bestand.pas`
```

## Schrijfflow per pagina

Enkel opstarten op het moment dat het scherm effectief vrijgegeven wordt aan de
bètatesters (playbook §7a) — niet vooraf voor alles tegelijk.

1. Lees de source (nieuwe app als het scherm al gemigreerd is, anders Delphi — zie
   "Bronnen op deze machine" hierboven) van het bijhorende scherm.
2. Begrijp velden, knoppen, validaties.
3. Schrijf de pagina volgens de template hieronder — NL én FR, geen `TODO`-markers
   meer buiten eventuele screenshot-plekken.
4. Ontbreekt er een screenshot op een plek waar de tekst ernaar verwijst? Noteer
   dat in `SCREENSHOTS.md`, plaats zelf geen afbeelding.
5. Voeg de pagina toe aan `mkdocs.yml` → `nav`.
6. Voeg een `Entry` toe in `CleanOpsHelpProvider.cs` (NL + FR) in `adm-cleanops`.
7. Lokaal previewen via `mkdocs serve`.
8. Commit + push (beide repo's).

## Een pagina schrijven

Gebruik **`/adm-toolkit:handleiding-schrijven <scherm>`**. Die loopt de hele procedure af: de source
lezen, de pagina-template, NL én FR, de `nav` in `mkdocs.yml`, en de entry in de hulplade van de app.

Daar staan ook de stijlregels die vroeger hier stonden — geen verzonnen functionaliteit, geen
Amerikaanse SaaS-toon, actief formuleren, en zelf geen schermafdrukken plaatsen.

> Tot 15/08/2026 stond die template hier uitgeschreven, en identiek in de twee andere docs-repo's:
> 113 regels die drie keer onderhouden moesten worden. De **schrijfflow** hierboven blijft wél
> repo-eigen — die verschilt echt per platform.

## Publicatie-status

De docs zijn live op **https://docs.cleanops.eu**.

- Repo blijft **private** (mogelijk dankzij GitHub Pro).
- Deploy: automatisch via GitHub Actions bij elke push naar `main`.
- Domein: `docs.cleanops.eu` (CNAME-record bij Combell).
- HTTPS: gratis SSL-certificaat via Let's Encrypt (auto-renewal).
- Workflow: `.github/workflows/deploy.yml`.

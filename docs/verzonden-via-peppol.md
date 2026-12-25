---
description: "Verzonden via Peppol in CleanOps: nagaan of een e-factuur of creditnota bij de klant aankwam, en een mislukte verzending terugvinden."
---

# Verzonden via Peppol

Verzonden via Peppol toont de facturen en creditnota's die CleanOps als e-factuur via Peppol verstuurde, en of ze bij de klant
aankwamen. Gebruik het scherm om na te gaan of een e-factuur afgeleverd is, en om een mislukte terug te vinden.

![De lijst Verzonden via Peppol met de kolommen Verstuurd, Document, Klant, Peppol-ontvanger, Bedrag, Status en Reden](images/verzonden-via-peppol-lijst.png "Verzonden via Peppol")

## Het scherm openen

Klik links in het menu, onder **Verkoop**, op **Peppol verzonden**. Het scherm heet Verzonden via Peppol. U ziet het met het recht om de facturatie te bekijken.

## De lijst

Kies bovenaan de **Periode** (de laatste 7 of 30 dagen, de laatste 90 dagen of de laatste 12 maanden) en eventueel een **Status**.
Twee keuzes groeperen: **Niet afgeleverd** (alles wat nog niet aankwam) en **Mislukt of geweigerd** (wat opnieuw moet). Raakte er
in de periode iets niet afgeleverd, of wacht er nog iets op de bevestiging van de ontvanger, dan zegt een melding boven de lijst
hoeveel.

### De rode teller: e-facturen die nog opgelost moeten worden

Raakte een e-factuur niet afgeleverd (**Mislukt**) of weigerde de ontvanger ze (**Geweigerd**), dan staat er een rode teller naast
**Peppol verzonden** in het menu. De factuur zelf blijft in Facturen als verstuurd staan; de teller is de plek waar u het ziet. Hij
kijkt 90 dagen terug.

Een e-factuur telt mee tot ze opgelost is. U hoeft niets af te vinken: ze valt vanzelf uit de teller zodra u

- ze opnieuw via Peppol verstuurt (op de factuurfiche),
- ze per mail verstuurt na de mislukte verzending (kwam die mail terug, dan telt ze opnieuw mee), of
- er een creditnota op maakt.

Staat de teller aan, dan opent het scherm meteen op de laatste 90 dagen met de status **Op te lossen**: precies de e-facturen die de
teller telt. De reden staat in de laatste kolom. **Mislukt of geweigerd** toont ook wat al opgelost is.

!!! note
    De teller wordt om de vijf minuten opnieuw berekend. Na het opnieuw versturen kan hij dus nog even blijven staan.

| Kolom | Wat erin staat |
|---|---|
| Verstuurd | Wanneer de e-factuur vertrok. |
| Document | De factuur of creditnota. Klik erop om ze te openen. |
| Klant | Voor wie. |
| Peppol-ontvanger | Het Peppol-ID waarnaar ze vertrok. |
| Bedrag | Het totaal van de e-factuur. |
| Status | Waar de e-factuur nu is (zie hieronder). |
| Reden | Waarom ze mislukte of geweigerd werd. |

| Status | Wat het betekent |
|---|---|
| Aangeboden | Het Peppol-netwerk nam de e-factuur aan — nog niet dat ze aankwam. |
| In de wachtrij | Een tijdelijke storing; ADM One verstuurt ze zelf zodra het kan. |
| Wordt verstuurd | ADM One is ze aan het versturen. |
| Onzeker | Onbekend of het netwerk ze aannam. ADM-Concept zoekt het uit. |
| Afgeleverd | Ze kwam aan bij de klant, doorgaans binnen de minuut. |
| Mislukt | Ze kwam niet aan. De reden staat in de kolom Reden. |
| Geweigerd | De klant weigerde ze. De reden staat in de kolom Reden. |

Dubbelklik op een rij om de factuur te openen. Versturen doet u op de factuur zelf, met **Versturen…** (zie [Facturen](facturen.md)).

## Veelgemaakte fouten

!!! warning "Aangeboden is nog niet afgeleverd"
    Blijft een e-factuur op **Aangeboden** staan, dan kwam er nog geen bevestiging van het netwerk. Reken op minuten, niet seconden.
    Staat ze er na een uur nog, meld het dan aan ADM-Concept.

!!! warning "Niet opnieuw versturen bij In de wachtrij of Onzeker"
    ADM One verstuurt een e-factuur in de wachtrij zelf, en zoekt een onzekere uit. Opnieuw versturen kan pas bij **Mislukt** of
    **Geweigerd**.

## Veelgestelde vragen

**De lijst is leeg.**
In de gekozen periode verstuurde CleanOps geen e-facturen. Kies een langere periode. Antwoordt ADM One niet, dan zegt het scherm
dat apart: dat is iets anders dan "niets verstuurd".

**Ik zie de e-facturen van mijn vorige toepassing niet.**
De lijst toont wat CleanOps verstuurde. Een factuur die uw vorige toepassing verstuurde, staat wel op verstuurd met *Peppol*, maar
haar afleverstatus is hier niet altijd beschikbaar.

## Zie ook

- [Facturen](facturen.md)
- [Bedrijfsfiche](beheer/bedrijfsfiche.md)
- [Klanten](klanten.md)

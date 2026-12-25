---
description: "Werkbonnen afdrukken in CleanOps: de geplande werkorders van een periode, per chauffeur en per dag, in de volgorde van afwerken."
---

# Werkbonnen

Op Werkbonnen drukt u de bonnen af die de chauffeurs meekrijgen: alle geplande werkorders van een periode, per
chauffeur en per dag, in de volgorde waarin ze afgewerkt worden. Op elke bon vult de chauffeur zijn start- en einduur
en zijn notities met de hand in.

![De werkbonnen van de demo voor volgende week: per chauffeur en per dag de bonnen met klant, adres, Gevraagd op en de vakken Start, Einde en Notities](images/werkbonnen-overzicht.png "Werkbonnen")

## Het scherm openen

Klik links in het menu, onder **Werk**, op **Werkbonnen**. Het scherm opent op vandaag.

## Een periode en een chauffeur kiezen

- **Periode**: kies **Vandaag**, **Deze week**, **Volgende week**, **Deze maand** of **Volgende maand**. Onder
  **Eigen periode** vult u zelf een begin- en einddatum in en klikt u op **Toepassen**. Beide datums zijn nodig, en
  de begindatum mag niet na de einddatum liggen.
- **Chauffeur**: toont enkel de bonnen van die chauffeur. **Alle chauffeurs** toont iedereen.

Bovenaan staat hoeveel werkorders en chauffeurs er in de periode vallen.

Dezelfde werkbonnen drukt u ook af vanuit de [planningslijst](planning.md#afdrukken): **Afdrukken** →
**Werkbonnen per medewerker en datum**, voor de periode en de medewerker van die lijst.

## Welke werkorders op een werkbon komen

Een werkorder komt op een werkbon als ze de status **Gepland** heeft, een geplande datum in de periode en een
chauffeur. Werk zonder datum of zonder chauffeur kan niet op een bon: er is geen dag en niemand om hem aan te geven.
U plant werkorders in op de [Planning](planning.md).

De bonnen staan per chauffeur, dan per dag, en binnen de dag in dezelfde volgorde als op het
[planbord](planning.md#de-volgorde-in-een-dag).

## Wat er op een bon staat

| Deel | Wat erin staat |
|---|---|
| Klant | De naam van de klant, met de werfnaam als die er is. |
| Adres, telefoon, e-mail | Het uitvoeringsadres en zijn telefoon, anders die van de klant; staat er op de werkorder een ander nummer, dan komt dat erbij. De e-mail is die van het uitvoeringsadres, anders die van de klant. |
| Rechts bovenaan | Het nummer van de werkorder, het tijdsdeel (behalve *Anders*), de uurafspraak (bijvoorbeeld *Vóór 17:00*) en de datum die de klant vroeg (*Gevraagd op*). |
| Werk | De omschrijving van het werk, de geschatte hoeveelheid in m³ als die ingevuld is, de instructies en het materiaal van de werkorder. |
| Labels | *Dringend*, *Nog te bevestigen*, *eerst bellen* (als er nog niet teruggebeld is), *attest vereist*, *groot werk*, *cameraverslag*, *RWZI*, het voertuig en elke [collega](werkorders.md#collegas) met **+** voor zijn naam. |
| Start, Einde, Notities | Vakken die de chauffeur met de hand invult. Staat het start- of einduur al op de werkorder, dan staat het op de lijn. |
| Betaling | Betaalt de klant ter plaatse, dan staan er **Te innen**, het bedrag van de werkorder **inclusief btw**, en **Ontvangen**, een lijn voor wat hij werkelijk betaalde. Betaalt hij later, dan staat er **Op factuur**, zonder bedrag. Heeft de werkorder nog geen bedrag, dan staat deze regel er niet. Staat er al een *bedrag uit het veld* op de werkorder, dan staat het op de lijn. Kent CleanOps de btw-code niet, dan staat er het bedrag *excl. btw*, en dat staat er ook zo. |

## Afdrukken

**Afdrukken** opent de werkbonnen als PDF in het **Afdrukvoorbeeld**. Met **Downloaden** bewaart u ze als PDF; met het
printerteken in de kijker drukt u ze af. In de PDF:

- krijgt elke chauffeur **per dag een eigen blad**, met bovenaan zijn naam, zijn code en de dag: hij krijgt zijn eigen stapel
  mee, en een tweede dag begint niet halverwege een blad;
- wordt een bon **nooit over twee bladen** gesplitst.

**Afdrukken** is grijs zolang er geen bonnen zijn.

## Veelgestelde vragen

**Een werkorder staat er niet bij.**
Ze heeft niet de status Gepland, geen geplande datum in de periode of geen chauffeur. Open ze op de
[Planning](planning.md) of in [Werkorders](werkorders.md).

**Er staat "Geen geplande werkorders", maar er is wel werk gepland.**
Kijk naar de periode en de chauffeur bovenaan: de melding zegt over welke datums en welke chauffeur ze gaat.

**In welke taal staan de bonnen?**
In de taal van uw scherm. De bonnen gaan naar uw eigen chauffeurs, niet naar de klant.

**Ik wil de bonnen als PDF bewaren.**
Klik op **Afdrukken** en daarna in het **Afdrukvoorbeeld** op **Downloaden**.

## Zie ook

- [Planning](planning.md)
- [Werkorders](werkorders.md)
- [Medewerkers](medewerkers.md)

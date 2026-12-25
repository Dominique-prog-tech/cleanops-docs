---
description: "De planning van CleanOps: werkorders verdelen over medewerkers en dagen, op het planbord of in de planningslijst, met dagroute en afdruk."
---

# Planning

In de planning verdeelt u het werk over uw medewerkers en over de dagen van de week. U ziet dezelfde werkorders op
twee manieren: op het **planbord** sleept u ze naar een andere dag of medewerker, en in de **planningslijst** kent u
er meerdere tegelijk toe, opent u de dagroute van een chauffeur en drukt u de planning af.

![Het planbord van de demo: een week met per medewerker een rij in zijn kleur, links het werk onder Nog in te plannen, op elke geplande kaart bovenaan het telefoonnummer van de klant en OK of NOK, rechtsboven de knop Nieuwe werkorder](images/planning-bord.png "Planbord")

## Het scherm openen

Klik links in het menu, onder **Werk**, op **Planning**. Het planbord opent op de lopende week, op zaterdag en zondag
op de volgende week. Met **Lijstweergave** rechtsboven gaat u naar de planningslijst, met **Planbord** weer terug.
De uitleg bij het planbord staat achter het **ⓘ** naast de titel: een klik opent ze, een tweede klik sluit ze weer, zodat
het bord de hoogte van het scherm krijgt.

Op het planbord ziet u in één oogopslag wat nog moet: uitgevoerd werk blijft op zijn dag staan, in het groen en met
een ✓, en open werk op een dag die al voorbij is, draagt **Niet uitgevoerd**. De planningslijst toont standaard enkel
werk dat nog te doen is; met de filter **Status** ziet u ook het uitgevoerde en het gefactureerde werk.

## Een klant aan de lijn: Nieuwe werkorder

Krijgt u een klant aan de lijn, dan noteert u de opdracht terwijl u op het planbord blijft kijken. Klik rechtsboven op
**Nieuwe werkorder**. Rechts opent een paneel, de week blijft ernaast staan en de cursor staat meteen in het zoekveld.
U kunt ondertussen van week wisselen om te zien wanneer het past. Op een scherm tot 1700 pixels breed verdwijnen zolang de
kolom **Nog in te plannen** en de uitleg bovenaan, zodat de week leesbaar blijft.

![Het planbord met rechts het paneel Nieuwe werkorder: Soort klant, Naam, Telefoon of gsm, E-mail, Straat, Tarief, Omschrijving, Instructies werknemer en Mee te nemen materiaal](images/planning-paneel.png "Nieuwe werkorder")

1. **De klant** — typ een naam, een telefoonnummer of een klantnummer en klik op de klant. Een nummer vindt u in elke
   schrijfwijze: *0478 12 34 56* en *+32 478 12 34 56* vinden dezelfde klant. Bestaat de klant nog niet, klik dan op
   **Nieuwe klant:** gevolgd door wat u typte (zie [Een nieuwe klant](#een-nieuwe-klant)).
2. **Waar** — het adres staat al gekozen: het enige uitvoeringsadres van de klant, anders zijn hoofdadres. Kies een ander, of
   maak er een bij met **Nieuw uitvoeringsadres**. Is het een nieuwe klant en ligt de werf ergens anders, vink dan
   **De werf is op dit adres** uit en vul het adres van de werf in. De klant blijft op zijn eigen adres staan.
3. **Werk** — kies bij **Tarief** de dienst: CleanOps vult de omschrijving, het aantal, de prijs, de btw-code en de voorziene tijd
   in. **Aantal** en **Eenheidsprijs** past u hier aan. Zonder tarief kan ook. De **Omschrijving** is verplicht en telt hoogstens
   150 tekens. Waarover het werk precies gaat, schrijft u bij **Instructies werknemer**. Dat leest de chauffeur.
   Heeft het tarief een [voorkeurmedewerker](beheer/tarieven.md#een-tarief-bewerken-of-aanmaken), dan staat die bij **Meteen inplannen** al gekozen; u
   kunt iemand anders kiezen.
   Bij **Mee te nemen materiaal** vinkt u aan wat de ploeg moet meenemen; het komt bij **Materiaal-opmerkingen** op de werkorder.
   **Voorziene tijd (uur)** is hoelang het werk normaal duurt: *1,5* is anderhalf uur. Weet u het niet, laat het dan leeg.
   Bij **Geschatte hoeveelheid (m³)** zet u hoeveel afvalwater u verwacht, bijvoorbeeld bij een grote put. Het hoeft niet: vul het enkel in als
   het afwijkt van wat gewoon is. Het staat dan op de planning en bij de chauffeur, en niet op de factuur.
4. **Wanneer** — vink **Dringend** aan als het werk zo snel mogelijk moet gebeuren: de werkorder krijgt dan een rood label en
   staat bovenaan bij **Nog in te plannen**. Vink **Nog te bevestigen** aan als u een plaats vrijhoudt maar de klant nog moet
   antwoorden (zie [Nog te bevestigen](#nog-te-bevestigen)). Sprak u met de klant een uur af, kies dan bij **Afgesproken uur** *Vóór*, *Tussen*,
   *Na* of *Om* en vul het uur in (bij *Tussen* ook het tweede, als dat er is). *Om* is een vast uur: de ploeg moet er dan precies op dat uur zijn. De werkorder krijgt dan het tijdsdeel *volgens uur*.
   Sprak u een tijdsslot af, vul dan het eerste uur in en klik op **2 uur** of **3 uur**: van *9:00* maakt **2 uur** *tussen 9:00 en 11:00*.
   Standaard komt de werkorder bij **Nog in te plannen**. Vink **Meteen inplannen** aan om de **Dag**, het
   **Tijdsdeel** en de **Medewerker** te kiezen. De dag staat op vandaag, of op de eerste dag van de week die u op het bord
   bekijkt als die nog moet komen. Laat u de medewerker leeg, dan staat de werkorder die dag op de rij **(niet toegewezen)**.
   Kent de klant de afspraak al, vink dan ook **Klant verwittigd (OK)** aan: de kaart staat dan meteen op **OK** (zie
   [Klant verwittigd](#klant-verwittigd)).
5. **Bewaren** — het paneel sluit, u blijft op de planning, en een melding zegt waar de werkorder staat. Staat ze in een andere
   week, dan gaat het bord naar die week.

Terwijl u invult, zegt CleanOps wat u moet weten:

- de klant is **geblokkeerd**: u kunt gewoon verder;
- de klant of het adres aanvaardt **geen nieuwe opdrachten**, de dag is **al voorbij**, of de medewerker heeft die dag
  **verlof**: bij **Bewaren** vraagt CleanOps eerst *Toch bewaren?*;
- de dag is een **feestdag of sluitingsdag**: u kunt gewoon verder;
- het adres is op sommige dagen **moeilijk of niet bereikbaar**;
- op dit adres **lopen contracten**, met een link naar elk contract.

Hebt u een ander veld nodig, zoals de btw-code of de interne opmerking, klik dan bij een bestaande klant op **Alle velden…**. U gaat naar het
[volle scherm](werkorders.md#een-nieuwe-werkorder), en wat u al invulde gaat mee.

Klikt u weg terwijl er tekst in het paneel staat, dan vraagt CleanOps eerst of u weg wilt. **Nieuwe werkorder** ziet u enkel
met het recht om werkorders te wijzigen, en een nieuwe klant of adres vraagt ook het recht om klanten te wijzigen.

### Een nieuwe klant

| Veld | Toelichting |
|---|---|
| Soort klant * | **Particulier** of **Bedrijf**. |
| Naam * | Wat u in het zoekveld typte, staat hier al. |
| Telefoon of gsm | Mag leeg. Eén nummer: een gsm-nummer komt bij **Gsm**, een ander bij **Telefoon**. Een nummer uit het land van uw bedrijf (bedrijfsfiche) wordt bewaard zonder landcode, een nummer uit een ander land mét (bv. *+31 6 12345678*). |
| Taal * | De taal van de documenten voor deze klant. |
| E-mail | Mag leeg. Een ongeldig adres houdt het bewaren tegen. |
| Btw-nummer | Enkel bij een bedrijf, en het mag leeg. Met **Ophalen** toont CleanOps wat de KBO weet, en neemt u naam en adres over. |
| Straat *, Nr, Postcode *, Gemeente * | Het adres van de klant. Het land is dat van uw [bedrijfsfiche](beheer/bedrijfsfiche.md#identiteit-en-adres); een ander land kiest u op de klantfiche. |
| Betaaltermijn * | Staat er enkel als de [bedrijfsfiche](beheer/bedrijfsfiche.md#nieuwe-klanten) geen standaard betaaltermijn heeft. |

Bij **Bewaren** kijkt CleanOps of de klant misschien al bestaat: op zijn telefoon, zijn btw-nummer, en zijn naam met postcode.
Staat er een melding, klik dan op **Deze gebruiken**, of op **Nee, toch een nieuwe klant**. Wat u over het werk invulde, blijft
staan.

!!! warning "Een bedrijf zonder btw-nummer"
    Zo'n klant krijgt op zijn fiche het label **Fiche aanvullen**. CleanOps maakt pas een factuur voor hem als het nummer
    is ingevuld.

## Het planbord

- **De week** — kies een week met **◀ Vorige week** en **Volgende week ▶**; **Vandaag** brengt u terug naar de
  lopende week. Zaterdag en zondag ziet u met het vinkje **Weekend**. Staat er op een weekenddag werk gepland, dan
  ziet u die dag altijd.
- **De rijen** — bovenaan **(niet toegewezen)**: werk met een datum maar zonder medewerker. Daaronder één rij per
  medewerker, in de volgorde van de [medewerkerslijst](medewerkers.md). Een medewerker die niet meer actief of met
  pensioen is, krijgt enkel een rij als er die week werk voor hem gepland staat.
- **De kleur** — de naam van de medewerker staat in zijn kleur in de planning. Die kiest u op de
  [medewerkerfiche](medewerkers.md#het-tabblad-fiche).
- **Het voertuig** — heeft de medewerker een vast voertuig, dan staat het kenteken onder de naam. Ook dat kiest u op
  de medewerkerfiche. Een ander voertuig voor een dag of een periode kiest u op het bord zelf: zie
  [Het voertuig van de dag](#het-voertuig-van-de-dag).
- **Nog in te plannen** — links staat het werk dat nog geen geplande datum heeft, met het aantal erbij. Elke kaart toont het
  nummer, de labels **dringend** en **nog te bevestigen** en het afgesproken uur als die er zijn, de klant, het adres, het telefoon- of gsm-nummer, de
  omschrijving en de geschatte hoeveelheid (bijvoorbeeld *12 m³*) als die ingevuld is. De dringende werkorders staan bovenaan. Met het potlood ✎ naast het nummer opent u de werkorderfiche, net
  als op het bord; een klik op de kaart zelf kiest ze om in te plannen.
- **De weergave** — met **Per medewerker**, **Per dag** en **Uren** naast het vinkje Weekend kiest u hoe het bord ligt. Uw browser
  onthoudt de keuze. De drie weergaven tonen dezelfde volgorde; zie [Per dag](#per-dag) en [Uren](#uren).
- **Scrollen** — enkel het bord scrolt, naar onder en opzij. De weekknoppen en **Nog in te plannen** blijven staan, en in het
  bord blijven de dagen bovenaan en de namen links staan. Zo sleept u een kaart uit **Nog in te plannen** ook naar onder in een
  lange kolom; komt u met de kaart aan de rand van het bord, dan schuift het bord mee. **Nog in te plannen** scrolt zelf als de
  lijst lang is.

Valt er een **feestdag** of een **sluitingsdag** van uw bedrijf in de week, dan staat de naam onder de datum, met een bolletje in
de kleur van de feestdag, net als op het [ploegenbord](ploegen.md). In de weergave **Per dag** staat de naam naast de datum. Het
bord houdt u niet tegen: een werkorder op een feestdag blijft staan, maar u ziet nu dat het een feestdag is. Konden de wettelijke
feestdagen niet opgehaald worden, dan zegt een melding boven het bord dat enkel de sluitingsdagen erbij staan.

### Per dag

In de weergave **Per dag** staan bovenaan de dagen, en daaronder per dag een kolom per medewerker, met de klussen onder
elkaar. Het zijn dezelfde vakken als in **Per medewerker**: slepen, kiezen en klikken, **Achteraan**, verlof, blokken en de
dagroute werken hetzelfde. Elke dag begint met een dikkere lijn.

De kolom **(niet toegewezen)** staat er enkel als er die week werk zonder medewerker is. Passen de kolommen niet op het scherm,
dan schuift het bord opzij; vinkt u **Weekend** uit, dan zijn er minder kolommen.

### Uren

De weergave **Uren** toont hoe laat elk werk begint en hoelang het duurt. Zo ziet u waar er nog tijd vrij is, wie te laat zou komen
en wie te veel werk heeft.

![De weergave Uren van het planbord voor één dag: per medewerker een kolom met boven de naam de geplande en de beschikbare tijd, op het uurrooster de werkorders als blokjes met hun beginuur, een losbeurt, en de vrije tijd ertussen](images/planning-uren.png "Uren, één dag")

- **Dag** toont alle medewerkers naast elkaar. De dag kiest u met de knoppen naast **Dag** en **Week**.
- **Week** toont de hele week van de medewerkers die u in het vak ernaast kiest. Uw browser onthoudt wie u koos.

![De weergave Uren met Week: de dagen van de week naast elkaar voor de gekozen medewerker, elk met de geplande en de beschikbare tijd](images/planning-uren-week.png "Uren, een week")

**Hoe het uur berekend wordt.** CleanOps begint bij het begin van de werkdag en volgt de [volgorde van de dag](#de-volgorde-in-een-dag).
Een werk begint zodra het vorige klaar is, met de marge ertussen. Is er een uur of een tijdsslot afgesproken, dan begint het werk
nooit vroeger: de ploeg wacht dan. Het begin en het einde van de werkdag en de marge stelt u in op de
[bedrijfsfiche](beheer/bedrijfsfiche.md#planning-met-uren).

!!! info "Het uur is een berekening, geen afspraak"
    Het uur op een blokje wordt nergens bewaard. Verandert de volgorde of de voorziene tijd, dan schuiven de uren mee. Wat u met de
    klant afsprak, vult u in bij [Afgesproken uur](#een-klant-aan-de-lijn-nieuwe-werkorder) of op de werkorderfiche.

**Op een blokje** staan het beginuur, de omschrijving, de klant met de gemeente, de geschatte hoeveelheid als die ingevuld is (bijvoorbeeld
*12 m³*) en de uurafspraak. Hoe langer het werk, hoe hoger het blokje. Op een kort blokje past niet alles: wijs het aan voor de rest.

| Teken | Betekenis |
|---|---|
| **+** en een tijd, in het rood | De ploeg komt zoveel te laat voor de afspraak. |
| **!** | Dringend. |
| **?** | Nog te bevestigen. |
| ✗ | Niet uitgevoerd: gepland op een dag die al voorbij is. |
| 📌 | Vaste datum. |
| Stippellijn, met *geen tijd ingevuld* | De voorziene tijd is leeg. Het werk telt als 1 uur. |

**Boven elke kolom** staat hoeveel tijd er gepland is, van hoeveel beschikbare tijd, bijvoorbeeld *7 u 15 van 10 u*. In het rood staat
wat er niet past:

- **te veel** — het werk loopt door na het einde van de dag;
- **te laat** — de ploeg komt na het afgesproken uur of na het tijdsslot aan. Komt ze binnen het tijdsslot aan, dan is het goed, ook
  als het werk zelf langer duurt;
- **tegelijk** — de medewerker moet als collega mee op een werk terwijl er eigen werk staat.

Het zijn meldingen: ze houden u nergens tegen.

**Vrije tijd** staat als *vrij 2 u* op het rooster. Sleep een werkorder naar die plaats, of kies ze met een klik en klik dan op de vrije
tijd: ze komt daar in de volgorde. Op een ander blokje loslaten zet ze ervóór, zoals in de andere weergaven. In **Dag** sleept u een
werkorder over een andere dagknop om naar die dag te gaan.

**De beschikbare uren van één dag** past u aan met een klik op de naam boven de kolom: vul **Van** en **Tot** in. Ze gelden enkel voor
die medewerker en die dag; leeg is de gewone werkdag. De uren die afwijken, staan onder de naam.

![Het venster Beschikbare uren met de naam en de dag, en de velden Van en Tot](images/planning-beschikbare-uren.png "Beschikbare uren")

Is iemand de hele dag met verlof, dan is de kolom grijs en staat er **afwezig**. Bij een halve dag verlof blijft de kolom open: kijk
zelf of het de voor- of de namiddag is, en pas zo nodig de beschikbare uren aan.

### Een werkorder op het bord

Elke kaart toont bovenaan de gsm van de klant (zonder gsm: het telefoonnummer zoals op de werkbon), het tijdsdeel en de uurafspraak (bijvoorbeeld *Voormiddag* of *Tussen 13:00 en 15:00*),
de klant met postcode en gemeente, de omschrijving en de typering (bijvoorbeeld *vetput +/- 3 T*) — die laatste enkel als ze iets
anders zegt dan de omschrijving. Vulde u een geschatte hoeveelheid in, dan staat die eronder, bijvoorbeeld *12 m³*. Een dringende werkorder draagt het rode label **dringend**, tot ze uitgevoerd is. Moet de
ploeg nog eens terug voor dezelfde werkbon, dan draagt ze het oranje label **teruggaan**: sleep ze naar de dag van het tweede
bezoek. Ook dat label blijft tot de werkorder uitgevoerd is. Wacht u nog op het antwoord van de klant, dan draagt ze
**nog te bevestigen**. Wijst u een kaart aan, dan ziet u ook het nummer van de werkorder, de werf, de typering, de voorziene tijd
en de signalen.

| Teken | Betekenis |
|---|---|
| 📌 | Vaste datum — niet verplaatsen. |
| ↩ | Mag vroeger uitgevoerd worden. |
| ⇅ | Met de hand geplaatst: de werkorder blijft staan waar de planner ze zette, ook vóór een vroeger tijdsdeel. Klik erop om ze terug op haar tijdsdeel te zetten. |
| ✎ | Opent de werkorderfiche. Met **← Planning** komt u terug in dezelfde week. |
| ✓ | Uitgevoerd: de werkorder is te factureren of gefactureerd. |
| OK / NOK | Weet de klant van de afspraak? Klik om te wisselen. Zie [Klant verwittigd](#klant-verwittigd). |

De rand links op de kaart zegt meer over de werkorder:

- **blauwgroen** — gepland;
- **oranje** — de status is nog *Ingegeven*;
- **rood** — de klant is geblokkeerd;
- **groen** — uitgevoerd. De kaart is ook iets vager en ligt vast: u kunt ze niet verslepen, en laat u een andere
  werkorder erop los, dan komt die op haar tijdsdeel in die dag.

Staat er een rode **Niet uitgevoerd** op een kaart, dan is de werkorder gepland op een dag die al voorbij is en nog niet
uitgevoerd. Verplaats ze naar een nieuwe dag, of vul op de werkorderfiche de datum bij **Uitgevoerd** in als het werk
toch gebeurd is.

Draagt een werkorder de code van een medewerker die niet meer in de lijst staat, dan staat ze bij
**(niet toegewezen)**, met die code schuin eronder.

### Collega's op het bord

Staan er [collega's](werkorders.md#collegas) op een werkorder, dan staat de werkorder zoals altijd in de rij van de
medewerker. In de rij van elke collega staat op die dag een witte kaart **mee met** en de naam van de medewerker, met de
klant, de postcode en de gemeente eronder. Zo ziet u dat de collega die dag bezet is.

- Een kaart *mee met* kunt u niet verslepen. Verplaats de werkorder in de rij van de medewerker: de kaarten van de
  collega's verhuizen mee.
- Een klik op de kaart kiest de werkorder, zoals een gewone kaart. Hebt u al een werkorder gekozen, dan zet de klik die
  in het vak van de collega.
- Sleept u de werkorder naar de rij van een collega, dan wordt hij de medewerker en is hij geen collega meer. De andere
  collega's blijven.

### Nog te bevestigen

Stelde u de klant een dag voor, bijvoorbeeld in een mail, en wacht u nog op zijn antwoord? Zet de werkorder dan al op die dag en
vink **Nog te bevestigen** aan, in het paneel **Nieuwe werkorder** of op de [werkorderfiche](werkorders.md#de-vinkjes). De plaats
is dan vrijgehouden, en de kaart draagt het oranje label **nog te bevestigen**. In de planningslijst staat het naast de klant; het staat ook op de afgedrukte planning en op de werkbon.

Antwoordt de klant, open dan de fiche met het potlood ✎ en vink het uit. Het gaat niet vanzelf uit. Op uitgevoerd werk toont de
planning het label niet.

Dit is iets anders dan **OK** en **NOK** hieronder: die zeggen of de klant weet wanneer de ploeg komt.

### Klant verwittigd

Rechtsonder op elke geplande kaart staat **NOK** (rood) of **OK** (groen): weet de klant wanneer de ploeg komt? Hebt u de klant
gebeld of gemaild, klik dan op **NOK** en het wordt **OK**. Een klik op **OK** zet het terug op **NOK**. Zo ziet u in één
oogopslag wie u nog moet verwittigen.

- Verplaatst u de werkorder naar een andere dag, of wijzigt het tijdsdeel of het afgesproken uur, dan springt het label
  vanzelf terug naar **NOK**: de klant kent dan nog de oude afspraak. Een andere medewerker op dezelfde dag verandert niets.
- Op de werkorderfiche staat hetzelfde als het vinkje **Klant verwittigd**. Verzet u daar de dag en vinkt u het tegelijk aan,
  dan blijft het aan: u hebt de klant de nieuwe afspraak gemeld.
- Bij een nieuwe werkorder zet u het al met **Klant verwittigd (OK)** onder **Meteen inplannen**, hier in het paneel en in de
  [app](app/kantoor-werkorders.md). Zonder dag kan het niet: dan is er nog geen afspraak.
- Werk zonder dag (**Nog in te plannen**) en uitgevoerd werk dragen geen label.
- Wie het bord enkel mag bekijken, ziet het label maar kan er niet op klikken.

### De volgorde in een dag

Binnen een dag staan de werkorders van een medewerker in de volgorde waarin ze afgewerkt worden:

- **op tijdsdeel**, in de volgorde van [Tijdsdelen](beheer/tijdsdelen.md) (bijvoorbeeld **Eerste werk**, **Voormiddag**,
  **Volledige dag**, **Namiddag**). Bij een tijdsdeel **volgens uur** (bijvoorbeeld **Anders**) telt het uur van de afspraak,
  en zonder afspraak het middaguur;
- **bij hetzelfde tijdsdeel** op postcode;
- **wat met de hand geplaatst is** (⇅), blijft op de plaats waar de planner het zette. Een nieuwe werkorder komt na
  de laatste handmatig geplaatste met een vroeger of hetzelfde tijdsdeel.

Het tijdsdeel kiest u op de [werkorderfiche](werkorders.md#planning-en-uitvoering). De volgorde van een dag past u ook aan in de [app](app/weekplanning.md#de-volgorde-van-een-dag-aanpassen).

### Werk verplaatsen

- **Naar een andere dag of medewerker** — sleep de kaart naar die cel. De status volgt zoals op de fiche: met een
  datum en een medewerker wordt de werkorder *Gepland*.
- **Vóór een andere werkorder** — laat de kaart los óp die andere kaart. Ze staat er dan met de hand geplaatst (⇅).
- **Terug op haar tijdsdeel** — laat de kaart los in de lege ruimte van de dag, of klik op ⇅ op de kaart. De handmatige plaats vervalt.
- **Achteraan in de dag** — zolang u sleept (of een kaart gekozen hebt), staat onder het werk van elke dag het vak
  **↓ Achteraan**. Laat de kaart daar los, of klik erop: de werkorder komt na de laatste werkorder van die dag.
- **Zonder muis** — klik een kaart: bovenaan staat *Werkorder … gekozen*. Klik dan een andere kaart of een lege plaats
  in een dag. Met **Annuleren** kiest u niets.
- **Een zet terugdraaien** — na elke zet zegt een regel bovenaan waar de werkorder nu staat. Met **Ongedaan maken** gaat ze terug
  naar haar vorige dag, medewerker en plaats. De regel verdwijnt bij uw volgende zet. Verplaatste een collega de werkorder
  intussen, dan verandert er niets en zegt CleanOps dat. De knop is er niet als de nieuwe medewerker al als collega op de werkorder stond.
  Bij een blok of een losbeurt staat deze regel er niet: sleep ze zelf terug.
- **Werk zonder datum inplannen** — sleep de kaart van links naar een dag.
- **Terug naar Nog in te plannen** — sleep een kaart van het bord naar de kolom **Nog in te plannen** links. Zolang u een
  werkorder van het bord sleept of gekozen hebt, staat daar bovenaan een vak om ze los te laten of aan te klikken. De werkorder
  verliest haar datum én haar medewerker, en gaat terug naar *Ingegeven*. Uitgevoerd werk kan niet terug.
- **Naar een andere week** — zolang u sleept, staat links en rechts van het bord een strook *Vorige week* en *Volgende
  week*. Blijf er even op en het bord springt een week, zolang u erop blijft. Laat de kaart dan los op een dag van die
  week. Laat u ze nergens los, dan blijft ze gekozen: klik een dag om ze te plaatsen, of **Annuleren**.

Heeft de werkorder een **vaste datum**, dan vraagt CleanOps *Toch verplaatsen?* zodra u ze naar een andere dag
sleept, en *Toch uit de planning halen?* als u ze terugzet naar **Nog in te plannen**. Een andere plaats op dezelfde dag
vraagt niets.

Sleept u een werkorder naar een medewerker op een dag dat hij afwezig is (verlof, ziekte), dan blijft de werkorder daar
staan en waarschuwt CleanOps erbij. Dat doet het ook als een collega van de werkorder die dag afwezig is, en bij een vrij blok of een
losbeurt die u op zo'n dag zet.

### Vrije blokken en verlof

Een **vrij blok** houdt een dag of een tijdsdeel van een medewerker vrij zonder werkorder: een opleiding, het voertuig
in de garage, een dag op het depot.

- Met **+ Blok** bovenaan kiest u zelf de medewerker en de dag. Sneller: wijs een vak aan en klik op de **+** die erin
  verschijnt; de medewerker en de dag staan dan al ingevuld.
- Vul de **omschrijving** in en kies eventueel een **tijdsdeel**. Zonder tijdsdeel geldt het blok de hele dag en staat
  het bovenaan het vak; met een tijdsdeel staat het tussen de werkorders, vóór het werk van dat tijdsdeel.
- Vul bij **Voorziene tijd** in hoelang het blok duurt, in uren. In de weergave [Uren](#uren) neemt het dan die tijd in. Een blok zonder
  tijdsdeel en zonder voorziene tijd vult daar de hele dag.
- Een klik op een blok opent het opnieuw, om het te wijzigen of te **verwijderen**.
- **Sleep** een blok naar een andere dag of een andere medewerker; het tijdsdeel en de omschrijving blijven. Naar een
  andere week gaat het met de stroken *Vorige week* en *Volgende week*, zoals bij een werkorder. Bij
  **(niet toegewezen)** kan een blok niet: het hoort altijd bij een medewerker.

Een blok staat ook op de afgedrukte planning.

**Verlof** uit de verlofmodule verschijnt vanzelf als rood blok bovenaan het vak, met "halve dag" op de eerste
dag van een halve dag. De soort en de omschrijving ziet enkel wie het recht **Medewerkers bekijken** heeft; voor de anderen staat
er **Afwezig**. U wijzigt het niet op het planbord maar op de fiche van de medewerker (zie
[Medewerkers](medewerkers.md)).

### Het voertuig van de dag

Rijdt een medewerker een dag of langer met een ander voertuig, bijvoorbeeld bij een panne of een verlof, dan kiest u dat één
keer op het planbord. Al het werk van die dagen volgt mee.

1. Klik op het **kenteken** onder de naam. Heeft de medewerker geen vast voertuig, dan staat er **+ voertuig**.
2. Kies **Van** en **Tot en met**. Voor één dag zijn beide datums gelijk; een periode duurt hoogstens 366 dagen.
3. Kies het **Voertuig** en klik op **Bewaren**.

![Het venster Voertuig van de dag met de naam van de medewerker, de velden Van, Tot en met en Voertuig, en de melding dat iemand anders dit voertuig ook heeft](images/planning-voertuig-dag.png "Voertuig van de dag")

Een dag met een ander voertuig toont in **Per medewerker** een eigen kenteken in het vak. In **Per dag** en **Uren** staat het onder de
naam, in het vet.

- **Wat volgt mee** — de werkorders van die dagen die nog niet uitgevoerd zijn, ook werk dat u er later bij plant of naar die dag
  verplaatst.
- **Wat blijft staan** — uitgevoerd werk, en een voertuig dat u met de hand op een werkorder koos.
- **In de mobiele app** ziet de medewerker het gekozen kenteken bovenaan die dag.
- **Terug naar het vaste voertuig** — klik opnieuw op het kenteken, kies de dagen en maak het vak **Voertuig** leeg.

Heeft iemand anders dat voertuig op een van die dagen ook, dan zegt een melding wie en wanneer. U kunt gewoon bewaren: twee medewerkers
mogen samen met één voertuig rijden. Wie die dag verlof heeft, telt niet mee.

### Lossen bij een verwerker

Moet een ploeg onderweg de wagen gaan lossen, dan zet u dat als een losbeurt in de dag. Ze heeft een plaats tussen de werkorders, en
de chauffeur ziet ze in de [app](app/planning.md#lossen).

![Het venster Nieuwe losbeurt met Verwerker, Medewerker, Dag, Voorziene tijd (uren), Instructie voor de chauffeur en Links](images/planning-losbeurt.png "Een losbeurt")

1. Klik bovenaan op **+ Lossen**.
2. Kies de **Verwerker**. Zijn standaardtijd en vaste instructie staan dan al ingevuld; u kunt ze voor deze keer aanpassen.
3. Kies de **Medewerker** en de **Dag**.
4. Vul zo nodig de **Instructie voor de chauffeur** aan, en voeg met **+ Link** een webpagina toe die de chauffeur nodig heeft, met een
   naam en het volledige adres (*https://…*).
5. Klik op **Bewaren**. De losbeurt staat achteraan in de dag.

In de keuzelijst staan de [verwerkingsbedrijven](beheer/verwerkingsbedrijven.md#lossen) met een standaardtijd. Is ze leeg, stel die tijd
dan eerst in.

- **Verplaatsen** — sleep de losbeurt naar een andere plaats, dag of medewerker, zoals een werkorder. Dat kan in elke weergave.
- **Wijzigen of verwijderen** — klik erop.
- **Gelost** — meldt de chauffeur in de app dat er gelost is, dan staat de losbeurt in het groen met ✓, met erbij wanneer en door wie. De
  verwerker, de medewerker en de dag liggen dan vast. De voorziene tijd, de instructie en de links kunt u nog aanpassen. Was het een
  vergissing, dan zet de medewerker het in de app terug.

Een losbeurt staat ook op de afgedrukte planning. De planningslijst toont enkel werkorders. Het venster [Dagroute](#de-dagroute)
rekent de losbeurten niet mee en zegt dat erbij; de dagroute in de app rijdt er wel langs.

## De planningslijst

Dezelfde werkorders als een lijst, gegroepeerd per dag — standaard die van deze week. Het werk zonder datum staat onder
**Nog in te plannen**. **Nieuwe werkorder** rechtsboven brengt u naar het planbord, met [het paneel](#een-klant-aan-de-lijn-nieuwe-werkorder) open.

![De planningslijst van de demo: de week per dag, met de signalen, de medewerker in zijn kleur en de knop Toewijzen](images/planning-lijst.png "Planningslijst")

Per werkorder ziet u de signalen (*Dringend*, *Teruggaan*, *Vaste datum — niet verplaatsen*, *Mag vroeger uitgevoerd worden*, *Groot werk*,
*Nog te bevestigen*, *Klant geblokkeerd*), de medewerker in zijn kleur met eronder de codes van de [collega's](werkorders.md#collegas) die meegaan (*met JLA*), het nummer (met ⇅ als de werkorder met de hand geplaatst is), de datum
die de klant vroeg (**Gevraagd**), **Wanneer** (het tijdsdeel en het afgesproken uur), de klant, de werf, de omschrijving en
de typering. Met de kolomkiezer (het pictogram naast **Exporteren**) zet u er **Besteld**, **Straat + nr**, **Postcode**,
**Gemeente**, **Status** en **RWZI** bij; op een kolom klikken sorteert erop, bijvoorbeeld op gemeente.

Rechts staat de strook **Journaal**. Klap ze open om de gekozen werkorder te zien zonder de lijst te verlaten: de klant, het
adres en de telefoon, de gevraagde datum en de tijden, wie en met welk voertuig, de omschrijving, de geschatte hoeveelheid, de instructies voor de
werknemer, het materiaal en de interne opmerking — en daaronder de bijlagen en het logboek. Ze blijft open terwijl u een
andere rij kiest.

- **Periode** — kies **Vandaag**, **Vorige week**, **Deze week** (de standaard), **Volgende week**, **Deze maand** of
  **Volgende maand**, of vul onder *Eigen periode* een **Van** en **Tot en met** in en klik op **Toepassen**. Een periode
  is hoogstens drie maanden lang. **← Vorige** en **Volgende →** schuiven op met de lengte van de periode: een week per
  week, een maand per maand. Onder de knoppen staat hoeveel werkorders er in die periode gepland zijn en hoeveel er nog
  in te plannen zijn.
- **Status** — **Te doen** (de standaard): werk dat ingegeven of gepland is. **Uitgevoerd, te factureren** en
  **Gefactureerd** tonen het werk van de periode dat al gedaan is. Plannen kan enkel bij **Te doen**: bij de andere twee
  staan **Toewijzen**, het menu voor de volgorde en de knoppen voor een selectie er niet.
- **Contract** — **Alles**, **Zonder contract** of **Met contract**: werk dat uit een [contract](contracten.md)
  voortkomt, of losse opdrachten.
- **Dag** — **Hele week** (of **Hele periode**), of één dag van de periode. Dan staat onder de knoppen hoeveel
  werkorders er die dag gepland zijn, en drukt **Afdrukken** enkel die dag af. Kiest u een andere periode, dan staat
  **Dag** terug op de hele periode. De tegel
  *op de planning vandaag* op het [dashboard](dashboard.md) opent de lijst op de dag van vandaag.
- **Medewerker** — **Alle**, **Alle toegewezen** (met een datum én een medewerker), **Niet toegewezen**, of één
  medewerker: dan ziet u enkel zijn werk, ook het werk waar hij als collega meegaat.
- **Zoeken** — de cursor staat meteen in het zoekveld. Er wordt gezocht in het nummer, de klant, de straat, het
  huisnummer, de postcode, de gemeente, de telefoon, de medewerker, de collega's, het voertuig, de werkzaamheden, de omschrijving, het
  contract en de interne opmerking, en ook in de dag (bijvoorbeeld *06/10*), de werf, de typering, de status en de
  andere kolommen — ook als die kolom niet getoond wordt. Hoofdletters, accenten en spaties tellen niet; elk woord moet
  ergens voorkomen. De tellers en **Afdrukken** volgen de zoekterm.
- **Openen** — dubbelklik op een rij om de werkorderfiche te openen. Met **← Planning** komt u terug in dezelfde
  periode, met dezelfde filters.

### Eén werkorder toewijzen

Klik in de rij op **Toewijzen**. Kies de **Medewerker** en de **Geplande dag**, en klik op **Bewaren**. Maakt u de
geplande dag leeg, dan komt de werkorder terug bij het werk zonder datum.

### De volgorde in de lijst

Binnen een dag en een medewerker staat de lijst in dezelfde volgorde als het planbord (zie
[De volgorde in een dag](#de-volgorde-in-een-dag)). De kolom **Wanneer** toont waarop die volgorde steunt: het tijdsdeel en
het afgesproken uur.

Wilt u een werkorder verschuiven, open dan het menu **⋯** naast **Toewijzen** in haar rij:

- **Omhoog** en **Omlaag** — één plaats hoger of lager binnen de dag en de medewerker. De werkorder is dan met de hand
  geplaatst: naast het nummer staat ⇅.
- **Terug op zijn tijdsdeel** — enkel bij een werkorder die met de hand geplaatst is: de handmatige plaats vervalt.

Het menu staat er enkel als er iets te kiezen valt, bijvoorbeeld niet bij een werkorder die alleen op haar dag staat.

### Meerdere werkorders tegelijk

Vink de werkorders aan. Boven de lijst verschijnt wat u met die selectie kunt doen. Het vakje in de kop vinkt alles op de
pagina aan; een pagina telt 200 werkorders, zodat ook een drukke week er in één keer op staat.

![De planningslijst met twee aangevinkte werkorders en de knoppen Toewijzen, Verplaatsen, Wisselen en Status RWZI](images/planning-selectie.png "Selectie")

| Knop | Wat er gebeurt |
|---|---|
| Toewijzen… | Kies een medewerker; alle aangevinkte werkorders gaan naar hem. Laat u het veld leeg, dan gaan ze naar niemand. |
| Verplaatsen… | Kies een geplande dag; alle aangevinkte werkorders gaan naar die dag, bij dezelfde medewerker. |
| Wisselen | Het werk van twee medewerkers wordt omgewisseld. Dit kan enkel als de selectie werk van precies twee medewerkers bevat. CleanOps vraagt eerst een bevestiging. |
| Status RWZI | Zet RWZI aan waar het uit stond en uit waar het aan stond. CleanOps meldt hoeveel er aan- en uitgezet zijn. |

Is de medewerker of een collega die dag afwezig, of is het een feestdag of sluitingsdag, dan zegt CleanOps dat erbij. Het werk blijft
staan waar u het zette.

Bij **Toewijzen…** en **Verplaatsen…** vervalt de handmatige plaats in de dag: de werkorder komt op haar tijdsdeel. Bij
**Wisselen** blijft de volgorde in de dag.

Rondde de ploeg een aangevinkte werkorder intussen af, dan blijft die staan zoals ze is, en noemt CleanOps haar nummer. Bij
**Wisselen** wijzigt er dan niets: vernieuw de lijst en probeer opnieuw.

Kiest u een andere periode, een ander filter of een andere zoekterm, dan vervalt de selectie. Zo raakt een knop nooit werk dat u niet meer ziet.

### De dagroute

Het routeteken naast **Toewijzen** in de lijst, of het kleine routeteken in een vak van het planbord (vanaf twee
adressen), opent de dagroute van die medewerker op die dag: van het adres op de
[bedrijfsfiche](beheer/bedrijfsfiche.md), langs de adressen, en terug.

- **Planningsvolgorde** toont de adressen in de volgorde van de planning, met per rit de afstand en de rijtijd, en het
  totaal.
- **Optimale route** zet dezelfde adressen in de kortste volgorde. Het totaal van de planning staat ernaast, zodat u
  ziet wat het scheelt.
- **Tijdsdelen en afgesproken uren** staan bij de stop, en de optimale route houdt er rekening mee: werk van de voormiddag
  komt vóór werk van de namiddag, en een klant met een afgesproken uur schuift niet achteraan. Rijdt de ploeg daardoor om,
  dan staat erbij hoeveel kilometer en minuten de route zonder die afspraken zou zijn. Zo ziet u of het de moeite is om een
  klant te bellen.
- **Openen in Google Maps** toont de route op de kaart, in de volgorde die u ziet. Google Maps neemt hoogstens 9
  tussenstops in één route; heeft de dag er meer, dan krijgt u de route in delen die op elkaar aansluiten.
- **Volgorde overnemen** (met de optimale route in beeld) zet de werkorders van die dag in die volgorde in de planning,
  met de hand geplaatst (⇅). Uitgevoerd werk blijft staan. U ziet de knop enkel als u de planning mag wijzigen en als
  de volgorde echt verandert.

Uitgevoerd werk staat met ✓ in de route: het telt mee in de kilometers. Een werkorder zonder adres staat er niet in.

<!-- AFBEELDING: het venster Dagroute met de knoppen Planningsvolgorde en Optimale route, de stops met km en minuten, het Totaal, Openen in Google Maps en Volgorde overnemen -->

!!! info "Wanneer er niet gerekend wordt"
    Zonder adres op de bedrijfsfiche, of met meer dan 25 adressen op één dag, berekent CleanOps geen route: Google
    aanvaardt er niet meer. De lijst en de link naar Google Maps blijven wel staan.

### Afdrukken

**Afdrukken** opent een menu met drie keuzes:

- **Planning per datum en medewerker** — het overzicht van wat de lijst toont (zie hieronder).
- **Werkbonnen per medewerker en datum** — de [werkbonnen](werkbonnen.md) voor dezelfde periode (of de gekozen dag) en,
  als u er een koos, dezelfde medewerker. Ze opent in hetzelfde **Afdrukvoorbeeld** als op het scherm Werkbonnen. Deze
  keuze kan enkel bij de status **Te doen**, en niet bij **Niet toegewezen**: een werkbon is werk dat nog moet gebeuren,
  voor een chauffeur.
- **Excel met alle velden** — een Excel-bestand van wat de lijst toont, met alle velden van elke werkorder, ook die van
  de verborgen kolommen: onder meer de dag, de naam van de medewerker, de collega's, de tijden, de vinkjes, de telefoon, de geschatte
  hoeveelheid, de instructies, het materiaal, de interne opmerkingen, het voertuig, het contract en de factuur.

**Planning per datum en medewerker** maakt het overzicht *Planning per datum en werknemer*: wat de lijst nu toont, dus dezelfde periode, dag,
contract, medewerker en zoekterm. De kop vermeldt de medewerker en de zoekterm als u er een koos. Per dag en per
medewerker staan het tijdsdeel met de datum die de klant vroeg (*Gevraagd op*), het nummer, de klant en de werf, het adres,
de telefoon van het adres (anders die van de klant, en die van de werkorder erbij als ze anders is — met
*Terugbellen* zolang de klant nog teruggebeld moet worden), de omschrijving met de geschatte hoeveelheid, de instructies en het
materiaal (met *Materiaal:* ervoor), en het voertuig — die kolom staat er enkel als minstens één werkorder op het blad een voertuig heeft.
*Dringend*, *Nog te bevestigen* en de collega's die meegaan, staan er ook bij. Bij elke collega staat die dag een gekleurde regel *mee met*,
met de naam van de medewerker, het nummer en de klant.
Onder elke werkorder staan lege vakken **Starttijd**, **Eindtijd** en **Notities**, die de ploeg met de
hand invult. Bij wie verlof heeft of ziek is, staat enkel **Afwezig**, nooit de reden: dit blad gaat mee met de ploegen. Het werk zonder datum staat achteraan onder *Nog in te plannen*. Een dag of een medewerker staat nooit alleen
onderaan een blad: de kop gaat mee naar het volgende blad, bij zijn werkorders.

Het overzicht opent in een **Afdrukvoorbeeld**. Met **Downloaden** bewaart u het als PDF; met het printerteken in de
kijker drukt u het af.

![Het venster Afdrukvoorbeeld met de planning per datum en werknemer, liggend, met per dag de werkorders van elke medewerker](images/planning-afdruk.png "Afdruk")

## Kaart en route

Op de [werkorderfiche](werkorders.md#planning-en-uitvoering) staan onder het uitvoeringsadres twee links naar Google
Maps: **Kaart** toont het adres, **Route** de weg ernaartoe van waar u nu bent.

## Veelgestelde vragen

**Ik kan niets verslepen, en ik zie geen knop Toewijzen.**
U mag de planning enkel bekijken. Vraag uw beheerder om het recht om de planning te wijzigen.

**Een werkorder staat niet op de planning.**
Kijk of ze een geplande datum heeft: zonder datum staat ze onder **Nog in te plannen**, links op het bord of bovenaan in de
lijst. Uitgevoerd werk staat op het planbord in het groen; in de lijst kiest u bij **Status**
**Uitgevoerd, te factureren** of **Gefactureerd**.

**Hoe zet ik een werkorder terug zonder datum?**
In de planningslijst: **Toewijzen**, maak de **Geplande dag** leeg en klik op **Bewaren**.

**Ik zie geen Nieuwe klant in het paneel.**
U mag klanten enkel bekijken. Vraag uw beheerder om het recht om klanten te wijzigen.

**De knop Wisselen staat grijs.**
De aangevinkte werkorders horen bij één medewerker, of bij meer dan twee. Vink het werk van precies twee medewerkers
aan.

**In Uren staat een werk op een ander uur dan ik met de klant afsprak.**
Het uur op het blokje is berekend. Vul de afspraak in op de werkorderfiche, bij het tijdsdeel **Anders**. Staat er dan een rode tijd met
**+**, dan is de dag te vol om er op tijd te zijn: zet de werkorder vroeger in de dag of bij iemand anders.

**In Uren is elk werk één uur lang, met een stippellijn.**
De voorziene tijd is niet ingevuld. Vul ze in op de werkorder, of op het [tarief](beheer/tarieven.md#een-tarief-bewerken-of-aanmaken): dan komt ze
bij elke nieuwe werkorder mee.

**Een medewerker heeft geen kleur.**
Kies een kleur op zijn [medewerkerfiche](medewerkers.md#het-tabblad-fiche).

**De route in Google Maps loopt naar de verkeerde plaats.**
De route gebruikt het adres van de werkorder, met het land erbij. Pas het uitvoeringsadres aan op de werkorderfiche, en kijk ook het
**land** van dat adres na.

## Zie ook

- [Werkorders](werkorders.md)
- [Medewerkers](medewerkers.md)
- [Contracten](contracten.md)

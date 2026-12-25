---
description: "De klant laten aftekenen in de mobiele app van CleanOps: nakijken, tekenen, de getekende bon mailen, afronden, of nog eens teruggaan."
---

# Laten tekenen

Is het werk klaar, dan laat de medewerker de klant de leveringsbon aftekenen op zijn toestel. Daarmee is de werkorder
afgerond, en CleanOps maakt meteen een getekende leveringsbon. Is de klant er niet, dan rondt hij af zonder
handtekening.

## De klant laten aftekenen

Onderaan de werkorder tikt de medewerker op **Laat de klant aftekenen**. Dat gaat in twee stappen.

Rekent uw bedrijf uren of een starttarief aan, dan komt eerst **Uren nakijken**: de medewerker bevestigt de voorgestelde
lijnen (zie [Uren en starttarief](werkorder.md#uren-en-starttarief)). Na het tekenen liggen de lijnen vast.

### 1. Nakijken

De app toont de klant, het adres en het nummer van de werkorder, en verder wat ingevuld is: de opdracht, de opmerking,
het materiaal, de tijd, de lijnen onder *Materiaal en uren*, het bedrag en de betaalwijze. De klant kijkt na wat er gebeurde. De medewerker tikt op
**Akkoord, tekenen**.

![Het scherm Handtekening van de klant bij het nakijken: Tuincentrum De Linde met het adres en werkorder 900137, de Opdracht, de Tijd, het Bedrag van 145,20 en de Betaalwijze Payconiq, en onderaan Akkoord, tekenen](../images/app-nakijken.png "Nakijken"){ width="560" }

Een bedrag dat de medewerker wel typte maar nog niet bewaarde, gaat eerst mee: de klant tekent voor wat hij op het
scherm zag.

Onder **Tekst voor op de factuur** staat de tekst die op de factuur komt, zodat de klant ook die nakijkt. Hier wijzigt
niemand hem: de medewerker vult hem vooraf in op de werkorder (zie
[Tekst voor op de factuur](werkorder.md#tekst-voor-op-de-factuur), vanaf app-versie 1.4.13). Staat er geen tekst, dan
staat de titel er ook niet. In app-versie 1.4.9 tot 1.4.12 paste de medewerker de tekst nog hier aan.

**Prijzen.** Zet uw bedrijf de [prijzen op de leveringsbon](../beheer/bedrijfsfiche.md#prijzen-op-de-leveringsbon), dan staan
hier vanaf app-versie 1.4.22 onder **Prijzen** alle lijnen met hun prijs en btw, en het **Totaal incl. btw**. De klant leest dus
vóór het tekenen wat er op de bon komt. Een bedrag ter plaatse staat er enkel nog bij als het verschilt van dat totaal. Wijzigt
het kantoor een prijs terwijl de klant nakijkt, dan weigert de app de handtekening en vraagt ze om opnieuw na te kijken.

### 2. Tekenen

De medewerker vult de **Naam van wie tekent** in. Wil de klant iets kwijt, dan tikt hij op **Opmerking toevoegen**.
De klant tekent met de vinger in het witte vlak; met **Wissen** begint hij opnieuw. Tot slot tikt de medewerker op
**Ondertekenen**.

Vanaf app-versie 1.4.24 brengt de terugknop van het toestel hem hier terug naar **Nakijken**; de handtekening blijft staan. Sluit hij
daarna het scherm terwijl er al iets ingevuld is, dan vraagt de app eerst of dat mag.

![Het tekenscherm met de Naam van wie tekent Marc Verhaeghe, Opmerking toevoegen, het witte vlak met een handtekening, en de knoppen Wissen en Ondertekenen](../images/app-tekenen.png "Tekenen"){ width="560" }

Daarmee is de werkorder **afgerond**: ze krijgt de status **Te factureren** en staat klaar voor de
[facturatie](../facturatie.md). CleanOps maakt een **getekende leveringsbon** als pdf, in de taal van de klant, en
bewaart die bij de werkorder.

## Na het tekenen

Bovenaan de werkorder staat nu de kaart **Getekend door de klant**, met de naam en het moment. Daarop staan twee knoppen:

- **Bekijk de getekende bon** opent de pdf op het toestel.
- **Mail naar de klant** stuurt de getekende bon per mail.

![De werkorder na het tekenen: de kaart Getekend door de klant met Marc Verhaeghe en het moment, de knoppen Bekijk de getekende bon en Mail naar de klant, en in de planning het label Afgerond](../images/app-getekend.png "Getekend door de klant"){ width="560" }

Bij **Mail naar de klant** staat het e-mailadres van de klant al ingevuld: het hoofdadres, anders het adres voor de
facturatie. De medewerker kan het aanpassen. Meerdere adressen scheidt hij met `;`: het eerste is de ontvanger, de
andere krijgen een kopie. Met **Versturen** vertrekt de mail, met de tekst uit
[Mailteksten](../beheer/mailteksten.md). Er vertrekt nooit vanzelf een mail. Hoort een adres niet bij de klant (niet op de
klantfiche en niet op het uitvoeringsadres), dan vertrekt de mail toch, maar zegt de app het na het versturen. Kantoor vindt
het terug in het [actielogboek](../beheer/actielogboek.md).

![Het venster De getekende bon mailen met het E-mailadres van de klant ingevuld, de uitleg over de tekst en de adressen, en de knoppen Annuleren en Versturen](../images/app-mail.png "Mail naar de klant"){ width="560" }

Wat op de leveringsbon staat, ligt daarna vast, ook op kantoor. Zie
[Getekend door de klant](../werkorders.md#getekend-door-de-klant).

## Afronden zonder handtekening

Is de klant er niet, dan tikt de medewerker op **Afronden zonder handtekening** en bevestigt hij. De werkorder krijgt
ook dan de status **Te factureren**. Rekent uw bedrijf uren of een starttarief aan, dan komt ook hier eerst
**Uren nakijken**.

De werkorder krijgt als uitvoeringsdatum de laatste dag waarop er tijd voor **Werken** geregistreerd is. Stond ze maandag gepland en werkte de
ploeg er pas woensdag, dan staat er woensdag op de bon en op de factuur. Is er geen tijd geregistreerd, dan geldt de geplande dag. Zo ook bij
het laten tekenen.

Na het afronden kan de medewerker de werkorder in de app niet meer wijzigen, en ook geen notities of foto's meer
toevoegen of verwijderen; zijn eigen tijd rechtzetten kan nog wel. **Laten tekenen kan nog**, zolang de werkorder niet
gefactureerd is: komt de klant later toch, dan tikt de medewerker alsnog op **Laat de klant aftekenen**.

Een werkorder die gepland is op een dag in de toekomst, kan hij niet afronden en niet laten tekenen. Vanaf versie 1.3.4 staat dat
boven de knoppen. Mag hij plannen, dan zet hij ze daar met **Naar vandaag verzetten** meteen op vandaag, ook als ze in een andere
week stond (zie [Een werkorder verzetten](kantoor-werkorders.md#een-werkorder-verzetten)).

## Nog niet klaar: teruggaan

Vanaf versie 1.4.0. Moet de ploeg nog eens terug voor dezelfde werkbon, dan tikt de medewerker op **Nog niet klaar:
teruggaan** in plaats van af te ronden, en bevestigt hij met **Teruggaan**. De werkorder blijft open: de uren, het
materiaal, de foto's en de notities blijven erop staan.

![Het venster Nog eens teruggaan? boven werkorder 900157: de uitleg dat de werkbon openblijft en het kantoor het tweede bezoek inplant, met Annuleren en Teruggaan, en onderaan de knoppen Laat de klant aftekenen, Afronden zonder handtekening en Nog niet klaar: teruggaan](../images/app-teruggaan.png "Nog niet klaar: teruggaan"){ width="560" }

Op de werkorder en in de planning staat daarna het oranje label **Teruggaan**. Het kantoor ziet het op het planbord en
plant het tweede bezoek in. Bij dat bezoek rondt de medewerker gewoon af, of laat hij de klant tekenen: het label
verdwijnt dan vanzelf. Was het een vergissing, dan tikt hij op **Teruggaan uitzetten**.

## Veelgestelde vragen

**Telt de tijd van het eerste bezoek mee als hij na het tweede bezoek afrondt?**
Ja. Het is dezelfde werkorder: **Uren nakijken** telt de tijd van beide bezoeken samen.

**De klant was er niet bij het afronden. Kan hij later nog tekenen?**
Ja, zolang de werkorder niet gefactureerd is. Open de werkorder in de app en tik op **Laat de klant aftekenen**.

**De klant tekende, maar er klopt iets niet op de bon.**
Laat het kantoor de handtekening intrekken op de werkorder (zie
[Getekend door de klant](../werkorders.md#getekend-door-de-klant)). Daarna kan het kantoor de werkorder verbeteren, en
kan de klant opnieuw tekenen.

**Ons bedrijf zet prijzen op de bon, maar de app toont er geen.**
Een lijn heeft nog geen prijs of geen btw-code. Het kantoor vult die aan op de werkorder; open de werkorder daarna opnieuw. De
klant kan ook zonder prijzen tekenen: dan staan ze ook niet op de bon.

**De klant wil bij het nakijken een andere tekst op de factuur.**
Sluit het nakijken met het kruisje bovenaan, pas de tekst aan onder **Tekst voor op de factuur** op de werkorder en laat
de klant opnieuw nakijken. Na het tekenen wijzigt enkel het kantoor de tekst nog, in de **Factuuropmerking** van de
werkorder.

**Waar vind ik de getekende bon op kantoor?**
Op de werkorder, met **Getekende bon (pdf)** in de kaart Getekend door de klant, en bij de bijlagen. In
[Facturatie](../facturatie.md) staat *getekend* bij de werkorder, met een link naar de bon.

## Zie ook

- [De werkorder](werkorder.md)
- [Werkorders](../werkorders.md#getekend-door-de-klant), de getekende werkorder op kantoor
- [Mailteksten](../beheer/mailteksten.md), de tekst van de mail

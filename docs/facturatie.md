---
description: "Factureren in CleanOps: per klant het uitgevoerde werk kiezen en boeken — de factuur krijgt meteen nummer, vervaldag en mededeling."
---

# Facturatie

Op Facturatie maakt u facturen van het uitgevoerde werk. U ziet per klant welke werkorders te factureren zijn, kiest wat er op
de factuur komt en boekt ze. De factuur krijgt meteen haar nummer, vervaldag en gestructureerde mededeling.

![Het scherm Facturatie van de demo: links per klant de kolommen Aantal en Netto totaal met de knop Factureren…, rechts de werkorders van de gekozen klant met hun betaalwijze, en boven die lijst de keuze Alle betaalwijzen, de schakelaar Alle klanten en de knop Verwijderen, met een vakje per werkorder](images/facturatie-lijst.png "Facturatie")

## Het scherm openen

Klik links in het menu, onder **Verkoop**, op **Facturatie**. U ziet het met de rol **Financieel** of als beheerder. Facturen boeken vraagt daarnaast het recht
*Facturen opmaken*; dat heeft standaard enkel de beheerder.

## Wat er te factureren is

Het scherm toont twee lijsten. Links staan per klant de werkorders met de status **Te factureren**: werk met een uitvoeringsdatum dat
nog niet op een factuur staat. Werk met het vinkje **Contant betaald, niet factureren** staat er niet in. Werk met een betaalwijze (ook
*Contant*) wél. Rechts staan de werkorders van de klant die u links aanklikt.

| Kolom | Wat erin staat |
|---|---|
| Klant | Voor wie. Dubbelklik om de klantfiche te openen. |
| Aantal | Hoeveel werkorders er voor die klant te factureren zijn. |
| Netto totaal | Hun bedrag zonder btw. |

Met de kolomkiezer toont u ook het **Klantnr** en de **Oudste uitvoering**: het werk dat het langst wacht.

### De werkorders van een klant

Klik links op een klant, of ga met de pijltjestoetsen door de lijst. Rechts ziet u meteen zijn werkorders met het nummer, de
uitvoeringsdatum, de omschrijving, de [betaalwijze](beheer/betaalwijzen.md), de btw-code en het bedrag. Elke betaalwijze wordt
een eigen factuur; staat er *ter plaatse* bij, dan boekt CleanOps die factuur meteen als betaald. Een streep betekent dat de werkorder
geen betaalwijze heeft. Met de keuzelijst **Alle betaalwijzen** boven de lijst toont u enkel de werkorders met één betaalwijze, of
**Zonder betaalwijze**. Die keuze blijft staan als u links een andere klant aanklikt; het venster Factureren toont altijd alle
werkorders van de klant. Onder de omschrijving staan dezelfde signalen als in het venster
Factureren, bijvoorbeeld **attest ontbreekt** of **geen bedrag**. Met de kolomkiezer toont u ook het **aantal** en de **eenheidsprijs**.

Betaalde de klant op het werk met een [betaal-QR](beheer/betaalwijzen.md#betalen-met-een-qr-op-het-werk), dan staat er
**betaald met betaal-QR**. Veranderde het bedrag van de werkorder daarna, dan staat er in het rood bijvoorbeeld
**betaal-QR: € 100,00 gescand, factuur € 90,75**. Kijk dat na vóór u boekt: de klant betaalde het gescande bedrag.

Betaalde de klant **ter plaatse** een ander bedrag dan de factuur wordt, dan staat er in het rood bijvoorbeeld
**ontvangen € 100,00, factuur € 145,20**. Zie [Minder of meer ontvangen](#minder-of-meer-ontvangen).

Klik op het nummer, of dubbelklik op de rij, om de werkorder te openen en aan te vullen. Met **← Facturatie** komt u terug bij dezelfde
klant en dezelfde datum, met de nieuwe gegevens. Zonder toegang tot de werkorders ziet u het nummer als gewone tekst.

### Alle klanten tegelijk

Zet de schakelaar **Alle klanten** boven de rechterlijst aan om de te factureren werkorders van alle klanten onder elkaar te zien,
met een kolom **Klant**. Kies daarnaast een betaalwijze, bijvoorbeeld die voor contant ter plaatse, en u ziet in één keer alle contante
betalingen. Naast het aantal staat dan het totaalbedrag van wat de lijst toont: zo telt u het ontvangen geld na.

Factureren blijft per klant, met **Factureren…** in de linkerlijst. Klik links op een klant en de rechterlijst toont weer enkel zijn
werkorders, met **Alle betaalwijzen**. Opent u vanuit de lijst een werkorder, dan brengt **← Facturatie** u terug in dezelfde stand.

### Werkorders verwijderen

Vink in de rechterlijst de werkorders aan die niet gefactureerd worden, bijvoorbeeld contant betaald werk zonder bedrag, en klik op
**Verwijderen**. Ze gaan naar de [prullenbak](beheer/prullenbak.md), van waaruit u ze kunt herstellen; dat werkt zoals **Verwijderen**
op de werkorderfiche en in de app. Een werkorder die de klant tekende of die al gefactureerd is, blijft staan: de vraag zegt vooraf
welke. U hebt het recht *Werkorders bewerken* nodig.

### Factureren tot en met

Bovenaan staat de datum **Factureren tot en met**, standaard vandaag. Ze doet drie dingen:

- ze wordt de **factuurdatum**;
- ze bepaalt het **boekjaar**;
- werk dat **later** uitgevoerd is, gaat niet mee.

Een datum meer dan 50 dagen vooruit wordt geweigerd. Meer dan 51 dagen terug mag, maar CleanOps waarschuwt.

### Uw eigen gegevens ontbreken

Op elke factuur horen uw naam, adres en btw-nummer. Ontbreekt er een van op de [bedrijfsfiche](beheer/bedrijfsfiche.md), dan staat
er bovenaan in het rood **U kunt nog geen factuur boeken.**, met wat er ontbreekt.

1. Klik op **Bedrijfsfiche openen ↗**. De fiche opent in een nieuw tabblad.
2. Vul de gegevens in en klik op **Bewaren**.
3. Klik in de facturatie op **Opnieuw nakijken**. Het rode blok verdwijnt en u kunt boeken.

De link staat er enkel als u de bedrijfsfiche mag wijzigen; vraag het anders aan uw beheerder. Is uw bedrijf in Nederland gevestigd,
dan is ook het KvK-nummer nodig. Een creditnota kunt u altijd boeken.

Een **oranje** blok houdt niets tegen. Het zegt dat er geen IBAN op de bedrijfsfiche staat, waardoor de klant op de factuur niet ziet waar
hij moet betalen, of dat er geen e-mailadres op staat. Hetzelfde blok staat op [Nieuwe factuur](facturen.md#een-nieuwe-factuur) en in
het venster **Voorschotfactuur**.

## Een factuur boeken

Klik bij de klant op **Factureren…**. Het venster toont zijn te factureren werkorders, allemaal aangevinkt.

![Het venster Factureren met de werkorders van een klant, de knoppen Alles en Niets, en Factuur boeken](images/factureren-venster.png "Factureren")

- Vink uit wat (nog) niet op de factuur mag; met **Alles** en **Niets** kiest u in één keer. Wat u uitvinkt, blijft te factureren.
- Onder de omschrijving staat in het rood wat ontbreekt: **attest ontbreekt**, **geen bedrag**, **geen btw-code**. Een werkorder
  zonder bedrag of btw-code kan niet geboekt worden.
- **nog geen prijs** staat er in het rood als een werkorder een tarief of een aantal heeft, maar een bedrag van € 0,00. Klik op het
  nummer en vul de prijs in. Boekt u toch, dan noemt CleanOps die werkorders eerst: ze komen dan voor € 0,00 op de factuur. Klik enkel
  op **Ja, het is gratis** als dat klopt.
- Klik op **attest ontbreekt**, of op het groene **attest** als er al een is, om de [attesten](attesten.md) van die werkorder in
  een nieuw tabblad te openen. Uw keuze in het venster blijft staan.
- Het **cameraverslag** staat er in het groen als er een aan de werkorder hangt, en in het rood als **cameraverslag ontbreekt —
  maken** wanneer de werkorder er een vraagt en er geen heeft. Een klik opent het verslag, of een nieuw verslag voor die
  werkorder, in een nieuw tabblad (zie [Cameraverslagen](cameraverslagen.md#in-de-facturatie)). Factureren kan ook zonder.
- **getekend** staat er in het groen als de klant de leveringsbon in de [mobiele app](app/laten-tekenen.md)
  aftekende. Een klik opent de getekende bon in een nieuw tabblad: zo factureert u wat de klant aftekende.
- **notitie** of **2 notities** staat er in het oranje als er bij de werkorder iets genoteerd werd, bijvoorbeeld door de medewerker
  in de [mobiele app](app/werkorder.md#notities). Wijs het aan om de notities te lezen; een klik opent ze op de werkorder, in een
  nieuw tabblad.
- **contract** opent het contract in een nieuw tabblad.
- Klik op het nummer om de werkorder in een nieuw tabblad te openen en recht te zetten.
- Per werkorder ziet u ook de **btw-code**, het **aantal** en de **eenheidsprijs** (leeg als ze 0 zijn). Let op 6 %: dan hoort er
  een attest bij.

Klik op **Factuur boeken** en bevestig. De factuur krijgt het volgende nummer. Zolang ze niet verstuurd of betaald is, kunt u ze nog
[heropenen](facturen.md#heropenen); daarna zet u ze enkel nog recht met een creditnota. De
factuur opent meteen met het afdrukvoorbeeld (zie [Facturen](facturen.md#afdrukken)). Met **← Facturatie** bovenaan de factuur gaat u
verder met de volgende klant: de datum, de betaalwijze en uw zoekterm staan er nog. Is er geen enkele werkorder aangevinkt, dan
zegt het venster dat bovenaan en wordt er niets geboekt.

Veranderde een aangevinkte werkorder sinds u het venster opende, bijvoorbeeld omdat een collega het bedrag aanpaste, dan boekt
CleanOps **niets**. Bovenaan staat welke werkorder het is en wat er veranderde, en de lijst toont de nieuwe gegevens. Uw vinkjes
blijven staan. Kijk uw keuze na en boek opnieuw.

### Wat er bij het boeken gebeurt

- Elke werkorder wordt een lijn, met het tarief, het aantal en de prijs van de werkorder. Heeft ze [bijkomende lijnen](werkorders.md#bijkomende-lijnen), dan wordt elk daarvan een eigen lijn eronder. Een eerste lijn zonder bedrag komt er dan niet bij.
- De **btw** wordt per btw-code opgeteld.
- De **vervaldag** volgt uit de betalingstermijn van de klant. Een creditnota vervalt op haar eigen datum.
- De factuur krijgt een **gestructureerde mededeling** en een openstaande post.
- Draagt een lijn **6 % btw**, dan komt de attestzin op de factuur, in de taal van de klant. Is er in die taal geen
  attestzin, dan wordt er niet geboekt (zie [Factuurteksten](beheer/factuurteksten.md)). Bij **0 %** komt de
  verleggingsvermelding op de afdruk.
- De werkorders gaan op **Gefactureerd**, met het factuurnummer erbij.

### Per betaalwijze een factuur

Dragen de aangevinkte werkorders verschillende [betaalwijzen](beheer/betaalwijzen.md), dan maakt CleanOps **per betaalwijze een
factuur**. Het venster toont de betaalwijze per werkorder en zegt vooraf hoeveel facturen het worden; de knop heet dan
**Facturen boeken**. Na het boeken ziet u de nummers in een melding.

- De factuur vermeldt haar betaalwijze.
- Is de betaalwijze **ter plaatse betaald**, dan boekt CleanOps meteen de betaling op het dagboek van die betaalwijze. De factuur
  staat betaald, vraagt geen overschrijving en komt niet in de rappels. Op de afdruk en de e-factuur staat **Betaald via …**. Noteerde
  de medewerker een ander bedrag, zie dan [Minder of meer ontvangen](#minder-of-meer-ontvangen).
- Heeft een betaalwijze ter plaatse geen geldig dagboek, dan wordt er **niets** geboekt, ook de andere facturen niet.
- Met een voorschot kan er maar één betaalwijze zijn: de aftrek hoort op één factuur.
- Een werkorder die met een **betaal-QR** betaald werd, krijgt altijd **een eigen factuur**, met de mededeling uit die QR. Het
  venster telt ze mee in het aantal facturen. Bij een bestaande factuur voegen kan niet.

Is het nettototaal negatief, dan wordt het document een **creditnota**. Het venster zegt dat vooraf: de zin onder de lijst
spreekt van de creditnota en de knop heet **Creditnota boeken**. Staan er werkorders met een positief én een negatief bedrag
aangevinkt, dan meldt het venster dat ze op één document verrekend worden; wilt u een aparte creditnota, vink dan de negatieve uit
en boek ze daarna apart.

### Minder of meer ontvangen

De medewerker noteert op de werkorder wat de klant ter plaatse betaalde (**Bedrag uit het veld**). Wijkt dat meer dan 2 cent af van de
factuur, dan staan beide bedragen in het rood bij de werkorder.

**Minder ontvangen.** Het venster Factureren vraagt wat u wilt boeken:

- **Het ontvangen bedrag** (staat klaar): de rest blijft open in [Openstaande posten](openstaande-posten.md) en volgt de herinneringen.
  Op de factuur staat bijvoorbeeld *Ontvangen via Contant: € 100,00*, en ze vraagt enkel de rest.
- **Het volledige bedrag**: de factuur staat helemaal betaald. Kies dit als het genoteerde bedrag niet klopt en de klant wel alles
  betaalde.

**Meer ontvangen.** De factuur staat betaald voor haar eigen bedrag. Na het boeken zegt CleanOps hoeveel er te veel ontvangen is, zodat u
het kunt nakijken.

## Voorschotten

Een voorschotfactuur maakt u op de [klantfiche](klanten.md#de-knoppen-onderaan) met **Voorschotfactuur**: vul het **Netto bedrag**
en de **Btw-code** in en klik op **Aanmaken**. Ontbreekt een van de twee, dan zegt het venster welke. Factureert u daarna het
werk van die klant, dan toont het keuzevenster het openstaande voorschot met een vinkje **… aftrekken**. Staat het aan, dan trekt
CleanOps het voorschot af en wordt de factuur een **saldofactuur**. Het vinkje staat vanzelf aan als het gekozen werk het voorschot
dekt, en uit bij een kleiner werk. Zet u het toch aan terwijl het voorschot groter is, dan zegt het venster dat de saldofactuur een
creditnota wordt en het voorschot opgebruikt is. Ook de bevestiging noemt de aftrek.

Werd een gekozen werkorder **ter plaatse betaald** (een betaalwijze zoals Cash of Payconiq), dan staat het vinkje uit en grijs.
De klant betaalde dat werk al, dus de factuur blijft gewoon, zonder aftrek. Het voorschot blijft open
voor een volgende factuur. Vinkt u die werkorder uit, dan kan u het voorschot weer aftrekken van de rest.

### Een voorschot op een offerte

Op een **aanvaarde** offerte maakt u een voorschot met **Voorschotfactuur** — zie [Offertes](offertes.md#de-andere-knoppen). Vul
een **percentage** of een **bedrag** zonder btw in; het venster toont meteen hoe CleanOps het verdeelt over de btw-tarieven van de
offerte. Zo klopt de btw: heeft de offerte lijnen aan 21 % en aan 6 %, dan krijgt het voorschot een lijn per tarief, in dezelfde
verhouding. Per offerte staat er hoogstens één voorschot open.

Welk voorschot het keuzevenster voorstelt:

- Komt het gekozen werk uit een offerte met een open voorschot, dan **dat** voorschot.
- Anders een voorschot dat u op de klantfiche maakte, zonder offerte.
- Een voorschot van een **andere** offerte stelt CleanOps nooit voor.

De aftrek op de saldofactuur gebeurt per btw-tarief, zoals het voorschot betaald werd.

## Veelgestelde vragen

**Een werkorder staat niet in de lijst.**
Ze heeft niet de status Te factureren, ze draagt het vinkje Contant betaald, niet factureren, of ze werd ná de datum Factureren tot en met uitgevoerd.

**De boeking wordt geweigerd.**
CleanOps zegt waarom: een werkorder zonder bedrag of btw-code, een onbekende betalingstermijn op de klantfiche,
[ontbrekende gegevens van uw eigen bedrijf](#uw-eigen-gegevens-ontbreken), of een werkorder die intussen al op een factuur staat. Zet het
recht en boek opnieuw.

**Ik zie de knop Factureren… niet.**
Daarvoor is het recht *Facturen opmaken* nodig. Vraag het aan uw beheerder.

## Zie ook

- [Facturen](facturen.md)
- [Werkorders](werkorders.md)
- [Klanten](klanten.md)

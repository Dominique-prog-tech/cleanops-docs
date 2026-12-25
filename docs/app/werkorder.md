---
description: "De werkorder in de mobiele app van CleanOps: de teller, de tekst voor op de factuur, notities, foto's en de betaling ter plaatse."
---

# De werkorder

Op de werkorder registreert de medewerker zijn tijd, vult hij de tekst voor op de factuur in, noteert hij wat het kantoor moet weten, neemt hij foto's en noteert
hij een betaling ter plaatse. Hoe hij de werkorder opent, leest u in [De planning](planning.md).

Vulde het kantoor een **geschatte hoeveelheid** in, dan staat die vanaf versie 1.4.21 bij de opdracht, bijvoorbeeld *12 m³*. Het is een
schatting voor de tank: ze komt niet op de factuur.

## De teller

Onder **Mijn teller** registreert de medewerker zijn tijd op deze werkorder:

- **Verplaatsing** of **Start werken** start de teller.
- **Pauze** en **Hervatten** onderbreken hem.
- **Overschakelen naar werken** of **Overschakelen naar verplaatsing** wisselt de soort zonder te stoppen.
- **Stop** stopt de teller.

![Mijn teller op werkorder 900137 van Tuincentrum De Linde: de teller op 0:44 met Pauze en Stop, en daaronder Tijd met de regel van Tom Verbeke](../images/app-teller.png "De teller"){ width="560" }

Naast de tijd staat vanaf versie 1.4.23 ook sinds wanneer de teller loopt.

Er loopt hoogstens één teller tegelijk. Start de medewerker een teller op een andere werkorder, dan stopt de vorige.
Vergat hij te starten of te stoppen, dan geeft hij met **Tijd toevoegen** of **Tijd rechtzetten** de tijd met de hand
in. Op kantoor ziet u alles op het tabblad [Tijd](../werkorders.md#tijd) van de werkorder.

### Een vergeten teller

Vanaf versie 1.4.23. Loopt een teller sinds een vorige dag en al minstens 10 uur, dan staat er **Teller vergeten te stoppen?** De
medewerker tikt op **Uur invullen** en kiest tot hoe laat hij werkte. De teller stopt dan op dat uur, en niet op het moment van de tik.
Werkt hij echt nog, dan kiest hij **Ik werk nog**.

De app vraagt het ook wanneer hij stopt, wisselt van soort, pauzeert of de uren nakijkt. Zo komen er geen uren van de nacht op de werkorder.

## Tekst voor op de factuur

!!! note "Aan of uit"
    Het kantoor kan deze kaart voor het hele bedrijf uitzetten onder [Functies](../beheer/functies.md#in-de-app). Wat al ingegeven is, blijft zichtbaar.

Vanaf versie 1.4.13. Onder **Tekst voor op de factuur** staat de tekst die op de factuur komt. De klant leest hem bij het
[aftekenen](laten-tekenen.md). De medewerker tikt op **Invullen**, of op **Wijzigen** als er al een tekst staat, typt de
tekst (hoogstens 2000 tekens) en tikt op **Bewaren**. Met **Tekst invoegen** zet hij er een standaardtekst achter. Die
teksten maakt het kantoor aan onder [Factuurteksten](../beheer/factuurteksten.md), in de taal van de klant; daarna past
hij de tekst vrij aan.

Op kantoor is dit de **Factuuropmerking** van de werkorder. Zonder bereik onthoudt de app de tekst en verstuurt hij hem
zodra er weer verbinding is; tot dan kan de klant nog niet tekenen, zodat hij tekent voor de tekst die echt op de factuur
komt. Heeft de klant getekend, dan wijzigt de medewerker de tekst niet meer. Het kantoor kan dat nog, tot de werkorder
gefactureerd is.

## Notities

Onder **Notities voor intern gebruik** (tot versie 1.4.12: **Notities**) schrijft de medewerker op wat het kantoor of een
collega moet weten: "deksel zat vast, koevoet meenemen". Hij tikt op **Notitie toevoegen**, typt zijn tekst (hoogstens
2000 tekens) en tikt op **Bewaren**. Elke notitie staat er met de naam van wie ze schreef en het moment. Een notitie van
het kantoor staat er met **Kantoor**. Notities komen nooit bij de klant: niet op de leveringsbon en niet op de factuur.

Op kantoor ziet u ze op het tabblad [Notities](../werkorders.md#notities) van de werkorder, met **door** en de naam van
de medewerker.

![De werkorder met onder Notities een notitie van Tom Verbeke en onder Foto's een foto, elk met hun knop om toe te voegen](../images/app-notities-fotos.png "Notities en foto's"){ width="560" }

## Foto's

Onder **Foto's** voegt de medewerker foto's toe bij de werkorder: een verstopte afvoer vóór en na, een beschadigd
deksel. Hij tikt op **Foto toevoegen** en kiest **Foto nemen** of **Uit de galerij**. De eerste keer dat hij een foto
neemt, vraagt het toestel toegang tot de camera. Uit de galerij ziet de app enkel de foto die hij kiest.

![Het keuzevenster onder Foto's met Foto nemen en Uit de galerij](../images/app-foto-kiezen.png "Een foto toevoegen"){ width="560" }

- De app verkleint de foto vóór ze vertrekt. Zo gaat ze ook over een trage verbinding snel.
- De locatie die een toestel in een foto bewaart, wordt gewist vóór de foto bewaard wordt.
- Een tik op een foto toont ze groot, met wie ze nam en wanneer.

Op kantoor staan de foto's bij de werkorder onder [**Journaal**](../werkorders.md#journaal) › **Bijlagen**.

Zonder netwerk, bijvoorbeeld in een kelder, staat de foto meteen in de app met **Nog niet verstuurd** eronder. Ze
vertrekt vanzelf zodra er weer bereik is (zie [Zonder bereik](aan-de-slag.md#zonder-bereik)). Zolang ze wacht, kan de
medewerker ze nog verwijderen: dan vertrekt ze nooit.

## Notities en foto's verwijderen

Met het vuilbakje verwijdert de medewerker zijn eigen notities en foto's, zolang de werkorder niet afgerond is. Wat een
collega of het kantoor toevoegde, kan hij niet verwijderen. Op kantoor verwijdert wie werkorders mag bewerken elke
notitie, op het tabblad Notities; een foto verwijdert u onder Journaal › Bijlagen.

## Attesten

Op een werkorder met **Met attest** staat de kaart **Attesten**. Met **Attest toevoegen** vult de medewerker de
ophaling in: de **datum** (standaard vandaag), het **product** (zoeken op naam of EURAL-code), de **hoeveelheid** en de
**eenheid**. De hoeveelheid typt hij zonder punt bij duizend: *1250* of *2,5*. Bij *1.250* vraagt de app het opnieuw. **Herkomst** en **werfopmerking** zijn niet verplicht.

**Verwerking** en **verwerkingsbedrijf** mag hij kiezen als hij ze kent; anders vult het kantoor ze aan op het
[attest](../attesten.md). Het kantoor mailt het attest naar de klant, zoals vandaag.

Zijn eigen attesten wijzigt de medewerker met een tik, of verwijdert hij met het vuilbakje, tot de werkorder afgerond
is. Een attest van het kantoor kan hij enkel bekijken. Staat de functie Attesten uit voor uw bedrijf, dan is de kaart
er niet.

Ook zonder bereik kan hij een attest invullen: de lijsten van producten en eenheden staan op het toestel. Het attest
vertrekt zodra er weer bereik is (zie [Zonder bereik](aan-de-slag.md#zonder-bereik)).

## Cameraverslag

Op een werkorder met **Cameraverslag vereist** staat de kaart **Cameraverslag**. Met **Verslag maken** schrijft de
medewerker wat hij vaststelde (bijvoorbeeld *wortelingroei op 8 m, put 2 verzakt*). Het verslag krijgt de datum van
vandaag en hemzelf als medewerker, en komt bij het uitvoeringsadres, zoals een
[cameraverslag](../cameraverslagen.md) op kantoor. Het is meteen aan de werkorder gekoppeld.

Onder **Foto's bij het verslag** voegt hij foto's toe, met de camera of uit de galerij. Filmpjes kunnen niet vanuit de
app; die blijven op kantoor. Met **Tekst aanvullen** werkt hij de tekst bij. Zijn eigen foto's verwijdert hij met het
vuilbakje. Dat alles kan tot de werkorder afgerond is. Het kantoor mailt het verslag naar de klant, zoals vandaag.

Een verslag van het kantoor of van een collega kan hij enkel bekijken. Kan er hier geen verslag gemaakt worden, dan
zegt de kaart waarom, bijvoorbeeld omdat de werkorder nog geen uitvoeringsadres heeft. Staat de functie
Cameraverslagen uit voor uw bedrijf, dan is de kaart er niet.

Ook zonder bereik kan hij het verslag maken en foto's toevoegen. Ze vertrekken in de juiste volgorde zodra er weer
bereik is: eerst het verslag, dan de foto's (zie [Zonder bereik](aan-de-slag.md#zonder-bereik)).

## Meerwerk

!!! note "Aan of uit"
    Het kantoor kan deze kaart voor het hele bedrijf uitzetten onder [Functies](../beheer/functies.md#in-de-app). Wat al ingegeven is, blijft zichtbaar.

Ziet de medewerker werk dat niet in de opdracht staat, dan stelt hij het voor met **Voorstellen** op de kaart **Meerwerk**.
Per lijn vult hij in **wat** er moet gebeuren en **hoeveel**, met een **eenheid** als die past. Met **Lijn toevoegen**
komt er een lijn bij. Prijzen vult hij niet in: het kantoor prijst en stuurt de [offerte](../offertes.md#meerwerk-uit-de-app)
naar de klant.

Na het voorstellen staat het voorstel op de kaart. Met **Foto toevoegen** zet hij er foto's bij, met de camera of uit de
galerij, zolang het kantoor het niet verstuurd heeft. Wijzigen of intrekken gaat via het kantoor.

Op de kaart ziet hij ook de voorstellen van een collega op dezelfde werkorder, en hoe ver elk voorstel staat: **Ingediend,
het kantoor prijst**, **Naar de klant**, **Aanvaard** of **Niet aanvaard**. Voorstellen kan tot de werkorder afgerond is.
Staat de functie Offertes uit voor uw bedrijf, dan is de kaart er niet.

Ook zonder bereik kan hij meerwerk voorstellen en er foto's bij zetten. Ze vertrekken in de juiste volgorde zodra er weer
bereik is: eerst het voorstel, dan de foto's (zie [Zonder bereik](aan-de-slag.md#zonder-bereik)).

!!! tip "Meteen uitvoeren en afrekenen?"
    Gaat de klant ter plaatse akkoord met werk dat al een tarief heeft, dan hoeft er geen offerte aan te pas te komen. De
    medewerker zet het met [Materiaal toevoegen](#materiaal-toevoegen) op de werkorder. Prijs en btw tellen meteen mee in het
    totaal en in de [betaling ter plaatse](#de-betaling-ter-plaatse).

## Materiaal en uren

!!! note "Aan of uit"
    Het kantoor kan deze kaart voor het hele bedrijf uitzetten onder [Functies](../beheer/functies.md#in-de-app). Wat al ingegeven is, blijft zichtbaar.

Vanaf versie 1.4.0 van de app. Op de kaart **Materiaal en uren** staan de bijkomende lijnen van de werkorder: wat het kantoor
toevoegde, het materiaal uit de app, en de uren en het starttarief. Onder elke lijn staat waar ze vandaan komt, en of de
medewerker het aantal aanpaste. Onderaan staat het totaal van de werkorder inclusief btw.

![De kaart Materiaal en uren op werkorder 900157 met de lijnen Starttarief, Werkuur 0,75 UUR, Verplaatsing per uur 0,5 UUR en container 2 ST. met het vuilnisbakje, het totaal van 293,43 incl. btw, en daaronder Betaling ter plaatse met het bedrag 293,43 al ingevuld](../images/app-lijnen.png "Materiaal en uren"){ width="560" }

### Materiaal toevoegen

Met **Materiaal toevoegen** kiest de medewerker een tarief en vult hij het **Aantal** in. Met **Zoek een tarief** vindt hij het
snel terug. Dat kan een product zijn, maar ook een dienst. Bij elk tarief staan de prijs per eenheid zonder btw en de btw. **Bewaren** zet de lijn op de werkorder.

![Het scherm Materiaal toevoegen met het Aantal 2, Zoek een tarief, en de lijst met tarieven met hun prijs en btw, waarin container aangeduid is](../images/app-materiaal.png "Materiaal toevoegen"){ width="560" }

- Prijs en btw komen uit het [tarief](../beheer/tarieven.md). De prijs wijzigt de medewerker niet; dat doet kantoor op de werkorderfiche.
- Uw bedrijf beslist of de medewerker ook de btw mag kiezen. Dat staat standaard uit; u zet het aan op de
  [Bedrijfsfiche](../beheer/bedrijfsfiche.md#btw). Staat het uit, dan geldt de btw van het tarief en wijzigt enkel kantoor ze.
- Staat het aan en past de btw van het tarief niet, dan kiest de medewerker onder het gekozen tarief een andere bij
  **Btw voor dit materiaal** (vanaf versie 1.4.22 van de app). De keuzes zijn uw actieve [btw-codes](../beheer/btw-codes.md). Verschilt de btw van die van de
  werkorder, dan zegt de app dat. Daarna staat de gekozen btw bij de lijn.
- De keuze geldt enkel voor die ene lijn. De btw van de werkorder zelf, van de uren en van het starttarief wijzigt kantoor.
- Bij een tarief zonder prijs staat *prijs vult het kantoor in*: kantoor vult de prijs in vóór de facturatie.
- Zijn eigen materiaal haalt hij weg met het vuilnisbakje. Een lijn van het kantoor, de uren en het starttarief haalt hij niet weg.
- Ook zonder bereik kan hij materiaal toevoegen. De lijn staat er meteen, met *Nog niet verstuurd*, en vertrekt zodra er weer
  bereik is (zie [Zonder bereik](aan-de-slag.md#zonder-bereik)). Het totaal verschijnt pas daarna.

### Uren en starttarief

Vóór de medewerker de klant laat tekenen of de werkorder afrondt, toont de app **Uren nakijken**: de lijnen die CleanOps
voorstelt uit de geregistreerde tijd van de hele ploeg en de [collega's](../werkorders.md#collegas), met de tarieven van de [bedrijfsfiche](../beheer/bedrijfsfiche.md#uren-en-starttarief-in-de-app).
Bovenaan staat de gemeten tijd, en bij elke lijn hoeveel tijd er aangerekend wordt.

![Het scherm Uren nakijken met Gemeten: werken 1:10, verplaatsing 0:20, en de lijnen Starttarief met aantal 1, Werkuur met aantal 0,75 (aangerekend 0:45) en Verplaatsing per uur met aantal 0,5 (aangerekend 0:30), en rechtsboven Bevestigen](../images/app-urenvoorstel.png "Uren nakijken"){ width="560" }

Klopt een aantal niet, dan past hij het aan; onder het veld staat dan wat het voorstel was. Met **Bevestigen** komen de lijnen
op de werkorder, en daarna volgt het tekenen of het afronden. Met het kruisje gaat hij terug, zonder af te ronden.

- Tikt hij later nog eens op tekenen of afronden, dan vervangt CleanOps de lijnen van de uren: ze komen er geen tweede keer bij.
  In het veld staat dan het voorstel van nu, met de tijd die er intussen bijkwam. Een aantal dat hij vorige keer zelf aanpaste,
  staat eronder als **Vorige keer** (vanaf versie 1.4.11 van de app; een oudere versie zet dat aantal opnieuw in het veld).
- Zonder bereik kan de app het voorstel niet tonen. Rondt hij dan af, dan rekent CleanOps de uren en het starttarief zodra het de
  werkorder ontvangt, zonder aanpassing. Tot dan staat dat op de kaart. Vanaf versie 1.4.23 telt een teller die nog loopt tot het moment
  waarop hij afrondde, en niet tot er weer bereik is.
- Paste hij de uren eerder zelf aan en is er nu geen bereik, dan vraagt de app vanaf versie 1.4.23 wat er moet gebeuren: **Zo laten** of
  **Opnieuw rekenen**. Opnieuw rekenen past als er sindsdien tijd bijkwam.
- Heeft iemand op deze werkorder een registratie van meer dan 16 uur, dan staat dat vanaf versie 1.4.23 in het oranje bovenaan. Dat is
  bijna altijd een vergeten teller: zet die tijd eerst recht.
- Staat er op de bedrijfsfiche geen tarief voor de uren en geen starttarief, dan komt dit scherm niet.

## De betaling ter plaatse

Betaalt de klant ter plaatse, dan noteert de medewerker onder **Betaling ter plaatse** het **Bedrag (incl. btw)** en de
**Betaalwijze**, en tikt hij op **Betaling bewaren**. Het bedrag en de betaalwijze staan meteen op de werkorder in
CleanOps.

Vanaf versie 1.4.2 van de app staat dit luik er niet bij een klant die op termijn betaalt en dus een factuur krijgt. Dat is zo
als de klantfiche een betaaltermijn met dagen heeft, zoals 14 of 30 dagen, of als op de werkorder de betaalwijze **Achteraf**
staat. Betaalt zo'n klant toch ter plaatse, dan zet kantoor op de werkorder een betaalwijze zoals contant of Payconiq, en het
luik verschijnt. Staat er al een bedrag, dan blijft het luik altijd staan.

Staat er materiaal, uren of een starttarief uit de app op de werkorder, dan staat het bedrag al ingevuld met het totaal
inclusief btw. Komt er een lijn bij, dan volgt het bedrag. Typt de medewerker zelf een ander bedrag, dan blijft dat staan.

Vanaf versie 1.4.23 volgt het bedrag ook de uren die hij pas op het einde bevestigt. Bij **Afronden zonder handtekening** toont de app
daarna het **Totaal met de uren** en het bedrag dat meegaat. Klopt dat niet, dan tikt hij op **Annuleren** en past hij het aan.

Vulde een collega de betaling intussen in, dan overschrijft de app ze niet meer. Ze zegt wat er nu staat en wat hij zelf had, en vraagt om
na te kijken wat klopt.

![Betaling ter plaatse met een bedrag van 145,20 en de betaalwijze Payconiq, de knop Betaling bewaren, en daaronder Laat de klant aftekenen en Afronden zonder handtekening](../images/app-betaling.png "Betaling ter plaatse"){ width="560" }

Daaronder staan de knoppen om af te ronden: zie [Laten tekenen](laten-tekenen.md).

### Een bedrag zonder btw

Vanaf versie 1.3.3 van de app. Boven het bedrag staat de btw van de werkorder, bijvoorbeeld *Btw van deze werkorder: 21 %*.
Kent de medewerker het bedrag zonder btw, dan tikt hij op **Excl. btw** en vult hij dat bedrag in. De app rekent de btw erbij en
toont de som eronder, bijvoorbeeld *€ 75,00 + 21 % btw = € 90,75*.

<!-- AFBEELDING: opnieuw maken na de volgende app-versie (CO-113, 20/12/2026): het beeld toont nog "Btw van deze werkorder: 21 % btw", de app zegt nu "21 %". -->
![Betaling ter plaatse op werkorder 900160 met Btw van deze werkorder: 21 % btw, Excl. btw gekozen, het bedrag 75 en eronder € 75,00 + 21 % btw = € 90,75, de betaalwijze Cash en de knop Betaling bewaren](../images/app-betaling-excl.png "Een bedrag zonder btw")

- Bewaard wordt altijd het bedrag **inclusief btw**. Na het bewaren staat het veld weer op **Incl. btw**, met dat bedrag.
- De app rekent met de [btw-codes](../beheer/btw-codes.md) van uw bedrijf, niet met vaste percentages.
- Heeft de werkorder nog geen btw-code, dan kiest de medewerker er een onder **Btw-code**. Die komt bij het bewaren op de
  werkorder. Zonder btw-code kan de app een bedrag zonder btw niet omrekenen: dan vraagt ze eerst de btw-code.
- Een btw-code die de werkorder al heeft, wijzigt de app niet. Dat doet kantoor op de werkorderfiche.
- Staan er lijnen met een andere btw op de werkorder, dan vraagt de app het bedrag enkel inclusief btw (vanaf versie 1.4.22). Eén
  percentage zou dan een verkeerd bedrag geven. Het totaal bij **Materiaal en uren** telt elke lijn met haar eigen btw.

### Betalen met een QR

Vanaf versie 1.3.2 van de app. Kiest de medewerker een betaalwijze die een [betaal-QR](../beheer/betaalwijzen.md#betalen-met-een-qr-op-het-werk)
toont, dan verschijnt de knop **Betaal-QR tonen**. Hij tikt erop en laat de klant de code scannen met zijn bankapp. Het bedrag,
uw rekeningnummer en de mededeling staan er al in; onder de code staan ze ook voluit, voor wie ze liever overtypt.

![De Betaal-QR op een tablet: bovenaan Laat de klant deze code scannen met zijn bankapp, de QR-code, het bedrag € 326,70, daaronder Aan, Rekening en Mededeling voluit, en de knop Sluiten](../images/app-betaal-qr.png "Betalen met een QR"){ width="560" }

- Het bedrag is het totaal van de werkorder **inclusief btw**, zoals kantoor het ingaf. Het veld **Bedrag (incl. btw)** speelt
  hier geen rol.
- Er is geen knop "betaald": of de betaling binnen is, ziet kantoor op de rekening. De medewerker hoeft niets aan te duiden.
- De knop staat er ook na het afronden, want de klant betaalt vaak op het einde.
- Wachten er nog uren of materiaal op verzending, dan toont de app de QR pas als die verstuurd zijn (vanaf versie 1.4.23). Eerst
  bevestigt de medewerker de uren, dan komt de QR: zo klopt het bedrag.
- De QR vraagt bereik: CleanOps onthoudt welke QR de klant te zien kreeg, zodat de factuur dezelfde mededeling krijgt.

Ontbreekt er iets, dan zegt de app wat: bijvoorbeeld *Er is nog geen bedrag om te betalen*, of dat de naam of het IBAN op de
bedrijfsfiche ontbreekt. Is de werkorder al gefactureerd, dan betaalt de klant met de QR op de factuur.

## Veelgestelde vragen

**Waar vind ik de foto's van een medewerker?**
Op de werkorder, onder **Journaal** › **Bijlagen**. Ze heten *Foto* (of *Photo* als de app van de medewerker in het
Frans staat), gevolgd door het nummer van de werkorder en het moment, bijvoorbeeld *Foto 900149 2026-10-25 20.58.30.jpg*.

**Een medewerker kan geen foto nemen.**
Gaf hij de app de eerste keer geen toegang tot de camera, dan zet hij dat aan in de instellingen van zijn toestel, bij
de app CleanOps. Een foto uit de galerij kiezen kan intussen wel.

**Het werk is vandaag gedaan, maar de werkorder staat later gepland.**
Afronden kan pas vanaf de geplande dag; dat staat boven de knoppen. Wie mag plannen, tikt daar op **Naar vandaag verzetten**.
Anders verzet kantoor de werkorder eerst (zie [Een werkorder verzetten](kantoor-werkorders.md#een-werkorder-verzetten)).

**De tijd in de app klopt niet.**
Zet ze recht op het tabblad [Tijd](../werkorders.md#tijd) van de werkorder, of laat de medewerker het zelf doen met
**Tijd rechtzetten**.

## Zie ook

- [Laten tekenen](laten-tekenen.md)
- [Bedrijfsfiche: uren en starttarief in de app](../beheer/bedrijfsfiche.md#uren-en-starttarief-in-de-app)
- [Werkorders](../werkorders.md), met de tabbladen Tijd en Notities

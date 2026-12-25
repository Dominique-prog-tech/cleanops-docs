---
description: "Werkorders in CleanOps: wat er moet gebeuren, bij welke klant, waar, wanneer en door wie — uit een contract of als losse opdracht."
---

# Werkorders

Een werkorder is één opdracht voor uw ploegen: wat er moet gebeuren, bij welke klant, op welk adres, wanneer en door
wie. Werkorders ontstaan uit een [contract](contracten.md), of u maakt ze zelf aan voor een losse opdracht.

![De werkorderlijst van de demo op Openstaand, met werkorders die ingegeven, gepland en te factureren zijn](images/werkorders-lijst.png "Werkorders")

## Het scherm openen

Klik links in het menu, onder **Werk**, op **Werkorders**.

## De lijst

Per werkorder ziet u het nummer, de klant, de datum waarop ze besteld werd, de status, de datums **Gepland** en
**Uitgevoerd**, de gemeente, het **tarief** (wat er gedaan wordt), de medewerker en het bedrag. Een werkorder met
**Groot werk** staat lichtgroen.

Contract, Uit te voeren, Werf, Collega's, Aantal, Eenheid, Eenheidsprijs, Factuur, Factuurdatum, Creditnota en Contant staan standaard verborgen,
zodat de lijst ook op een kleiner scherm past: met de kolomkiezer zet u ze erbij. Is een werkorder gefactureerd, dan zegt
de status dat al; het factuurnummer vindt u ook via **Zoeken**. De kolom **Creditnota** toont het nummer van de creditnota als de
factuur van de werkorder gecrediteerd is.

- **Status** — de lijst opent op **Openstaand**: alles wat ingegeven, gepland of te factureren is. Kies één status, of
  **Alle statussen** om ook de gefactureerde werkorders te zien.
- **Teller** — naast de filters staat hoeveel werkorders de selectie telt. Opent u de lijst vanaf het
  [dashboard](dashboard.md), dan is dat het getal van de tegel.
- **Periode op** en **Periode** — kies eerst op welke datum u filtert (**Besteld**, **Gepland**, **Uitgevoerd** of
  **Gefactureerd**), en dan de periode. Bij **Gepland** kijken de vaste keuzes vooruit, bij de andere terug.
  **Gefactureerd** filtert op de factuurdatum van het werk: zo vindt u alles wat in een bepaalde maand gefactureerd is.
  Werkorders die in uw vorige toepassing zonder factuurdatum staan, vindt u met deze keuze niet.
- **Tarief** — typ een deel van de omschrijving en kies het tarief: de lijst toont dan enkel de werkorders met dat
  tarief. Ook gearchiveerde tarieven staan erin, want oudere werkorders dragen ze nog. Het kruisje wist uw keuze.
- **Planning** — **Nog in te plannen** toont het open werk zonder geplande datum, **Datum zonder medewerker** het open werk met een
  datum waaraan nog niemand hangt, en **Dag voorbij, niet uitgevoerd** het open werk waarvan de geplande dag voorbij is. Hier
  komt u ook terecht vanaf de kaarten op het [dashboard](dashboard.md).
- **Aangemaakt** — kies **Uit de app** voor enkel de werkorders die een medewerker in de [app](app/werkorder-aanmaken.md)
  aanmaakte, bijvoorbeeld om er het tarief op te zetten.
- **Klant** — **Meer… → Werkorders** op de [klantfiche](klanten.md#de-knoppen-onderaan) opent deze lijst met enkel de
  werkorders van die klant, over alle statussen. Bovenaan staat dan **Klant:** met de naam; het kruisje ernaast toont
  weer de werkorders van alle klanten.
- **Zoeken** — de cursor staat meteen in het zoekveld. Er wordt gezocht in het nummer, de klant (op naam of klantnummer), de werf, het adres,
  het telefoonnummer, de medewerker en zijn [collega's](#collegas) (op hun code), het voertuig, de omschrijving, de instructies, de interne opmerking, het
  factuurnummer en het contractnummer. Accenten en spaties maken niet uit: *Liege* vindt ook *Liège*, *0475123456*
  vindt ook *0475 12 34 56*, en *dewaele* vindt ook de klant *De Waele*. Een nummer met *+32*
  ervoor en een straat met huisnummer (*Kerkstraat 12*) werken ook. Vindt u niets, dan zegt CleanOps waar er gezocht is: de lijst
  staat meestal op **Openstaand**, en daar zit een gefactureerde werkorder van vorige maand niet bij. Met **Zoek in alle
  werkorders** zoekt u met één klik overal.
- **Sorteren** — klik op een kolomtitel; nog eens klikken keert de volgorde om.
- **Exporteren** — via de knop rechtsboven krijgt u de lijst zoals ze nu gefilterd is als bestand. Is de selectie te
  groot voor één bestand, dan zegt CleanOps hoeveel regels erin staan; verfijn dan uw filter.
- **Openen** — dubbelklik op een rij. Keert u terug naar de lijst, dan staan uw filters er nog.
- **Journaal** — de strook rechts toont de bijlagen en het logboek van de werkorder die u in de lijst aanklikt.

## Een nieuwe werkorder

Een nieuwe werkorder maakt u op de fiche van de [klant](klanten.md): klik onderaan op **Nieuwe werkorder**. Of begin
in deze lijst: klik rechtsboven op **Nieuwe werkorder**, zoek de klant op naam, telefoon of nummer en klik op de klant. **Annuleren**
brengt u dan terug naar de lijst, met uw filters. Wie met uw tekst begint, staat bovenaan. Zijn er meer klanten dan de lijst toont,
dan zegt CleanOps hoeveel: typ de gemeente of de straat erbij. Blijft er één over, dan kiest **Enter** hem. Staat hij er niet bij,
klik dan op **Staat hij er niet bij? Nieuwe klant:**; na het bewaren gaat u verder met zijn werkorder. Hebt u de klant aan de lijn, dan gaat het sneller
[vanuit de planning](planning.md#een-klant-aan-de-lijn-nieuwe-werkorder): daar maakt u ook meteen een nieuwe klant aan.

![Het scherm Nieuwe werkorder voor Tuincentrum De Linde, met de blokken Waar en wanneer, Werk en Toewijzing en facturatie](images/werkorder-nieuw.png "Nieuwe werkorder")

| Veld | Toelichting |
|---|---|
| Uitvoeringsadres | Het hoofdadres van de klant of een van zijn uitvoeringsadressen. Heeft de klant precies één uitvoeringsadres, dan staat dat al gekozen (ook bij een werkorder uit een offerte). De werkinstructie, het materiaal en de opmerkingen van het adres komen op de werkorder. Staat het adres er nog niet, klik dan op **Nieuw uitvoeringsadres**; met **Adres openen** past u het gekozen adres aan. Na **Bewaren** keert u terug, met dat adres gekozen en alles wat u al invulde. Lopen er op het gekozen adres contracten, dan noemt een melding ze; hoort de opdracht bij een contract, koppel ze dan na het bewaren met **Koppelen…** op de fiche. **Historiek…** toont de vorige werkorders op dat adres; met **Invoegen** komen de instructies, het materiaal en de interne opmerking van de gekozen werkorder achter wat er al staat. |
| Uit te voeren | De dag waarop het werk moet gebeuren. Ligt die dag al achter u, dan vraagt CleanOps bij **Bewaren** eerst *Toch bewaren?* — werk achteraf inboeken mag. Is het een feestdag of een sluitingsdag, dan staat dat eronder. |
| Werf (naam) | Een herkenbare naam voor de plaats, hoogstens 100 tekens. Kiest u een uitvoeringsadres, dan vult CleanOps hier straat en huisnummer in; u kunt die tekst aanpassen. |
| Omschrijving * | Wat er moet gebeuren, hoogstens 150 tekens. Kiest u een tarief terwijl het veld leeg is of nog de tekst van een vorig tarief draagt, dan vult CleanOps de omschrijving van het tarief in; u kunt ze aanpassen. Op de factuur staat bij een tarief de tarieftekst, zonder tarief deze omschrijving. |
| Geschatte hoeveelheid (m³) | Hoeveel afvalwater u verwacht, bijvoorbeeld bij een grote put: zo ziet de planner of er nog plaats is in de tank. Het hoeft niet: vul het enkel in als het afwijkt van wat gewoon is. U ziet het op de [planning](planning.md), op de [werkbon](werkbonnen.md) en in de mobiele app. **Het komt niet op de factuur**: wat u factureert, staat bij **Aantal** in het blok Facturatie van de fiche. |
| Instructies werknemer | Wat de ploeg ter plaatse moet weten. |
| Materiaal, Materiaal-opmerkingen | Vink bij **Materiaal** aan wat de ploeg moet meenemen. Met **Invoegen**, of vanzelf bij **Bewaren**, komt het in **Materiaal-opmerkingen**, waar u het kunt aanvullen. |
| Interne opmerking | Voor uw eigen mensen; deze tekst komt niet op de leveringsbon. Kiest u een uitvoeringsadres, dan staat hier vanzelf de interne opmerking van de vorige werkorder op dat adres, met eronder uit welke werkorder ze komt; had die er geen, dan de opmerking van het adres zelf. U kunt de tekst aanpassen of wissen. Wat u zelf al typte, blijft staan. |
| Medewerker, Btw-code, Tarief | Mag u nu al kiezen, of later op de fiche. Heeft het tarief een [voorkeurmedewerker](beheer/tarieven.md#een-tarief-bewerken-of-aanmaken), dan staat die gekozen zolang u zelf niemand koos. Is de medewerker afwezig op de datum *Uit te voeren* (verlof, ziekte), dan zegt een melding dat; u kunt hem toch kiezen. |
| Voorziene tijd (uur) | Hoelang het werk normaal duurt, in uren: *1,5* is anderhalf uur. Kiest u een tarief, dan komt de tijd van dat tarief hier, ook als die leeg is; u kunt ze aanpassen. |
| Dringend, Nog te bevestigen, Groot werk, Attest vereist | Zie [de vinkjes](#de-vinkjes) hieronder. |

Boven de velden meldt CleanOps wat u moet weten vóór u inboekt:

- de klant is **geblokkeerd** — u kunt gewoon verder;
- de klant of het adres aanvaardt **geen nieuwe opdrachten** — bij **Bewaren** vraagt CleanOps eerst *Toch bewaren?*;
- het adres is op sommige dagen **moeilijk of niet bereikbaar** — ter informatie bij het kiezen van een datum.

Na **Bewaren** opent de fiche van de nieuwe werkorder.

## De werkorderfiche

Bovenaan staan het nummer en de status. Maakte een medewerker de werkorder aan in de [app](app/werkorder-aanmaken.md), dan staat
ernaast **Uit de app** met zijn naam; ga erover met de muis voor de dag. Daaronder een kaart met de feiten rond de werkorder: de klant, het contract
waaruit ze voortkomt, de offerte waaruit ze ontstond, de datum van ingave, de telefoon van de werkorder, het e-mailadres van het
adres — of van de klant, als het adres er geen heeft —, het bedrag met de btw-code, en de factuur. Klik op de klant of het contract om het te openen. Is de klant geblokkeerd, dan
staat er **Klant geblokkeerd** naast de naam; u kunt gewoon verder.

![De werkorderfiche van Tuincentrum De Linde: de kaart bovenaan, de planning met medewerker, Collega's en voertuig, de vinkjes van de planning en het adres](images/werkorder-fiche.png "Werkorderfiche")

### Een losse werkorder aan een contract koppelen

Hoort een werkorder die u zelf aanmaakte toch bij een contract, klik dan naast **Contract: nee** op **Koppelen…** en kies een van
de lopende contracten van de klant (een gepauzeerd contract staat er met *(gepauzeerd)* bij). Loopt er al een open werkorder van
dat contract, dan noemt het venster die, met haar datum: kijk na of het geen dubbel is. **Koppelen** bewaart meteen.

De koppeling is een label. Het tarief, het adres en de instructies van de werkorder blijven zoals ze zijn, en de werkorder telt
niet als een beurt van het contract: de beurten die het contract zelf maakt, komen er gewoon bij. De fiche zegt *(met de hand
gekoppeld)*, en met **Ontkoppelen** haalt u de koppeling weer weg. Een werkorder die uit het contract zelf komt, kunt u niet
ontkoppelen, en een gefactureerde werkorder koppelt u niet meer.

### Planning en uitvoering

Onder de kaart staan drie blokken: **Planning**, **Adres** en **Uit te voeren werk**. Het blok **Facturatie** volgt
onderaan (zie [Facturatie](#facturatie)).

**Planning**

| Veld | Toelichting |
|---|---|
| Status | Volgt uit de datums, u kiest hem niet zelf. Zie [de status](#de-status). |
| Medewerker, Collega's, Voertuig | Wie het werk doet, wie er mee gaat (zie [Collega's](#collegas)) en met welk voertuig. Is de medewerker afwezig op de geplande dag, dan staat er een melding onder zijn naam. Kiest u een medewerker met een vast voertuig, dan komt dat voertuig erop als het vak leeg was of nog het voertuig van de vorige medewerker droeg; een voertuig dat u zelf koos, blijft staan. Koos u op het planbord een [voertuig van de dag](planning.md#het-voertuig-van-de-dag), dan geldt dat in plaats van het vaste. Hetzelfde gebeurt op het planbord en bij de werkorders van een contract. |
| Uit te voeren | Verzet u deze datum, dan schuift **Gepland** mee — zolang de werkorder niet uitgevoerd is. |
| Gepland, Uitgevoerd | De dag waarop het werk gepland staat en de dag waarop het gedaan is. Verzet u **Gepland** naar een dag die al voorbij is, dan vraagt CleanOps bij **Bewaren** eerst *Toch bewaren?*. Valt het werk op een feestdag of een sluitingsdag, dan staat dat onder **Gepland** tot het uitgevoerd is. |
| Tijdsdeel | Eerste werk, Voormiddag, Namiddag, Volledige dag of Anders. Bij **Anders** verschijnt een uurafspraak: *vóór*, *tussen*, *na* of *om* een uur. Enkel bij *tussen* staat er een tweede uur (**Tot**); *om* is een vast uur, bijvoorbeeld *Om 10:00*. Met **2 uur** en **3 uur** maakt u van het ingevulde uur een tijdsslot: van *9:00* wordt het *tussen 9:00 en 11:00*. Het tweede uur moet na het eerste liggen. Kiest u daarna een ander tijdsdeel, dan vervalt het afgesproken uur. Het tijdsdeel bepaalt de [volgorde in de planning](planning.md#de-volgorde-in-een-dag). |
| Start-uur, Eind-uur | Wanneer het werk werkelijk begon en eindigde. Een eind-uur vóór het start-uur wordt geweigerd. |
| Voorziene tijd (uur) | Hoelang het werk normaal duurt, zoals bij een nieuwe werkorder. De weergave [Uren](planning.md#uren) van het planbord rekent ermee; in de andere weergaven ziet u ze als u de kaart aanwijst. |

**Adres**

| Veld | Toelichting |
|---|---|
| Uitvoeringsadres | Kiest u een ander adres, dan komen zijn werkinstructie, materiaal en opmerkingen erbij; wat er al stond, blijft staan. Onder het adres staat zijn telefoonnummer (of dat van de klant, als het adres er geen heeft), en openen **Kaart** en **Route** het adres en de weg ernaartoe in Google Maps. Aanvaardt het adres **geen nieuwe opdrachten**, of is het op sommige dagen **moeilijk of niet bereikbaar**, dan staat dat er ook onder — ter informatie: de werkorder bewaart gewoon. Onder het adres staan op één lijn **Nieuw uitvoeringsadres**, **Adres openen** en **Historiek…**. Met de eerste twee maakt of wijzigt u een adres; na **Bewaren** staat het gekozen — bewaar dan de werkorder. **Historiek…** toont de vorige werkorders op dit adres, de nieuwste eerst; kies er een en klik op **Invoegen** (of dubbelklik): zijn instructies, materiaal en interne opmerking komen achter wat er al staat — wat er al in staat, komt er niet nog eens bij. Bewaar daarna de werkorder. De link **Alle werkorders op dit adres** opent de adresfiche in een nieuw tabblad. |
| Werf (naam) | Zoals bij een nieuwe werkorder. |

**Uit te voeren werk**

| Veld | Toelichting |
|---|---|
| Omschrijving | Zoals bij een nieuwe werkorder. |
| Typering | Een korte typering van het werk, bijvoorbeeld *septische put + vetput*. |
| Geschatte hoeveelheid (m³) | Zoals bij een nieuwe werkorder: enkel voor de planning en de chauffeur, niet op de factuur. |
| Werkzaamheden, Materiaal | Vink aan wat van toepassing is en klik op **Invoegen**: de gekozen regels komen in **Instructies werknemer** of **Materiaal-opmerkingen**, waar u ze nog kunt aanvullen. |
| Instructies werknemer, Materiaal-opmerkingen | Wat de ploeg moet doen en meenemen. Beide komen op de leveringsbon. |
| Interne opmerking | Voor uw eigen mensen. |

Draagt de werkorder de code van een medewerker die niet meer in de lijst staat, dan ziet u die code met *niet meer in
de lijst* erbij. Ze blijft staan tot u iemand anders kiest.

### Collega's

Gaan er meer mensen mee op een klus, dan zet u ze bij **Collega's**, in het blok **Planning**. De **medewerker** blijft wie
het werk leidt: in zijn rij staat de werkorder op het planbord, en op zijn naam telt ze in de
[omzet per medewerker](omzet-per-medewerker-en-voertuig.md). De collega's gaan mee.

1. Klik in **Collega's** en kies een medewerker. Typ een stuk van de naam om te zoeken. U kiest uit de actieve
   medewerkers, behalve de medewerker zelf. Een plaatshouder zoals *Afwachten*, een gepensioneerde of een gearchiveerde medewerker
   staat er niet in, tenzij hij al collega was.
2. Kies er zoveel als nodig. Met het kruisje naast een naam haalt u een collega weer weg.
3. Klik op **Bewaren**.

Is een collega afwezig op de geplande dag (verlof, ziekte), dan staat er een melding onder het vak. U kunt gewoon bewaren.

Zo werkt een collega door in de rest van CleanOps:

| Waar | Wat |
|---|---|
| Planbord | In de rij van de collega staat op die dag een kaart **mee met** en de naam van de medewerker. Zie [Collega's op het bord](planning.md#collegas-op-het-bord). |
| App | De collega ziet de werkorder in zijn [planning van de dag](app/planning.md) en noteert er zijn eigen uren op. Het voorstel van de [uren](app/werkorder.md#uren-en-starttarief) telt de tijd van iedereen samen. |
| Planningslijst en afdruk | Onder de medewerker staat wie er meegaat, en wie op een collega filtert, vindt de werkorder ook. |
| Werkbon | Elke collega staat erop met een label **+** en zijn naam. |
| Verlof | Boekt u verlof voor een collega, dan telt CleanOps ook de werkorders waar hij collega is. |
| Werkorderlijst | Met **Zoeken** op de code van een medewerker vindt u ook de werkorders waar hij collega was. De kolom **Collega's** zet u erbij met de kolomkiezer. |

!!! info "Vroeger: de bijrijder"
    Een werkorder had vroeger één bijrijder. Die staat nu als collega op de werkorder.

### De vinkjes

De vinkjes staan in twee rijen: **Planning** onderaan in het blok **Planning**, en **Uitvoering** in het blok **Uit te voeren werk**.

| Rij | Vinkje | Betekenis |
|---|---|---|
| Planning | Dringend | Zo snel mogelijk inplannen. De werkorder krijgt een rood label op de planning en staat bovenaan bij *Nog in te plannen*. |
| | Teruggaan | De ploeg moet nog eens terug voor deze werkbon. De werkorder krijgt een oranje label op de planning; plan het tweede bezoek in zoals elk open werk. Meestal zet de ploeg het zelf aan in de app ([Nog niet klaar: teruggaan](app/laten-tekenen.md#nog-niet-klaar-teruggaan)). Het gaat vanzelf uit als het werk uitgevoerd is, en op uitgevoerd werk kan u het niet aanvinken. |
| | Klant verwittigd | De klant kent de dag en het uur van de afspraak: **OK** op het planbord, anders **NOK**. Enkel met een geplande datum. Verzet u de dag, het tijdsdeel of het uur zonder dit vinkje aan te raken, dan staat het na **Bewaren** terug uit. Zie [Klant verwittigd](planning.md#klant-verwittigd). |
| | Nog te bevestigen | De werkorder heeft al een plaats, maar de klant moet nog antwoorden. Ze krijgt een oranje label op de planning. Vink het uit zodra de klant antwoordt. Zie [Nog te bevestigen](planning.md#nog-te-bevestigen). |
| | Vaste datum | De werkorder mag niet verplaatst worden. Wint van *Mag vroeger* als beide aangevinkt zijn. Wijzigt u op de fiche de geplande datum, dan herinnert een melding u aan de afgesproken dag. |
| | Mag vroeger | Het werk mag vroeger uitgevoerd worden dan gepland. |
| | Groot werk | Een grote opdracht; het staat als label op de leveringsbon. |
| | Terugbellen, Teruggebeld | De klant wil gebeld worden; vink het tweede aan zodra dat gebeurd is. |
| Uitvoering | Attest vereist, Attest gemaakt | Er hoort een attest bij dit werk. **Attest gemaakt** zet u niet zelf: het staat aan zodra de werkorder een attest heeft (zie [Attesten](#attesten) hieronder). Beide staan als label op de leveringsbon. |
| | RWZI | Rioolwaterzuiveringsinstallatie. |
| | Cameraverslag vereist | Er hoort een cameraverslag bij dit werk. Op de regel **Cameraverslag** eronder kiest u een verslag van het uitvoeringsadres, maakt u er een, of maakt u de koppeling los (zie [Cameraverslagen](cameraverslagen.md#op-de-werkorder)). |

### De status

| Status | Wanneer |
|---|---|
| Ingegeven | Er is nog geen geplande datum. |
| Gepland | Er is een geplande datum én een medewerker. |
| Te factureren | Er is een uitvoeringsdatum. |
| Gefactureerd | De werkorder staat op een factuur, of de klant betaalde contant. |

Wijzigt u een datum, dan toont de fiche meteen welke status de werkorder bij het bewaren krijgt.

### Facturatie

Het blok **Facturatie** onderaan de fiche zegt wat er gefactureerd wordt.

Heeft de werkorder [notities](#notities), bijvoorbeeld van de medewerker in de mobiele app, dan staan ze bovenaan dit blok in
een oranje kader, met wie ze schreef en wanneer: wat er ter plaatse gebeurde, kan de factuur veranderen. Met **Alle notities**
gaat u naar het tabblad, waar u ze bewerkt of er een bijschrijft. Het kader toont de notities zoals ze waren toen u de fiche
opende.

![Het blok Facturatie van een werkorder: bovenaan in het oranje Notities (1) met de notitie van Bart De Smet en Alle notities, daaronder Tarief, Klantreferentie, Aantal, Eenheid, Eenheidsprijs, Bedrag en Btw-code](images/werkorder-facturatie.png "Facturatie")

| Veld | Toelichting |
|---|---|
| Tarief | De lijst toont de tarieven in de taal van de werkorder. Dat is de taal van de klant: wijzigt die, dan volgt een werkorder die nog niet gefactureerd is bij de eerstvolgende bewaring. Bestaat het tarief van de werkorder niet in die taal, dan staat het er toch, in een andere taal, met een melding eronder. Kies een tarief, en CleanOps vult de eenheid, de eenheidsprijs, de btw-code en de factuuropmerking in, en de omschrijving als u daar zelf niets typte. Het aantal blijft staan. Maakt u het tarief leeg, dan blijven die velden staan. Met het potlood ✎ ernaast maakt of kiest u een tarief zonder dit scherm te verlaten ([Tarieven](beheer/tarieven.md#potlood)). |
| Klantreferentie | Het bestelnummer of de referentie van de klant, hoogstens 30 tekens. Komt op de factuur. |
| Aantal, Eenheid, Eenheidsprijs | Wat er gefactureerd wordt. Een correctie boekt u met een negatief aantal. |
| Bedrag | Aantal × eenheidsprijs, door CleanOps gerekend. Met de hand invullen kan enkel als aantal en eenheidsprijs allebei nul zijn, bijvoorbeeld voor een forfait. Staat er een tarief of een aantal en is het bedrag € 0,00, dan zegt de fiche **Nog geen prijs**: bij het factureren vraagt CleanOps of dit werk gratis is. |
| Btw-code | De btw-code van de werkorder. |
| Betaalwijze | Hoe de klant betaalt: Payconiq, cash, achteraf … (zie [Betaalwijzen](beheer/betaalwijzen.md)). De werkorder wordt gefactureerd; is de betaalwijze ter plaatse betaald, dan staat de factuur meteen betaald. |
| Bedrag uit het veld (incl. btw) | Wat de klant ter plaatse betaalde, zoals de chauffeur het noteert. Het wordt **niet** vanzelf gefactureerd: met **Overnemen** zet CleanOps het om naar het aantal × een nieuwe eenheidsprijs (excl. btw, met de btw-code van de werkorder); het aantal blijft staan, zonder aantal wordt het 1. Blijft er door de afronding van de eenheidsprijs een cent verschil, dan zegt de fiche dat. Bewaar daarna. Ook na de facturatie kunt u het bedrag nog verbeteren; overnemen kan dan niet meer. Tekende de klant de leveringsbon, dan ligt het bedrag vast (zie [De leveringsbon](#de-leveringsbon)). Heeft de werkorder [bijkomende lijnen](#bijkomende-lijnen), dan kan overnemen niet. |
| Contant betaald, niet factureren | Uit uw vorige toepassing: de klant betaalde contant en de werkorder gaat **niet** naar de facturatie. Iets anders dan de betaalwijze *Contant* (in een oudere omgeving *Cash*). |
| Factuuropmerking | Een tekst die op de factuur bij deze werkorder komt. |

Bij het bewaren weigert CleanOps twee dingen: een eenheid zonder aantal, en een negatieve eenheidsprijs.

#### Bijkomende lijnen

Moet er meer dan één lijn op de factuur, bijvoorbeeld een verplaatsing of een camera-inspectie naast het gewone werk, dan voegt
u die toe onder **Bijkomende lijnen**, met **+ Lijn toevoegen**. De velden hierboven zijn de eerste lijn; elke bijkomende lijn
komt eronder, met haar nummer.

| Veld | Toelichting |
|---|---|
| Tarief | Kies een tarief, en CleanOps vult de omschrijving, de eenheid, de eenheidsprijs en de btw-code in. Het aantal blijft staan. |
| Omschrijving | Vrije tekst, hoogstens 150 tekens. Ze komt op de factuur; zonder omschrijving komt de tekst van het tarief er. |
| Aantal, Eenheid, E.prijs, Bedrag, Btw-code | Zoals bij de eerste lijn. Het bedrag rekent CleanOps; met de hand enkel als aantal en eenheidsprijs nul zijn. |

Lijnen die uit de [mobiele app](app/werkorder.md#materiaal-en-uren) komen, dragen onder hun omschrijving waar ze vandaan komen:
*materiaal uit de app*, *werkuren uit de app*, *verplaatsing uit de app* of *starttarief uit de app*. Paste de medewerker het
voorgestelde aantal aan, dan staat er ook *aantal aangepast door de medewerker*. U wijzigt die lijnen zoals elke andere.

Met het menu **⋯** rechts verwijdert u een lijn. Staat er nog geen tarief op de lijn en mag u tarieven beheren, dan maakt
**Bewaren als tarief…** er meteen een tarief van: u kiest een code en de rest komt van de lijn. Daarna staat het tarief in elke
keuzelijst.

Onder de lijnen staat het **Totaal zonder btw** van de hele werkorder. Dat bedrag staat ook bovenaan de fiche, in de lijsten, bij
[Facturatie](facturatie.md) en op de werkbon. U bewaart de lijnen met **Bewaren**, samen met de rest van de fiche. Op de factuur
wordt elke lijn een eigen factuurlijn, onder de eerste, met haar eigen btw-code.

Een aantal of een prijs heeft hoogstens **twee cijfers na de komma**. Vult u er meer in, bijvoorbeeld 0,125, dan bewaart CleanOps
niet en zegt het bij welke lijn. Dat geldt ook voor contracten, tarieven, offertes en attesten.

De bijkomende lijnen liggen vast zodra de werkorder gefactureerd is of de klant de leveringsbon tekende. Tekende de klant een bon
zonder prijzen, dan vult u de prijs, het bedrag en de btw-code van een lijn nog wel in. Komen uw werkorders nog
uit uw vorige toepassing, dan kunnen er geen bijkomende lijnen bij.

Ontbreekt er een bedrag of een btw-code, ook op een bijkomende lijn, dan staat er **Nog niet te factureren** met wat er
ontbreekt. U kunt de werkorder gewoon bewaren, maar ze komt pas op een factuur als alles ingevuld is.

**Een eerste lijn zonder bedrag, naast bijkomende lijnen, komt niet op de factuur.** Een werkorder uit de app draagt haar uren en
materiaal als bijkomende lijnen; de eerste lijn blijft dan leeg, en dat is goed zo. Onder het totaal staat dan *De hoofdlijn heeft
geen bedrag: ze komt niet op de factuur, de bijkomende lijnen wel.* Staat er een factuuropmerking, dan komt die onder lijn 2. Moet
de eerste lijn toch op de factuur, vul dan een bedrag in (0 mag ook). Vul daar niet nog eens hetzelfde tarief in als op een
bijkomende lijn: dan staat het twee keer op de factuur.

Is de werkorder gefactureerd, dan liggen deze gegevens vast. Moet er iets aan veranderen, crediteer dan de factuur.
Is de factuur gecrediteerd, dan staat dat onder het factuurnummer op de fiche: *gecrediteerd met creditnota …*, met een link
naar de creditnota.

### De leveringsbon

Met **Leveringsbon** opent de bon die de ploeg meeneemt en de klant ondertekent, in de taal van de klant. Daarop
staan de klant, het uitvoeringsadres met zijn telefoonnummer en e-mailadres (anders die van de klant; een ander
nummer op de werkorder komt erbij), de naam van de uitvoerder, de uren, de omschrijving,
de instructies onder **Opdracht**, het materiaal, het bedrag uit het veld en de betaalwijze (als ze ingevuld zijn) en de
handtekeningen. De datum staat er altijd als dag/maand/jaar.
Met **Afdrukken** drukt u enkel de bon af.

Welke uren er op de bon staan, kiest u op de [Bedrijfsfiche](beheer/bedrijfsfiche.md#leveringsbon): het begin- en einduur
(zo staat het standaard ingesteld), de werkuren die gefactureerd worden, of geen uren. Daar kiest u ook of de
[prijzen](beheer/bedrijfsfiche.md#prijzen-op-de-leveringsbon) op de bon staan: elke lijn met haar btw, en het totaal. Staat er
*Geen prijzen op deze bon* boven de bon, dan zegt die melding welke lijn nog geen prijs of btw-code heeft. De melding komt niet
mee op papier.

![De leveringsbon van werkorder 900118 voor Tuincentrum De Linde, met onderaan de vakken voor de handtekeningen](images/leveringsbon.png "Leveringsbon")

De bon toont wat bewaard is. Hebt u iets gewijzigd, dan staat naast de knop *eerst bewaren* en kunt u hem pas
openen na **Bewaren**.

### Getekend door de klant

De klant kan de leveringsbon aftekenen op het toestel van de medewerker, in de [mobiele app](app/laten-tekenen.md).
Daarmee is de werkorder afgerond. Bovenaan de fiche staat dan de kaart **Getekend door de klant**, met de naam van wie
tekende, het moment, de medewerker die de bon voorlegde en de opmerking van de klant.

![De kaart Getekend door de klant bovenaan de werkorderfiche: wie tekende en wanneer, met Getekende bon (pdf), Mailen… en Handtekening intrekken](images/werkorder-getekend.png "Getekend door de klant")

| Knop | Wat het doet |
|---|---|
| Getekende bon (pdf) | Opent de getekende leveringsbon in een nieuw tabblad. De pdf staat ook bij de bijlagen van de werkorder. |
| Getekende bon maken | Staat er enkel als de pdf bij het tekenen niet gemaakt kon worden. CleanOps maakt hem dan alsnog. |
| Mailen… | Mailt de getekende bon naar de klant, met de tekst uit [Mailteksten](beheer/mailteksten.md). Het hoofdadres van de klant staat voorgesteld, anders het adres voor de facturatie. De mail staat daarna onder **Journaal** › **Mails**. |
| Handtekening intrekken | Haalt de handtekening weg, na een bevestiging. De getekende pdf blijft bij de bijlagen, als bewijs van wat er toen getekend werd. In de omschrijving staat dan *ingetrokken op*, met de datum en het uur. |

Klikt u bij een getekende werkorder op **Leveringsbon**, dan ziet u wie tekende en wanneer, met een knop naar de getekende pdf. Zo
leest u altijd wat de klant tekende, ook als er intussen iets veranderde op de klantfiche of de bedrijfsfiche.

**Wat de klant tekende, ligt vast.** Zolang de handtekening er staat, kunt u de gegevens op de leveringsbon niet
wijzigen: de klant en het uitvoeringsadres, de uitvoerder, de uitvoeringsdatum en de uren, de omschrijving, de
opdracht, het materiaal, het bedrag uit het veld, de betaalwijze en de vinkjes **Attest vereist** en **Groot werk**.
Ook verslepen op de [planning](planning.md) en verwijderen kan niet. De **facturatie** blijft wel open: het tarief, het
bedrag en de btw-code vult u gewoon verder in, en ook de prijs, het bedrag en de btw-code van de bijkomende lijnen.

**Tekende de klant met prijzen op de bon** (zie [Prijzen op de leveringsbon](beheer/bedrijfsfiche.md#prijzen-op-de-leveringsbon)),
dan liggen ook het tarief, het aantal, de eenheid, de prijs, het bedrag en de btw-code vast. Enkel de factuuropmerking en de
klantreferentie blijven dan open.

Moet er toch iets veranderen, trek dan de handtekening in. Daarna kunt u de werkorder weer wijzigen, en kan de klant
in de app opnieuw tekenen zolang de werkorder niet gefactureerd is.

### Attesten

Rechts bovenaan de fiche staat het tabblad **Attesten**, met het aantal verwerkingsattesten van deze werkorder. Met
**Nieuw attest** maakt u er een; dubbelklik op een attest om het te openen, af te drukken of te mailen. Alles over het
attest zelf staat bij [Attesten](attesten.md).

![Het tabblad Attesten (2) op de werkorderfiche, met Product, Hoeveelheid, EURAL-code, Verwerkingsbedrijf en Verzonden, en de knop Nieuw attest](images/werkorder-attesten.png "Attesten van een werkorder")

### Tijd

Rechts bovenaan de fiche staat het tabblad **Tijd**, met het aantal registraties tussen haakjes. Het toont de tijd die
de medewerkers op deze werkorder registreerden, in de [mobiele app](app/aan-de-slag.md) of op het kantoor.

Bovenaan staat het totaal voor **Werken** en voor **Verplaatsing**. Loopt er nog een teller, dan staat er **Er loopt een
teller** naast.

| Kolom | Toelichting |
|---|---|
| Medewerker | Wie de tijd registreerde. |
| Soort | **Werken** of **Verplaatsing**. |
| Begin, Einde | Wanneer de teller startte en stopte. Loopt hij nog, dan staat er **loopt** in plaats van het einde. |
| Pauze (min) | De pauze binnen die registratie, in minuten. |
| Gewerkt | De tijd tussen begin en einde (of tot nu, als de teller nog loopt), zonder de pauze. |
| Met de hand | Aangevinkt als de tijd met de hand ingegeven of rechtgezet werd, in de app of op het kantoor, en dus niet door de teller gemeten. |
| Omschrijving | Wat de app erbij noteerde. |

![Het tabblad Tijd (2) op een werkorder: bovenaan Werken en Verplaatsing, daaronder een verplaatsing en een registratie Met de hand met de omschrijving Teller vergeten te stoppen, en de knop Tijd toevoegen](images/werkorder-tijd.png "Het tabblad Tijd")

Met **Tijd toevoegen** geeft u tijd in voor een medewerker: de medewerker, de soort, de datum, **Van**, **Tot** en de
pauze. De medewerker en de dag van de werkorder staan al ingevuld; pas ze aan als dat nodig is. Dubbelklik op een registratie om ze recht te zetten. In dat venster stopt **Teller stoppen** een teller die de
medewerker vergat te stoppen, en haalt **Verwijderen** de registratie weg.

CleanOps weigert tijd in de toekomst, een registratie van meer dan 16 uur, en tijd die overlapt met andere tijd van
dezelfde medewerker. Een teller die nog loopt, past u pas aan nadat u hem gestopt hebt.

Tijd toevoegen en rechtzetten kan wie werkorders mag bewerken.

### Notities

Het tabblad **Notities** bundelt wat er over deze werkorder genoteerd werd: door de medewerkers in de
[mobiele app](app/werkorder.md#notities), of op het kantoor. Een notitie uit de app staat er met **door** en de naam van
de medewerker. Met **Zoeken in de notities…** vindt u er een terug. Het tabblad toont hoeveel notities er zijn, bijvoorbeeld
**Notities (2)**, en ze staan ook bij de [facturatie](#facturatie).

De ploeg leest deze notities in de app, ook wat u op het kantoor schrijft. Is het enkel voor kantoor bedoeld, zet het dan in
**Interne opmerking** op de fiche: dat veld ziet de ploeg niet.

Met **+ Notitie** voegt u er zelf een toe: een **Onderwerp** (verplicht), **Wanneer** en de **Tekst**. Ga met de muis
over een notitie voor **Bewerken** en **Verwijderen**. Een verwijderde notitie verdwijnt uit de lijst, maar blijft
bewaard in de historiek.

![Het tabblad Notities van een werkorder met een notitie uit de app, door Bart De Smet](images/werkorder-notities.png "Notities")

Notities toevoegen, bewerken en verwijderen kan wie werkorders mag bewerken.

### Journaal

Rechts bovenaan de fiche staat het tabblad **Journaal**, met daarin **Bijlagen** — de documenten bij deze werkorder — en
**Logboek**: wie welk veld wijzigde, wanneer, en van welke waarde naar welke. Ook de foto's die de medewerkers in de
[mobiele app](app/werkorder.md#fotos) nemen, staan bij de Bijlagen.

!!! info "Niet elke link is voor iedereen een link"
    Het nummer van de offerte of de factuur kunt u enkel aanklikken als u dat onderdeel mag openen. Anders staat
    het er als tekst.

## Een werkorder verwijderen

**Verwijderen** onderaan de fiche legt de werkorder in de [prullenbak](beheer/prullenbak.md). Een gefactureerde
werkorder kunt u niet verwijderen, en een getekende ook niet: trek dan eerst de handtekening in.

## Veelgestelde vragen

**Ik kan de status niet kiezen.**
De status volgt uit de datums. Vul een geplande datum en een medewerker in voor *Gepland*, een uitvoeringsdatum voor
*Te factureren*.

**Ik kan het bedrag niet aanpassen.**
Het bedrag is aantal × eenheidsprijs. Wilt u een eigen bedrag, zet dan aantal en eenheidsprijs op nul. Is de werkorder
gefactureerd, of tekende de klant een leveringsbon met prijzen, dan ligt het vast.

**Ik kan de datum, de medewerker of de opdracht niet wijzigen.**
De klant tekende de leveringsbon af. Wat op de bon staat, ligt dan vast. Klik op **Handtekening intrekken** in de kaart
**Getekend door de klant** als het toch moet veranderen.

**De knop Leveringsbon werkt niet.**
U hebt iets gewijzigd dat nog niet bewaard is. Klik eerst op **Bewaren**.

**Ik krijg "Een eenheid zonder aantal kan niet".**
Vul een aantal in, of maak de eenheid leeg.

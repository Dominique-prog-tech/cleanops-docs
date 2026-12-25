---
description: "De bedrijfsfiche in CleanOps: naam, adres, btw-nummer, bank en logo, de standaard btw-code, uren in de app, rappels en Peppol."
---

# Bedrijfsfiche

De gegevens van uw eigen bedrijf: naam, adres, contactgegevens, btw-nummer en bank, uw logo en huisstijl, de wachttijd
tussen twee rappels, de btw-code die al ingevuld staat, de uren die de app aanrekent, en hoe uw bedrijf in een
e-factuur via Peppol staat.

![De bedrijfsfiche met de blokken Btw, Uren en starttarief in de app, Planning met uren, Leveringsbon, Factuur, Boekhouding met het Adres van het boekhoudkantoor en het Adres voor de aankoopfacturen, Peppol en Verwerkingsattesten](../images/bedrijfsfiche.png "Bedrijfsfiche")

!!! note "Waar CleanOps deze gegevens vandaag gebruikt"
    De **wachttijd tussen twee rappels** bepaalt meteen welke posten in de lijst *Volgende rappel* van de
    openstaande posten staan.

    Naam, adres, contact, btw-nummer, IBAN, BIC en logo vormen het **briefhoofd** van de facturen, creditnota's,
    offertes, rappelbrieven en attesten die u in CleanOps afdrukt of mailt — zie [Facturen](../facturen.md#afdrukken).

    Naam, straat, postcode, gemeente en btw-nummer zijn **nodig om te factureren**, in Nederland ook het KvK-nummer. Ontbreekt er
    een, dan boekt CleanOps geen factuur: zie [Uw eigen gegevens ontbreken](../facturatie.md#uw-eigen-gegevens-ontbreken).

    De **algemene voorwaarden** komen op een eigen blad achteraan elke factuur en offerte — zie
    [Algemene voorwaarden](#algemene-voorwaarden).

## Het scherm openen

Klik onderaan in het menu op **Platformbeheer** en daarna op de tegel **Bedrijfsfiche**.

## Identiteit en adres

De **naam** is verplicht, maximaal 60 tekens. Het is de naam zoals ze op uw eigen documenten hoort — uw
briefhoofd. Ze staat los van de naam waaronder ADM-Concept u kent.

Daaronder straat, nummer, postcode, gemeente en land. Postcode en gemeente vullen elkaar aan: kiest u een
postcode, dan verschijnt de gemeente vanzelf. Het veld Gemeente biedt daarna de plaatsen van die postcode aan —
voor 9800 bijvoorbeeld Deinze, Astene, Vinkt en de andere deelgemeenten. U mag ook zelf een naam typen. Het land
is een keuzelijst.

Het land van uw bedrijf is ook het land waarmee elk nieuw adres begint: bij een nieuwe klant, een nieuw adres van een
klant, een leverancier, een medewerker, een verwerkingsbedrijf en een nieuwe klant vanuit de planning staat het al
ingevuld. Per adres kiest u een ander land.

## Contact

Telefoon, e-mail en website. CleanOps controleert bij het bewaren of een ingevuld nummer en e-mailadres geldig
zijn. Leeg laten mag; half ingevuld niet.

Antwoordt een klant op een mail waarvoor u geen eigen [afzender](mailafzenders.md) koos, dan komt zijn antwoord op dit e-mailadres
toe. Staat er geen, dan bereikt dat antwoord u niet; het mailvenster en de facturatie zeggen dat in het oranje.

## Fiscaal en bank

Het **btw-nummer** hoort op elke factuur. CleanOps controleert het controlecijfer van een Belgisch nummer en
bewaart het in de vaste schrijfwijze, bijvoorbeeld `BE 0123.456.749`. Naast het veld staat **Ophalen**: die knop
zoekt het nummer op in de Kruispuntbank van Ondernemingen en vult uw adres aan met wat daar geregistreerd staat. Is het land van
uw bedrijf Nederland, dan staat die knop er niet, en controleert CleanOps de Nederlandse vorm (bv. NL123456789B01).

!!! note "Komt er niets terug?"
    Het scherm zegt waarom. *"De KBO kent dit nummer niet"*: het nummer is opgezocht en staat er niet in —
    controleer het. *"De KBO-opzoeking is even niet bereikbaar"*: er is niets opgezocht; probeer het later
    opnieuw. In beide gevallen kunt u het adres ook met de hand invullen.

Uw naam wordt bij het ophalen **niet** overschreven.

Is uw bedrijf in Nederland gevestigd, dan staat er onder het btw-nummer ook een veld **KvK-nummer**: de acht cijfers
van uw inschrijving bij de Kamer van Koophandel. Spaties en punten mag u meetypen; CleanOps bewaart enkel de cijfers.
Het nummer komt in het briefhoofd van uw facturen, offertes, aanmaningen, attesten en cameraverslagen, naast het
btw-nummer: `Btw NL123456789B01 · KvK 12345678`. Laat u het leeg, dan verandert er niets aan het briefhoofd.

De **IBAN** wordt eveneens op zijn controlecijfer nagekeken en in groepjes van vier bewaard
(`BE68 5390 0754 7034`). Daarnaast de **BIC**. Het SEPA-bestand van het [betalingsvoorstel](../betalingsvoorstel.md)
betaalt uw leveranciers vanaf deze IBAN.

## Logo

Sleep een afbeelding in het vak, of klik erop om er een te kiezen. Toegestaan zijn **PNG en JPEG**, tot 2 MB.
Om een logo te vervangen, kiest u gewoon een nieuwe afbeelding. Met **Verwijderen** haalt u het definitief weg.

## Huisstijl van de documenten

Naast het logo geeft u de documenten de kleur en de slotregel van uw bedrijf. Ze komen op de **factuur en
creditnota**, de **offerte**, de **rappelbrief**, het **attest** en het **cameraverslag**.

![Het blok Huisstijl van de documenten met een donkergroene accentkleur, een voettekst en het voorbeeld eronder](../images/bedrijfsfiche-huisstijl.png "Huisstijl van de documenten")

- **Accentkleur**: kies een kleur in het kleurvak, of typ de code uit uw huisstijlgids (bv. `#1A6B3C`). De titel,
  uw bedrijfsnaam, de lijnen onder de kop en de tabelkoppen, en het totaal krijgen die kleur. Een te lichte kleur
  (geel, lichtgrijs) weigert CleanOps: ze is op wit papier niet te lezen. Met **Geen kleur** keert u terug naar de
  gewone grijze opmaak.
- **Voettekst**: één regel onderaan elk blad, tot 150 tekens, bijvoorbeeld uw bereikbaarheid of website. Met een
  accentkleur staat ze in witte letters op een band in die kleur; zonder kleur in het grijs boven het documentnummer.

Het **voorbeeld** onder de velden toont meteen hoe het eruitziet. Laat u beide velden leeg, dan blijven de
documenten zoals ze waren.

## Rappels

**Wachttijd tussen twee rappels** bepaalt hoeveel dagen er minstens tussen twee herinneringen voor dezelfde post
zitten: een post komt pas opnieuw in de lijst *Volgende rappel* wanneer zijn laatste rappel zo lang geleden is.
Laat u het veld leeg, dan geldt 15 dagen.

## Nieuwe klanten

**Standaard betaaltermijn** geldt voor een klant die u [vanuit de planning](../planning.md#een-klant-aan-de-lijn-nieuwe-werkorder)
aanmaakt: aan de telefoon vraagt niemand ernaar, en zonder betaaltermijn kan CleanOps geen factuur maken. Laat u het veld leeg,
dan vraagt het paneel de betaaltermijn bij elke nieuwe klant. Op de klantfiche kiest u later een andere.

## Btw

De **Standaard btw-code** staat al ingevuld bij alles wat u nieuw maakt: een werkorder, een contract, een offerte- of
factuurlijn, een tarief, en in de [app](../app/werkorder.md#materiaal-en-uren). Daar wijzigt u ze telkens. U kiest uit
de actieve [btw-codes](btw-codes.md). Laat u het veld leeg, dan kiest u de btw-code telkens zelf.

Materiaal dat een medewerker in de app toevoegt, krijgt de btw-code van het tarief. Heeft het tarief er geen, dan krijgt
het de standaard btw-code.

Met **Medewerkers mogen in de app de btw van materiaal kiezen** laat u de medewerker voor die lijn een andere btw-code kiezen,
bijvoorbeeld 6 % als ter plaatse blijkt dat de woning in aanmerking komt. Dit staat standaard uit: dan wijzigt enkel het kantoor de
btw. Het geldt voor alle medewerkers van uw bedrijf, vanaf versie 1.4.22 van de app. Een werkorder die al open staat in de app,
volgt de wijziging na verversen (het scherm naar beneden trekken).

## Planning met uren

Deze velden gelden voor de weergave [Uren](../planning.md#uren) van het planbord.

| Veld | Wat u invult |
|---|---|
| **Begin van de werkdag**, **Einde van de werkdag** | de gewone werkuren van uw ploegen. Leeg is van 7:00 tot 17:00. |
| **Marge tussen twee werken (minuten)** | de vaste tijd die tussen twee werken bijkomt, voor de rit en het opruimen, tot 120 minuten. Ze telt niet vóór het eerste en niet na het laatste werk. |

![Het blok Planning met uren met Begin van de werkdag, Einde van de werkdag en Marge tussen twee werken (minuten)](../images/bedrijfsfiche-planning-uren.png "Planning met uren")

Werkt iemand op één dag andere uren, dan past u dat op het planbord aan, met een klik op zijn naam boven de kolom.

## Uren en starttarief in de app

Vóór een medewerker in de app een werkorder afrondt of de klant laat tekenen, stelt de app lijnen voor uit de tijd die de
ploeg op die werkorder registreerde (zie [Materiaal en uren](../app/werkorder.md#materiaal-en-uren)). Hier kiest u welke
tarieven dat zijn en hoe er afgerond wordt.

| Veld | Wat u invult |
|---|---|
| **Tarief werk ter plaatse** | het tarief voor de werktijd, bijvoorbeeld een uurtarief. |
| **Tarief verplaatsing** | het tarief voor de verplaatsingstijd. Het mag hetzelfde tarief zijn als voor het werk, of een ander. |
| **Afronden per** | kwartier, half uur of uur. Een begonnen blok telt volledig: 61 minuten met afronden per kwartier wordt 1,25 uur. |
| **Starttarief** | een tarief dat één keer per werkorder bijkomt, bijvoorbeeld voorrijkosten of een minimumtarief. |
| **Inbegrepen werktijd (minuten)** | de werktijd die in het starttarief zit. De werkuren tellen pas boven deze tijd. Kan enkel met een starttarief. |

![De bedrijfsfiche met het blok Btw met de standaard btw-code 21 %, en het blok Uren en starttarief in de app met Werkuur, Verplaatsing per uur, afronden per kwartier, Starttarief en 30 minuten inbegrepen werktijd](../images/bedrijfsfiche-app.png "Btw en uren in de app")

Een voorbeeld: Starttarief met 30 minuten inbegrepen werktijd, afronden per kwartier. De ploeg werkte 1 uur 10 en reed
20 minuten. De app stelt voor:

- **Starttarief**, 1 keer;
- **Werk ter plaatse**, 0,75 uur: 70 minuten min de 30 inbegrepen is 40 minuten, afgerond 45 minuten;
- **Verplaatsing**, 0,5 uur: 20 minuten, afgerond 30 minuten.

Prijs en btw komen uit het tarief. De medewerker kan het aantal aanpassen; de lijn draagt dan *aantal aangepast*. De prijs
past hij niet aan.

- De tijd is die van **alle medewerkers samen** op de werkorder, zoals op het tabblad [Tijd](../werkorders.md#tijd).
- Een veld leeg: die lijn komt er niet. Alle velden leeg: de app stelt niets voor.
- Met 0 minuten inbegrepen werktijd is het starttarief een vaste vergoeding bovenop de uren, zoals voorrijkosten. Kost het
  starttarief evenveel als de inbegrepen tijd aan uurtarief, dan werkt het als een minimumtijd.
- Een gearchiveerd tarief wordt niet meer voorgesteld. Kies dan hier een ander.

## Leveringsbon

Onder **Uren op de leveringsbon** kiest u wat de [leveringsbon](../werkorders.md#de-leveringsbon) over de uren zegt:

| Keuze | Wat er op de bon staat |
|---|---|
| **Begin- en einduur** | van het eerste tot het laatste geregistreerde uur, bijvoorbeeld *08:00 – 16:30*. Een pauze telt hier niet af. Zo staat het standaard ingesteld. |
| **Werkuren** | de werkuren die gefactureerd worden: het aantal van de lijn *werkuren uit de app*, bijvoorbeeld *5,00 uur*. Heeft de werkorder geen urenlijn, dan staat er geen regel. |
| **Geen uren** | niets over de uren. |

![Het blok Leveringsbon met de keuzelijsten Uren op de leveringsbon op Begin- en einduur en Prijzen op de leveringsbon op Geen prijzen, en de uitleg eronder](../images/bedrijfsfiche-leveringsbon.png "Leveringsbon")

### Prijzen op de leveringsbon

Onder **Prijzen op de leveringsbon** kiest u of de klant tekent met of zonder prijzen:

| Keuze | Wat er op de bon staat |
|---|---|
| **Geen prijzen** | geen prijzen. Zo staat het standaard ingesteld. |
| **Enkel bij betaling ter plaatse** | de prijzen, bij een klant die ter plaatse betaalt: de werkorders waar de app het blok *Betaling ter plaatse* toont. |
| **Altijd** | de prijzen, op elke leveringsbon. |

Met prijzen toont de bon elke lijn met haar aantal, prijs, btw en bedrag, en eronder het totaal zonder btw, de btw per
percentage en het **totaal met btw**. Dat is hetzelfde totaal als op een factuur voor enkel deze werkorder. Staan er
meer werkorders op de factuur, dan kan het door de afronding van de btw een cent verschillen. In de app kijkt de klant dezelfde lijnen na
vóór het tekenen (zie [Laten tekenen](../app/laten-tekenen.md#1-nakijken)).

- **Ontbreekt er een prijs of een btw-code, dan toont de bon geen enkele prijs.** Anders tekent de klant voor een totaal dat te
  laag is. Een prijs van 0 telt ook als ontbrekend. Op kantoor staat boven de bon welke lijn nog geen prijs heeft.
- **Na het tekenen liggen de prijzen vast.** Wilt u er toch een wijzigen, trek dan de handtekening in (zie
  [Getekend door de klant](../werkorders.md#getekend-door-de-klant)).
- Medewerkers hebben versie 1.4.22 van de app nodig. Zet dit pas aan als iedereen die heeft: in een oudere versie ziet de klant
  de prijzen niet bij het nakijken, maar wel op de getekende bon.

Een bon die de klant al tekende, blijft zoals hij getekend werd, ook als u hier iets wijzigt.

## Factuur

Onder **Lijnen op de factuur** kiest u hoe de lijnen op de [factuur](../facturen.md#afdrukken) staan:

| Keuze | Wat er op de factuur staat |
|---|---|
| **Elke lijn apart** | elke lijn met het aantal, de eenheid, de eenheidsprijs en het bedrag: de werkorder, de werkuren, het materiaal. Zo staat het standaard ingesteld. |
| **Eén regel per werkorder** | per werkorder één regel met de datum, de omschrijving, de factuuropmerking en het totaalbedrag. Geen uren, geen materiaal, geen eenheidsprijzen. |

Bij **Eén regel per werkorder**:

- Heeft de werkorder geen eigen omschrijving, omdat alles uit de app komt, dan staat er *Werkorder* en het nummer, met de factuuropmerking eronder.
- Valt een werkorder onder twee btw-tarieven, dan krijgt ze twee regels: één per tarief.
- Lijnen zonder werkorder, zoals een vrije lijn of een voorschot, blijven elk een eigen regel.
- De keuze geldt voor de afdruk, de factuur in de mail en de kopie achter een rappel. Ook een factuur die al verstuurd is, volgt de keuze als u ze opnieuw afdrukt.
- De e-factuur (Peppol) en de boekhouding houden altijd elke lijn. Het totaal en de btw blijven dezelfde.

## Boekhouding

Met **Facturen en creditnota's elke dag naar het boekhoudkantoor sturen** gaat elk document automatisch naar uw
boekhouder. Elke ochtend stuurt CleanOps per factuur of creditnota tot en met gisteren één mail naar het **adres van
het boekhoudkantoor**, met de elektronische factuur (UBL) en de PDF erin.

| Veld | Wat u invult |
|---|---|
| **Facturen en creditnota's elke dag naar het boekhoudkantoor sturen** | aan of uit. |
| **Adres van het boekhoudkantoor** | het e-mailadres waar uw boekhouder de facturen ontvangt, bijvoorbeeld de inbox van zijn boekhoudpakket. Verplicht zodra het vinkje aan staat. |
| **Taal van de mails** | Nederlands of Frans, voor de mails van de facturen én de aankoopfacturen. Het onderwerp en de namen van de bestanden volgen die taal: *Factuur_20262356.xml* of *Facture_20262356.xml*, *Aankoopfactuur_…* of *Facture_achat_…*. De factuur zelf blijft in de taal van de klant. |
| **Versturen vanaf** (naast het adres) | enkel facturen en creditnota's met een documentdatum vanaf deze dag gaan naar uw boekhouder. Zet u het vinkje aan, dan vult CleanOps de dag van vandaag in; u kan een vroegere dag kiezen. |
| **Aankoopfacturen elke dag naar het boekhoudkantoor sturen** | aan of uit. |
| **Adres voor de aankoopfacturen** | het e-mailadres waar uw boekhouder de aankoopfacturen ontvangt. Verplicht zodra het vinkje aan staat; mag hetzelfde zijn als hierboven. |
| **Versturen vanaf** (naast dat adres) | hetzelfde voor de aankoopfacturen, op de boekingsdatum. |
| **Bestanden voor de boekhouder enkel met de hand versturen** | aan: de [bestanden voor de boekhouder](../aankoopfacturen.md#een-bestand-naar-de-boekhouder) vertrekken niet elke ochtend, maar pas als u op Aankoopfacturen **Boekhouding → Naar de boekhouding…** kiest, en dan allemaal tegelijk. Uit (standaard): elke ochtend. |

Met het tweede vinkje gaan ook de aankoopfacturen en -creditnota's die u in CleanOps registreert (met de hand of via
Peppol) elke ochtend naar uw boekhouder, naar een eigen adres: veel boekhoudpakketten hebben een aparte mailbox voor
aankoop. Een verstuurde aankoopfactuur kan daarna niet meer gewijzigd worden — zie
[Aankoopfacturen](../aankoopfacturen.md#naar-de-boekhouding).

!!! note "Zolang uw vorige toepassing de facturen maakt, verstuurt CleanOps niets"
    Anders kreeg uw boekhouder elke factuur twee keer. CleanOps begint pas na de overstap, en dan precies bij de
    documenten die uw vorige toepassing nog niet verstuurde.

Onder het vinkje staat hoeveel documenten de eerste ochtend vertrekken. Controleer dat getal vóór u bewaart: staat er
geen datum bij **Versturen vanaf**, dan vertrekt alles wat nog nooit naar het kantoor ging, ook documenten van jaren
geleden, en dan staat de zin in een andere kleur.

!!! tip "Bij de overstap uit uw vorige toepassing"
    Kies bij **Versturen vanaf** de eerste dag waarvan uw vorige toepassing de documenten niet meer naar uw boekhouder
    stuurde. Wat ervoor ligt, heeft uw boekhouder al.

Lukt het versturen van een document niet, dan gaat het de volgende ochtend opnieuw mee.

Bewaart iemand een heropende factuur net terwijl ze naar het kantoor vertrekt, dan kreeg uw boekhouder de vorige versie. CleanOps
zet dan geen vinkje en stuurt de nieuwe versie bij de volgende verzending; het verslag van de verzending zegt het. Uw boekhouder
krijgt dat nummer dan twee keer: de tweede mail is de juiste.

## Peppol

Het blok **Peppol** zegt hoe uw bedrijf als verzender in een e-factuur staat, wanneer u een factuur via Peppol verstuurt (zie
[Facturen](../facturen.md#versturen)).

| Veld | Wat u invult |
|---|---|
| **Peppol-ID** | uw adres op het Peppol-netwerk, bijvoorbeeld `0208:0123456749` — 0208 gevolgd door uw ondernemingsnummer. |
| **Naam** | de naam in de e-factuur, bijvoorbeeld uw wettelijke naam. |
| **Straat en nummer**, **Postcode**, **Gemeente**, **Land** | het adres in de e-factuur. |
| **E-mail**, **IBAN**, **Website** | uw contact en de rekening waarop de klant betaalt. |

Een leeg veld neemt het gegeven van de fiche hierboven over. Vult u niets in, dan staat uw bedrijf in de e-factuur zoals op uw
briefhoofd. Bij een overstap neemt CleanOps deze gegevens over uit uw vorige toepassing.

## Verwerkingsattesten

Het blok **Verwerkingsattesten** draagt twee gegevens die op elk [verwerkingsattest](../attesten.md) komen:

| Veld | Wat u invult |
|---|---|
| **Registratienummer** | het registratienummer dat in het briefhoofd van het attest staat, maximaal 50 tekens. |
| **Ondertekenaar attesten** | de naam onderaan het attest, na "Voor" en de naam van uw bedrijf — bijvoorbeeld *Jan Peeters, zaakvoerder*. Maximaal 60 tekens. |

Een leeg veld staat niet op het attest. Bij een overstap neemt CleanOps ze niet over: uw vorige toepassing had ze in het
sjabloon van het attest staan. Vul ze hier één keer in.

![Het blok Verwerkingsattesten op de bedrijfsfiche met Registratienummer en Ondertekenaar attesten](../images/bedrijfsfiche-attesten.png "Verwerkingsattesten")

## Algemene voorwaarden

In het blok **Algemene voorwaarden** vult u de tekst van uw algemene voorwaarden in, in twee talen:

| Veld | Wat u invult |
|---|---|
| **In het Nederlands** | de voorwaarden voor uw Nederlandstalige documenten. |
| **In het Frans** | de voorwaarden voor uw Franstalige documenten. |

De tekst komt op een **eigen blad achteraan** elke [factuur](../facturen.md#afdrukken) en elke
[offerte](../offertes.md), in de taal van het document. Een creditnota krijgt dat blad niet, en een rappelbrief ook niet.
Een witregel begint een nieuwe alinea. Laat u een veld leeg, dan komt er in die taal geen blad.

## Bewaren of annuleren

**Bewaren** bewaart uw wijzigingen. **Annuleren** gooit ze weg en brengt u terug naar het platformbeheer.

## Veelgestelde vragen

**Mijn btw-nummer wordt geweigerd.**
Het controlecijfer klopt niet: de laatste twee cijfers volgen uit de rest van het nummer. Controleer het nummer
op een officieel document, of haal het op met **Ophalen**.

**Ik heb op Ophalen geklikt en mijn adres is gewijzigd.**
Dat is de bedoeling: de knop neemt het adres over zoals het in de Kruispuntbank staat. Klopt dat niet, pas het
dan met de hand aan en sla op.

**Mijn klant vraagt waarom er uren en materiaal op de factuur staan.**
Kies onder *Factuur* voor **Eén regel per werkorder**. Dan staat per werkorder enkel het totaalbedrag, met de omschrijving en de
factuuropmerking. Zet in die factuuropmerking wat u gedaan hebt: dat is wat de klant leest.

**De app stelt geen uren voor.**
Kijk of er onder *Uren en starttarief in de app* een tarief ingevuld is. Komen uw werkorders nog uit uw vorige toepassing,
dan stelt de app niets voor: de lijnen kunnen daar niet bij. De medewerker heeft versie 1.4.0 van de app of later nodig.

**Ik heb de wachttijd aangepast, maar de lijst Volgende rappel verandert niet.**
Dan liggen de laatste rappels van uw posten allemaal verder terug dan de oude én de nieuwe wachttijd. Het verschil
ziet u pas bij posten die recent herinnerd werden.

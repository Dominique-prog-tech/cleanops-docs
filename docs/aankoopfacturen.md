---
description: "Aankoopfacturen in CleanOps: de facturen en creditnota's van uw leveranciers, met vervaldag, bedragen per btw-tarief en het openstaande saldo."
---

# Aankoopfacturen

De facturen en creditnota's van uw leveranciers. Per document houdt CleanOps de leverancier bij, zijn nummer en
datum, de vervaldag, de bedragen per btw-tarief, en wat er nog betaald moet worden.

![De lijst Aankoopfacturen van de demo met de filters Type, Boekjaar, Periode en Tonen, en per document de datum, het nummer, de leverancier en de bedragen](images/aankoopfacturen-lijst.png "Aankoopfacturen")

## Het scherm openen

Klik links in het menu, onder **Aankoop**, op **Aankoopfacturen**. U hebt het recht *Aankoop bekijken* nodig; om
documenten in te geven ook *Aankoop bewerken*. De rol Financieel krijgt beide.

## De lijst

Per document ziet u de boekingsdatum, het nummer, de soort, de leverancier, het nummer van de leverancier, het totaal,
wat nog open staat, de vervaldag en of het al **in boekhouding** staat. Het voertuig en de datum van de leverancier staan
standaard verborgen: met de kolomkiezer zet u ze erbij. De recentste boeking staat bovenaan.

- **Type** — enkel facturen of enkel creditnota's.
- **Boekjaar** — het nummer begint elk boekjaar opnieuw bij 1; kies een boekjaar om één reeks te zien.
- **Periode** — op de boekingsdatum.
- **Tonen** — *Openstaand* toont enkel wat nog betaald (of bij een creditnota verrekend) moet worden.
- **Zoeken** — de cursor staat meteen in het zoekveld. Er wordt gezocht in het nummer, de leverancier, het nummer van
  de leverancier, de omschrijving en het voertuig.
- **Exporteren** — via de knop **Exporteren** krijgt u de lijst zoals ze nu gefilterd is als bestand.
- **Openen** — dubbelklik op een rij om het document te openen.
- **Journaal** — de strook rechts toont de bijlagen en het logboek van het document dat u aanklikt.

### Naar de boekhouding

Staat het op de [bedrijfsfiche](beheer/bedrijfsfiche.md#boekhouding) aan, dan gaan de aankoopfacturen en -creditnota's die
in CleanOps geregistreerd werden elke ochtend vanzelf naar uw boekhoudkantoor, tot en met de boekingsdatum van gisteren. Met
**Boekhouding → Naar de boekhouding…** doet u het meteen: het venster zegt eerst hoeveel documenten wachten, hoeveel er via Peppol
binnenkwamen, hoeveel er geen PDF van de leverancier hebben, hoeveel [bestanden voor de boekhouder](#een-bestand-naar-de-boekhouder)
meegaan en naar welk adres ze gaan. Het verstuurt pas als u op **Versturen** klikt.

- Een document dat via **Peppol** binnenkwam, vertrekt zoals de leverancier het stuurde.
- Een document dat u **met de hand** registreerde, vertrekt als elektronische factuur (UBL) met de eerste PDF uit de
  **Bijlagen**. Zonder PDF vertrekt het toch, maar zonder beeld: hang de PDF van de leverancier er dus eerst aan.
- De documenten uit uw vorige toepassing gaan niet mee.

Eenmaal verstuurd staat het document **in boekhouding** en ligt het vast (zie [Wijzigen en verwijderen](#wijzigen-en-verwijderen)).
Lukt een document niet, dan ziet u waarom; het gaat de volgende ochtend opnieuw mee. Staat de export uit, of is uw vorige
toepassing nog in gebruik, dan zegt het venster dat en verstuurt het niets.

Wat bij een vorige verzending niet vertrok, ook bij die van de ochtend, staat onderaan in het venster: het nummer (klik erop om de
aankoopfactuur te openen), de reden, sinds wanneer het niet lukt en hoeveel pogingen er al waren. Ook een
[bestand voor de boekhouder](#een-bestand-naar-de-boekhouder) dat niet vertrok, staat erin, met de naam van de leverancier. Bij een
aankoopfactuur staat dezelfde melding bovenaan de fiche, tot ze vertrokken is.

Loopt er op dat moment al een verzending — die van elke ochtend, of een collega die net op **Versturen** klikte — dan zegt het
venster dat ook en verstuurt het niets: zo krijgt uw boekhoudkantoor geen document twee keer. Open het venster enkele minuten
later opnieuw om te zien wat er vertrok.

### Een bestand naar de boekhouder

Volgt u uw aankoopfacturen niet op in CleanOps, maar moeten ze enkel naar uw boekhoudkantoor? Dan hoeft u geen fiche in
te vullen. Klik op **Boekhouding → Bestand naar de boekhouder…**, sleep de pdf of de foto van de factuur of het kasticket in het venster
(of klik erop om het bestand te kiezen) en klik op **Naar de boekhouder**. U hebt daarvoor het recht *Aankoop bewerken* nodig.

![Het venster Bestand naar de boekhouder met de zone om een bestand te kiezen, de velden Leverancier, Datum en Omschrijving, en eronder het bestand kasticket-shell.pdf van Shell dat wacht](images/aankoopfacturen-bestand.png "Bestand naar de boekhouder")

- **Welk bestand** — een pdf of een foto (jpg, png, heic), tot 10 MB. Groter kan niet mee in de mail naar het kantoor.
- **Leverancier, Datum en Omschrijving** — niet verplicht. Wat u invult, staat in het onderwerp van de mail, zodat uw
  boekhouder meteen ziet waarover het gaat. De datum mag niet in de toekomst liggen.
- **Wanneer het vertrekt** — met de verzending van de volgende ochtend, als een eigen mail met het bestand als bijlage. Tot
  dan kunt u het nog verwijderen. Ook **Naar de boekhouding…** neemt een bestand pas de dag na het opladen mee.
- **Liever alles in één keer?** Zet op de [bedrijfsfiche](beheer/bedrijfsfiche.md#boekhouding) **Bestanden voor de
  boekhouder enkel met de hand versturen** aan. De bestanden wachten dan in de lijst tot u **Boekhouding → Naar de
  boekhouding…** kiest, bijvoorbeeld een of twee keer per maand. Dan vertrekken ze allemaal, ook die van vandaag, elk als
  een eigen mail. De aankoopfacturen zelf blijven elke ochtend vertrekken.
- **Wat er niet mee gebeurt** — het bestand komt niet in de lijst van de aankoopfacturen, niet in het
  [betalingsvoorstel](betalingsvoorstel.md) en niet in de [openstaande posten](openstaande-posten-leveranciers.md).

Onder het formulier ziet u de bestanden die u al opstuurde: met de leverancier, de datum en of het **wacht** of
**verstuurd** is. Zolang het wacht, haalt **Verwijderen** het weer weg. Eenmaal verstuurd ligt het vast: uw boekhouder
heeft het al.

Het bestand vertrekt naar hetzelfde adres als de aankoopfacturen: zet de export dus aan op de
[bedrijfsfiche](beheer/bedrijfsfiche.md#boekhouding). Staat ze uit, dan zegt het venster dat, en wachten de bestanden tot
ze aanstaat.

## Een nieuwe aankoopfactuur

Klik op **Nieuwe aankoopfactuur**. Het dagboek, de soort *Factuur* en de boekingsdatum van vandaag staan al ingevuld.
Na **Bewaren** krijgt het document zijn nummer en opent het opnieuw, met de tabbladen erbij.

![De fiche van een aankoopfactuur van IJzerwaren De Clercq met het blok Document en twee btw-regels, 21 % en 6 %](images/aankoopfactuur-fiche.png "Een aankoopfactuur")

**Document**

| Veld | Wat u invult |
|---|---|
| Leverancier * | uit de lijst van de [leveranciers](leveranciers.md) |
| Dagboek * | het aankoopdagboek |
| Soort * | factuur of creditnota |
| Boekingsdatum * | de datum waarop u het document boekt; ze bepaalt het boekjaar en dus het nummer |
| Datum leverancier * | de datum op het document van de leverancier, niet in de toekomst |
| Nummer leverancier * | het nummer op het document van de leverancier |
| Vervaldag | leeg laten: ze volgt dan uit de betaaltermijn van de leverancier (een creditnota vervalt op haar datum). Verandert u daarna de datum van de leverancier, dan schuift een berekende vervaldag mee; een vervaldag die u zelf invulde, blijft staan, met de berekende datum eronder |
| Mededeling | de mededeling van de leverancier: een Belgische gestructureerde mededeling (+++123/4567/89002+++) of een RF-referentie, waarvan het controlegetal nagekeken wordt, of een andere referentie van hoogstens 35 tekens, zoals het betalingskenmerk van een Nederlandse leverancier. Twaalf cijfers zonder +++ gelden als Belgische mededeling, behalve bij een leverancier met een ander land dan België. Het [betalingsvoorstel](betalingsvoorstel.md) zet ze in het SEPA-bestand |
| Omschrijving | wat er gekocht werd, kort |
| Voertuig | voor een kost van een voertuig, uit de lijst van de [voertuigen](beheer/voertuigen.md) |

**Btw** — per btw-tarief een regel. Kies de **btw-code** en vul de **basis** in: CleanOps stelt de btw voor. Staat er
op het document van de leverancier een ander btw-bedrag, typ dat dan over. Staat er enkel een totaal op, zoals op een
kasticket, typ dan het **totaal**: CleanOps rekent er de basis en de btw uit volgens de gekozen code. Met **+ Tarief toevoegen** zet u een tweede
tarief op hetzelfde document, bijvoorbeeld 21 % en 6 %. Heeft de leverancier een standaard btw-code, dan staat die al
in de eerste regel.

!!! note "Hetzelfde document twee keer?"
    CleanOps weigert een document met hetzelfde nummer en dezelfde datum van dezelfde leverancier. Zo boekt u een
    factuur niet per ongeluk twee keer.

    Staat hetzelfde nummer met hetzelfde bedrag er al met een andere datum, hoogstens 90 dagen verschil, dan **vraagt**
    CleanOps het bij het bewaren. Klik op **Toch bewaren** als het echt twee facturen zijn.

## Een factuur uit Peppol

Stuurt uw leverancier zijn factuur via Peppol, dan hoeft u ze niet in te typen: ze staat in
[Binnengekomen documenten](binnengekomen-documenten.md), en **Verwerken** opent deze fiche al ingevuld. Bovenaan staat
dan de kaart **Peppol-document** met de PDF en de lijnen van de leverancier; ze blijft er ook na het bewaren staan. De
btw van het document blijft staan: CleanOps rekent ze bij zo'n factuur niet opnieuw uit. Draagt het document een
gestructureerde mededeling, dan staat ook die al ingevuld.

## Het nummer

Het nummer loopt per boekjaar en aankoopdagboek, vanaf 1; facturen en creditnota's delen de reeks. Het volgende nummer
stelt u in op [Documentnummers](beheer/documentnummers.md).

## Wijzigen en verwijderen

Zolang er niets op betaald is en het niet in de boekhouding staat, past u een document aan en bewaart u. De leverancier, het dagboek en het boekjaar
liggen vast: aan het nummer hangen ze.

Staat het document in het [betalingsvoorstel](betalingsvoorstel.md), dan ligt ook de **soort** vast: het voorstel
rekent een creditnota af van de facturen van dezelfde leverancier, en een factuur die ongemerkt een creditnota wordt,
keert het bedrag om. Onder het veld staat dan waarom. Haal het document eerst **uit het voorstel**, wijzig de soort, en
stel daarna een nieuw voorstel samen.

Ligt de leverancier intussen in de [prullenbak](beheer/prullenbak.md), dan past u zijn bestaande documenten nog altijd
aan: een vervaldag of een mededeling verbeteren moet kunnen blijven. Een **nieuw** document maakt u voor zo'n
leverancier niet; haal hem daarvoor eerst terug.

**Verwijderen** onderaan de fiche haalt het document definitief weg, na een bevestiging. Zijn nummer gaat naar het
volgende aankoopdocument, zodat er geen gat in de reeks valt.

!!! note "Betaald = vast"
    Is er al iets betaald op een document, dan staat het bovenaan de fiche en kunt u het niet meer wijzigen of
    verwijderen. Was die betaling een vergissing, draai ze dan terug in [Betalingen](betalingen.md): daarna kunt u het
    document weer aanpassen.

!!! note "Betaald gemarkeerd = vast"
    Staat het document op **betaald** in het [betalingsvoorstel](betalingsvoorstel.md) of in de
    [openstaande posten leveranciers](openstaande-posten-leveranciers.md), dan ligt het ook vast, en de fiche zegt waarom. Klopt
    het niet, zet het dan eerst op **Niet betaald** in de openstaande posten leveranciers.

!!! note "Zat het document al in een SEPA-bestand?"
    Wijzigt u het bedrag of verwijdert u het document, dan noemt CleanOps eerst de dag van dat bestand. Is het bestand al opgeladen
    bij uw bank, dan is de betaling al vertrokken.

!!! note "In boekhouding = vast"
    Is een document al naar uw boekhoudkantoor gestuurd, dan staat er bovenaan de fiche *in boekhouding* en kunt u het
    niet meer wijzigen of verwijderen: uw boekhouder heeft het al geboekt. Een correctie gebeurt met een creditnota.
    Verwijdert u een document of een bestand op het moment dat het vertrekt, dan wacht CleanOps tot het weg is en
    weigert het daarna: het nummer blijft van dat document.

## Proef naar de boekhouding

Met **Proef naar de boekhouding…** bovenaan de fiche gaat dit ene document als PROEF naar een adres naar keuze, met de
elektronische factuur (UBL) en de PDF van de leverancier als die er is. Zo gaat u met uw boekhouder na of zijn
boekhoudpakket uw aankoopfacturen goed inleest, vóór u de dagelijkse export aanzet. Een proef zet het document niet op
*in boekhouding*: het blijft wijzigbaar.

![Het venster Proef naar de boekhouding met de uitleg en het Adres, met de knop Versturen](images/aankoopfactuur-proef.png "Proef naar de boekhouding")

## Opnieuw naar het kantoor sturen

Staat een document al *in boekhouding*, maar kwam het niet aan bij uw boekhouder (zie
[Niet-afgeleverde mails](niet-afgeleverde-mails.md)), dan stuurt **Opnieuw naar het kantoor sturen…** bovenaan de fiche het
nog eens naar het adres voor de aankoopfacturen op de [bedrijfsfiche](beheer/bedrijfsfiche.md#boekhouding), zonder "PROEF" in het onderwerp. U
bevestigt eerst. Het document blijft *in boekhouding*, en de verzending komt in het **Journaal** van het document. De knop
staat er enkel bij een document dat al naar de boekhouding ging; staat de export uit, dan vertrekt er niets en zegt een
melding waarom.

## Het tabblad Betalingen

De betalingen op dit document, met de datum en het nummer van het uittreksel en het bedrag. Erboven staat wat er nog
openstaat, zoals op het uittreksel: negatief voor een factuur die u nog moet betalen. Staat er nog iets open, dan opent
**Betaling ingeven** het venster van [Betalingen](betalingen.md) met dit document al ingevuld. Wat er van al uw
leveranciers nog openstaat, ziet u in [Openstaande posten leveranciers](openstaande-posten-leveranciers.md).

## Het tabblad Journaal

Onder **Journaal** staan **Bijlagen** en **Logboek**. Onder **Bijlagen** bewaart u het document van de leverancier, bijvoorbeeld de PDF uit zijn mail. Het **Logboek** toont
wie welk veld wijzigde, wanneer, en van welke waarde naar welke.

## Veelgestelde vragen

**Waar staan de lijnen van de factuur?**
Een aankoopfactuur draagt de bedragen per btw-tarief, zoals uw vorige toepassing. Het detail van wat er gekocht werd,
staat op het document van de leverancier onder Bijlagen. Kwam de factuur via Peppol binnen, dan staan de lijnen ook
bovenaan de fiche, in de kaart Peppol-document.

**Een document kan ik niet meer wijzigen.**
Kijk bovenaan de fiche: staat er dat er al betaald is, dan ligt het vast. Het tabblad Betalingen toont welke betaling
het is; een verkeerde betaling draait u terug in [Betalingen](betalingen.md). Staat er *in boekhouding*, dan ging het
document al naar uw boekhoudkantoor: corrigeer het met een creditnota.

**Waar staan het voertuig en de datum van de leverancier?**
In de lijst staan ze standaard verborgen, zodat de lijst ook op een kleiner scherm past. Zet ze aan met de kolomkiezer;
op de fiche staan ze altijd.

**Ik wil mijn aankoopfacturen enkel aan mijn boekhouder bezorgen.**
Gebruik **Boekhouding → Bestand naar de boekhouder…**: u laadt enkel de pdf of de foto op, zonder fiche, en ze gaat de volgende ochtend
naar uw boekhoudkantoor. Zie [Een bestand naar de boekhouder](#een-bestand-naar-de-boekhouder).

**De vervaldag klopt niet.**
Laat het veld leeg om ze opnieuw uit de betaaltermijn van de leverancier te laten berekenen, of vul de datum van het
document in.

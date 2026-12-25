---
description: "Medewerkers beheren in CleanOps: gegevens, chauffeur of bijrijder, werkdagen en verlof — voor de ploegen en de werkorders."
---

# Medewerkers

De mensen die u in ploegen en op werkorders inplant. Per medewerker houdt CleanOps de gegevens bij, wie chauffeur
of bijrijder is, op welke dagen iemand werkt, en het verlof.

![De medewerkerslijst van de demo, met Tom Verbeke en Pieter Claeys bovenaan door hun prioriteit](images/medewerkers-lijst.png "Medewerkers")

## Het scherm openen

Klik links in het menu, onder **CRM**, op **Medewerkers**.

## De lijst

Per medewerker ziet u de code, de naam, de gemeente, een telefoonnummer (de gsm, en anders het vaste nummer), met
welk account de aanmelding gebeurt (kolom **App-toegang**, zie [Kantooraccount en app-account](#kantooraccount-en-app-account)),
en of de persoon chauffeur is en actief. Bovenaan staan de medewerkers met de hoogste **prioriteit**, daarna de
anderen op naam.

- **Zoeken** — de cursor staat meteen in het zoekveld. Er wordt gezocht in de code, de naam, de gemeente en het
  telefoonnummer.
- **Tonen** — staat op **Actief**. Kies **Op pensioen** voor wie gepensioneerd is, of **Alles** om ook wie niet
  meer actief is terug te vinden. De teller ernaast zegt hoeveel medewerkers er getoond worden van het totaal.
- **Sorteren** — klik op een kolomtitel; nog eens klikken keert de volgorde om.
- **Exporteren** — via de knop rechtsboven krijgt u de lijst zoals ze nu gefilterd is als bestand.
- **Openen** — dubbelklik op een rij om de fiche van die medewerker te openen.
- **Journaal** — de strook rechts toont de bijlagen en het logboek van de medewerker die u in de lijst aanklikt,
  zonder de fiche te openen.

## Een nieuwe medewerker

Klik op **Nieuwe medewerker**. U krijgt een lege fiche; de velden met een sterretje zijn verplicht. Na
**Bewaren** opent de fiche van de nieuwe medewerker, met de tabbladen erbij.

### Uzelf inplanbaar maken

Een login is nog geen medewerker: wie zich aanmeldt maar geen medewerkersfiche heeft, staat niet op het
[planbord](planning.md#het-planbord) en kan zichzelf geen werk toewijzen. Is dat bij u zo, dan staat er bovenaan het
planbord en deze lijst een kader **U staat niet bij de medewerkers**.

Werkt u zelf ook mee, klik dan op **Mezelf inplanbaar maken…**. Code, naam, postcode en gemeente zijn al ingevuld;
pas ze aan waar nodig en klik op **Mijn fiche maken**. CleanOps maakt uw fiche en koppelt ze aan uw login. U komt
op uw nieuwe fiche uit en vult ze verder aan zoals elke andere.

Werkt u niet mee op de baan, klik dan op het kruisje: deze computer toont het kader niet meer.

## De medewerkerfiche

Bovenaan staan de naam en de code, daaronder de tabbladen **Fiche**, **Verlof** en **Journaal**. Onder Journaal staan
**Bijlagen** en **Logboek**. Het
aantal verlofperiodes staat tussen haakjes in de titel: "Verlof (4)".

![De fiche van Tom Verbeke op het tabblad Fiche, met onderaan het blok Inzet en werkregime](images/medewerker-fiche.png "Medewerkerfiche")

### Het tabblad Fiche

De fiche bestaat uit vier blokken.

**Identificatie**

| Veld | Toelichting |
|---|---|
| Code * | De korte sleutel waarmee de medewerker overal herkend wordt: op een werkorder, in een ploeg, op een werkbon. Hoogstens 5 tekens. |
| Naam * | Hoogstens 30 tekens. |
| Functie | Uit de lijst "Functies medewerker" van de [basistabellen](beheer/basistabellen.md). |

!!! note "De code ligt vast na het aanmaken"
    Bij een bestaande medewerker staat het codeveld grijs. Aan die code hangen alle werkorders, ploegen en
    werkbonnen van de persoon; ze achteraf wijzigen zou die verwijzingen losmaken. Klopt een code niet, maak dan
    een nieuwe medewerker aan en zet de oude op niet-actief.

**Adres** — straat, nummer, postcode, gemeente en land; postcode en gemeente zijn verplicht. Na de postcode biedt
Gemeente de plaatsen van die postcode aan (9800: Deinze, Astene, Vinkt…); u mag ook zelf typen.

**Contact** — telefoon, gsm en e-mail. Een nummer of e-mailadres dat u invult of wijzigt, moet geldig zijn; leeg laten mag.

**Inzet en werkregime**

| Veld | Toelichting |
|---|---|
| Actief | Of de persoon meedraait. Wie niet meer werkt, zet u op niet-actief; de fiche en alle historiek blijven bestaan. Staat er nog werk op zijn naam, dan zegt CleanOps bij het bewaren hoeveel. Daarna toont de fiche een melding met een link naar die werkorders, zodat u ze aan iemand anders geeft. |
| Op pensioen | Een aparte aanduiding naast Actief, zodat u wie gepensioneerd is apart kunt tonen. |
| Opstartdatum | De eerste werkdag. Vóór die dag telt de medewerker niet mee bij het samenstellen van ploegen. |
| Chauffeur, Bijrijder | De rol in een [ploeg](ploegen.md). Iemand kan beide zijn. Voor de [collega's](werkorders.md#collegas) op een werkorder speelt ze geen rol: daar kiest u uit alle actieve medewerkers. |
| Uitsluiten van ploegtelling | De medewerker telt niet mee in de tellingen van [Ploegen](ploegen.md#het-overzicht) (Ingepland, Beschikbaar, Regimevrij). In een ploeg zetten kan wel. |
| Voertuig | Het vaste voertuig van de medewerker. Krijgt een werkorder deze medewerker, dan komt zijn voertuig er vanzelf op — zie [Werkorders](werkorders.md). Op het planbord staat het kenteken onder de naam; daar kiest u ook een [ander voertuig voor een dag of een periode](planning.md#het-voertuig-van-de-dag). Kiest u een ander vast voertuig, dan vraagt CleanOps na het bewaren of ook zijn komende werkorders het nieuwe voertuig krijgen. Een voertuig dat u zelf op een werkorder koos, blijft staan. Een gearchiveerd voertuig komt niet meer op nieuw werk; op de fiche staat er *(gearchiveerd)* achter. |
| Prioriteit | Bepaalt de volgorde: hoger komt bovenaan, in deze lijst en overal waar u een medewerker kiest. Zo staan uw vaste chauffeurs vooraan. |
| Niet in keuzelijsten | Voor een plaatshouder zoals *Afwachten*: een regel in de planning die geen persoon is. |
| Werkregime | De dagen waarop de persoon werkt, met daarnaast het percentage van een voltijdse week. Het verlof telt enkel deze dagen. |
| Kleur in de planning | De kleur waarmee de planning deze medewerker toont: zijn rij op het [planbord](planning.md#het-planbord) en zijn code in de [planningslijst](planning.md#de-planningslijst). Kies een kleur uit het palet, of **Geen kleur**. Het **Voorbeeld** ernaast toont de naam zoals de planning hem toont. |

Klik op **Bewaren** om te bewaren. Ontbreekt er een verplicht veld, dan zegt CleanOps welk. **Annuleren** brengt u
terug naar de lijst zonder te bewaren.

### App-toegang

Onder de blokken staat **App-toegang**: of de medewerker zich kan aanmelden in de [mobiele app](app/aan-de-slag.md). U
ziet het blok als u medewerkers mag bewerken.

![Het blok App-toegang op de fiche van een medewerker, met de stand Geen app-toegang en de knop Toegang geven…](images/medewerker-app-toegang.png "App-toegang")

#### Kantooraccount en app-account

Er zijn twee soorten account, en het blok zegt welk aan de medewerker hangt:

| Account | Waarvoor | Wie maakt het |
|---|---|---|
| **Kantooraccount** | De login voor CleanOps op de computer. Gekoppeld aan een medewerker werkt dezelfde login ook in de app. | ADM-Concept, op uw vraag. |
| **App-account** | Enkel de mobiele app. Daarmee komt de medewerker niet in CleanOps op de computer. | U, met **Toegang geven…** |

Heeft de medewerker al een kantooraccount, geef dan **geen** app-account, maar koppel dat kantooraccount: dan
blijft het bij één login. Vult u bij **Toegang geven…** toch het adres van een kantooraccount in, dan stelt CleanOps zelf
voor om dat account te koppelen.

Wie op kantoor werkt maar niet ingepland wordt, heeft geen medewerkersfiche nodig: geef dat kantooraccount toegang
onder [App-toegang](#app-toegang-voor-kantoor).

#### Een app-account geven

De medewerker meldt zich aan met een e-mailadres en een zelfgekozen wachtwoord. Zo geeft u toegang:

1. Klik op **Toegang geven…**.
2. Vul het **E-mail**-adres in. Staat er één adres op de fiche, dan is het al ingevuld.
3. Klik op **Uitnodigen**.

De medewerker krijgt een mail met een link om een wachtwoord te kiezen. De link blijft 24 uur geldig en werkt één keer.
De mail zegt ook waar de app te vinden is, en met welk e-mailadres de aanmelding gebeurt.

In een proefversie of een omgeving die nog niet vrijgegeven is, vertrekt er geen mail. De link verschijnt dan in het blok, met de knop
**Link kopiëren**: bezorg hem zelf aan de medewerker, bijvoorbeeld via een bericht op de gsm. Verdwenen? **Opnieuw uitnodigen** maakt een nieuwe.

#### Een kantooraccount koppelen

1. Klik op **Kantooraccount koppelen…**.
2. Kies het **Kantooraccount**. De lijst toont enkel wie gekoppeld kan worden: niet wie al aan een andere medewerker
   hangt, niet wie gedeactiveerd is, en niet wie zijn e-mailadres met een andere gebruiker deelt.
3. Klik op **Koppelen**.

Er vertrekt geen mail: de medewerker meldt zich in de app aan met dezelfde login als op de computer, en ziet er het eigen
werk én de schermen die de rol toont.

Kreeg iemand eerder een app-account terwijl er een kantooraccount is, klik dan op **Vervangen door kantooraccount…**
en kies dat kantooraccount. Het app-account wordt verwijderd: daarmee kan niemand zich nog aanmelden.

#### De standen

Wat het blok toont en welke knoppen er staan, hangt af van de stand:

| Stand | Knoppen |
|---|---|
| Geen app-toegang. | **Toegang geven…** maakt een app-account. **Kantooraccount koppelen…** |
| Kantooraccount: de medewerker meldt zich met dezelfde login aan op de computer en in de app. | **Ontkoppelen**. De login op de computer blijft. |
| App-account, uitgenodigd: het wachtwoord is nog niet gekozen. | **Opnieuw uitnodigen** stuurt een nieuwe mail, bijvoorbeeld als de link verlopen is. **Intrekken**. **Vervangen door kantooraccount…** |
| App-account: de medewerker meldt zich aan met het getoonde adres. | **Nieuw wachtwoord** stuurt een link om een nieuw wachtwoord te kiezen; het huidige blijft werken tot dan. **Intrekken**. **Vervangen door kantooraccount…** |
| App-account, toegang ingetrokken. | **Toegang terugzetten**. Had de medewerker nog geen wachtwoord, dan vertrekt er opnieuw een uitnodiging. **Vervangen door kantooraccount…** |

**Intrekken** en **Ontkoppelen** vragen eerst of u het zeker weet, met de naam van de medewerker erbij. Bevestigt u, dan
sluit dat de medewerker meteen uit. Een sessie die al open staat in de app, blijft nog hoogstens een uur werken.

!!! info "Wie geen toegang krijgt"
    Een medewerker die verwijderd, niet actief of met pensioen is, kan zich niet aanmelden: het blok zegt dat, en
    **Toegang geven…** werkt niet. Een e-mailadres dat al bij een andere gebruiker hoort, wordt geweigerd, behalve
    als het een kantooraccount is dat u kunt koppelen: dan stelt CleanOps dat voor.

### App-toegang voor kantoor

Onder **Platformbeheer › App-toegang** staan de kantooraccounts van uw bedrijf. Wie geen medewerkersfiche heeft, geeft
u hier met **Toegang geven** toegang tot de app; **Intrekken** neemt ze weer af. Die persoon meldt zich in de app aan met
dezelfde login als op de computer en ziet er wat de rol toont (zie [De app voor kantoor](app/kantoor.md)). Wie aan
een medewerker gekoppeld is, staat er met de naam van die medewerker en komt al via de eigen fiche binnen.

U ziet de tegel als u medewerkers mag bewerken. Een nieuw kantooraccount vraagt u aan ADM-Concept.

### Het tabblad Verlof

De verlofperiodes, ziektes en andere afwezigheden van de medewerker, de jongste bovenaan: van, tot, soort, halve
dag, het aantal dagen en de omschrijving.

![Het tabblad Verlof van Tom Verbeke, met zijn verlofperiodes en het aantal dagen per periode](images/medewerker-verlof.png "Verlof")

Met **Nieuw verlof** boekt u een periode; dubbelklik op een rij om ze te wijzigen.

![Het venster Verlof wijzigen voor het herfstverlof van Tom Verbeke, met de periode, de soort, de omschrijving en daaronder het aantal verlofdagen](images/medewerker-verlof-venster.png "Verlof boeken")

| Veld | Toelichting |
|---|---|
| Van *, Tot * | De eerste en de laatste dag. Tot mag niet vóór Van liggen. |
| Soort | **Verlof**, **Ziekte** of **Ander**. |
| Halve dag | De periode telt een halve dag minder. |
| Omschrijving | Hoogstens 50 tekens, bijvoorbeeld *Zomerverlof*. Laat u ze leeg, dan komt de soort er te staan. |
| Opmerkingen | Vrije tekst. |

Onder de velden staat hoeveel **verlofdagen** de periode telt. CleanOps rekent ze zelf: de dagen waarop de
medewerker volgens het werkregime werkt, zonder de [feestdagen en sluitingsdagen](beheer/feestdagen.md). Wie van maandag tot donderdag werkt, krijgt voor een
volledige week dus 4 dagen.

Bij soort **Verlof** staat eronder ook het **saldo na deze boeking**: wat de medewerker dat jaar nog overhoudt als u
bewaart. Dat ziet enkel wie het recht heeft om de [verlofsaldi](verlofsaldi.md) te bekijken. Is er voor dat jaar nog geen
toekenning, dan zegt het venster dat.

Staat de medewerker in die periode al op open werkorders of in een ploeg, dan meldt het venster dat. Het verlof
boeken kan gewoon; de melding zegt u waar u de planning moet nakijken.

**Verwijderen** in het venster haalt de periode definitief weg, na een bevestiging. Het
[actielogboek](beheer/actielogboek.md) houdt bij wie ze geboekt, gewijzigd of verwijderd heeft.

### Het tabblad Journaal

**Bijlagen** — de documenten bij deze medewerker, zoals een attest of een doktersbriefje. Met **Bijlage** voegt u een bestand
toe, tot 25 MB; per bijlage past u de omschrijving aan of haalt u ze weg. Zet bij een doktersbriefje de periode in
de omschrijving, dan vindt u het terug bij het juiste verlof.

**Logboek** — wie welk veld van deze medewerker gewijzigd heeft, wanneer, en van welke waarde naar welke. Het nieuwste staat
bovenaan.

## Een medewerker verwijderen

**Verwijderen** onderaan de fiche legt de medewerker in de [prullenbak](beheer/prullenbak.md); van daaruit haalt
u hem terug.

De vraag vóór het verwijderen zegt wat het meeneemt: dat het uw eigen fiche is (dan staat u daarna niet meer in de
planning), dat de medewerker zich niet meer kan aanmelden in de app, dat er daarna geen actieve medewerker meer
overblijft, of hoeveel werkorders er nog te doen staan op zijn naam.

Wie ooit op een werkorder gestaan heeft, verwijdert u beter niet: zet de medewerker op niet-actief. Dan blijft
alles wat aan die persoon hangt leesbaar.

## Veelgestelde vragen

**Een medewerker staat niet in de lijst.**
Kijk bovenaan bij **Tonen**: die staat op de actieve medewerkers. Kies **Alles**. Staat de persoon er dan nog
niet bij, kijk dan in de [prullenbak](beheer/prullenbak.md).

**Een actieve medewerker verschijnt niet bij het samenstellen van een ploeg.**
Kijk op de fiche naar **Uitsluiten van ploegtelling** en naar de **Opstartdatum**.

**Een week verlof telt minder dan 5 dagen.**
CleanOps telt enkel de dagen van het werkregime, en geen feestdagen. Kijk op de fiche naar het werkregime van de
medewerker.

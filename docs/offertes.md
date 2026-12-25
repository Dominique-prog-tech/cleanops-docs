---
description: "Offertes in CleanOps: een prijsofferte maken, opvolgen tot ze aanvaard of verloren is, en van een aanvaarde offerte een werkorder maken."
---

# Offertes

Op Offertes maakt u prijsoffertes voor uw klanten, volgt u ze op tot ze aanvaard of verloren zijn, en maakt u van een
aanvaarde offerte meteen een werkorder.

![De offertelijst van de demo met vier offertes: Verstuurd, Aanvaard, Concept en Verloren, en een rode datum bij Opvolgen](images/offertes-lijst.png "Offertes")

## Het scherm openen

Klik links in het menu, onder **Verkoop**, op **Offertes**. De lijst toont standaard de laatste versie van elke offerte.

## De lijst

| Kolom | Wat erin staat |
|---|---|
| Nr | Het offertenummer. De nummering begint elk jaar opnieuw bij 1. De offertes van het jongste jaar staan bovenaan. |
| Versie | Welke versie van de offerte dit is. |
| Datum, Geldig tot | De offertedatum en tot wanneer de offerte geldt. |
| Klant, Omschrijving | Voor wie, en waarover. |
| Bedrag excl., Totaal | Het bedrag zonder en met btw. |
| Gebruiker | Wie de offerte opgesteld heeft. |
| Status | Concept, Verstuurd, Aanvaard, Verloren of Vervallen. Aanvaard staat in het groen. |
| Opvolgen | Wanneer u de klant opvolgt (op de fiche: **Opvolgen op**). **Rood en vet** bij een verstuurde offerte zodra die datum vandaag is of voorbij. |

Bovenaan kiest u een **Status** en bij **Versies** de **Laatste** of **Alle** versies. Bij **Status** staat ook
**Op te volgen**: de verstuurde offertes waarvan de opvolgdatum vandaag is of voorbij. Klik een offerte aan en open rechts
de strook **Journaal** voor haar bijlagen en logboek. Dubbelklik om de offerte te openen.

Het getal naast **Offertes** in het menu telt de verstuurde offertes die u vandaag of eerder moest opvolgen.

## Een nieuwe offerte

Klik op **Nieuwe offerte**, zoek de klant op naam of klantnummer en klik op de klant. Onder elke naam staat het
adres, zodat u klanten met dezelfde naam uit elkaar houdt. Op de
[klantfiche](klanten.md#de-knoppen-onderaan) staat dezelfde knop.

Is de klant **geblokkeerd**, of aanvaardt hij **geen nieuwe zaken**, dan staat dat bovenaan de nieuwe offerte. Bij *geen nieuwe
zaken* vraagt **Bewaren** eerst *Toch bewaren?*. Hetzelfde gebeurt wanneer u met **Wijzigen…** een andere klant kiest.

Een nieuwe offerte krijgt de datum van vandaag, **Geldig tot** over 30 dagen en **Opvolgen op** over 10 dagen. Ze begint
als **Concept**. Het nummer krijgt ze bij het bewaren: het volgende nummer van het jaar van de offertedatum.

## De offerte

![De offerte van Tuincentrum De Linde: de klant met Wijzigen, de velden en de eerste lijn met haar beschrijving](images/offerte-fiche.png "Een offerte")

De offerte staat in drie blokken: **Offerte**, **Opmerkingen en afdruk** en **Lijnen**.

**Offerte**

| Veld | Wat u invult |
|---|---|
| Klant | Voor wie de offerte is. Met **Wijzigen…** kiest u een andere klant; die geldt voor alle versies van de offerte. |
| Omschrijving | Waarover de offerte gaat, in een paar woorden. Hoogstens 200 tekens. |
| Status | Waar de offerte staat. Zie ook [De status](#de-status). |
| Referentie | Bijvoorbeeld de referentie van de klant. Hoogstens 50 tekens. |
| Offertedatum, Geldig tot, Opvolgen op | De drie datums van de offerte. |

**Opmerkingen en afdruk**

| Veld | Wat u invult |
|---|---|
| Opmerkingen (klant) | Komen op de offerte voor de klant. Met **Tekst invoegen…** eronder zet u een tekst uit [Factuurteksten](beheer/factuurteksten.md) achteraan, in de taal van de klant; daarna past u hem vrij aan. De vermelding bij 6 % btw staat er niet tussen: die hoort op de factuur. |
| Interne opmerkingen | Enkel voor uzelf; ze komen niet op de offerte. |
| Op de afdruk | Of de **Kolommen** (aantal, eenheid, eenheidsprijs) en de **Totalen** op de offerte komen. Zonder kolommen ziet de klant enkel de omschrijvingen en de bedragen per lijn. Zonder totalen staat onder de lijnen **Bedragen zonder btw.**, zodat de klant weet dat er btw bijkomt. |

### De lijnen

Het blok **Lijnen** draagt de lijnen van de offerte.

Elke lijn is een onderdeel van het aanbod.

- Kies eerst een **Tarief**: dat vult de omschrijving, de beschrijving, de eenheid, de eenheidsprijs en de btw-code in één
  keer. U ziet enkel de tarieven in de taal van de klant. Met het potlood ✎ ernaast maakt of kiest u een tarief zonder de offerte te
  verlaten ([Tarieven](beheer/tarieven.md#potlood)).
- Pas de **Omschrijving**, het **Aantal**, de **Eenheid** en de **E.prijs** aan waar nodig. Een lijn zonder tarief kan
  ook.
- Kies een **Btw-code**. Die is verplicht; het percentage komt uit de btw-code.
- De knop **⋯** achteraan de lijn opent een menu: **Omhoog** en **Omlaag** verschuiven de lijn, **Regel dupliceren** maakt
  er een kopie van eronder, **Regel verwijderen** haalt ze weg.
- Staat er nog geen tarief op de lijn en mag u tarieven beheren, dan maakt **Bewaren als tarief…** er meteen een tarief van: u kiest een code en de rest komt van de lijn.
- In hetzelfde menu opent **Beschrijving** de **beschrijving** van de lijn: een langere tekst die op de offerte en op de
  werkorder komt. Het label zegt of er al een is: *toevoegen*, *tonen* of *verbergen*.

**+ Regel toevoegen** zet er een lege lijn onder. Onderaan staan het totaal zonder en met btw.

### Bewaren

Een offerte in concept bewaart u met **Bewaren**. Is ze al verstuurd, aanvaard of verloren, dan vraagt CleanOps wat u wilt:

- **Bewaren / nieuwe versie**: de klant houdt de versie die hij kreeg, en uw wijzigingen worden een nieuwe versie met
  hetzelfde nummer. Die begint op **Concept**, want ze is nog niet vertrokken; koos u op het scherm zelf een andere
  **Status**, dan geldt die.
- **Versie overschrijven**: de wijzigingen vervangen de huidige versie.

Ontbreekt er iets, zoals een btw-code op een lijn, dan zegt CleanOps wat.

## De versies

Het tabblad **Versies** toont alle versies van de offerte, de nieuwste bovenaan. **Openen** toont een oudere versie,
**Activeren** maakt ze weer de actuele.

![Het tabblad Versies van een offerte met twee versies, waarvan versie 2 de actuele](images/offerte-versies.png "Versies")

**Meer… → Nieuwe versie beginnen** kopieert de bewaarde offerte naar een nieuwe versie in concept. Wijzigingen die nog niet
bewaard zijn, gaan daarbij niet mee; gebruik daarvoor **Bewaren / nieuwe versie**. Staan er zulke wijzigingen op het
scherm, dan vraagt CleanOps eerst of u ze wilt achterlaten — net als bij **Dupliceren**, een oudere versie weer actief
maken en een werkorder maken uit de offerte.

Van een offerte is altijd precies één versie de actuele. Verwijdert u de actuele versie, dan gaat enkel die weg en wordt de vorige
weer de actuele; het venster zegt welke. Zet u ze terug uit de [prullenbak](beheer/prullenbak.md), dan is zij het weer, tenzij er
intussen een nieuwere versie is.

Maakt u een werkorder uit een oudere versie, dan vraagt CleanOps eerst of u die bedoelt. Bevestigt u, dan neemt de werkorder de
tekst en de bedragen van die versie over, en is die weer de actuele.

## De andere knoppen

**Status…**, **Werkorder maken**, **Offerte online…**, **Voorschotfactuur**, **Nieuwe versie beginnen** en **Dupliceren…**
staan onder **Meer…** onderaan de fiche, zodat de knoppen op één rij blijven.

| Knop | Wat hij doet |
|---|---|
| Status… | Zet de status, bijvoorbeeld op **Aanvaard** of **Verloren**, zonder de offerte te openen voor wijzigingen. |
| Mailen… | Mailt de offerte met de PDF naar de klant — zie [Mailen](#mailen). |
| Herinnering mailen… | Staat er in de plaats van **Mailen…** zolang de offerte op **Verstuurd** staat. Mailt de offerte opnieuw, met de herinneringstekst — zie [Een herinnering](#een-herinnering). |
| Werkorder maken | Maakt een werkorder op het adres van de klant, met de omschrijving en de lijnen van de offerte als werk en het bedrag zonder btw. De bijlagen van de offerte gaan mee. De offerte komt op **Aanvaard**. Heeft de offerte lijnen met verschillende btw-codes, bijvoorbeeld 6 % en 21 %, dan staat er één lijn per btw-code op de werkorder, elk met haar eigen bedrag. Is er al een werkorder uit deze offerte gemaakt, dan krijgt de nieuwe geen bedrag en zegt CleanOps dat; bij verschillende btw-codes kiest u dan ook de btw-code zelf. |
| Offerte online… | Zet de offerte op een pagina waar de klant ze aanvaardt of weigert — zie [Online laten aanvaarden](#online-laten-aanvaarden). |
| Voorschotfactuur | Enkel op een **aanvaarde** offerte, als u mag factureren. Een percentage of een bedrag zonder btw, verdeeld over de btw-tarieven van de offerte — het venster toont de verdeling vóór u aanmaakt. De facturatie stelt dit voorschot voor bij het werk van deze offerte; zie [Facturatie](facturatie.md#een-voorschot-op-een-offerte). |
| Dupliceren… | Maakt een nieuwe offerte met een eigen nummer op basis van deze, voor dezelfde of een andere klant. De lijnen, de omschrijving en de opmerkingen voor de klant gaan mee; de referentie en de interne opmerking niet. U staat als gebruiker op het duplicaat. |
| Afdrukvoorbeeld | Toont de offerte als PDF, in de taal van de klant. **Downloaden** bewaart ze. Achteraan staan, op een eigen blad, de algemene voorwaarden uit de [bedrijfsfiche](beheer/bedrijfsfiche.md#algemene-voorwaarden) in de taal van de offerte — als ze daar ingevuld zijn. Het voorbeeld toont de bewaarde offerte: hebt u iets gewijzigd dat nog niet bewaard is, dan vraagt CleanOps eerst of u wilt bewaren, en toont daarna het voorbeeld. Bij een offerte die al naar de klant is, bewaart die vraag in een **nieuwe versie**; wilt u de versie overschrijven, annuleer dan en gebruik **Versie overschrijven**. |
| Verwijderen | Verplaatst de offerte naar de [prullenbak](beheer/prullenbak.md), na een bevestiging. Staat ze online, dan trekt CleanOps ook de link in. |

### De status

| Status | Betekenis |
|---|---|
| Concept | Nog in opmaak, niet naar de klant. |
| Verstuurd | Bij de klant. **Mailen…** zet een concept vanzelf op Verstuurd. De opvolgdatum telt. |
| Aanvaard | De klant gaat akkoord. **Werkorder maken** zet de offerte zelf op Aanvaard. |
| Verloren | De klant gaat niet in op de offerte. |
| Vervallen | De offerte is niet meer geldig. |

## Mailen

**Mailen…** stuurt de offerte met de PDF als bijlage naar de klant. Het venster opent met alles al ingevuld:

![Het venster Mailen voor een offerte van Camping Zonnedal met Aan, het facturatieadres als vinkje onder Cc, Onderwerp, het Bericht, de Bijlage en de Afzender, met de knop Versturen](images/offerte-mailen.png "Mailen")

- **Aan** — het e-mailadres van de klant. Zijn andere adressen, zoals dat voor facturen, staan er als vinkje onder **Cc**.
- **Onderwerp** en **Bericht** — de mailtekst voor een offerte, in de taal van de klant, met het nummer en de datum tot
  wanneer de offerte geldig is. U stelt die tekst in bij [Mailteksten](beheer/mailteksten.md); hier past u ze aan voor deze
  ene mail.
- Onderaan staan de **Bijlage** en de **Afzender**. Vanaf versie 2 draagt de bijlage het versienummer, bijvoorbeeld
  *offerte-12-versie-2.pdf*. Met **Bekijken** naast de bijlage opent u ze in een afdrukvoorbeeld; wat u in het venster al aanpaste, blijft staan.
  Rechts bovenaan opent **Klantfiche ↗** de fiche van de klant in een nieuw tabblad.
- **Bestand meesturen** — sleep een eigen bestand in het vak of klik erop, bijvoorbeeld een plan. Hooguit 10 MB per bestand en
  20 MB samen.

Klik op **Versturen**. De mail vertrekt echt naar de klant. Een offerte in concept staat daarna op **Verstuurd**; een
aanvaarde, verloren of vervallen offerte houdt haar status.

Een paar dingen om te weten:

- De mail draagt de **bewaarde** offerte, net als het afdrukvoorbeeld. Hebt u iets gewijzigd dat nog niet bewaard is, dan opent
  het mailvenster niet en vraagt CleanOps eerst te bewaren.
- Werd de offerte gewijzigd of verstuurd terwijl het mailvenster openstond, dan vertrekt de mail niet en zegt het venster waarom.
  Sluit het en open het opnieuw.
- Mailen kan enkel op de **actuele versie**. Een oudere versie heeft geen knop **Mailen…**.
- Toont de offerte haar totalen niet op de afdruk, dan noemt de mail het totaal ook niet.
- Ook in het **Afdrukvoorbeeld** staat een knop om de offerte door te sturen per mail.

### Een herinnering

Zolang de offerte op **Verstuurd** staat, mailt **Herinnering mailen…** ze opnieuw, met de herinneringstekst uit
[Mailteksten](beheer/mailteksten.md) en de PDF erbij. Een herinnering verandert niets aan de offerte: de status en de
opvolgdatum blijven. Wilt u later opnieuw opvolgen, pas dan zelf de opvolgdatum aan.

Op een verstuurde offerte staat daarom **Herinnering mailen…** in de plaats van **Mailen…**. Wilt u de offerte zelf opnieuw
mailen, gebruik dan **Doorsturen per mail** in het **Afdrukvoorbeeld**; CleanOps vraagt eerst of u ze opnieuw wilt mailen.

### Het tabblad Mails

Onder **Journaal** toont **Mails** wat er over deze versie van de offerte gemaild werd: wanneer, aan wie, of de mail
afgeleverd is, de tekst zoals ze vertrok (**Tekst tonen**) en de PDF die meeging.

![Het tabblad Mails van een offerte: een mail met de status Afgeleverd, het onderwerp, Aan, de verstuurde PDF en Tekst tonen](images/offerte-mails.png "Mails")

## Online laten aanvaarden

Met **Meer… → Offerte online…** zet u de offerte op een pagina waar de klant ze bekijkt en meteen aanvaardt of weigert.
Om te aanvaarden typt de klant zijn naam en vinkt hij zijn akkoord aan. Zijn antwoord komt vanzelf op de offerte terecht.

![Het venster Offerte online voor een offerte van Camping Zonnedal: online sinds, geldig tot, de link met Kopiëren en Bekijk zoals de klant, en de knoppen Opnieuw voorleggen, Mailen…, Intrekken en Sluiten](images/offerte-online.png "Offerte online")

### De offerte online zetten

1. Open de offerte en klik op **Meer… → Offerte online…**.
2. Het venster zegt wat de klant krijgt. Klik op **Online zetten**.
3. Het venster toont de link. Stuur hem naar de klant met **Mailen…**, of kopieer hem met **Kopiëren**.

Online zetten kan enkel als:

- de offerte bewaard is: hebt u iets gewijzigd dat nog niet bewaard is, dan vraagt CleanOps eerst te bewaren;
- het de **actuele versie** is;
- de offerte op **Concept** of **Verstuurd** staat;
- de datum bij **Geldig tot** niet voorbij is. Pas hem anders eerst aan.

Kan het niet, dan zegt CleanOps waarom zodra u op **Offerte online…** klikt.

De link blijft open tot het einde van de dag bij **Geldig tot**. Staat daar geen datum, dan blijft hij 30 dagen open. Het
venster toont tot wanneer.

### Wat de klant ziet

- De pagina staat in de taal van de klant, met het nummer en de omschrijving van de offerte. De volledige offerte zit als PDF
  bij uw mail.
- Het totaal staat er enkel als de offerte haar totalen afdrukt (**Totalen** onder **Op de afdruk**). Anders zegt het venster
  dat het totaal niet op de pagina staat.
- Hebt u algemene voorwaarden in de taal van de klant op de [bedrijfsfiche](beheer/bedrijfsfiche.md#algemene-voorwaarden), dan
  gaat de klant ook daarmee akkoord.
- De klant kan één keer antwoorden. Daarna toont de link enkel nog zijn antwoord.

Met **Bekijk zoals de klant ↗** opent u de pagina zoals de klant ze ziet, met een gele balk erboven. De knoppen werken daar
niet: zo aanvaardt u niets per ongeluk. Stuur die link nooit naar de klant.

### De link in de mail

Staat de offerte online, dan zet **Mailen…** de link in de mail, in een eigen alinea: *U kunt deze offerte ook online
bekijken en meteen aanvaarden of weigeren*. Dat geldt ook voor **Herinnering mailen…**. Waar die alinea staat, bepaalt
`{{document.onlinelink}}` in de mailtekst (zie [Mailteksten](beheer/mailteksten.md#de-plaatshouders)). Ontbreekt die
plaatshouder in uw eigen tekst, dan komt de alinea onderaan. Staat de offerte niet online, dan komt er geen alinea.

**Mailen…** in het venster Offerte online sluit het venster en opent het gewone mailvenster.

### Geopend

Zolang de klant niet geantwoord heeft, staat er bovenaan de offerte een grijze regel, bijvoorbeeld:
*Online sinds 06/12/2026, geldig tot 23/12/2026. Geopend op 07/12/2026 om 09:14, 2 keer (laatst op 08/12/2026 om 16:40).*

- Een opening telt pas wanneer iemand op de pagina iets doet: scrollen, tikken of klikken. Zo telt een beveiliging die de
  link vooraf test, niet mee.
- Er staat **geopend**, niet gelezen. CleanOps weet ook niet wie de pagina opende: een link kan doorgestuurd worden.
- Opent u de link zelf, dan telt dat mee. **Bekijk zoals de klant** telt niet.
- Legt u een nieuwe versie voor, dan begint de telling opnieuw.
- Kan CleanOps het op dat moment niet nagaan, dan staat er niets over het openen. Dat betekent dus niet dat niemand de pagina
  opende.

### Een nieuwe versie voorleggen

Maakt u een nieuwe versie van een offerte die online staat, dan toont de link nog de vorige versie. Het venster zegt welke
versie online staat. Klik op **Opnieuw voorleggen**: de nieuwe versie komt achter dezelfde link, en de klant hoeft geen
nieuwe link te krijgen.

### De offerte wijzigen terwijl ze online staat

Wijzigt u de offerte zelf, bijvoorbeeld een prijs, met **Versie overschrijven**, dan ziet de klant achter de link nog de vorige inhoud.
Bovenaan de offerte staat dan in het oranje: *Deze offerte is gewijzigd sinds ze online staat. Achter de link ziet de klant nog de vorige
inhoud, voor € 1.000,00 incl. btw.* Het mailvenster zegt hetzelfde.

Klik op **Opnieuw voorleggen…** en leg de offerte opnieuw voor: dezelfde link toont dan de nieuwe inhoud. Doet u dat niet en antwoordt de
klant intussen, dan bewaart CleanOps zijn antwoord, maar verandert de status van de offerte niet: hij zag iets anders dan wat er nu staat.

Een interne opmerking of een andere opvolgdatum telt niet als wijziging: die ziet de klant niet.

### Intrekken

Met **Intrekken** haalt u de offerte offline. De klant kan ze dan niet meer aanvaarden of weigeren; wie de link opent,
krijgt een melding. Een ingetrokken link komt niet terug: zet u de offerte later opnieuw online, dan komt er een nieuwe link.

### Het antwoord van de klant

Antwoordt de klant, dan verwerkt CleanOps dat vanzelf:

- **Aanvaard** — de offerte komt op **Aanvaard**. Een werkorder wordt niet vanzelf gemaakt: dat doet u met
  **Meer… → Werkorder maken**.
- **Geweigerd** — de offerte komt op **Verloren**.

Bovenaan de offerte staat dan wie antwoordde en wanneer, bijvoorbeeld *Online aanvaard door Els Peeters op 08/12/2026 om
16:42.* De naam is die welke de klant typte. CleanOps stuurt u ook een mail, naar het e-mailadres op uw
[bedrijfsfiche](beheer/bedrijfsfiche.md). Staat daar geen adres, dan komt er geen mail; de offerte toont het antwoord wel.

Bij het antwoord bewaart CleanOps als bewijs wat de klant zag en deed: zijn keuze, de naam die hij typte, het tijdstip, het
IP-adres en de browser, de akkoordtekst, de titel en het bedrag zoals hij ze zag, en de taal.

![De offerte van Tuincentrum De Linde met bovenaan in het groen: Online aanvaard door Els Peeters, met datum en uur](images/offerte-online-aanvaard.png "Online aanvaard")

!!! warning "Een oranje melding: het antwoord werd niet toegepast"
    Soms kan CleanOps het antwoord niet op de offerte zetten, bijvoorbeeld omdat u ze intussen zelf op **Aanvaard** of
    **Verloren** zette, de link introk, de offerte wijzigde zonder ze opnieuw voor te leggen, of er een nieuwere versie bestaat
    die nog niet online staat. Dan staat het antwoord in het oranje bovenaan de offerte, met de reden, en verandert de status niet. De klant zag wel "Bedankt" en denkt dat het
    geregeld is: neem contact met hem op.

## Meerwerk uit de app

Ziet een medewerker ter plaatse werk dat niet in de opdracht staat, dan stelt hij het voor in de
[mobiele app](app/werkorder.md#meerwerk): wat en hoeveel, met foto's, maar zonder prijzen. Elk voorstel wordt een offerte
in **Concept** voor de klant van de werkorder.

- Het menu **Meerwerk** onder Verkoop toont de voorstellen die nog in concept staan. De rode teller telt ze.
- Bovenaan de offerte staat **Meerwerk uit de app op werkorder …**, met het adres van die werkorder. Klik op het nummer om
  de werkorder te openen. De medewerker staat er als opsteller.
- De lijnen hebben nog geen prijs. Had de werkorder een btw-code, dan staat die al op de lijnen; anders kiest u er een.
  Vul de prijzen aan en bewaar. De foto's van de medewerker staan bij de bijlagen.
- Zodra de offerte niet meer in concept staat (verstuurd, aanvaard of verloren) of verwijderd is, telt ze niet meer mee.
  De medewerker ziet in de app hoe ver het voorstel staat.

## Het tabblad Journaal

Rechts bovenaan staat het tabblad **Journaal**. Daaronder staan **Bijlagen** — documenten bij de offerte, zoals een plan of
een foto —, **Mails** (zie hierboven) en **Logboek**: wie wat wijzigde en wanneer.

## Veelgestelde vragen

**Ik zie geen knop Mailen… of Herinnering mailen….**
U bekijkt een oudere versie, of u hebt niet het recht om offertes te bewerken. Er staat altijd één van de twee: op een
offerte op **Verstuurd** **Herinnering mailen…**, anders **Mailen…**.

**Ik zie geen Offerte online… onder Meer….**
U bekijkt een oudere versie, of u hebt niet het recht om offertes te bewerken.

**De klant zegt dat hij aanvaard heeft, maar de offerte staat nog op Verstuurd.**
Kijk bovenaan de offerte. Staat er een oranje melding, dan werd het antwoord niet toegepast; de reden staat erbij. Staat er
niets, dan kwam er geen antwoord binnen: misschien sloot de klant de pagina vóór hij op **Offerte aanvaarden** klikte.

**Staat er "Nog niet geopend", heeft de klant de mail dan niet gekregen?**
Niet noodzakelijk. Het zegt enkel dat niemand op de pagina iets deed. Kijk bij **Mails** onder **Journaal** of de mail
afgeleverd werd.

**Waarom staat het totaal niet in de mail?**
De offerte drukt haar totalen niet af (het vinkje onder **Op de afdruk**). Dan verzwijgt de mail het ook, en het venster
zegt dat die gegevens leeg blijven.

**Een tarief staat niet in de keuzelijst.**
U ziet enkel de tarieven in de taal van de klant die niet gearchiveerd zijn. Staat er geen enkel tarief in die taal, dan
zegt het scherm dat. Tarieven beheert u in [Tarieven](beheer/tarieven.md).

**Waarom heeft een nieuwe offerte nummer 1?**
De nummering begint elk jaar opnieuw, zoals in de vorige toepassing. Het jaar komt van de offertedatum.

**Onder Meer… staat geen Werkorder maken.**
Daarvoor is het recht om werkorders te bewerken nodig.

**Ik krijg de melding "iemand anders heeft … intussen ook gewijzigd".**
Een collega bewaarde hetzelfde veld terwijl uw fiche openstond. Van uw wijzigingen is niets bewaard. Open de fiche opnieuw: u
ziet dan wat er nu staat en kunt uw wijziging opnieuw ingeven. Wijzigde uw collega een ánder veld dan u, dan krijgt u deze
melding niet: beide wijzigingen blijven staan.
De lijnen van een offerte tellen als één geheel: wijzigden u en een collega allebei de lijnen, dan krijgt wie als tweede bewaart
deze melding.

## Zie ook

- [Klanten](klanten.md)
- [Werkorders](werkorders.md)
- [Tarieven](beheer/tarieven.md)
- [Mailteksten](beheer/mailteksten.md)

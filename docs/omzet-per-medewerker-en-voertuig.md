---
description: "Omzet per medewerker en voertuig in CleanOps: het uitgevoerde werk per periode, excl. btw, per uitvoerder of per voertuig, met export naar Excel."
---

# Omzet per medewerker en voertuig

Hoeveel werk er in een periode uitgevoerd werd en voor welk bedrag, per medewerker of per voertuig. Het overzicht telt het
**uitgevoerde** werk, ook wat nog niet gefactureerd is.

![Het overzicht Omzet per medewerker en voertuig met de periode Deze maand, per medewerker, en het totaal](images/omzet-overzicht.png "Omzet per medewerker en voertuig")

## Het scherm openen

Klik in het menu onder **Verkoop** op **Omzet**. Het scherm heet Omzet per medewerker en voertuig.

## Periode en indeling

Bovenaan kiest u de **periode**: deze week, vorige week, deze maand, vorige maand of dit jaar. Een week loopt van maandag tot
zondag. Onder de keuzes staan de datums van de periode, met het totaal erachter.

Met de tweede keuzelijst kiest u de indeling:

- **Medewerker** — per uitvoerder van de werkorder. Een [collega](werkorders.md#collegas) telt niet mee. Werk zonder uitvoerder staat onder
  *(niet toegewezen)*.
- **Voertuig** — per voertuig van de **werkorder**. Werk zonder voertuig staat onder *(geen voertuig)*.

Het voertuig komt van de werkorder en niet van de medewerker. Wisselt een medewerker van wagen, dan blijft de omzet van
vroeger bij de wagen waarmee het werk gedaan werd. Hoe een werkorder haar voertuig krijgt, leest u bij
[Werkorders](werkorders.md).

Onder de werkbalk staat het **totaal**: het aantal werkorders en de omzet, voor beide indelingen hetzelfde.

## De lijst

| Kolom | Wat het is |
|---|---|
| Medewerker of Voertuig | wie of waarmee het werk gedaan werd |
| Werkorders | hoeveel werkorders er in de periode uitgevoerd werden |
| Omzet excl. btw | de som van de bedragen van die werkorders, zonder btw |
| Zonder bedrag | hoeveel van die werkorders geen bedrag hebben, of een tarief waarvan de prijs nog niet ingevuld is — ze tellen met 0 mee |

De lijst staat op de hoogste omzet eerst.

!!! note "Werkorders zonder bedrag"
    Een uitgevoerde werkorder zonder bedrag telt mee in het aantal, met 0 in de omzet. De kolom **Zonder bedrag** en de melding
    onder de werkbalk zeggen hoeveel dat er zijn, zodat een lagere omzet niet onverklaard blijft.

## Exporteren naar Excel

Klik op **Exporteren** rechtsboven. U krijgt de rijen zoals ze getoond worden, met de gekozen periode en indeling.

## Veelgestelde vragen

**Een werkorder van vorige week staat er niet in.**
Ze heeft nog geen uitvoeringsdatum, of die valt buiten de gekozen periode. Het overzicht telt op de dag van uitvoering, niet op
de geplande dag of de factuurdatum.

**Het totaal verschilt van de facturen van de maand.**
Het overzicht telt het uitgevoerde werk, ook wat nog niet gefactureerd is, en zonder btw. Een factuur kan werk van een andere
maand bundelen.

## Zie ook

- [Medewerkers](medewerkers.md) — het vaste voertuig van een medewerker
- [Werkorders](werkorders.md)
- [Facturatie](facturatie.md)

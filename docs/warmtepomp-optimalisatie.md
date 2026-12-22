# Optimalisatie LG Therma V HN0913T – woning Eelderwolde (label A++)

*Opgesteld 11-11-2026 op basis van foto's van installatie, display, installateursmenu en de
vloerverwarmings-/ventilatietekening. Buitentemperatuur tijdens de metingen: 3 °C.*

---

## Huidige stand (bijgewerkt 22-12-2026)

Dit document is ook een logboek: de secties hieronder beschrijven de situatie op de datum die erbij staat.
Wat nu geldt:

| Onderdeel | Stand nu | Toelichting |
|---|---|---|
| Regeling | Vaste watertemperatuur op het hoofdscherm, volgens de tabel in §1b | Voor 21 °C in de woonkamer, op het gemiddelde van vandaag en morgen: boven 3 °C → **23**; 0–3 → **24**; −3–0 → **25**; −6–−3 → **26**; kouder → **27** |
| Thermostaten (DT4) | woonkamer **21,5 °C**, slaapkamer **18,5 °C** | De woonkamer-DT4 is een bovengrens; het water doet het werk |
| Stille modus | uit | |
| Warm water | **48 °C**, hysterese 3, in de winter geen rooster | |
| Elektrisch element | **werkt niet** (vastgesteld 27-11); de installateur komt | De ontsmetting blijft op 55–58 °C steken; de LG-teller telt soms 3 kW die er niet is |
| *Gebruik de tankverwarmer* | advies **Niet gebruiken** | Nog niet bevestigd dat dit zo staat |
| *Verwarmer aan-temperatuur* | −3 °C; advies **−10 °C** | |
| Energiebewaking | **LG 3Ø, 3 kW** (sinds 27-11) | De installateur bevestigt het vermogen van het element |
| Legionella-ontsmetting | advies tot de reparatie: **55 °C, 30–60 min, vrijdag 01:00** | Nog niet bevestigd dat dit zo staat (was 67 °C, vrijdag 12:00). Na de reparatie: **60 °C, 10 min, vrijdag 12:00** (§4.3) |
| Dure dagen (dynamisch tarief) | 's nachts voorladen (water +2 °C, DT4 22), overdag water 23 °C en de boiler niet bijwarmen | Uitgewerkt voor 3 en 4 december (§7b) |

Gemeten COP met deze stand (november): ≈ 2,8–2,9 bij 2–3 °C en ≈ 3,7–4 bij 5–8 °C. Op een zeer vochtige dag rond 0 °C
(24-11) was het 2,26; de Pulse geeft geen aanwijzing voor spookverbruik op die dag. De simulator is op 22-12 opnieuw afgestemd, op de
dagen die wel met de Pulse zijn gecontroleerd. Bij 21 °C in de woonkamer rekent hij ≈ 2.960 kWh per jaar op de
LG-teller, tegen ≈ 3.230 kWh met de oude instellingen en ≈ 2.880 kWh met de installateur.

**Controle met de slimme meter (12 november t/m 21 december):** het huis zonder auto gebruikte 952 kWh. Met ≈ 9 kWh per dag
voor het huishouden blijft ≈ 586 kWh over voor de warmtepomp; de simulator rekent 587 kWh (op ≈ 12 % na zeker, want het
huishouden is geschat). Zonder de auto betaalde het huis in die maanden ≈ **€ 0,42 per kWh**: de warmtepomp kostte dus
≈ € 6 per dag. Het actuele bedrag hangt van het weer en de prijs af. Zie §8 en het reviewrapport.

**Voor de installateur:** element en thermische beveiliging, vermogen voor de energiebewaking, *Gebruik de
tankverwarmer*, *Verwarmer aan-temperatuur*, en de ontsmetting terug naar 60 °C.

---

## 1. In het kort

De warmtepomp **pendelt**: vanavond ruim **2 starts per uur** (≈ 50 per etmaal bij 3 °C), met
draaitijden van gemiddeld 16 minuten en pauzes van 11 minuten. De oorzaak is vooral dat de
**stooklijn veel te hoog staat** voor dit huis. De LG mikt bij 3 °C buiten op ≈ 34 °C
retourwater, terwijl het huis al warm genoeg is bij ≈ 22 °C retour. De pomp haalt zijn eigen doel dus
nooit, jaagt de compressor elke cyclus omhoog en wordt dan van buitenaf (thermostaat of
roomsensor) stilgezet.

**Top-6 aanpassingen (in volgorde van effect):**

| # | Wat | Op 11-11 | Advies |
|---|-----|----|--------|
| 1 | Stooklijn (Seizoensgeb. auto temp, op *Invoer*) | −10 °C → 45 °C / +20 °C → ≈19 °C | **−10 °C → 27 °C / +10 °C → 22 °C** (voor 21 °C; voor 20 °C: 26 / 21) |
| 2 | Hysterese verwarmingswater | Aan −2,0 / Uit +2,0 | **Aan −2,0 (laten) / Uit +3,0** |
| 3 | Temperatuursensor selecteren | (niet gefotografeerd) | **Water** (de bediening hangt in de berging) |
| 4 | Honeywell DT4 woonkamer | 20 °C, fabrieksinstellingen (Cr 6, Ot 1 min) | **0,5 °C boven de gewenste kamertemperatuur** (begrenzer); parameters Cr/Ot op fabriekswaarde laten |
| 5 | Legionella-ontsmetting | 67 °C, vrijdag 12:00 | **60 °C**, vrijdag 12:00, 10 min, zodra het element werkt (tot dan: 55 °C, 30–60 min, vrijdag 01:00) |
| 6 | Stille modus | continu aan | **Alleen 's nachts** (schema) of uit |

Interactieve simulator van deze installatie, geijkt op de meting: [simulator](simulator.html) (`docs/simulator.html`). Daarin zitten
ook je zonnepanelen, het dynamische tarief en het warmwatergebruik van het gezin.

Daarnaast: de **berging** (3 groepen, staat nu op 21 °C) en de **slaapkamergroepen** waterzijdig
terugregelen in plaats van via de thermostaat, en de **twee groepspompen** zo laag mogelijk zetten.

**Gemeten COP (Samenvatting Energie ÷ Warmteafgifte):** dit jaar **2,2**, november **3,1**,
vandaag **2,7**. Voor deze unit bij vloerverwarming met ≈ 25 °C aanvoer is **4–4,5 of hoger**
haalbaar *(bijgesteld na de metingen: ≈ 2,8–3,0 bij 0–3 °C en ≈ 3,5–4 bij 5–8 °C, zie Huidige stand)*. Er valt dus veel te winnen. Bij een jaar-COP van 3,5–4 had dezelfde warmte (5.382 kWh)
dit jaar ≈ **860–1.060 kWh minder stroom** gekost (zie §3.3 en §8).

> **Let op garantie:** LG schrijft voor dat installateursinstellingen door een erkende installateur
> worden gewijzigd. Bespreek de wijzigingen in het installateursmenu met je installateur of laat
> hem/haar ze doorvoeren. De thermostaatinstellingen, DHW-temperatuur, AI-correctie en stille modus
> zijn gebruikersinstellingen.

---

## 1b. Zelf te doen, zonder installateursmenu: vaste watertemperatuur

De AI-correctie gaat op de LG maar tot **−5**. Met de huidige stooklijn (doel ≈ 34 °C retour bij 3 °C)
is dat te weinig; effect komt pas rond −10 tot −12. Wat wel werkt zonder installateur: zet de LG op het
hoofdscherm van **AI (Auto)** naar **Verwarmen (zon)** met een **vaste watertemperatuur**. Omdat er op
*Invoer* wordt geregeld, is dat de **retourtemperatuur**. Toegestaan bereik: 15–45 °C.

**Stel deze vaste watertemperatuur in, afhankelijk van het weer** (gemiddelde buitentemperatuur van de
komende dag(en), bijv. van de weerapp voor Eelde):

| Gemiddelde buitentemperatuur (komende 24 uur) | Water voor woonkamer **21 °C** |
|---|---|
| boven 3 °C | **23 °C** |
| 0 tot 3 °C | **24 °C** |
| −3 tot 0 °C | **25 °C** |
| −6 tot −3 °C | **26 °C** |
| kouder dan −6 °C | **27 °C** |
| **Woonkamer-DT4** (bovengrens) | **21,5 °C** |

Voor 20 °C in de woonkamer: overal één graad lager water (maar nooit onder 22 °C, anders start de LG
pas als het water onder de kamertemperatuur zakt) en de DT4 op 20,5 °C. *(Bijgewerkt 18-11: met 23 °C
water bij 5–8 °C buiten bleef de woonkamer op 21,5 °C staan, de grens van de thermostaat. De grens
tussen 23 en 24 °C water schuift daarom van 6 naar 3 °C.)* *(Bijgewerkt 14-11:
gemeten gaf 23 °C water bij ≈ 3,5 °C buiten 20,5 °C in de woonkamer; de eerdere tabel lag ≈ 1 °C te
laag.)*

Verder: slaapkamer-DT4 op wat je daar wilt (nu 18,5 °C), geen nachtverlaging, stille modus uit, warm
water op 48 °C zonder rooster (zie 17–18 november), groepspompen op HD1 en eventueel de berging
teruggeregeld (§6). De DT4-parameters (Cr, Ot) hoeven dan niet te veranderen: omdat de DT4 een
halve graad boven het doel staat, schakelt hij vrijwel nooit (§5). Staat hij er precies op (bijv. 21,0 °C bij
een doel van 21), dan gaat hij weer schakelen en pendelt de warmtepomp: bij 3 °C ≈ 24 starts per dag
in plaats van 0–1.

**Weer in Eelderwolde** (Open-Meteo, uurwaarden): 11-11 gemiddeld **3,0 °C** (0,4–5,0) met **94 %**
luchtvochtigheid; 12-11 gemiddeld **5,2 °C** (−0,3–9,0) met **82 %**. Verwachting 13–19 november:
gemiddeld 4,5–8 °C, 80–92 %. Gebruik voor de stand de tabel hierboven met het gemiddelde van de
komende 24 uur, niet de temperatuur op dat moment: de vloer reageert pas na uren.

**25 °C, zoals nu ingesteld, is te hoog.** Bij 2–3 °C buiten gebruikt het huis maar ≈ 22 °C retour. Bij
25 °C haalt de warmtepomp zijn doel nooit en blijft de DT4 hem uitzetten: volgens de simulator nog
steeds ≈ 60 starts per dag. Bij 22 °C draait hij vrijwel continu.

| Simulator (bijgewerkt 14-11; stand 22-12 zie Huidige stand) | Stroom LG per jaar | COP over het jaar | Starts per jaar |
|---|---|---|---|
| Oud (AI, stooklijn 45/19), woonkamer 21 °C | ≈ 3.410 kWh | 2,6 | ≈ 9.500 |
| **Zelf: vast volgens de tabel, 21 °C** | **≈ 3.040 kWh (−370)** | **2,9** | **≈ 1.250** |
| Installateur: stooklijn 27/22, hysterese −2/+3, legionella 60 °C, 21 °C | ≈ 2.860 kWh (−550) | 3,0 | ≈ 500 |
| Zelf: vast volgens de tabel, 20 °C | ≈ 2.850 kWh | 2,9 | ≈ 1.350 |
| Installateur, 20 °C (stooklijn 26/21) | ≈ 2.670 kWh | 3,0 | ≈ 450 |

21 °C kost ≈ 190 kWh per jaar (≈ 7 %) meer dan 20 °C. Bij het weer van deze week (5,5 °C, 86 %): oud bij 21 °C 16,1 kWh per dag, COP 2,8,
46 starts; met de tabel 13,9 kWh per dag, COP 3,2, 4 starts. De stooklijn van de installateur levert
ongeveer hetzelfde op; het verschil is dat die zich vanzelf aan het weer aanpast. Het nadeel van zelf doen: bij omslaand weer
moet je de waarde zelf bijstellen. Doe je dat niet, dan wordt het bij vorst kouder in huis (bij 22 °C en
−5 °C buiten ≈ 18,5 °C) en bij zacht weer begrenst de DT4. De stooklijn van de installateur doet dat
automatisch en blijft daarom de beste eindoplossing.

### Meting 12-11: eerste dag met vaste watertemperatuur

Ingesteld: vast **23 °C**, woonkamer-DT4 **20,5 °C**, groepspompen op **HD1**, warm water vanaf 11:00.

| 00:00–19:50 | 11-11 (oud) | 12-11 (nieuw) | Verschil |
|---|---|---|---|
| Stroom | 15,8 kWh | 12,5 kWh | **−21 %** |
| Warmte | 42,6 kWh | 39,4 kWh | −8 % |
| **COP** | **2,70** | **3,15** | **+17 %** |
| Starts | ≈ 2,3 per uur | ≈ 0,5 per uur (10:30–19:44: 5 starts) | |
| Draaitijden | 13–18 min | 34, 3, 109 en 10 min | |

Van de 3,3 kWh minder stroom komt ≈ 2,1 kWh door de hogere COP en ≈ 1,2 kWh door iets minder
warmte. De simulator voorspelde voor deze instellingen bij 3 °C een COP van 3,0 en 15 kWh per dag,
dus dat klopt goed. Het warmwatervenster werkt: om 10:30 was de boiler 43 °C en werd hij pas na 11:00
bijgewarmd. Om 18:35 warmde hij opnieuw bij van 41 naar 48 °C, omdat het doel na 16:00 nog op 48 °C
stond (de regel 16:00 → 40 °C ontbreekt nog).

**Weer meegerekend:** 12-11 was warmer en droger (5,2 °C en 82 % tegen 3,0 °C en 94 %). Volgens de
simulator gaf het weer alleen al de oude instellingen een COP van ≈ 2,8 in plaats van 2,7. De rest van de
stijging, naar 3,15, komt van de nieuwe instellingen. Met de nieuwe instellingen op het weer van 11-11
zou de COP ≈ 3,0 zijn geweest.

**Wat het logboek nog laat zien:** de stops om 11:04 en 15:24 gebeurden met *Uit* 28 °C en *In* 22–23 °C,
door de woonkamer-DT4. De watertemperatuur van 23 °C is dus nog iets hoog: het huis wordt 20,5 °C en
dan zet de DT4 de warmtepomp én de pomp beneden uit. Met **22 °C** (zolang het boven 2 °C is) draait hij
langer en lager (simulator: COP 3,05 → 3,1, ≈ 1 kWh per dag minder, woonkamer ≈ 19,8–20 °C).

### Meting 11–13 november: hele dagen met het weer erbij

Dagtotalen teruggerekend uit de dag- en maandtellers (11-11 en 12-11 tot 24:00, 13-11 tot 23:17).
Weer: Open-Meteo (11 en 12 november) en wttr.in (13 november) voor Eelde/Eelderwolde.

| Dag | Weer | Instellingen | Stroom (verw. + ww) | Warmte | **COP** |
|---|---|---|---|---|---|
| 11-11 | 3,0 °C, RV 94 %, grijs | oud (AI, stooklijn 45/19), DT4 20 | 19,5 kWh (17,5 + 1,9) | 53,1 kWh | **2,72** |
| 12-11 | 5,2 °C, RV 82 % | vast 23 °C, DT4 20,5 | 15,9 kWh (14,9 + 1,1) | 51,3 kWh | **3,23** |
| 13-11 | ≈ 6,9 °C, RV ≈ 67 %, zonnig (8 zonuren) | vast 23 °C (aangenomen), DT4 21,0, stille modus uit; vrijdag = ontsmetting | 12,9 kWh (11,2 + 1,6) | 37,7 kWh | **2,92** |

**Waarom de COP op 13-11 lager is dan op 12-11, terwijl het zachter was:**

1. **Wekelijkse ontsmetting** (vrijdag 12:00, 67 °C): warm water kostte 1,6 kWh in plaats van ≈ 1,1, en
   om 23:18 was de boiler nog 51 °C. Heet water maken heeft een lage COP. Alleen via het
   installateursmenu terug te zetten naar 60 °C (§4.3).
2. **Weinig warmtevraag:** zon en ≈ 7 °C buiten; het huis vroeg 37,7 kWh warmte tegen 51,3 kWh de dag
   ervoor. Het vaste verbruik (interne pomp, stand-by) weegt dan zwaarder in de COP. Het totaal is wél
   lager: 12,9 tegen 15,9 kWh.
3. ~~Woonkamer-DT4 op 21,0 °C~~ *Correctie 14-11:* de status *Thermostaat* op het LG-scherm betekent
   niet dat de DT4 uitschakelt. Op 14-11 stond die tekst er ook terwijl de DT4 (21,5 °C, kamer 20,5 °C)
   warmte vroeg en de pompen draaiden. Het is de eigen wachtstand van de LG als het water op
   temperatuur is (zie hieronder).

De simulator met het weer van 13-11 (6,9 °C, RV 67 %, ≈ 300 W nuttige zon, ontsmetting meegerekend)
komt uit op 12,8 kWh stroom, 37,0 kWh warmte en COP 2,89, tegen 12,9 / 37,7 / 2,92 gemeten. Alleen het
warmwaterdeel wijkt af: het model verwacht ≈ 4 kWh voor een ontsmetting naar 67 °C, de teller toont
1,6 kWh. Mogelijk telt de LG het elektrische element in de boiler niet mee ("Instelling elektrische
verwarming: Extern"); laat de installateur dat controleren.

### Nacht 13→14 november: hoe de LG nu schakelt

Vast 23 °C, DT4 21,5 °C (kamer 20,5 °C, DT4 vraagt continu), pompen draaien. Buiten 3–4,5 °C, RV ≈ 90 %.

| Start | Stop | Draaitijd | Pauze ervoor | In/Uit bij stop |
|---|---|---|---|---|
| 21:56 | 22:05 | 9 min | | 24 / 28 °C |
| 23:47 | 00:15 | 28 min | 102 min | 24 / 28 °C |
| 01:57 | 02:25 | 28 min | 102 min | 22 / 23 °C |
| 04:07 | 04:35 | 28 min | 102 min | 23 / 28 °C |
| 06:17 | 06:45 | 28 min | 102 min | 22 / 24 °C |
| 08:05 | 08:55 | 50 min | 80 min | 24 / 28 °C |

Elke start gebeurt bij *In* 21 °C (= 23 − 2) en elke stop rond *In* 24–25 °C (= 23 + 2): de LG schakelt op
zijn **eigen waterhysterese** (−2 / +2), niet op de DT4. Tijdens een run is het verschil Uit − In ≈ 4–5 K
bij 28,9 L/min, dus ≈ **8–10 kW**: de LG regelt hard op en staat daarna ≈ 100 minuten stil. Dat zijn ≈ 11
starts per etmaal (oude instellingen: ≈ 50). COP 00:00–10:42: 17,3 / 5,8 kWh = **2,98** bij ≈ 3,5 °C en
RV ≈ 90 %. De uit-marge groter maken (−2 / +3, §4.1) geeft langere, minder vaak voorkomende runs, maar
kan alleen via het installateursmenu. Het model modelleert de LG zachter (lager vermogen, minder starts),
maar komt op dezelfde COP uit (3,05).

### 14 november: water 23 → 24 °C, woonkamer-DT4 21,5 °C

Weer: ≈ 4 °C gemiddeld (1,4 – 7,2 °C), RV ≈ 92 %, middag zonnig. Tellers om 10:42 en 22:28:

| Periode | Water | Stroom | Warmte | **COP** | Gem. warmtevermogen |
|---|---|---|---|---|---|
| 00:00 – 10:42 | 23 °C | 5,8 kWh | 17,3 kWh | 2,98 | 1,6 kW |
| 10:42 – 22:28 | 24 °C (vanaf de middag) | 11,9 kWh (incl. 1,3 warm water) | 45,6 kWh | **3,83** | 3,9 kW |
| 00:00 – 22:28 | | 17,7 kWh | 62,9 kWh | **3,55** | |

De beste COP tot nu toe. Twee dingen spelen mee:

1. **Het huis warmt op.** Het huis verliest bij ≈ 4,4 °C buiten en 21 °C binnen ongeveer 2,4 kW. De
   warmtepomp leverde 3,9 kW: het verschil (≈ 18 kWh) is in de vloeren en de muren gaan zitten, omdat
   de woonkamer van 20,5 naar 21 °C gaat (de LG-sensor in de berging liep op van 19,5 naar 21,0 °C).
   Zodra het huis op temperatuur is, daalt de warmtevraag weer naar ≈ 50–55 kWh per dag bij 3–4 °C.
2. **Lang doordraaien op een redelijk vermogen is gunstig.** Bij 1,6 kW gemiddeld (veel stilstand) was de
   COP 3,0, bij 3,9 kW (lang achter elkaar) 3,8. Het vaste verbruik weegt dan minder zwaar en de LG
   meet de warmte nauwkeuriger bij een groter temperatuurverschil (24 → 28 °C in plaats van 21 → 23 °C).
   Het model rekent dit effect zwakker: het verwacht voor deze dag een COP van ≈ 3,0.

Starts in de avond: 17:40, 18:20, 19:07 en 21:46, telkens bij *In* 22–23 °C; om 22:28 draaide hij nog
(24 / 28 °C). Geen foutcodes. Verwachting zodra het huis op 21 °C is: ≈ 19 kWh per dag bij 3 °C, COP
≈ 3,0–3,3.

### Nacht 14→15 november (water 24 °C, buiten ≈ −0,5 tot 2 °C, RV 95–100 %)

| Periode | Stroom | Warmte | COP |
|---|---|---|---|
| 14-11 hele dag (teruggerekend) | 18,6 kWh | 66,4 kWh | **3,57** |
| 15-11 00:00 – 10:17 | 12,4 kWh (10,8 verwarming + 1,5 warm water) | 31,9 kWh | **2,57** |

Koude, verzadigde lucht rond het vriespunt: veel ontdooien, lagere COP (model verwachtte ≈ 2,8).
Warm water kostte 1,5 kWh in de nacht/ochtend: de boiler warmde buiten het middagvenster bij
(controleer of in Roosters → DHW de regel 16:00 → 40 °C staat).

### 15 en 16 november: uitrusten en inhalen

| Dag | Water | Stroom | Warmte | COP |
|---|---|---|---|---|
| 15-11 hele dag | 24 °C, vanaf de ochtend 23 °C | 14,5 kWh (waarvan 12,4 vóór 10:17) | 37,2 kWh | 2,57 |
| 15-11 10:17 – 24:00 | 23 °C | 2,1 kWh | 5,3 kWh | |
| 16-11 tot de avond | 23 °C, later 22 °C | 25,5 kWh (25,0 verwarming, 0,4 warm water) | 46,2 kWh | **1,81** |

Op 15-11 was het huis door het opwarmen van 14-11 op 21,5 °C gekomen; de woonkamer-DT4 schakelde uit en
de warmtepomp deed ruim 14 uur bijna niets. Op 16-11 om 01:11 vroeg de DT4 weer warmte en draaide de LG tot
14:03 zonder onderbreking. Om 14:03 stond er 23 → 29 °C in het logboek: bij 28,9 L/min is dat ≈ 12 kW, meer
dan de compressor alleen bij 23 °C water levert. Een COP van 1,8 bij ≈ 7 °C buiten past bij **≈ 15 kWh van het
elektrische element** (≈ 5 uur op 3 kW).

Twee mogelijke verklaringen, nog niet zeker welke:
1. **Het element heeft echt bijgesprongen**, omdat na het lange uitrusten het water lang onder het doel bleef.
   Dan staat de *Verwarmer aan-temperatuur* te hoog (installateur: zo laag mogelijk zetten).
   *(24-11: die staat op −3 °C. Op 16-11 was het ≈ 7 °C, dus dit is uitgesloten.)*
2. **De LG telt het element wel, maar het draaide niet.** Bij *Energiebewaking* staat de elektrische
   verwarming als *Extern, 3 kW*; de LG rekent dan met het ingestelde vermogen. De woning-meter (Pulse) gaf
   voor een dag 15 kWh in totaal, minder dan de 25,5 kWh van de LG alleen. Als dat dezelfde dag is, telt de
   LG te veel.

Controle: de Pulse-historie per uur van 16-11 (een element geeft blokken van ≈ +3 kW). Warm water: om 14:06
viel de boiler terug naar 37 °C (douche), de LG stopte na 45 minuten (*DHW tijd actief*) op 44 °C en warmde
om 19:43–19:59 bij tot 48 °C, midden in de dure avondpiek: de rooster-regel 16:00 → 40 °C staat er nog niet in.

**Bevestigd (17-11): de Pulse-meting is van 16 november.** Het hele huis haalde die dag 15 kWh van het net
(om 22:34), terwijl de LG voor zichzelf 25,5 kWh telde. Dat kan niet: zelfs als de zonnepanelen op deze grijze
dag 3–5 kWh direct in huis leverden en de rest van het huishouden maar 5–7 kWh gebruikte, kan de warmtepomp
hooguit ≈ 11–14 kWh hebben verbruikt. De LG-teller telde dus ≈ 11–14 kWh te veel. Waarschijnlijkste oorzaak:
de LG gaf het signaal voor elektrische bijverwarming en telt dan het ingestelde vermogen (*Extern, 3 kW*),
terwijl er geen of minder stroom werd gebruikt. Met ≈ 11–14 kWh werkelijk verbruik was de COP op 16-11
≈ 3,3–4,2 in plaats van 1,81.

**Gevolg voor de hele analyse:** de COP-cijfers in dit document komen uit de LG-tellers. Als de LG vaker
"spookverbruik" van de bijverwarming telt, ligt de echte COP hoger dan hier staat, ook vóór de wijzigingen
(11-11: 2,72; jaar: 2,2). De verbetering door minder pendelen blijft (die staat in het logboek), maar de
absolute COP is onzeker tot er een onafhankelijke meting is:
1. **Nachtvergelijking:** lees de LG-teller *Energie vandaag* om ≈ 23:00 en ≈ 07:00 af en vergelijk met het
   Pulse-verbruik over dezelfde uren (min ≈ 0,2 kW sluipverbruik van het huis). 's Nachts is er geen zon.
2. **Pulse → Fasen:** bij een 3-fase-aansluiting staat de warmtepomp vaak op één fase; dan is hij apart te volgen.
3. **Tussenmeter** op de groep van de warmtepomp in de meterkast (installateur).
4. **Installateur:** *Energiebewaking → elektrische verwarming* controleren (het element in de HN0913T is
   intern) en *Verwarmer aan-temperatuur* zo laag mogelijk.

### 17 november: water 23 °C, woonkamer-DT4 21,5 °C

Weer (verwachting met.no): ≈ 5 °C gemiddeld (2 – 9 °C), RV ≈ 95 %.

| Periode | Stroom | Warmte | COP (LG-teller) |
|---|---|---|---|
| 16-11 hele dag (geen activiteit meer na 19:59) | 25,5 kWh | 46,2 kWh | 1,81 (teller te hoog, zie hierboven) |
| 17-11 00:00 – 19:40 | 10,7 kWh | 37,3 kWh | **3,49** |

Uit het logboek:
- **Van 16-11 20:00 tot 17-11 03:46 geen enkele melding.** Na de warmwaterbeurt van 19:59 was het water
  warm genoeg en zakte de retour langzaam naar 21 °C (= 23 − 2): de LG start nu op zijn eigen
  waterhysterese, niet op de DT4 (Oper. blijft de hele dag *Heat*).
- 's Nachts (03:46 – 06:47) en om 16:00 – 16:50 groepjes korte *ODU On/Off*-meldingen bij In/Out 21–22 °C:
  vermoedelijk opstarten en ontdooien bij ≈ 4 °C en RV ≈ 95 %.
- 06:47 – 09:26 één lange beurt (stop bij 22 → 26 °C, ≈ 8 kW).
- **09:30 – 09:53 warm water** (boiler 41 → 47 °C, *Uit* 59 °C), vóór het middagvenster: het doel
  staat de hele dag op 48 °C, dus het DHW-rooster (11:00 → 48 °C, 16:00 → 40 °C) is nog niet actief.
- De DHW-teller bleef op **0,0 kWh** staan, terwijl er ≈ 1,3 kWh warmte in de boiler ging. Ook de verdeling
  verwarming/warm water in de LG-tellers is dus niet betrouwbaar.

Model voor deze dag (5 °C, RV 95 %): ≈ 15 kWh stroom, ≈ 47 kWh warmte, COP 3,1; gemeten (doorgetrokken
naar 24:00) ≈ 13 kWh en ≈ 45 kWh. Dat klopt redelijk.

### 17 en 18 november: één lange beurt per dag

| Dag | Weer (verwachting met.no) | Stroom | Warmte | COP (LG-teller) |
|---|---|---|---|---|
| 11-11 (oude instellingen, ter vergelijking) | 3,0 °C, RV 94 % | 19,5 kWh | 53,1 kWh | 2,72 |
| 17-11 hele dag | ≈ 5 °C, RV ≈ 95 % | **12,7 kWh** (12,2 verwarming + 0,5 warm water) | 48,1 kWh | **3,79** |
| 18-11 00:00 – 19:48 | ≈ 8 °C, RV ≈ 86 % | 8,2 kWh | 34,1 kWh | **4,16** |

Logboek 17-11 23:11 tot 18-11 19:48:
- **Verwarming:** van 23:29 tot 10:13 (≈ 10,7 uur) geen enkele start. Om 10:13 startte hij bij *In* 21 °C
  (= 23 − 2) en draaide **onafgebroken tot 19:03** (≈ 9 uur), toen warm water voorging. Eén start voor de
  verwarming in een etmaal, tegen ≈ 50 op 11-11.
- **Warm water:** drie beurten, alle drie na het douchen: 23:11–23:29 (boiler 42 → 47 °C), 08:34–09:02
  (42 → 47 °C) en 19:06–19:39 (37 → 47 °C, *Uit* 58 °C). Elke beurt ≈ 0,5 kWh. De DHW-teller telt nu wel mee.

De simulator verwacht voor deze dagen een COP van ≈ 3,1 (17-11) en ≈ 3,6 (18-11). De gemeten COP ligt
≈ 0,5 hoger. Twee mogelijke redenen: het model rekent lange, rustige beurten te ongunstig, en/of de LG telde
met de oude instellingen extra (spook)verbruik van de bijverwarming, waardoor de oude COP van 2,7 te laag
uitviel. Een hele dag LG-teller naast de Pulse moet dat uitwijzen.

**Bijgesteld advies warm water (18-11):** het rooster 11:00 → 48 °C / 16:00 → 40 °C wordt **in de winter
niet meer aangeraden**. Het gezin douchet ’s ochtends en ’s avonds; na een douchebeurt staat de boiler op
37–42 °C. Met een avonddoel van 40 °C warmt hij dan pas de volgende middag op en is de ochtenddouche lauw.
Het voordeel is in de winter klein: ≈ 1–1,5 kWh warm water per dag, ≈ € 0,05–0,10 per dag verschil tussen
dure en goedkope uren. Laat de boiler dus gewoon op 48 °C staan. In het voorjaar, met veel zonnestroom,
kan een rooster 11:00 → 48 °C met een avonddoel van minstens 45 °C zinvol worden.

**18-11 avond:** de woonkamer blijft op **21,5 °C**, precies de stand van de woonkamer-DT4. Bij 5–8 °C
buiten levert 23 °C water dus iets meer dan nodig en is de DT4 de begrenzer: hij zet bij 21,5 °C de pomp
beneden en de warmtepomp uit. Dat verklaart de lange pauze van 23:29 tot 10:13. Het logboek laat zien dat
de LG daarbij niet gaat pendelen (één verwarmingsstart per etmaal): de LG wacht tot het water in de unit
zelf onder 21 °C (23 − 2) zakt. Wie liever **21,0 °C** heeft, kan de woonkamer-DT4 op 21,0 °C zetten en
het water op 23 °C laten; dat scheelt ≈ 3 % warmte (≈ 0,4 kWh per dag). Water op 22 °C is bij deze
hysterese minder geschikt: de LG start dan pas bij 20 °C retour, onder de kamertemperatuur.

### 18 en 19 november: LG-teller gecontroleerd met de Pulse

| Dag | Weer | Stroom LG | Warmte | COP |
|---|---|---|---|---|
| 18-11 hele dag | ≈ 8 °C, zonnig (9,9 kWh zonnestroom) | 9,5 kWh | 38,1 kWh | **4,01** |
| 19-11 00:00 – ≈ 19:30 | ≈ 5,5 °C, RV ≈ 97 %, grijs (1,2 kWh zon) | 7,1 kWh (5,9 verwarming + 1,2 warm water) | 26,4 kWh | **3,72** |

**Controle 19-11 (t/m 19:27):** het huis haalde 12,72 kWh van het net en gebruikte ≈ 1,15 kWh eigen
zonnestroom: 13,9 kWh in totaal. Daarvan 7,1 kWh warmtepomp (LG-teller), 6,8 kWh de rest van het huis
(≈ 0,35 kW gemiddeld, passend bij een nachtverbruik van ≈ 0,2–0,3 kW). In de Pulse-grafiek zijn de
verwarmingsblokken (05:05–07:23 en 15:19–16:51, ≈ 2 kW) en de warmwaterbeurten (07:26 en 16:55) terug te
zien. **Op een gewone dag klopt de LG-teller dus**; 16-11 was een uitzondering.

**18-11:** het huis gebruikte 40,3 kWh (35,14 van het net + 5,2 eigen zonnestroom), waarvan 9,5 kWh
warmtepomp. De overige ≈ 31 kWh bestaat voor 24 kWh uit het laden van de auto (bevestigd). Dan blijft voor de rest van
het huis ≈ 6,8 kWh over (≈ 0,28 kW gemiddeld), net als op 19-11. **Ook op 18-11 klopt de LG-teller dus.**

Logboek 19-11: verwarming 05:05–07:23 en 15:19–16:51 (start telkens bij *In* 21 °C), warm water 07:26–07:54
(boiler 39 → 47 °C) en 16:55–17:19 (41 → 47 °C), allebei direct na het douchen. Geen foutcodes.

### 20 tot en met 23 november: kouder, en op 21-11 telt de LG weer stroom die er niet is

Buitentemperatuur gemeten (Open-Meteo-archief voor Eelderwolde), tellers van de LG, controle met Pulse + SolarEdge:

| Periode | Buiten gem. (min–max), RV | Stroom LG | Warmte | COP | Controle |
|---|---|---|---|---|---|
| 19-11 19:30 – 20-11 24:00 | 3,2 °C (1,0–6,2), 89 % | 21,0 kWh | 54,3 kWh | **2,59** | klopt ongeveer met de Pulse (vrijdag: ontsmetting) |
| 21-11 hele dag | 4,8 °C (3,2–8,5), 86 % | 34,6 kWh | 36,6 kWh | (1,06) | **teller fout**, zie hieronder |
| 22-11 hele dag | 3,1 °C (0,2–6,0), 85 % | 25,5 kWh | 71,6 kWh | **2,81** | klopt met de Pulse |
| 23-11 t/m 23:56 | 2,0 °C (0,1–4,6), 84 % | 22,9 kWh (19,8 verwarming + 3,1 warm water) | 65,7 kWh | **2,87** | klopt met de Pulse |

**Controle 23-11:** van het net 27,11 kWh, zonnestroom 8,3 kWh, teruggeleverd 3,60 kWh: het huis gebruikte
31,8 kWh. Daarvan 22,9 kWh warmtepomp, 8,9 kWh de rest van het huis (≈ 0,37 kW gemiddeld, net als op 18 en 19 november).
**De LG-teller klopt op 23-11.** De Pulse rekende € 11,46 voor 27,11 kWh: gemiddeld **€ 0,42 per kWh**. Op 21-11
was dat € 0,36. In deze koude, windstille dagen is stroom dus duurder dan de € 0,27 waarmee de simulator toen rekende (sinds 22-12: € 0,42).

**21-11: de teller telt 3 kW die er niet is.**
* Om 20:25 gaf de LG 25,5 kWh voor die dag. Het hele huis gebruikte tot dan 13,8 kWh: 8,41 van het net, plus 13,5
  zonnestroom, min 8,10 teruggeleverd. De warmtepomp kan niet meer gebruiken dan het hele huis. Met 4–6 kWh voor
  de rest van het huis gebruikte de warmtepomp echt **≈ 8–10 kWh**. Bij 36,5 kWh warmte is dat een COP van ≈ 3,7–4,6.
* Tussen 20:25 en 24:00 telde de LG nog 9,1 kWh stroom bij, terwijl er maar 0,1 kWh warmte bij kwam. Dat is precies
  **3,0 uur × 3 kW**: de instelling *Energiebewaking → Extern, 3 kW*. De LG telt dan 3 kW zolang hij de uitgang van het
  elektrische element aanzet, zonder te meten. Op 16-11 gebeurde hetzelfde.

**Wat dat betekent:**
1. Op zulke dagen kloppen de dagteller, de maandteller en de COP in de app niet. De maandteller van november staat
   minstens ≈ 25 kWh te hoog (21-11), plus een deel van 16-11.
2. De LG zet de uitgang van het element aan, maar er komt geen warmte bij. Het element is dus niet aangesloten, of
   de thermische beveiliging is uitgeschakeld (handleiding p. 181). Daarvoor moet de installateur langskomen.
3. Op 21-11 kwam er 36,6 kWh warmte en op 22-11 71,6 kWh. Dat lijkt op een inhaalslag, maar 21-11 was zonnig
   (13,5 kWh zonnestroom), dus de zon in huis verklaart een deel. Of de LG die avond echt stil heeft gestaan, is
   niet zeker.
4. **Verwarmer aan-temperatuur staat op −3 °C** (foto 24-11; fabriek −5 °C). Het element voor de verwarming mag
   dus pas als het buiten kouder is dan −3 °C. Op 16-11 (≈ 7 °C) en 21-11 (3–8 °C) was het veel warmer. **Deze
   instelling verklaart het spookverbruik dus niet**, tenzij de buitenvoeler van de LG veel te laag meet.
5. **Waarschijnlijker: het element in de boiler.** *Gebruik de tankverwarmer* staat aan (Cyclus, vertraging
   60 min). Op 16-11 stopte de warmtepomp om ≈ 14:51 met de boiler op 44 °C, na 45 minuten *DHW tijd actief*.
   Pas om 19:43 warmde hij verder. Die ≈ 5 uur × 3 kW = 15 kWh past precies bij wat de LG die dag te veel telde.
   Dan zet de LG de tankverwarmer aan om de boiler af te maken en telt hij 3 kW. De Pulse ziet geen stroom: het
   element in de boiler is er niet, is niet aangesloten of is defect. Eén ding past niet: op 21-11 boekte de LG het
   spookverbruik onder *Verwarmen* en niet onder *Warm water*. Zeker weten we het dus nog niet.
6. **Als dat klopt, zijn er twee gevolgen:**
   * Na een grote tap (het bad, een lange douche) blijft de boiler uren lauw. De LG wacht dan op een element
     dat niets doet.
   * De ontsmetting naar 67 °C lukt niet, want de warmtepomp komt maar tot 58 °C. Dat past bij 13-11: om 23:18 was
     de boiler 51 °C, en voor warm water telde de LG maar 1,6 kWh. **Bevestigd op vrijdag 27-11:** tijdens de
     ontsmetting kwam de boiler niet verder dan 55–58 °C.

**Uitslag van de controle (24-11):**

| Wat | Uitkomst |
|---|---|
| Buitentemperatuur op het LG-scherm | 3 °C, terwijl het buiten ≈ 2 °C was. De buitenvoeler klopt. |
| Bad op 21-11 | Ja, het bad is gebruikt. |
| Pulse 21-11 per uur | 00–15 uur: 0,5–1,5 kWh per uur, de warmtepomp draait. **15–23 uur: maar 0,15–0,4 kWh per uur voor het hele huis**: geen warmtepomp en geen element. 23–24 uur: ≈ 5,6 kWh (waarschijnlijk de auto; navragen). Dagtotaal 20,4 kWh (14,96 net + 5,40 zon). |
| Boiler | Die zit in de LG-toren; het grijze vat ernaast is het buffervat van 50 L. Naast de toren hangt een **ABB-werkschakelaar (BW425TPSN, 25 A, 4-polig)** met een kabel naar de toren. Dat is vrijwel zeker de aparte voeding van het elektrische element. Stand: **aan** (bevestigd 24-11). |

**Conclusie 21-11:**
* Het hele huis gebruikte die dag 20,4 kWh. De LG zegt dat de warmtepomp alleen al 34,6 kWh gebruikte. Dat kan niet.
* De warmtepomp gebruikte echt ≈ 8–10 kWh, allemaal vóór 15:00. Bij 36,6 kWh warmte is de COP ≈ 4, net als op 17 en 19 november.
* De LG telde ≈ 25 kWh die er niet was. Dat is ≈ 8,5 uur × 3 kW, van ≈ 15:30 tot middernacht. Precies in die uren
  draaide de warmtepomp helemaal niet.

**Controle 20-11 en 22-11 (Pulse per uur + laadhistorie van de auto, 24-11):**

| Dag | Huis totaal | Auto | Huis zonder auto | LG | Rest van het huis | Oordeel |
|---|---|---|---|---|---|---|
| 20-11 | 53,7 kWh | ≈ 25 kWh ('s nachts 00–05 uur) | ≈ 28,5 kWh | ≈ 18–19 kWh | ≈ 9–10 kWh | geen groot spookverbruik |
| 21-11 | 20,4 kWh | ≈ 4,4 kWh (23–24 uur) | ≈ 16,0 kWh | 34,6 kWh | – | **≈ 25 kWh spookverbruik** |
| 22-11 | 53,1 kWh | 21,6 kWh (00–02 en 04–07 uur) | ≈ 31,5 kWh | 25,5 kWh | ≈ 6 kWh | klopt |

Het spookverbruik liep dus niet door na middernacht. De COP van 22-11 (2,81) en 20-11 (2,59) is echt. Spookverbruik
is tot nu toe alleen gezien op 16-11 (na het douchen) en 21-11 (na het bad). In de Pulse van vrijdag 20-11
(ontsmetting om 12:00) is geen blok van een element te zien. Daar staat alleen de warmtepomp (11–13 uur ≈ 2,5 kWh per uur).

**De ABB-werkschakelaar staat aan** (bevestigd 24-11). Toch trok het element op 21-11 geen stroom. Mogelijke oorzaken,
van waarschijnlijk naar minder waarschijnlijk:
1. De **thermische beveiliging van het element** is uitgeschakeld (handleiding p. 181: met de hand terugzetten,
   binnen in de unit, alleen door de installateur).
2. De **groep in de meterkast** voor het element staat uit of is gesprongen.
3. Het **element is defect**, of de schakelaar voedt iets anders en het element is niet aangesloten.

Eigen waarneming bij de volgende keer: zie je op het LG-scherm een element-symbool, terwijl de Pulse live niet ≈ 3 kW
hoger gaat? Dan staat het element aan bij de LG, maar komt er geen stroom.

**Wat er gebeurde:** na het bad warmde de warmtepomp de boiler tot ≈ 15:00. Daarna liet de LG het naverwarmen over
aan het elektrische element (*Gebruik de tankverwarmer: Cyclus*) en telde hij 3 kW. Het element trok geen stroom,
terwijl de werkschakelaar aan staat. Het element, de beveiliging ervan of de groep in de meterkast is dus het probleem. Ruim 8 uur lang deed de warmtepomp
niets: geen warm water en geen verwarming. Op 22-11 volgde de inhaalslag (71,6 kWh warmte). Op 16-11 gebeurde
hetzelfde na het douchen.

**Gevolg:** elke keer dat de boiler na een grote tap niet binnen de 45 minuten *DHW tijd actief* op temperatuur is,
kan de warmtepomp urenlang stilstaan. Bij het bad (wekelijks) gebeurt dat zeker. Bij ≈ 0 °C buiten (deze week)
mist het huis dan ≈ 2 kW warmte per uur.

**Advies:**
1. **Niets aan de werkschakelaar veranderen** (hij staat aan, 24-11). Als het element na de reparatie echt werkt, wordt het spookverbruik echt verbruik:
   ≈ 25 kWh op zo'n dag (≈ € 10), tegen ≈ 3 kWh als de warmtepomp het doet.
2. **Zelf (installateursmenu):** *Gebruik de tankverwarmer* → **Niet gebruiken**. Noteer eerst de oude stand
   (*Gebruik, Cyclus, 60 min*). Het element werkt nu toch niet, dus je mist er niets aan. De warmtepomp warmt de
   boiler dan zelf verder, en het huis blijft verwarmd. Doe het vóór het volgende bad.
3. **Controle na de volgende badbeurt:** in de Pulse moet je zien dat de warmtepomp gewoon doorwerkt, en de
   LG-teller springt niet meer.
4. **Installateur:** waarom trekt het element geen stroom, terwijl de werkschakelaar aan staat? Controleer de thermische beveiliging, de groep en het element. En hoe moet de legionellabeurt
   dan? De warmtepomp komt maar tot 58 °C. Is de keuze om het element alleen voor de wekelijkse ontsmetting te
   gebruiken, dan zet de installateur het zo in en niet voor het naverwarmen.

**Waarom nu een COP van 2,8–2,9 en geen 3,7–4,0?** Het is 2–3 °C kouder dan op 17–19 november (5–8 °C), en de
luchtvochtigheid is hoog. Daardoor ontdooit het buitendeel vaker, en het water moet warmer (24–25 °C) en dus komt
er meer temperatuurverschil bij. De simulator voorspelde voor 23-11 een COP van 2,88, gemeten is 2,87. Dit is dus
normaal en geen storing. Rond 0 °C verwacht het model een COP van ≈ 2,7.

**Advies 24 november – 3 december** (met.no, opgehaald 24-11 09:28; zet de nieuwe stand telkens de avond ervoor):

| Dagen | Buiten gem. | Water | Verwacht verbruik warmtepomp | COP |
|---|---|---|---|---|
| di 24 – vr 27 nov | −0,6 tot 0,3 °C | **25 °C** | ≈ 24–25 kWh per dag | ≈ 2,7 |
| za 28 – zo 29 nov | 0,1 tot 1,9 °C | **24 °C** | ≈ 20–23 kWh | ≈ 2,9 |
| ma 30 nov – do 3 dec | 3,6 tot 6,0 °C | **23 °C** | ≈ 13–17 kWh | ≈ 3,0–3,3 |

De woonkamer-DT4 blijft op 21,5 °C. De watertemperatuur volgt het gemiddelde van die dag en de dag erna.
Met € 0,42 per kWh kost een dag rond 0 °C ≈ € 10. In de simulator stond toen ≈ € 6,70, omdat die met € 0,27 rekende (sinds 22-12: € 0,42).

### 24 en 25 november: rond 0 °C en heel vochtig

| Periode | Buiten gem. (min–max), RV | Stroom LG | Warmte | COP |
|---|---|---|---|---|
| 24-11 hele dag | −0,2 °C (−2,3 – 2,3), **94 %** | 21,8 kWh | 49,3 kWh | **2,26** |
| 25-11 t/m 11:25 | ≈ −1,2 °C, 95 % | 14,7 kWh (13,0 verwarming + 1,6 warm water) | 36,6 kWh | **2,49** |
| november t/m 25-11 11:25 | | 356,4 kWh | 974,9 kWh | 2,74 (incl. ≈ 40 kWh spookverbruik; zonder: ≈ 3,1) |

* 24-11 komt uit de maandtellers: begin 25-11 = 341,7 kWh stroom / 938,3 kWh warmte; eind 23-11 = 319,9 / 889,0.
* Rond 0 °C met een luchtvochtigheid van 94–95 % rijpt het buitendeel het snelst aan. Het ontdooit dan het vaakst, en
  elke ontdooibeurt haalt warmte uit het water. Dit is het slechtste weer voor een lucht-waterwarmtepomp.
* De simulator verwachtte voor 24-11 een COP van ≈ 2,7. Gemeten is 2,26. Dat verschil is groter dan op de andere
  dagen (23-11: 2,87 gemeten, 2,88 verwacht).
* **Gecontroleerd (22-12):** het huis gebruikte 57,3 kWh, de auto 20,4 en de LG 21,8. Er blijft ≈ 15 kWh over voor de rest
  van het huis, meer dan de gebruikelijke 9. De LG telde die dag dus niet te veel, en de lage COP is geen spookverbruik.
* Op 25-11 wordt er 's ochtends gemiddeld 3,2 kW warmte geleverd, terwijl het huis bij −1 °C ≈ 2,5 kW vraagt. De vloer
  laadt dus op na het verhogen naar 25 °C.

### 27 november: weersverwachting bijgesteld, vrijdagnacht tot −4 °C

| Dag | Buiten gem. (min–max) | Water |
|---|---|---|
| za 28-11 | −1,7 °C (−4,0 – 0,4) | **25 °C** (vrijdagavond laten staan) |
| zo 29-11 | 1,2 °C | **24 °C** (zaterdagavond) |
| ma 30-11 en later | 3,6 tot 6,7 °C | **23 °C** (zondagavond) |

Omdat het element niet werkt en het in de nacht naar zaterdag −4 °C wordt (onder de *Verwarmer aan-temperatuur* van
−3 °C):
* **Verwarmer aan-temperatuur → −10 °C.** Dan rekent de LG niet op een element dat niets doet.
* **Gebruik de tankverwarmer → Niet gebruiken**, vóór het bad van zaterdag.

**Les:** grote stappen in de watertemperatuur geven een golfbeweging (te warm → DT4 lang uit → vloer koelt af →
hard inhalen). Liever per stap 1 °C en een dag afwachten.

**Op het display:** tijdens **Ontdooiing** is *Uitvoer* lager dan *Invoer* (bijv. 22 / 20 °C). Dat is
normaal: de warmtepomp draait dan even omgekeerd en haalt warmte uit het water om het ijs op het
buitendeel te smelten. Rond 0–4 °C en hoge luchtvochtigheid gebeurt dat meerdere keren per nacht.

---

## 2. De installatie (zoals uit foto's en tekening af te leiden)

| Onderdeel | Gegevens |
|---|---|
| Binnenunit | LG Therma V R32 **HN0913T** (Split IWT, 9 kW, 3 kW elektrisch element), buitendeel "Single" |
| Draaiuren | binnenunit 19.960 h (≈ 2,3 jaar onder spanning), interne pomp 4.107 h |
| Warm water | 180 L geëmailleerde, geïsoleerde boiler, DHW-setpoint 48 °C, nu 44 °C |
| Buffervat | 50 L staal, geïsoleerd, **4 aansluitingen = parallel buffer / hydraulische scheiding** |
| Primair debiet | 28,9 L/min (regeling "Optimale debiet", pomp 100 %), waterdruk 1,6 bar (prima) |
| Secundair | 2 groepspompen op de wand, **niet** door de LG aangestuurd ("Externe pomp gebruiken: Niet gebruiken") |
| Vloerverwarming | BG-verdeler 13 groepen + groep 1 naar de badkamer boven; verdieping 7 groepen; zolder 6 groepen; **berging: aparte 3-groepsverdeler** (≈ 30 groepen totaal) |
| Thermostaten | 2× Honeywell Home DT4 (aan/uit): woonkamer 20 °C, slaapkamer 18,5 °C |
| Ventilatie | Itho Daalderop HRU 400 (WTW, 400 m³/h, rendement 95,5 %) op zolder |
| Regeling LG | Modus Auto/**AI** (= stooklijn), regeling op **Invoer** (retourtemperatuur), stille modus aan |

De bediening (met ingebouwde kamersensor) zit op de toren in de berging en meet daar 21,0 °C.
Dat is geen representatieve plek voor ruimteregeling.

---

## 3. Wat de data laten zien

### 3.1 Pendelen (Gegevensregistratie 11-11, 16:39–19:45)

| Start | Stop | Draaitijd | Pauze daarna | In/Uit bij stop |
|---|---|---|---|---|
| 16:39 | 16:57 | 18 min | 11 min | 22 / 25 °C |
| 17:08 | 17:23 | 15 min | 11 min | 22 / 24 °C |
| 17:34 | 17:47 | 13 min | 12 min | 22 / 22 °C |
| 17:59 | 18:12 | 13 min | 12 min | 22 / 21 °C |
| 18:24 | 18:40 | 16 min | 11 min | 22 / 22 °C |
| 18:51 | 19:09 | 18 min | 11 min | 21 / 19 °C (waarschijnlijk ontdooien) |
| 19:20 | 19:37 | 17 min | 8 min | 22 / 26 °C |

* Cyclus ≈ 27 min → **≈ 2,3 starts per uur**, looptijd ≈ 59 %.
* De pauzes zijn opvallend constant **11–12 minuten**. Dat is precies de huidige
  *Pompinstelling in verwarming*: 1 min overloop + 10 min pomp uit + 1 min meten. Bij de eerste meting
  start de unit direct weer, omdat het water ver onder het (te hoge) doel ligt.
* Bij elke stop is de retour pas **21–22 °C**, ver onder het stooklijndoel van ≈ 34 °C. De stop komt
  dus **niet** uit de eigen waterhysterese, maar van buitenaf: de DT4 of de ruimtesensor van de
  bediening in de berging.

### 3.2 Stooklijn versus werkelijke behoefte

Huidige lijn (op retour): −10 °C → 45 °C, +20 °C → ≈ 19 °C (laatste punt op de foto niet exact
leesbaar). Bij 3 °C buiten is het doel daarmee **≈ 34 °C retour**.

Werkelijk: het huis blijft op 20–21 °C met een retour van **21–22 °C** en een aanvoer van
**24–26 °C**, terwijl de pomp maar 59 % van de tijd draait. Continu draaiend is een retour van ≈ 22–23 °C
dus genoeg. Extrapolatie naar −10 °C geeft ≈ 24 °C retour. Voor een A++-woning met veel
vloerverwarmingsoppervlak is dat heel normaal.

Warmtevraag volgens de warmteafgifte van vandaag: ≈ 40 kWh voor verwarming tot de avond, dus
gemiddeld **≈ 2 kW bij 3 °C buiten**. Doorgetrokken is dat ≈ **3,5–4 kW bij −10 °C**. De 9 kW-unit is
voor dit huis **ruim 2× te groot**. Lang en laag moduleren is daarom extra belangrijk.

### 3.3 Verbruik

| | Warmte | DHW | Totaal |
|---|---|---|---|
| Vandaag (t/m 19:52) | 14,6 kWh | 1,1 kWh | 15,8 kWh |
| November (11 dagen) | 86,4 kWh | 8,9 kWh | 95,4 kWh |
| Dit jaar | 1.879,5 kWh | 524,7 kWh | 2.404,2 kWh |

**Warmteafgifte en COP** (tabblad Warmteafgifte geeft één totaal voor verwarming + warm water):

| | Warmteafgifte | Stroom totaal | **COP totaal** | COP alleen verwarming* |
|---|---|---|---|---|
| Vandaag | 42,6 kWh | 15,8 kWh | **2,7** | ≈ 2,75 |
| November (11 dagen) | 298,9 kWh | 95,4 kWh | **3,1** | ≈ 3,2 |
| Dit jaar | 5.381,8 kWh | 2.404,2 kWh | **2,2** | ≈ 2,2–2,3 |

\* Geschat door voor warm water een COP van 2,0–2,5 aan te nemen.

De dagwaarde is gevoelig voor het tijdstip waarop beide tabbladen zijn gefotografeerd. Het
maandcijfer is het betrouwbaarst.

**Beoordeling:** bij 3–8 °C buiten en een aanvoer van ≈ 25 °C hoort deze unit voor verwarming
een COP van **4–5** te halen. De gemeten 2,7–3,2 ligt daar 30–40 % onder. Het jaargemiddelde van 2,2 is
voor een A++-woning met vloerverwarming zwak. LG berekent de warmteafgifte uit debiet × ΔT en het
verbruik intern. Bij een kleine ΔT van 2–3 K zitten daar meetfouten in, maar een verschil van deze
omvang is daarmee niet te verklaren. De waarschijnlijke oorzaken, in volgorde:

1. **Pendelen.** Elke start kost opstartverlies, en bij 3 °C komt er geregeld een ontdooicyclus bij.
2. **De compressor jaagt elke cyclus een onhaalbaar doel na** (≈ 34 °C retour) en draait daardoor op
   een hoger, minder efficiënt toerental dan nodig.
3. **Vaste verbruikers wegen zwaar bij een kleine warmtevraag.** Denk aan de elektronica en de
   carterverwarming van het buitendeel, en aan de interne pomp. Bij ≈ 40 kWh warmte per dag is
   1–1,5 kWh stand-by al een merkbaar deel.
4. **Mogelijk inzet van het elektrisch element** (verwarming of ontsmetting op 67 °C). Controleer de
   *Verwarmer aan-temperatuur* (§4.2).

Richtwaarden na optimalisatie (bijgesteld op de metingen van november): dag-COP **≈ 2,8–3,0** bij 0–3 °C en
**≈ 3,5–4** bij 5–8 °C, warm water **2,5–3**, jaargemiddelde **≈ 3**.

---

## 4. Aanbevolen instellingen LG (installateursmenu)

Bereiken komen uit de LG-installatiehandleiding van de HN0913T.

### 4.1 Regeling en stooklijn

| Menu | Nu | Advies | Waarom |
|---|---|---|---|
| Configuratie → **Temperatuursensor selecteren** | ? | **Water** | De bediening (en dus de "kamer"-sensor) hangt in de berging. Kamertemperatuur regel je met stooklijn + DT4, niet met deze sensor. |
| Kamerverwarming → **Verwarming temp. instelling** | Invoer | **Invoer laten** | Retourregeling past goed bij een parallel buffer: de retour verandert langzaam, wat helpt tegen pendelen. De stooklijnwaarden hieronder zijn daarom **retourtemperaturen**. |
| Seizoensgeb. auto temp → **Buitentemp.** | −10 / 20 | **−10 / 10** | Boven 10 °C blijft het water op 22 °C (21 °C bij 20 °C in de woonkamer); meer is niet nodig. |
| Seizoensgeb. auto temp → **Target temp.** | 45 / ≈19 | **27 / 22** (21 °C) of **26 / 21** (20 °C) | Afgeleid van de metingen van 11–14 november en de simulator (bijgewerkt 14-11); daarna fijnregelen (§9). |
| Hysteresis Verwarmingswater | Aan −2,0 / Uit +2,0 | **Aan −2,0 / Uit +3,0** | Bereik: Aan 0…−9, Uit 0…+4. Een grotere bovenmarge geeft langere runs en de vloer buffert de warmte. *Correctie 14-11:* eerder adviseerde ik Aan −1; de jaarberekening laat zien dat hij dan bij zacht weer juist vaker start (≈ 8.700 tegen ≈ 500 starts per jaar). Aan −2 laten staan. |
| Waterverwarming temp. inst. (bereik) | 15 / 45 | **15 / 35** | Veiligheidsplafond voor vloerverwarming; voorkomt dat een AI-correctie of fout de aanvoer onnodig hoog maakt. |
| AI-correctie (±, op het AI-icoon) | ? | **0** | Na het invoeren van de nieuwe lijn op 0 zetten. Fijnregelen in stappen van ±1 (bereik op de LG: −5 tot +5). Hoofdscherm daarna terug op **AI**, als je tijdelijk de vaste watertemperatuur (§1b) gebruikte. |
| Hysteresis Kamerlucht (verwarming) | −0,5 / +1,5 | laten | Niet meer in gebruik bij sensor = Water. |
| Pompinstelling in verwarming | Tijdsinstelling 1 / 10 | **laten** | De groepspompen houden de vloer in beweging; de LG-pomp hoeft tijdens thermo-uit niet continu door het buffervat te draaien. |
| Stille modus | continu (13-11 zelf uitgezet) | **schema: alleen 's nachts**, of uit | Beperkt compressor en ventilator; bij vorst kan het element dan bijspringen. |
| Waterdebiet controle | Optimale debiet (28,9 L/min) | **laten** | Pas aanpassen na het inregelen van de secundaire kant (§6). |
| Voorrangsregeling 20 / 10 | Gebruik | **laten** | Is LG's "Forced operation": de pomp draait 10 min na 20 uur stilstand (anti-vastlopen). |
| Pompvoorloop/-overloop | 1 / 1 | laten | |

**Nieuwe stooklijn voor 21 °C (retour = Invoer, −10 → 27 °C, +10 → 22 °C):** −10 °C → 27 °C, −5 °C → 25,8 °C,
0 °C → 24,5 °C, 5 °C → 23,3 °C, 10 °C en warmer → 22 °C. Voor 20 °C overal één graad lager.

*Oudere versie van deze tabel (25 / 21, voor 20 °C met het eerste model):*

| Buiten | Doel retour | ≈ Aanvoer | Huidige lijn (retour) |
|---|---|---|---|
| −10 °C | 25,0 °C | 27–28 °C | 45 °C |
| −5 °C | 24,0 °C | 26–27 °C | 41 °C |
| 0 °C | 23,0 °C | 25–26 °C | 36 °C |
| 3 °C | 22,4 °C | 24–25 °C | ≈ 34 °C |
| 5 °C | 22,0 °C | 24 °C | ≈ 32 °C |
| 10 °C en warmer | 21,0 °C | 23 °C | ≈ 28 °C |

### 4.2 Back-up element en energiemeting

| Menu | Nu | Advies |
|---|---|---|
| Verwarmer aan-temperatuur (*Heater On Temperature*) | −3 °C (foto 24-11) | **Zo laag mogelijk (bijv. −10 °C of lager).** De 9 kW-unit dekt deze woning ruim; het element hoeft voor verwarming eigenlijk nooit. |
| Energiebewaking → Instelling elektrische verwarming | Extern, 3 kW; 27-11 zelf naar **LG 3Ø, 3 kW** | **LG 3Ø laten staan; vermogen laten bevestigen:** de HN0913T heeft een intern 3 kW-element. Klopt deze instelling niet, dan kloppen de energiecijfers (en je COP-berekening) ook niet. |

### 4.3 Warm water (180 L)

| Menu | Nu | Advies | Waarom |
|---|---|---|---|
| DHW-temperatuur (gebruiker) | 48 °C | **48 °C laten** | Met een regendouche (≈ 10–12 L/min) en twee volwassenen is 180 L op 46 °C krap bij twee douchebeurten achter elkaar. In de winter geen rooster (zie DHW-schema hieronder). |
| Tank instelling 2 → Hysterese | 3 | **4** (maximum) | Minder korte naverwarmingsbeurten. "Verwarming voorrang" staat bij IWT altijd op DHW. |
| Tank instelling 1 | Min 5 / Comp.limiet 58 | laten | De warmtepomp mag de boiler tot 58 °C verwarmen. **58 °C is het maximum** (bereik 40–58 °C, fabriek 55 °C). Hoger kan alleen met het element. |
| DHW tijdsinstelling | 45 / 30 | laten | |
| Gebruik de tankverwarmer | Gebruik, Cyclus, 60 min | **Niet gebruiken** (bijgesteld 24-11) | Het element trekt geen stroom (Pulse 21-11; ontsmetting 27-11 strandt op 55–58 °C). De LG wacht dan uren op het element, met de warmtepomp stil. Ook met een werkend element is naverwarmen met de warmtepomp ≈ 3× zuiniger. |
| Tank ontsmetting 1 | Gebruik, vrijdag, 12 uur | **Tot de reparatie: vrijdag 1 uur**; daarna weer 12 uur | Zonder element blijft de beurt op 55–58 °C hangen, met voorrang voor warm water. 's Nachts is de stroom goedkoop. Met een werkend element is 12:00 beter: warmste buitenlucht (en eventueel zonnestroom). |
| Tank ontsmetting 2 | 67 °C / 10 min / eind 1 | **60 °C / 10 min / 1**, maar alleen met een werkend element. Zonder element haalt de boiler 55–58 °C (27-11): tussenoplossing ontsmetting op **55 °C** en de tijd langer (30–60 min, als het menu dat toestaat), zodat de warmtepomp de beurt zelf kan afmaken. De installateur beslist | De warmtepomp doet tot 58 °C; alleen 58 → 60 °C gaat elektrisch in plaats van 58 → 67 °C. Bespaart ≈ 60–90 kWh/jaar. 60 °C blijft de gangbare desinfectietemperatuur; niet uitzetten. |
| DHW-schema | – | **In de winter geen rooster** (bijgesteld 18-11, zie §1b). In het voorjaar eventueel **11:00 → 48 °C** met een avonddoel van **minstens 45 °C** | Opwarmen naar 48 °C gebeurt dan in de middag: eigen zonnestroom (18 panelen), de warmste buitenlucht en meestal de goedkope middaguren van je dynamische tarief. Na het einde van salderen (1-1-2027) scheelt dat direct geld. Buiten het venster staat het doel op 40 °C (de laagste waarde), zodat hij alleen bijwarmt als de boiler echt leeg raakt (onder ≈ 36 °C). Zet het schema 's avonds niet op "uit": dan warmt hij helemaal niet meer bij. |
| Hercirculatietijd | Niet gebruiken | laten | |

### 4.4 Koelen (zomer, optioneel)

De koelinstellingen staan nu op Uitvoer, water 17 °C (max 24) en "Water stop temp. tijdens koel." 18 °C.
Wil je in de zomer vloerkoeling gebruiken, zet het koeldoel dan op **19–20 °C**. Laat de stoptemperatuur
op 18 °C (condensatiebeveiliging) en isoleer de koude leidingen in de berging tegen condens.

---

## 5. Honeywell DT4-thermostaten

De DT4 is een niet-programmeerbare aan/uit-thermostaat (geen tijdprogramma, dus ook geen
nachtverlaging). Knoppen onder het display: **−**, **middelste knop** (wekken/selecteren) en **+**.

**Temperatuur instellen:** druk op **+** of **−** tot de gewenste waarde knippert; na een paar seconden
neemt hij die over. Gebruik de **Eco**-stand niet (tijdelijke verlaging, standaard −2 °C).

**Installateursmenu (officiële DT4-handleiding R32350729):**

1. Houd de **middelste knop 5 seconden** ingedrukt. Het display toont **PAr** (parameters).
2. Druk **één keer** op de middelste knop. Je ziet **HC**.
3. Blader met **+** (of **−**) naar de parameter: HC → Ot → OFt → Cr → tO → UL → LL → … → End.
4. Druk op de **middelste knop** om de parameter te kiezen. De waarde knippert; wijzig met **+/−** en
   bevestig met de **middelste knop**.
5. Ga naar **End** en druk op de middelste knop om op te slaan en het menu te verlaten.

| Parameter (DT4) | Bereik | Fabriek | Advies (beide DT4's) |
|---|---|---|---|
| **HC** verwarmen/koelen | H, C, HC | H | **H** laten |
| **Ot** minimale aan-tijd | 1, 2, 3, 4, 5, 10, 15, 20, 25, 30 min | 1 | 1 laten; **5** als het logboek beurten korter dan 5 min blijft tonen |
| **OFt** minimale uit-tijd | 0, 1, 5, 10 min | 5 | 5 laten |
| **Cr** schakelfrequentie | 3, 6, 9, 12 per uur | 6 | 6 laten |
| **tO** afwijking temperatuurweergave | −3,0 … +3,0 °C | 0,0 | alleen als de DT4 aantoonbaar afwijkt van een losse thermometer |
| **UL / LL** hoogste / laagste instelbare temperatuur | 19–35 / 5–19 °C | 35 / 5 | laten |
| **EOs** Eco-verlaging | −3,0 … +3,0 °C | −2,0 | laten, Eco-stand niet gebruiken |
| **FS** fabrieksinstellingen | 0, 1 | 0 | **niet** op 1 zetten |

| Instelling | Woonkamer | Slaapkamer |
|---|---|---|
| Temperatuur | **0,5 °C boven de gewenste kamertemperatuur**: 21,5 °C voor 21 °C, 20,5 °C voor 20 °C | gewenste slaapkamertemperatuur (nu 18,5 °C) |
| Cr / Ot | fabriek (6 / 1 min) | fabriek (6 / 1 min) |
| Eco / nachtverlaging | niet gebruiken | niet gebruiken |

**Waarom de parameters niet hoeven te veranderen:** als de DT4 een halve graad boven de gewenste
kamertemperatuur staat, schakelt hij bijna nooit. De simulator laat tussen Cr 3/6 en Ot 1/5/10 min
verschillen zien van 0–10 starts per dag en ±0,3 kWh: binnen de meetonzekerheid. Zie je in het logboek
toch regelmatig beurten van een paar minuten (zoals 13:11–13:14 op 12-11), zet dan **Ot op 5 min**.

**Waarom de woonkamer-DT4 hoger:** de stooklijn of vaste watertemperatuur bepaalt voortaan de temperatuur. De DT4 is
alleen nog een **begrenzer** bij zoninstraling of veel interne warmte. Staat hij precies op de gewenste
temperatuur, dan blijft de TPI-regeling rond het setpoint hakken. Dat is precies het pendelen dat we
willen voorkomen. Een nachtverlaging levert bij vloerverwarming in een A++-woning niets op en kost
's ochtends juist een piek met een slechtere COP.

**Slaapkamer-DT4 (18,5 °C): eerst controleren wat hij schakelt** (aansluitkastje bij de pompen):

> **Bevestigd op 12-11:** beide DT4's schakelen hun groepspomp (woonkamer → pomp beneden, slaapkamer →
> pomp boven). Het logboek ("Oper. Off" als de DT4 uitschakelt) laat zien dat ze via het relais ook de
> warmtepomp aan- en uitzetten. Zet de woonkamer-DT4 daarom als bovengrens (21,5 °C bij 21 °C in de woonkamer) en laat de
> watertemperatuur het werk doen; elke keer dat de DT4 uitschakelt, stopt ook de vloer beneden.

* **Parallel op de warmtepomp** (beide thermostaten kunnen de LG aanzetten): laat hem op 18,5 °C of zet
  hem lager. Hij hoort vrijwel nooit te vragen; de slaapkamers volgen via de vloer mee.
* **Schakelt hij de groepspomp van boven:** zet hem op 19,5–20 °C als begrenzer en maak de slaapkamers
  koeler door hun groepen op de verdeler terug te regelen (§6). Zo blijft de pomp gewoon draaien.
  Een pomp die steeds stopt, verkleint het afgifte-oppervlak en is juist een pendeloorzaak.
* **Schakelt hij allebei** (de warmtepomp én de pomp van boven, via een relais in het aansluitkastje):
  dan regelt hij de hele bovenverdieping, **inclusief de zolder**, want die hangt aan dezelfde pomp.
  Volgens de simulator werkt dat zonder extra pendelen. Bij 18,5 °C staat de pomp boven ≈ 45–60 % van
  de tijd uit en kost het ≈ 0,5–1 kWh per dag minder dan alles open. De keerzijde: de zolder wordt dan
  ook ≈ 18,5 °C.
  - Zolder als werk- of speelruimte warm houden: zet de slaapkamer-DT4 op **20 °C** en regel alleen de
    slaapkamergroepen op de verdieping terug naar ≈ 50–60 %. De zoldergroepen blijven open.
  - Zolder mag koeler: laat de slaapkamer-DT4 op **18,5 °C** staan. Beneden krijgt in deze opstelling
    iets minder warmte via de trap en het plafond (simulator: ≈ 0,5 °C). Stel de stooklijn daarom een
    halve graad hoger af (bijv. AI +0,5). In de simulator: kies
    "Slaapkamer-DT4 schakelt: Allebei" en druk op "Stooklijn afstemmen".

---

## 6. Vloerverwarming en hydrauliek

1. **Berging (3 groepen, aparte verdeler):** de bediening meet daar 21,0 °C. Er staan ook al een boiler
   en buffer die warmte afgeven. Moet de berging niet als woonruimte warm zijn, regel deze 3 groepen
   dan terug of dicht tot ≈ 16–18 °C (minimaal vorstvrij voor de installatie). Besparing hangt af van hoe
   goed de berging geïsoleerd is: ≈ 50–150 kWh/jaar.
2. **Slaapkamers (verdeler verdieping):** wil je daar 18,5 °C, zet die groepen dan op ≈ 50–60 % van het
   debiet van de woonkamergroepen. Zo komen ze vanzelf op temperatuur, zonder thermostaat-geschakel.
3. **Badkamer (groep 1 van de BG-verdeler) en woonkamer/keuken (groepen 5–13):** volledig open.
4. **Zolder (6 groepen):** is in gebruik, dus volledig open laten.
5. **Geen thermische motoren:** op de BG-verdeler zie ik handdoppen; laat alle groepen open. Een
   warmtepomp wil een zo groot mogelijk, constant afgifte-oppervlak.
6. **Groepspompen (OEG CPA-E 25-7.5 PWM, max. 60 W):** de gefotografeerde pomp staat op **HD2**
   (lampjes II + Auto: constante druk, middelste curve). Zet hem op **HD1** (lampjes II + III: laagste
   constante druk) en controleer na een dag of de flowmeters en de kamers nog goed zijn. Zo niet, terug
   naar HD2. Controleer de tweede pomp op dezelfde manier. Hun stroom zit **niet** in de LG-teller. Twee
   pompen die 24/7 draaien op 10–25 W kosten samen ≈ 175–440 kWh per jaar. Zet ze buiten het stookseizoen uit. Optioneel: laat de installateur één pomp
   via de LG aansturen ("Externe pomp gebruiken"), zodat ze vanzelf stoppen als er geen vraag is.
7. **Debietverhouding primair/secundair:** tel de flowmeters van alle verdelers op en vergelijk die
   som met de 28,9 L/min van de LG. Bij een parallel buffer werkt het het best als het primaire debiet
   ongeveer gelijk aan of iets hoger is dan het secundaire. Is het secundair veel hoger, dan wordt de
   aanvoer naar de vloer bijgemengd en moet de LG warmer stoken dan nodig. Dit is een klus voor de
   installateur.

---

## 7. WTW Itho Daalderop HRU 400

Met 95,5 % warmteterugwinning zijn de ventilatieverliezen klein. Belangrijk is vooral dat het huis niet
onnodig veel ventileert en dat de bypass in de winter dicht blijft.

* **Ventilatiestand:** in de winter op de laagste/automatische stand (vocht- of CO₂-sturing), alleen
  hoger bij koken, douchen of veel bezoek.
* **Bypass:** controleer dat de bypass in het stookseizoen dicht blijft. Zet de comfort-/bypass-
  temperatuur op ≥ 23–24 °C, zodat hij op zonnige winterdagen geen warmte naar buiten stuurt.
  Dat stel je in via de Itho-app of door de installateur.
* **Filters:** iedere ≈ 3 maanden schoonmaken, jaarlijks vervangen (of bij filtermelding). Vuile filters
  geven meer ventilatorvermogen en disbalans.
* **Balans:** toevoer en afvoer moeten gelijk zijn (inregelen via de Itho Service-app). Disbalans geeft
  extra infiltratie en dus extra warmtevraag.
* **Vorstbeveiliging:** bij vorst beschermt de unit de warmtewisselaar. Dat is normaal, maar die
  beveiliging hoort boven 0 °C niet actief te zijn.

---

## 7b. Zonnepanelen (18) en dynamisch tarief

* **Warm water in de middag (voorjaar en zomer; in de winter geen rooster).** Laat de boiler alleen tussen 11:00 en 16:00 opwarmen (§4.3). Dan draait
  het zwaarste deel van de dag (≈ 1–1,5 kWh stroom) op eigen zonnestroom of goedkope middaguren, bij de
  warmste buitenlucht. De ontsmetting op vrijdag 12:00 valt daar al in (tot de reparatie van het element: vrijdag 01:00).
* **Salderen stopt op 1 januari 2027.** Daarna levert elke kWh eigen zonnestroom die je zelf gebruikt
  het verschil op tussen de inkoopprijs en de terugleververgoeding. Het tijdvenster wordt dan meer waard.
* **Verwarming verschuiven heeft weinig zin.** Met de lage stooklijn draait de compressor bijna continu
  op minimumvermogen. De vloer is een grote warmtebuffer, maar extra laden op zonnige middagen verlaagt
  de COP en geeft in november–februari weinig zonnestroom om te benutten. In het voor- en najaar kun je
  op zonnige dagen eventueel AI +1 geven tussen 11 en 16 uur, als het LG-schema dat toestaat.
* **Optioneel, later:** de LG heeft een ingang voor *Energy State* (SG-ready). Met een energiemanager
  die zonne-overschot of lage prijzen meldt, kan de warmtepomp dan zelf het warmwaterdoel verhogen.
  Dat is pas zinvol na 2027 en met een geschikte energiemanager; bespreek het met de installateur.

### Goedkope en dure uren (dynamisch tarief, analyse 19-11)

Marktprijzen (EPEX day-ahead via EnergyZero) van 21 oktober t/m 20 november, gemiddeld per uur op
werkdagen, incl. btw. De energiebelasting en de opslag van de leverancier komen daar voor elk uur gelijk bij;
voor het verschuiven telt alleen dit verschil. (Op 19-11 betaalde je gemiddeld € 0,40/kWh all-in.)

| Uren (werkdag) | Marktprijs incl. btw | |
|---|---|---|
| 01:00 – 06:00 | **€ 0,21** | goedkoopst |
| 11:00 – 15:00 | **€ 0,25** | goedkoop, en de warmste uren (betere COP) en eventueel zon |
| 21:00 – 24:00 | € 0,26 | |
| 07:00 – 10:00 | € 0,32 | ochtendpiek |
| 16:00 – 20:00 | **€ 0,36** | avondpiek, duurst |

In het weekend is het verschil kleiner en is 10:00 – 14:00 het goedkoopst. Gemiddeld verschilt de duurste
en goedkoopste prijs op een werkdag ≈ € 0,21/kWh.

**Warmtepomp nu (19-11):** verwarming 05:05–07:23 en 15:19–16:51, warm water 07:26 en 16:55, deels in de
pieken. Verschuiven van 3–5 kWh per dag van de avondpiek naar de middag levert ≈ € 0,35–0,60 per dag op,
≈ € 50–90 per stookseizoen (naar de nacht iets meer, maar dan is de COP lager door de koudere lucht).

**Hoe (zonder installateur, als het LG-rooster dat toestaat):** bij *Roosters en bewerken* een rooster voor
verwarming met de watertemperatuur per tijdvak:

| Tijd | Water (bij de tabel-stand 23 °C) |
|---|---|
| 11:00 – 16:00 | **24 °C** (vloer opladen in goedkope, warme uren) |
| 16:00 – 20:00 | **22 °C** (de LG start dan pas bij 20 °C retour: in de praktijk een pauze) |
| rest van de dag | **23 °C** |

Op koudere dagen (tabel 24 °C) alles één graad hoger. Controle na twee dagen: zakt de woonkamer ’s avonds
onder 20,8 °C, maak het piekblok korter (17:00 – 19:00). Niet meer dan ±1 °C rond de tabel-stand, om een
golfbeweging te voorkomen. Warm water verschuiven levert minder dan € 0,15 per dag op en gaat ten koste van
het comfort; niet doen. De auto (24 kWh per laadbeurt) is veruit de grootste verschuifbare post: laden in de
avondpiek kost ≈ € 3,50 meer dan ’s nachts.

**Energiebewaking (bevestigd 19-11):** *Instelling elektrische verwarming* staat op **EXTERNAL, 3 kW**. Volgens
de handleiding zijn de keuzes LG 1Ø / LG 3Ø / EXTERNAL (fabriek: LG 1Ø, 3 kW). Met EXTERNAL rekent de LG
met het ingevulde vermogen zodra hij het element aanstuurt, zonder te meten. Op 16-11 telde hij zo ≈ 11–14 kWh
die de Pulse niet zag: het element werd aangestuurd maar trok (vrijwel) geen stroom. Voor de installateur:
(1) is het interne element van 3 kW aangesloten en werkt het (handleiding p. 181: thermische beveiliging
resetten)? (2) zet de energiebewaking dan op **LG 3Ø, 3 kW** (de unit is 3-fasig; zo ingesteld op 27-11); (3) controleer *Verwarmer aan-temperatuur*
(fabriek −5 °C; liever −10 °C of lager).
*Aanvulling 27-11:* **Extern** is bedoeld voor een element van een ander merk, dat de LG via een uitgang aanstuurt.
**LG 1Ø / LG 3Ø** is voor het eigen LG-element op 1 of 3 fasen. Volgens de handleiding hoort de instelling bij de
energiebewaking, en dus bij het tellen. Een kleine kans blijft dat de LG met *Extern* een andere uitgang schakelt dan
die van het ingebouwde element. Dan zou het element nooit aangaan, en dat past bij wat we zien. Vraag de installateur
welk element er zit, op hoeveel fasen het is aangesloten, en zet daarna het type goed. De werkschakelaar is 4-polig
(25 A); dat kan op een aansluiting met 3 fasen wijzen. **27-11: de warmtepomp is volgens de bewoner een 3-fasen-uitvoering.** Is het element het ingebouwde LG-element, dan is
**LG 3Ø** het juiste type. Laat de installateur ook het vermogen bevestigen: 3 of 6 kW.
**27-11, ≈ 15:30: zelf omgezet naar LG 3Ø, 3 kW** (oud: Extern, 3 kW). Om 16:00 loopt er een testontsmetting. Werkt het
element nu wel, dan stijgt de boiler boven 58 °C met het buitendeel stil, en toont de Pulse een vast blok van ≈ 3 kW.
Dan lag het aan *Extern*. Blijft de boiler op 55–58 °C staan, dan zit het probleem in het element zelf (installateur).

*Aanvulling 24-11:* *Verwarmer aan-temperatuur* staat op −3 °C. Het verwarmingselement mocht op 16-11 en 21-11
dus niet bijspringen. Waarschijnlijk telt de LG het **element in de boiler** (*Gebruik de tankverwarmer* staat aan).
Zie §1b, 20 tot en met 23 november.

### Dag met extreem hoge prijzen (donderdag 3 december)

Marktprijs incl. btw (EnergyZero); daar komt per kWh nog de energiebelasting bij, elk uur even veel:

| Uren | Prijs incl. btw |
|---|---|
| 00–05 uur | **€ 0,26–0,29** (goedkoop) |
| 06 uur | € 0,33 |
| 07–09 uur | € 0,68–0,91 |
| 10–13 uur | € 0,70–0,80 |
| 14–19 uur | **€ 0,92–1,09** (duurst, 18:00 € 1,09) |
| 20 / 21 uur | € 0,69 / € 0,50 |
| 22–23 uur | € 0,35–0,40 |

Weer: 's nachts ≈ 8 °C, overdag 6,5–7,8 °C, 's avonds 3–5 °C, RV 90–99 %, bewolkt.

Model (vaste watertemperatuur, alleen de warmtepomp, marktprijs incl. btw):

| Schema | Stroom | Waarvan 07–21 | Kosten | Woonkamer (model) |
|---|---|---|---|---|
| Normaal: water 23, DT4 21,5 | 12,9 kWh | 8,5 kWh | € 8,89 | 20,8–21,1 °C |
| **H:** vanavond–14:30 water 25 / DT4 22; 14:30–21 water 21 / DT4 20,5 / boiler 40; daarna normaal | 14,0 kWh | 5,0 kWh | **€ 7,04** (−€ 1,85) | **20,9–22,2 °C** |
| **I:** 21–07 water 25 / DT4 22; 07–14:30 normaal; 14:30–21 pauze als H | 13,5 kWh | 3,9 kWh | **€ 6,33** (−€ 2,56) | 20,3–21,6 °C ('s avonds ≈ 0,6 °C koeler) |
| Hele dag pauze 07–21 | 12,9 kWh | 3,3 kWh | € 6,15 | zakt tot 19,7 °C: te koud |

De auto levert veel meer op: 20 kWh 's nachts laden kost ≈ € 5,50, tussen 17 en 20 uur ≈ € 21,50.

### Nacht 3 → 4 december en vrijdag 4 december

**Element:** de testontsmetting van 27-11 (16:00, energiebewaking op LG 3Ø, 3 kW) kwam ook niet boven 58 °C.
Het element werkt dus niet, ook niet met de goede instelling. Er komt een installateur (zie de controlepunten in §1b
en §13).

Marktprijs incl. btw (EnergyZero), daar komt per kWh nog de energiebelasting bij:

| Uren | Prijs incl. btw |
|---|---|
| do 19 / 20 / 21 / 22 / 23 uur | € 0,93 / 0,69 / 0,50 / 0,40 / 0,35 |
| vr 00–06 | **€ 0,31–0,36** (goedkoop) |
| vr 07–19 | € 0,66–0,86 (08–09 € 0,81; 16:00 € 0,86) |
| vr 20 / 21 / 22 / 23 uur | € 0,52 / 0,41 / 0,37 / 0,33 |

Weer (met.no, Eelde): vannacht van 4,5 naar 2,8 °C; vrijdag 2,7–3,5 °C (gemiddeld ≈ 3,1), RV 94–99 %, bewolkt;
nacht naar zaterdag ≈ 2,2 °C. Normaal hoort daar water 24 °C bij.

Model vrijdag (vaste watertemperatuur, alleen de warmtepomp, marktprijs incl. btw):

| Schema | Stroom | Waarvan 07–21 | Kosten | Woonkamer (model) |
|---|---|---|---|---|
| Normaal: water 24, DT4 21,5 | 19,3 kWh | 11,6 kWh | € 11,26 | 21,4–21,6 °C |
| 22–07 water 25 / DT4 22, overdag normaal | 19,6 kWh | 10,6 kWh | € 10,88 | 21,3–21,8 °C |
| **N:** 22–07 water 26 / DT4 22, overdag normaal | 20,0 kWh | 10,1 kWh | **€ 10,80** (−€ 0,46) | **21,1–22,0 °C** |
| L: 22–07 water 26 / DT4 22, overdag water 23 / DT4 21,5 | – | – | € 9,99 | 20,7–21,7 °C |
| **P:** als L, en de boiler overdag (07–20) niet bijwarmen | 19,0 kWh | 8,7 kWh | **€ 9,84** (−€ 1,42) | 20,7–21,7 °C ('s middags en 's avonds ≈ 0,7 °C koeler) |
| Pauze 13–20 | – | – | € 8,38 | zakt tot 19,7 °C: te koud |

**Advies:**

1. **Donderdagavond:** de pauze van vanmiddag (water 21, DT4 20,5, boiler 40) aanhouden tot **22:00**. Is de
   woonkamer om 21:00 al onder 20,3 °C, dan om 21:00 terug.
2. **22:00 tot vrijdag 07:00:** water **26 °C**, woonkamer-DT4 **22,0**, warm water terug naar **48 °C**. De auto
   ook in deze uren laden (00–06 € 0,31–0,36).
3. **Vrijdag 07:00:** water **23 °C**, DT4 **21,5**, warm water op **40 °C** zodat de boiler overdag niet bijwarmt (schema P). Zakt de woonkamer onder 20,8 °C, zet het water dan
   op 24. Wie 21 °C wil vasthouden, neemt schema N (water 24): ≈ € 1 duurder dan P, maar nog steeds goedkoper dan
   normaal.
4. **Vrijdag 20:00:** water terug naar 24 (en 48 °C warm water als dat overdag lager stond). De prijzen van zaterdag
   komen vrijdag rond 13:00; is zaterdag ook duur, dan om 22:00 weer 26 / 22.
5. **Ontsmetting vrijdag 12:00:** zonder element blijft de beurt op 55–58 °C hangen, midden in de dure uren en met
   voorrang voor warm water (de vloer krijgt dan niets). Tot de installateur is geweest: *Tank ontsmetting 2* op
   **55 °C** (tijd 30–60 min als het menu dat toelaat), zodat de warmtepomp de beurt zelf afmaakt, en *Tank
   ontsmetting 1* naar **1 uur 's nachts** (vrijdag 01:00, € 0,34). Na de reparatie terug naar vrijdag 12:00 en
   60 °C (§4.3). Lukt 55 °C niet in het menu, sla de ontsmetting deze week dan over (*Niet gebruiken*) en zet hem
   na de reparatie weer aan.

---

## 8. Verwachte effecten (indicatief)

| Maatregel | Effect |
|---|---|
| Lagere stooklijn + hysterese + DT4 als begrenzer | Van ≈ 50 naar ≈ 10–20 starts per etmaal bij 3 °C; compressor draait laag en lang. Dit is de grootste post: de COP van verwarming moet van ≈ 3 naar ≥ 4. |
| Ontsmetting 67 → 60 °C | ≈ 60–90 kWh/jaar |
| Warm water in het zonvenster 11–16 u (voorjaar en zomer) + hysterese 4 | Hogere warmwater-COP (simulator: 1,8 → 2,2) en ≈ 2–3 kWh per dag eigen zonnestroom in plaats van netstroom |
| Berging terugregelen | ≈ 50–150 kWh/jaar (afhankelijk van isolatie) |
| Groepspompen lager + 's zomers uit | ≈ 50–200 kWh/jaar (buiten de LG-teller) |
| Stille modus alleen 's nachts | Voorkomt elementgebruik bij vorst; klein maar positief |

**Op basis van de gemeten COP:** dit jaar is tot nu toe 5.382 kWh warmte geleverd voor 2.404 kWh stroom
(COP 2,2). Dezelfde warmte kost bij een jaar-COP van **3,5** ≈ 1.540 kWh en bij **4,0** ≈ 1.345 kWh.
Dat is ≈ **860–1.060 kWh minder** over de eerste ruim 10 maanden. Over een heel jaar komt dat neer op
≈ 1.000 kWh of meer (≈ € 250+ bij € 0,25/kWh). De groepspompen komen daar nog bij, want die zitten niet
in de LG-teller.

**Simulator (geijkt op de meting, zie `docs/simulator.html`):**

| Woonkamer 20 °C (eerste model; stand 22-12: oud ≈ 3.020, zelf ≈ 2.770, installateur ≈ 2.710 kWh) | Oude instellingen | Vast met het weer mee (zelf) | Advies installateur |
|---|---|---|---|
| Stroom LG per jaar | ≈ 3.080 kWh | ≈ 2.650 kWh (**≈ −430**) | ≈ 2.710 kWh |
| SCOP | ≈ 2,6 | ≈ 2,95 | ≈ 3,0 |
| Starts per jaar | ≈ 10.700 | ≈ 800 | ≈ 1.000 |

Voor 21 °C: zie de tabel in §1b. Het model is geijkt op twee dagen met het echte weer van
Eelderwolde: 11-11 (3,0 °C, RV 94 %; COP 2,7, ≈ 54 starts, pauzes van 11 minuten; model 48 starts en
14 min) en 12-11 (5,0 °C, RV 84 %; gemeten COP 3,15, model 3,14). Daarvoor moest de warmtevraag
omhoog: de dagwaarden liepen tot ≈ 19:50, over een hele dag is het ≈ 51 kWh (11-11) en ≈ 46 kWh (12-11).
Van 1 januari tot en met 11 november rekent het model nu 2.287 kWh stroom en 5.755 kWh warmte, tegen
2.404 en 5.382 kWh gemeten. Het gemeten
warmwaterverbruik (524,7 kWh) past bij ≈ 60 L warm water van 40 °C per dag.

**Stand 22-12, controle met de slimme meter:** het model klopt voor de nieuwe instellingen. De oude instellingen rekent het
bij zacht weer te duur: voor 1 tot en met 11 november 130 kWh, terwijl de LG ≈ 99 kWh telde. De berekende besparing van
≈ 270 kWh per jaar (bij 21 °C) kan dus te gunstig zijn. In de meter is die besparing nog niet te zien: rond 4,5 °C gebruikte
het huis zonder auto ≈ 22 kWh per dag met de oude instellingen (20 °C) en ≈ 23,5 kWh met de nieuwe (21 °C).

De bovengrens van 850–1.050 kWh geldt alleen als de oorzaken uit §3.3 vooral in de regeling zitten. Blijkt een
deel uit stand-byverbruik of meetonnauwkeurigheid te komen, dan is de winst kleiner. De meting na
48 uur (§13) laat zien waar je uitkomt.

---

## 9. Stappenplan en controle

**Stap 1 (nu):** §4.1 (sensor, stooklijn, hysterese, stille modus) en §5 (DT4's).
Wacht daarna 2–3 dagen; vloerverwarming reageert traag.

**Stap 2 (na 1 week):** §4.3 (warm water en ontsmetting) en §4.2 (element, energiemeting).

**Stap 3 (met de installateur):** §6 (berging, slaapkamers, groepspompen, debietverhouding) en
§7 (WTW-balans en bypass).

**Fijnregelen van de stooklijn** (max. één stap per 2–3 dagen):

| Situatie (gemiddeld over een dag) | Actie |
|---|---|
| Woonkamer < 20,7 °C terwijl de DT4 blijft vragen | AI-correctie **+1** (of beide punten +1 °C) |
| Woonkamer > 21,7 °C, of de DT4 schakelt vaak af | AI-correctie **−1** |
| Alleen koud bij vorst, goed bij zacht weer | Alleen het −10 °C-punt +1 à 2 °C |
| Alleen te warm bij zacht weer | Alleen het +10 °C-punt −0,5 à 1 °C (niet lager dan ≈ 20,5 °C: de herstartdrempel moet boven kamertemperatuur blijven) |

Is de AI-correctie na een paar weken structureel ±2 of meer, verwerk die dan in de stooklijnpunten en
zet de correctie terug op 0. Met de stooklijn −10/10 → 27/22 verwacht de simulator dat AI 0 goed is voor 21 °C in de woonkamer.
De knop "Afstemmen op de gewenste temperatuur" (expertweergave) laat zien waar je ongeveer uitkomt. Controleer de lijn opnieuw bij de eerste echte vorst.

**Bijhouden (dagelijks, zelfde tijdstip):**

* Samenvatting → Energie én Warmteafgifte (dag) → **COP per dag** = warmte ÷ energie.
* Gemiddelde buitentemperatuur van die dag. Het KNMI-station Eelde ligt op een paar kilometer, dus
  daarmee kun je kWh per graaddag vergelijken.
* Gegevensregistratie: tel het aantal "Auto"-starts per uur. Doel bij ≤ 5 °C buiten: **≤ 1 start per uur**
  en draaitijden van ruim een uur of langer.

**Jaarlijks onderhoud:** zeef/filter in de binnenunit en het magneetfilter reinigen (te laag debiet
geeft o.a. foutcode CH14). Buitendeel vrijhouden van blad en sneeuw. Bij een geëmailleerde boiler de
anode laten controleren.

---

## 10. Huidige waarden (om terug te kunnen zetten)

| Menu | Waarde vóór wijziging |
|---|---|
| Verwarming temp. instelling | Invoer |
| Seizoensgeb. auto temp – Buitentemp. | −10 / 20 °C |
| Seizoensgeb. auto temp – Target temp. | 45 / ≈19 °C |
| Waterverwarming temp. inst. | 15 / 45 °C |
| Luchtverwarming temp. inst. | 16 / 30 °C |
| Hysteresis Verwarmingswater | −2,0 / +2,0 |
| Hysteresis Kamerlucht (verwarming) | −0,5 / +1,5 |
| Pompinstelling in verwarming | Tijdsinstelling, aan 1 / uit 10 min |
| Waterdebiet controle | Optimale debiet; pompcapaciteit 100 %; vast debiet 26 L/min; vaste ΔT 5 K |
| Pompvoorloop / -overloop | 1 / 1 min |
| Voorrangsregeling (forced operation) | Gebruik, 20 h / 10 min |
| Externe pomp gebruiken / Mengcircuit | Niet gebruiken / Niet gebruiken |
| Gebruik de tankverwarmer | Gebruik, Cyclus, vertraging 60 min |
| DHW temp. inst. (bereik) | 40 / 55 °C; ingesteld 48 °C |
| Tank instelling 1 | Min. temp 5, comp. limiet 58 °C |
| Tank instelling 2 | Hysterese 3, voorrang DHW |
| DHW tijdsinstelling | Actief 45 min, stop 30 min |
| Tank ontsmetting 1 / 2 | Gebruik, vrijdag 12 uur / 67 °C, 10 min, eindtijd 1 |
| Hercirculatietijd | Niet gebruiken (10/20) |
| Energiebewaking | Gebruik; elektrische verwarming Extern 3 kW (27-11 zelf naar LG 3Ø, 3 kW) |
| Verwarmer aan-temperatuur | −3 °C (fabriek −5 °C) |
| Antivriesoptie 1 | Type1 |
| Vloerdroging | Uit |
| Koeling | Uitvoer; water 17 (max 24); lucht 16 (max 30); stop 18 °C; hysterese ±0,5; pomp doorlopend |

---

## 11. Nog te controleren / aan te leveren

* ~~Tabblad Warmteafgifte~~ ontvangen: COP verwerkt in §3.3.
* Waarde van **Temperatuursensor selecteren**. (~~Verwarmer aan-temperatuur~~: −3 °C, ontvangen 24-11.)
* **Elektrisch element in de toren:** de ABB-werkschakelaar staat aan (24-11), maar het element trekt geen stroom. Installateur: thermische beveiliging, groep en element controleren.
  Op 21-11 telde de LG ≈ 25 kWh voor het element, maar het trok geen stroom (Pulse). Zet intussen *Gebruik de
  tankverwarmer* op Niet gebruiken (§1b, 20 tot en met 23 november).
* ~~Pulse per uur van 20-11 en 22-11~~ ontvangen: geen spookverbruik na middernacht; de LG-teller klopte op 22-11 met de Pulse.
* De **AI-correctie** die nu op het AI-icoon staat.
* ~~Pulse-historie 21-11~~ ontvangen: de LG telde het element, maar het trok geen stroom (§1b, 20 tot en met 23 november).
* Foto van het scherm **Roosters**: kan daar ook een watertemperatuur voor verwarmen worden ingepland?
* ~~Bedrading van de DT4's~~ bevestigd op 12-11: beide schakelen hun groepspomp en via het relais de LG (§5).
* ~~Type en stand van de groepspompen~~ bekend (§6); nog open: de **flowmeterstanden** per verdeler.
* Is de **berging** binnen de geïsoleerde schil, en moet die warm zijn?

De optimale instellingen hangen **niet** af van deze punten. In de instelkaart (§12) staat bij elk punt
de waarde die in alle gevallen goed is. De gegevens zijn alleen nodig om het resultaat te controleren (§13).

---

## 12. Instelkaart: alles in één keer invoeren (± 20 minuten)

**Installateursmenu openen (LG):** op het hoofdscherm naar het menu-icoon (4 vakjes) → OK →
naar **Instellingen** (tandwiel). Rechtsonder staat de softwareversie: dat is de code. Houd **▲ 5 seconden**
ingedrukt en voer die code in. Wijzigen met ◀ ▶ / ▲ ▼ en bevestigen met **OK**.

Vink af wat je gedaan hebt:

**A. Kamerverwarming / Configuratie**

- [ ] Configuratie → *Temperatuursensor selecteren* → **Water** (welke waarde er nu ook staat)
- [ ] Kamerverwarming → *Verwarming temp. instelling* → **Invoer** laten staan
- [ ] Kamerverwarming → *Waterverwarming temp. inst.* → **15 / 35**
- [ ] Kamerverwarming → *Hysteresis Verwarmingswater* → **Aan −2,0 (laten) / Uit 3,0**
- [ ] Kamerverwarming → *Verwarmer aan-temperatuur* → **−10 °C** (of lager; nu −3 °C)
- [ ] Kamerverwarming → *Pompinstelling in verwarming* → Tijdsinstelling **1 / 10** laten staan

**B. Seizoensgebonden auto temp (stooklijn)**

- [ ] Mode **Warmte** → *Buitentemp.* → punt 1 **−10**, punt 2 **10**
- [ ] *Target Temp.* → punt 1 **27**, punt 2 **22** (voor 21 °C; voor 20 °C: 26 en 21)
- [ ] Menu verlaten. Op het hoofdscherm het **AI**-icoon selecteren → correctie op **0**

**C. Warm water**

- [ ] *Tank ontsmettingsinstelling 2* → **60** / 10 / 1 zodra het element werkt. Tot dan: **55** / 30–60 / 1, met *Tank ontsmetting 1* op vrijdag **1 uur**
- [ ] *Gebruik de tankverwarmer* → **Niet gebruiken** (noteer eerst de oude stand: Gebruik, Cyclus, 60 min)
- [ ] *Tank instelling 2* → hysterese **4**
- [ ] Hoofdscherm, douche-icoon → **48 °C** laten staan
- [ ] Roosters en bewerken → **DHW**: in de winter leeg laten (boiler blijft op 48 °C; bijgesteld 18-11)
- [ ] Roosters en bewerken → **DHW verwarming**: leeg laten (dit is het elektrische element)

**D. Gebruikersmenu**

- [ ] Stille modus **uit**, of alleen via schema van bijv. 23:00 tot 07:00

**E. Honeywell DT4 (beide)**

Installateursmenu: houd de **middelste knop 5 seconden** ingedrukt (**PAr**), druk één keer op de
middelste knop, blader met **+/−**, kies met de middelste knop, wijzig met **+/−**, bevestig met de
middelste knop en sluit af via **End** (zie §5).

- [ ] Cr en Ot: fabriekswaarde laten (Ot → 5 alleen bij blijvend korte beurten)
- [ ] Eco-stand niet gebruiken (de DT4 heeft geen tijdprogramma)
- [ ] Woonkamer: **21,5 °C** voor 21 °C (of 20,5 °C voor 20 °C)
- [ ] Slaapkamer: eerst de test hieronder doen, dan instellen

**Test: wat schakelt de slaapkamerthermostaat?** Zet de woonkamer-DT4 even op 5 °C en de
slaapkamer-DT4 op 25 °C en wacht 5 minuten.

* Gaat de warmtepomp aan (op de LG staat "Thermostaat" en de unit start)? Dan zit hij **parallel op
  de LG**. Zet de slaapkamer-DT4 op **18,5 °C**.
* Gaat alleen de bovenste groepspomp aan of uit, en de LG niet? Dan **schakelt hij de pomp van boven**.
  Zet de slaapkamer-DT4 op **20 °C** en regel de slaapkamergroepen terug (§6, punt 2).
* Start de warmtepomp **én** gaat de pomp van boven aan (en bij 15 °C weer uit)? Dan schakelt hij
  **allebei**. Kies dan tussen 20 °C (zolder warm) en 18,5 °C (zolder koeler), zie §5.

Zet daarna de woonkamer-DT4 terug op 21,5 °C.

**F. Met de installateur (hoeft niet op dag 1)**

- [ ] Berging: 3 groepen terugregelen naar ± 16–18 °C (als de ruimte niet warm hoeft)
- [ ] Slaapkamergroepen ± 50–60 % van het debiet van de woonkamergroepen
- [ ] Groepspompen (OEG): knop indrukken tot de lampjes **II + III** branden (= HD1); na een dag de kamers en flowmeters controleren. Buiten het stookseizoen uit
- [ ] Energiebewaking → **LG 3Ø** (sinds 27-11); het vermogen (3 kW) laten bevestigen door de installateur
- [ ] Element in de toren controleren: de ABB-werkschakelaar naast de toren, het element zelf en de thermische beveiliging. Het werkt niet (27-11): repareren. *Gebruik de tankverwarmer* blijft **Niet gebruiken** (zie C), en de ontsmetting aanpassen aan wat de warmtepomp zelf haalt (de compressorlimiet is 58 °C). Of gebruik het element alleen voor de ontsmetting.
- [ ] WTW: bypassdrempel ≥ 23–24 °C, filters, luchtbalans

---

## 13. Controle: is het geoptimaliseerd?

Laat de nieuwe instellingen **48 uur** ongemoeid. Controleer daarna dit:

| Criterium | Waar aflezen | Doel | Zo niet |
|---|---|---|---|
| Starts per uur (bij ≤ 5 °C buiten) | Gegevensregistratie: tel de "Auto"-regels per uur (3 regels met dezelfde tijd = 1 start) | **≤ 1**, met draaitijden van ≥ 60 min | Hysterese Uit → **4,0**. Daarna controleren of de woonkamer-DT4 tussentijds afschakelt. |
| Woonkamertemperatuur | DT4 woonkamer | **21,0 ± 0,5 °C**, en de DT4 vraagt vrijwel continu | Te koud: water **+1 °C** (bij AI: AI **+1**). Te warm: water **−1 °C** (bij AI: AI **−1**). |
| Slaapkamers | thermometer/DT4 | **18,5–19 °C** | Groepen op de verdeler bijregelen |
| COP (dag) | Samenvatting: Warmteafgifte ÷ Energie (Totaal), beide tabbladen **direct na elkaar** fotograferen | **≈ 2,8–3,0** bij 0–3 °C, **≈ 3,5–4** bij 5–8 °C (nulmeting: 2,7 op 11-11, 3,1 november) | Stuur de cijfers op; dan zoeken we verder (debiet, buffer, ontdooien, stand-by) |
| COP warm water (week) | idem, kolom DHW | **≥ 2,5** | Meestal ligt het dan aan de ontsmetting of het element |
| Element | LG *Energie vandaag* naast de Pulse (live of per uur) | loopt de LG ≈ 3 kWh per uur op, terwijl de Pulse niet ≈ 3 kW hoger staat? Dan staat het element aan bij de LG, maar komt er geen stroom | Installateur: thermische beveiliging, groep en element meten |
| Element (ontsmetting) | DHW-temperatuur op de ontsmettingsdag vanaf de starttijd | stijgt boven 58 °C en haalt de ingestelde ontsmettingstemperatuur | blijft hangen op 55–58 °C → het element werkt niet (zo gezien op 27-11) |

**Om de optimalisatie af te ronden:** maak na 48 uur een foto van de Samenvatting (**Energie** en
**Warmteafgifte**) en van twee schermen Gegevensregistratie. Noteer ook de gemiddelde buitentemperatuur.
Dan kan ik de COP berekenen en de stooklijn in één keer definitief maken.

---

### Bronnen

* LG Therma V HN0913T installatiehandleiding (installateursinstellingen p. 110–173):
  <https://www.manualslib.com/manual/3289782/Lg-Therma-V-Hn0913t.html>
* LG Therma V weersafhankelijke regeling / AI (communityhandleiding, o.a. hysterese ±4 tegen pendelen,
  stille modus, thermostaat als begrenzer):
  <https://community.openenergymonitor.org/uploads/short-url/tEjZHjhjWscXnJqqde5e0p5AVwc.pdf>
* Honeywell Home T4 (bedraad) installatiehandleiding, parameters CR/OT:
  <https://www.tlc-direct.co.uk/Technical/DataSheets/Honeywell_Lyric/Honewell%20T4%20wired%20Installation%20Guide.pdf>
* Itho Daalderop HRU 400 productinformatie:
  <https://ithodaalderop.compano.com/Data/Environments/000001/Attachment/Bijlage/19_0201%20HRU%20400%20introductie%20Leaflet_WEB.pdf>

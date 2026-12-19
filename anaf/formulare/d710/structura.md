---
kind: "structura"
title: "D710: structura fișierului XML și validările (Declarație rectificativă privind obligațiile de plată la bugetul de stat)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/710.html"
version: "710 - Declaraţie rectificativă privind obligaţiile de plată la bugetul de stat , conform OPANAF nr. 57/19.01.2026, valabil începand cu 01/2024 - publicat în data de 09.02.2024 soft A actualizat în data de 27.11.2026 soft J* actualizat în data de 14.07.2026 Anexa validări actualizat în data de 14.09.2026 Schema XSD"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D100-D710_0126_140926.pdf"
file: "anaf/files/structura_D100-D710_0126_140926.pdf"
file_sha256: "e374389299342b5fbbd88ce8105b12b21d58f1d12586d5b18e1ea177553045a8"
last_modified: "2026-09-14"
observed_at: "2026-12-19"
---

# D710: structura fișierului XML și validările (Declarație rectificativă privind obligațiile de plată la bugetul de stat)

Structura fisier XML pentru declaratia 100/ 710

Modificari 14/09/2026
S-a adaugat obligatia ‘704.(117)-- Contributie pe venituri exceptionale (L162/2026)' cf.OPANAF nr.1075/ 09.09.2026 (se aplica incepand cu luna de raportare 08.2026)

  12  704  Contributie pe venituri  Legea nr.162/2026 privind  20A122000  L  25 a lunii urmatoare  25LU  1#
  6  (poz.117)  perioadei de raportare
  exceptionale (L162/2026)  declararea situaţiei de criză pe
  (se aplica incepand cu
  piaţa ţiţeiului şi/sau a produselor  luna de raportare 08.2026)
  petroliere, reducerea temporară
  a nivelului accizei la motorină,
  instituirea contribuției de
  solidaritate, precum şi pentru
  stabilirea unor măsuri de
  protecție a economiei, populaţiei
  și de funcționare a pieței
  energiei

Modificari 17/06/2026
S-a adaugat scadenta la 18luni pentru obligatia '109.(131)--Impozit suplimentar '

  1131  Impozit suplimentar  Legea nr.431/ 2023 privind  20A020900  A/  1#
  1 (poz.109)  L
  (pentru an >=2023)  asigurarea unui nivel minim
  8  L pentru  Pana la 15luni de la  15LUNI sau
  global de impozitare a grupurilor  d_dizolv=1  incheierea ex.financiar  18LUNI
  de intreprinderi multinationale si
  Obs.:  Scadenta=Data_I +
  a grupurilor nationale de mari  Pt. PJ care se  15luni sau 18luni
  dimensiuni  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai
  12

  Obs.:
  Pt. an fiscal
  modificat ,
  luna de sf.de
  an poate fi
  orice luna, nu
  numai 12

  1

Modificari 20/05/2026
S-a adaugat poz.115 cf. cf.OPANAF nr.488/15.04.2026

  1494  Contributie trimestriala  art.19 din OUG nr.77/ 2011  26A120900  T  25 a lunii a doua  25LU2  7#
  2 (poz.115)  urmatoare perioadei de
  temporara de solidaritate  privind stabilirea unor contributii
  4  raportare
  pentru finantarea unor cheltuieli  (se aplica in
  in domeniul sanatatii, cu  per.03,06,09,12/2026)
  modificările și completările
  ulterioare

Modelul de completare 7# :
suma_dat >= 0
suma_ant >= 0
suma_plata = suma_dat – suma_ant >= 0
suma_rest = suma_ant – suma_dat >= 0

S-a adaugat poz.116 cf.OPANAF nr.602/12.05.2026

  125  703  Contributie de solidaritate  OUG nr.24/ 2026 privind ...  20A122000  L  25 a lunii urmatoare  25LU  1#
  (poz.116)  perioadei de raportare
  (OUG nr.24/2026)  01.04.2026-31.03.2027
  (se aplica in
  per.04.2026-03.2027)
Modelul de completare 1# :
suma_dat >= 0
suma_ant = 0
suma_plata = suma_dat
suma_rest = 0

Modificari 25/03/2026

  11  620  Impozit pe veniturile din  art.111 din Legea nr.227/2015  20030118
  (poz.11)  transferul proprietãþilor  privind Codul fiscal  20A031800
  imobiliare din patrimoniul
  personal  5503

  117  1  Impozit suplimentar
  31
  (pentru >=2023)
  (poz.109)
  118  132  Impozit suplimentar
  (poz.110)
  national
  (primul an poate fi >=2023)

  2

  Versiunea :v2 -cf. OPANAF nr.57/ 19.01.2026 :

  1. - s-au adaugat poz.113-114 (nomenclatorul din ordin)
  702(poz.113)- Taxa logistica pentru gestionarea fluxurilor de bunuri extracomunitare – cod bugetar 20A333400X (se aplica incepand cu luna de raportare 01/2026)
  247(poz.114)- Accize pentru tutunuri pentru mestecat si tutunuri pentru uz nazal– cod bugetar 20A140310X (se aplica incepand cu luna de raportare 12/2025)

  2.  -s-a schimbat modelul de completare 1# cu 7# pentru cod oblig. 117,116 (poz.94,95 - imp.specific)
  suma_dat >= 0
  suma_ant >= 0
  suma_plata = suma_dat – suma_ant >= 0
  suma_rest = suma_ant – suma_dat >= 0

  3.  -s-a modificat cota impozit micro
17a  cota  Cota impozit pe veniturile  N(1)  DA  daca cod_oblig=121 si an>2025 atunci  ERR - cota micro invalida
  microintreprinderilor  cota = 1
  (1%)  altfel cota =null
  (incepand cu anul de raportare 2026)

  Structura fisier XML pentru declaratia 100/ 710

  Data  Nr.  Elemente/ atribute  Denumire câmp  Tip si  Camp
  modific  cr.  lung.  oblig.  Formule si restrictii  Eori
  camp
  <declaratie100>
  sau
  <declaratie710>

  1  luna  Perioada de raportare -  N(2)  DA   0>luna <=12  ERR - luna raportarii
  Luna
  2  an  Perioada de raportare -  N(4)  DA   an >= 2016  ERR - anul raportarii
  An
  2aa  d_recN  Declaratie rectificativã  N(1)  d_recN =1,null
  ca urmare a unei  d_recN=1 pt. <declaratie710>
  notificari de conformare
  2a  d_anulare  Declaraţie depusă/  N(1)  DA  d_anulare = 0(nebifat), 1 (bifat)  ERR - camp d_anulare
  corectata după
  anularea rezervei
  verificării ulterioare.
  2b  temei  Temeiul legal pentru  N(1)  temei # null daca d_anulare=1 (bifat)  ERR - Temei
  corectarea declarației  necompletat pentru
  d_anulare=1 (bifat)

  temei=2(b) pentru <declaratie100>

  temei=[1(a), 2(b)] pentru <declaratie710>

  1-->a) art.105 alin(6) lit.a) din Legea
  nr.207/2015 (în situaţia în care corecţia
  3

  se datorează îndeplinirii sau neîndeplinirii
  unei condiţii prevăzute de lege care impune
  corectarea bazei de impozitare şi/sau a
  creanţei fiscale aferente)

  2-->b) art.105 alin(6) lit.b) din Legea
  nr.207/2015 (în situaţia în care prin
  hotărâri judecătoreşti definitive s-au stabilit
  în sarcina plătitorului obligaţii de plată
  reprezentând venituri sau diferenţe de
  venituri către beneficiarii acestora care
  generează obligaţii fiscale aferente unor
  perioade pentru care s-a anulat rezerva
  verificării ulterioare.)

17.10.2017  2c  d_succ  Declaraţie depusă  N(1)  d_succ = 0(nebifat), 1 (bifat)  ERR - camp d_succ
  potrivit art.90 alin.(4) din
  L207/2015
17.10.2017  2d  cifS  Cod de identificare  N(13)  cifS # null daca d_succ=1 (bifat)  ERR - cif succesor
  fiscală  invalid
  succesor  Verificare CF sau CNP
04.12.2017  2e  d_dizolv  PJ care se dizolva cu/  N(1)  d_dizolv = 0(nebifat), 1 (bifat)  ERR - camp d_dizolv
  fara lichidare
01.09.2022  2f  d_energie  Declarație depusă  N(1)  d_energie = 0/null(nebifat), 1 (bifat)  ERR - camp d_energie
  potrivit art.9 din Anexa
  nr.6 la OUG nr.6/2025  d_energie =1 numai pentru
  <declaratie710> si cod_oblig=5508
  Altfel d_energie = 0/null
01.2024  2g  d_modif  Impozit pe profit  N(1)  d_modif = 0(nebifat), 1 (bifat)  ERR - camp d_modif
  (oblig.103) - ultimul
  trimestru dinainte de
  primul an modificat
  Declarantul
  3  nume_declar  Nume declarant  C(75)  DA    ERR - Nume declarant
  necompletat
  4  prenume_declar  Prenume declarant  C(75)  DA    ERR - Prenume
  declarant necompletat
  5  functie_declar  Functie declarant  C(50)  DA    ERR - functie_declar
  necompletat
  A. Date de identificare
  ale contribuabilului/
  plătitorului
  6  cui  Cod de identificare  N(13)  DA  Verificare CF sau CNP  ERR - cif invalid
  fiscală
  7  den  Denumire sau Nume si  C(200)  DA    ERR - denumire
  Prenume  necompletata
  8  adresa  Adresă  C(1000)  DA    ERR - adresa

  4

  necompletata
  9  telefon  Telefon  C(15)  
  10  fax  Fax  C(15)  
  11  mail  E-mail  C(200)   validare e-mail  ATT - E-mail eronat
20.12.21  11a  totalPlata_A  Suma de control  N(15)  DA  Pt.D100  ERR calcul
  Σ (suma_dat+ suma_ded+
  suma_plata+ suma_rest+
  suma_bonif+suma_spons+suma_AMEF)

  Pt.D710
  Σ (suma_dat_I+ suma_ded_I+
  suma_plata_I + suma_rest_I +
  suma_bonif_I+suma_spons_I+
  suma_AMEF_I)+
  (suma_dat_C+ suma_ded_C+
  suma_plata_C + suma_rest_C+
  suma_bonif_C+suma_spons_C+
  suma_AMEF_C)
  11b  C.DATE DE
  IDENTIFICARE
  IMPUTERNICIT
  11c  Cod de identificare
  cifR  N(13)  Validare CF(10) si CIF(13)  ERR- CIF invalid
  fiscala
  11d  denR  Denumirea  C(200)
  11e  adrR  Adresa  C(1000)
  11f  telR  Telefon  C(15)
  11g  faxR  Fax  C(15)
  11h  emailR  E-mail  C(200)
01.07.2020  11c  nr_ borderou
30.09.2020
01.07.2020  11d  data_borderou
30.09.2020
01.07.2020  11e  suma_distrib
30.09.2020
  <obligatie>  B. Date privind
  creanţa fiscală
  1-n aparitii
  12  tip_oblig
  13  cod_oblig  Cod obligatie  N(3)  DA  Atentie !
  Toate obligatiile se incarca o singura data,  ERR – cod obligatie
  mai putin accizele care se pot incarca de  negasit in nomenclator
  mai multe ori in D100 dar cu scadente
  diferite in cadrul unei luni.

  ERR – cod obligatie cu
  aparitii multiple
  daca perechea

  5

  (cod_oblig,scadenta)
  nu este unica

14  cod_bugetar  Cod bugetar  C(10)  DA  Se completeaza cu X pana la 10 caractere.
15  scadenta  Scadenta platii  D(10)  DA  Format ZZ.LL.AAAA
  scadenta=25 a lunii urmatoare perioadei
  de raportare

  Exceptii scadente;
  Pentru cod_oblig =102,103,105 si luna de
  raportare=luna de sfarsit de an fiscal (LS)
  Scadenta = 25/LS an de raportare

  Pentru cod_oblig =750 si luna de
  raportare=12
  Scadenta = 25/12 an de raportare

  Pentru cod_oblig = 780,781
  scadenta=28/07 sau 29/07 an de
  raportare bisect sau nu

  Pentru cod_oblig accize in
  scadenta=25 a lunii urmatoare perioadei
  de raportare sau orice zi din luna de
  raportare

  Pentru cod_oblig = 536,537
  scadenta= orice zi

  Pentru cod_oblig =450,455,456,494
  scadenta=25 a lunii a 2-a urmatoare
  perioadei de raportare

  Pentru cod_oblig = 701 si orice luna de
  raportare
  scadenta=25/05 an de raportare

  Pt cod_obligatie 125 este permis doar
  luna=12 si an>=2021

  Pt cod_obligatie 115 este permis orice
  luna si an>=2021

  Pentru cod_oblig = 116,117 si trim IV
  scadenta=25 a lunii a 3-a/ a 6-a urmatoare
  a trim IV

  Pentru cod_oblig = 103
  daca d_modif=1 si luna de sfarsit de
  trim.=o luna din trim.I(01,02,03)/
  II(04,05,06)/ III(07,08,09)/ IV(10,11,12),
  atunci LL=04/07/10/01 si
  scadenta=25.LL.AAAA
  6

  Calcul scadenta pt.oblig.125,115:
  LL=luna, AAAA=an

  Daca AAAA=[2021,2025]
  atunci
  (
  Daca cod_obligatie=(115,125)
  atunci LL=LL+6
  )
  altfel
  (
  Daca cod_obligatie=115
  atunci LL=LL+3
  Daca cod_obligatie=125
  atunci LL=LL+1
  )
  Daca LL>12 atunci
  LL=LL-12 si AAAA=AAAA+1

  scadenta=25.LL.AAAA

16  nr_evid  Nr.de evidenta a platii  N(23)  DA  Ex.nr.evid.a platii :  ERR – nr.de evidenta
  10602010611250711000035  a platii invalid

  Verificare componenta si suma de control
  pentru nr_evid :
  Poz.1-2 :10
  Poz.3-5 : cod obligatie (nomenclator)
  Poz.6-7 :01
  Poz.8-11 : LLAA (sf.per.de raportare)
  Poz.12-17 : ZZLLAA (scadenta platii)
  Poz.18: 0
  Poz.19 : 0
  Poz.20-21 : 00
  Poz.22-23 : suma de control = suma
  primelor 21 pozitii (se iau ultimele 2 cifre
  ale sumei)
17a  cota  Cota impozit pe  N(1)  DA  daca cod_oblig=121 si an>2025 atunci  ERR - cota micro
  veniturile  cota = 1  invalida
  microintreprinderilor  altfel cota =null
  (1%)  (incepand cu anul de raportare 2026)
17b  Data_I  Data incheierii anului  D(10)  Data_I#null pentru cod_oblig = 131,132
  fiscal (pt.oblig.131,132)  ZZ.LL.AAA  Luna(Data_I)=luna
  A  (scadenta=Data_I+15 luni sau 18luni)
17c  Data_IC  1.Data incepere an  D(10)  Data_IC#null pentru cod_oblig = 701  ERR - camp Data_IC
  fiscal / 2.Data dizolvare  ZZ.LL.AAA  2025<=Anul(Data_IC)<=an
  cu/ fara lichidare /  A
  3.Data incepere an
  fiscal urmator pt.

  7

  contribuabilul nou-
  infiintat
  17d  d_nInf  Contribuabil nou-  N(1)  d_nInf = 0/null(nebifat), 1 (bifat)  ERR - camp d_nInf
  înfiinţat (cf. art. 498 au
  scadenta 25.01 pt.
  oblig.701)
  17e  d_bonif  Contribuabilul are  N(1)  d_bonif = 0/null(nebifat), 1 (bifat)  ERR - camp d_bonif
  dreptul la bonificatie
  10% pt. oblig.701)

  Zona 100 / Zona 710
  </obligatie >
  Zona borderou  Numai in <declaratie100>
01.07.2020  Pentru cod_oblig =620 si suma_dat>0 si
30.09.2020  (luna>=07 si an=2020) sau an>2020

  </declaratie100>
  sau
  </declaratie710>

  Zona 100
 Valabil
 din :
 -s-a  17b  bifa_impozit_minim  Impozit minim pe cifra de  N(1)  DA  Valori : 0/1
 introd.in  afaceri
 2024
  17  suma_dat  Suma datorata  N(15)  DA  Modele de completare
  18  suma_ded  Suma deductibila /  N(15)  DA  Modele de completare
  Suma datorata anterior/
  Bonificatie 10%
 -s-a  18a  suma_spons  Sponsorizari cf.L32/1994  N(15)  DA  Modele de completare  <=20%*suma_dat
 introd.in
 12/2020
 -s-a scos
 in
 01/2024
 -s-a  18b  suma_AMEF  Cost AMEF cf.L153/2020  N(15)  DA  Modele de completare
 introd.in
 12/2020
 -s-a scos
 in
 01/2024
 -s-a  18c  suma_bonif  Bonificatii cf.OUG33/  N(15)  DA  Modele de completare  <=10%*suma_dat
 introd.in  2020
 03/2020
 -s-a scos
 in
 01/2022
 -s-a  18c  suma_redu  Reducere impozit cf.  N(15)  DA  Modele de completare  <=12%*suma_dat in 2021
 introd.in  OUG 153/2020  <=15%*suma_dat din 2022
 12/2021  suma_redu<=suma_dat
  19  suma_plata  Suma de plata  N(15)  DA  Modele de completare
  20  suma_rest  Suma de restituit  N(15)  DA  Modele de completare

  8

  Zona 710
Valabil
din :
-s-a  17b  bifa_impozit_minim  Impozit minim pe cifra de  N(1)  DA  Valori : 0/1
introd.in  afaceri
2024
  17  suma_dat_I  Suma datorata  N(15)  DA   Modele de completare
  18  suma_dat_C  Suma datorata  N(15)  DA   Modele de completare
  19  suma_ded_I  Suma deductibila/  N(15)  DA   Modele de completare
  Suma datorata anterior/
  Bonificatie 10%
-s-a  18a  suma_spons_I  Sponsorizari si burse  N(15)  DA  Modele de completare  <=20%*suma_dat_I
introd.in  acordate
12/2020  -cf.L32/1994
-s-a scos
  -cf.art.25 alin.(4) lit.c) din
in
01/2024  Legea nr.1/2011,
-s-a  18b  suma_AMEF_I  Cost AMEF cf.L153/2020  N(15)  DA  Modele de completare
introd.in
12/2020
-s-a scos
in
01/2024
-s-a  18c  suma_bonif_I  Bonificatii cf.OUG33/  N(15)  DA  Modele de completare  <=10%*suma_dat_I
introd.in  2020
03/2020
-s-a scos
in
01/2022
-s-a  18c  suma_redu_I  Reducere impozit cf.  N(15)  DA  Modele de completare  <=12%*suma_dat_I in 2021
introd.in  OUG 153/2020  <=15%*suma_dat_I din 2022
01/2021  suma_redu_I<=suma_dat_I
  20  suma_ded_C  Suma deductibila/  N(15)  DA   Modele de completare
  Suma datorata anterior/
  Bonificatie 10%
-s-a  20a  suma_spons_C  Sponsorizari cf.L32/1994  N(15)  DA  Modele de completare  <=20%*suma_dat_I
introd.in
12/2020
-s-a scos
in
01/2024
-s-a  20b  suma_AMEF_C  Cost AMEF cf.L153/2020  N(15)  DA  Modele de completare
introd.in
12/2020
-s-a scos
in
01/2024
-s-a  20c  suma_bonif_C  Bonificatii cf.OUG33/  N(15)  DA  Modele de completare  <=10%*suma_dat_C
introd.in  2020
03/2020
-s-a scos
in
01/2022
-s-a  20c  suma_redu_C  Reducere impozit cf.  N(15)  DA  Modele de completare  <=12%*suma_dat_C in 2022
introd.in  OUG 153/2020  <=15%*suma_dat_C din 2023
01/2021  suma_redu_C<=suma_dat_C

  9

  21  suma_plata_I  Suma de plata  N(15)  DA   Modele de completare
  22  suma_plata_C  Suma de plata  N(15)  DA   Modele de completare
  23  suma_rest_ I  Suma de restituit / de  N(15)  DA  Modele de completare
  recuperat
  24  suma_rest_ C  Suma de restituit / de  N(15)  DA   Modele de completare
  recuperat

  Nomenclatorul obligaţiilor de plată la bugetul de stat

  Atentie ! Se va inlocui peste tot contul bugetar 20470101 cu 5503 ! (data modificarii 26.07.2018)

Nr.  Cod  Denumire creanţă  Temei legal  Cont bugetar  Perioada de  Termen depunere  Scadenţă (din nr.de  Model
crt.  Impozit  fiscală  raportare  evidenta a platii)  validare
  (poz.in
  ordin)
  1.  102  Plăţi anticipate, în  art.13 şi 41 din Legea  20470101  T  a) pt. plati anticipate trim.  25LU  1#
  (poz.1)  contul impozitului pe  nr.227/2015 privind Codul fiscal  5503  L pentru  I,II,III : 25 a lunii urmatoare  8#
  profit anual, datorate de  per. de raportare  (din
  d_dizolv=1  03/2020-
  instituții de credit,  pt.
  persoane juridice române  Obs.:  b) pt. plati anticipate  bonificatii)
  şi de sucursalele din  Pt. PJ care se  trim.IV : 25 a lunii de
  România ale instituțiilor  dizolva cu/  sfarsit (LS) din anul de  1#
  -din 12/2021
  de credit, persoane  fara lichidare  raport.  25LS  s-au scos
  juridice străine  , poate fi orice  (LS=12)  bonificatiile)
  luna, nu numai
  3,6,9,12

  2.  103  Impozit pe profit/plăţi  art.13 şi 41 din Legea  20470101  T  a) pt. plati anticipate trim.  25LU  1#
  (poz.2)  anticipate în contul  nr.227/2015 privind Codul fiscal  5503  L  I,II,III : 25 a lunii urmatoare  8#
  impozitului pe profit anual  Obs.:  per. de raportare  (din
  03/2020-
  datorat /datorate de  Pt. an fiscal  pt.
  persoane juridice  modificat ,  b) pt. plati anticipate  bonificatii)
  române, altele decât cele  luna de sf.de  trim.IV : 25 a lunii de
  de la pct.1, precum şi de  trim.poate fi  sfarsit (LS) din anul de  -din 12/2021
  s-au scos
  persoanele juridice cu  orice luna, nu  raportare  25LS  bonificatiile)
  sediul social în România,  numai 3,6,9,12
  înfiinţate potrivit  daca d_modif=1 si
  legislaţiei europene  luna_r = o luna din anul  25LLU
  2024, din trim.:
  -  I (01,02,03)/
  -  II (04,05,06)/
  -  III (07,08,09)/
  -  IV(10,11,12),
  atunci LL=04/07/10/01
  si
  scadenta=25.LL.AAAA

  3.  105  Impozit pe profit/plăţi  art.13 alin.1 lit.b), c) şi d), art.38,  20470101  T  a) pt. plati anticipate trim.  25LU  1#
  (poz.3)  anticipate în contul  art.41, art.233 alin.(4) și 234  5503  L  I,II,III : 25 a lunii urmatoare  8#
  impozitului pe profit anual  alin.(4) din Legea nr.227/2015  Obs.:  perioadei de raportare  (din
  03/2020-
  datorat /datorate de  privind Codul fiscal  Pt. an fiscal
  10

  persoane juridice străine,  modificat ,  b) pt. plati anticipate  pt.
  bonificatii)
  altele decât cele  luna de sf.de  trim.IV : 25 a lunii de
  prevăzute la pct.1  trim.poate fi  sfarsit (LS) din anul de  -din 12/2021
  orice luna, nu  raport.  25LS  s-au scos
  numai 3,6,9,12  bonificatiile)

4.  150  Impozit pe dividende  art.43 din Legea nr.227/2015  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.4)  distribuite PJ  privind Codul fiscal  5503  perioadei de raportare
5.  121  Impozit pe veniturile  art.47 şi 56 din Legea  20470101  T  25 a lunii urmatoare  25LU  1#
  (poz.5)  microîntreprinderilor  nr.227/2015 privind Codul fiscal  5503  L pentru  perioadei de raportare  6#
  d_dizolv=1  9#
  Exceptie :  -din 03/2020
  pt.Bonificatii
  Impozit pe veniturile  Obs.:  scadenta 25.06.an +1
  microintreprinderilor cota  Pt. PJ care se  pentru trim.IV an  -din 12/2020
  1% (fara salariati - 2017)  dizolva cu/  (pana in anul de raportare  pt.
  Sponsorizari,
  fara lichidare  2025 inclusiv)  Cost AMEF
  Impozit pe veniturile  , poate fi orice
  microintreprinderilor cota  luna, nu numai  -din 12/2021
  3% (cu salariati - 2017)  Exemplu:  s-a introdus
  3,6,9,12  Reducere
  Exceptie 25.06.2022
  impozit
  pentru trim.IV 2021

6.  604  Impozit pe veniturile din  art.97 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.6)  dividende distribuite PF  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare
7.  605  Impozit pe veniturile din  art.97 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.7)  dobânzi  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare

8.  606  Impozit pe veniturile din  art.97 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.8)  lichidarea unei PJ  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare
9.  608  Impozit pe veniturile din  art.110 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.9)  premii  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare

10.  621  Impozit pe veniturile din  art.110 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.10)  jocuri de noroc  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare

11.  620  Impozit pe veniturile din  art.111 din Legea nr.227/2015  20030118  L  25 a lunii urmatoare  25LU  1#
  (poz.11)  transferul proprietăţilor  privind Codul fiscal  20A031800  perioadei de raportare
  imobiliare din patrimoniul
  personal  5503
12.  690  Impozit pe veniturile din  art.114, art.115 şi 132 din Legea  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.12)  alte surse  nr.227/2015 privind Codul fiscal  5503  perioadei de raportare
13.  Impozit pe veniturile din  art.223 alin.(1) lit.a), art.224 din  20470101  1#
  dividende obţinute din  Legea nr.227/2015 privind Codul  5503
  25 a lunii urmatoare
  631  România de persoane  fiscal sau convenţiile de evitare  L  25LU
  perioadei de raportare
  (poz.13)  nerezidente  a dublei impuneri încheiate de
  România cu alte state
14.  Impozit pe veniturile din  art.223 alin.(1) lit.b), lit.c),  20470101  1#
  dobânzi obţinute din  art.224, art. 233 și art.234 din  5503
  România de persoane  Legea nr.227/2015 privind Codul  25 a lunii urmatoare
  L  25LU
  632  nerezidente  fiscal sau convenţiile de evitare  perioadei de raportare
  (poz.14)  a dublei impuneri încheiate de
  România cu alte state
15.  633  Impozit pe veniturile din  art.223 alin.(1) lit.d), lit.e),  20470101  25 a lunii urmatoare  1#
  L  25LU
  (poz.15)  redevenţe obţinute din  art.224, art. 233 și art.234 din  5503  perioadei de raportare
  11

  România de persoane  Legea nr.227/2015 privind Codul
  nerezidente  fiscal sau convenţiile de evitare
  a dublei impuneri încheiate de
  România cu alte state
16.  Impozit pe veniturile din  art.223 alin.(1) lit.f), lit.g),  20470101  1#
  comisioane obţinute din  art.224, art. 233 și art.234 din  5503
  România de persoane  Legea nr.227/2015 privind Codul  25 a lunii urmatoare
  L  25LU
  634  nerezidente  fiscal sau convenţiile de evitare  perioadei de raportare
  (poz.16)  a dublei impuneri încheiate de
  România cu alte state
17.  Impozit pe veniturile  art.223 alin.(1) lit.h), art.224, art.  20470101  1#
  obţinute din România de  233 și art.234 din Legea  5503
  persoane nerezidente din  nr.227/2015 privind Codul fiscal  25 a lunii urmatoare
  L  25LU
  635  activităţi sportive şi de  sau convenţiile de evitare a  perioadei de raportare
  (poz.17)  divertisment  dublei impuneri încheiate de
  România cu alte state
18.  Impozit pe veniturile din  art.223 alin.(1) lit.k), lit.l),  20470101  1#
  servicii prestate de  art.224, art. 233 și art.234 din  5503
  persoane nerezidente  Legea nr.227/2015 privind Codul  25 a lunii urmatoare
  L  25LU
  636  fiscal sau convenţiile de evitare  perioadei de raportare
  (poz.19)  a dublei impuneri încheiate de
  România cu alte state
19.  Impozit pe veniturile  art.223 alin.(1) lit.m), art.224 ,  20470101  1#
  obţinute de persoane  art. 233 și art.234 din Legea  5503
  fizice nerezidente din  nr.227/2015 privind Codul fiscal
  25 a lunii urmatoare
  premii acordate la  sau convenţiile de evitare a  L  25LU
  perioadei de raportare
  637  concursuri organizate în  dublei impuneri încheiate de
  (poz.20)  România  România cu alte state

20.  638  (poz.21)
21.  Impozit pe venituri din  art.223 alin.(1) lit.o), art.224 din  20470101  1#
  lichidarea unei persoane  Legea nr.227/2015 privind Codul  5503
  juridice române realizate  fiscal sau convenţiile de evitare
  de persoane nerezidente  a dublei impuneri încheiate de
  25 a lunii urmatoare
  România cu alte state din Legea  L  25LU
  perioadei de raportare
  nr.227/2015 privind Codul fiscal
  639  sau convenţiile de evitare a
  (poz.22)  dublei impuneri încheiate de
  România cu alte state
22.  Impozit pe veniturile  art.223 alin.(1) lit.j), art.224 din  20470101  1#
  reprezentând  Legea nr.227/2015 privind Codul  5503
  remuneraţii primite de  fiscal sau convenţiile de evitare
  persoane juridice  a dublei impuneri încheiate de
  nerezidente care  România cu alte state  25 a lunii urmatoare
  L  25LU
  actioneaza în calitate de  perioadei de raportare
  640  administrator, fondator
  (poz.18)  sau membru al consiliului
  de administraţie al unei
  persoane juridice române
23.  Impozit pe veniturile  art.223 alin.(1) lit.p), art.224 din  20470101  1#
  641  realizate din transferul  Legea nr.227/2015 privind Codul  5503  25 a lunii urmatoare
  L  25LU
  (poz.23)  masei patrimoniale  fiscal sau convenţiile de evitare  perioadei de raportare
  fiduciare de la fiduciar la  a dublei impuneri încheiate de

  12

  beneficiarul nerezident  România cu alte state
24.  810  Vărsăminte de la  Legea nr.448/2006 privind  20470101  L  25 a lunii urmatoare  25LU  1#
  (poz.24)  persoanele juridice,  protecţia şi promovarea  5503  perioadei de raportare
  pentru persoanele cu  drepturilor persoanelor cu
  handicap neîncadrate  handicap, republicată, cu
  modificările şi completările
  ulterioare
25.  750  Taxa pe activitatea de  Legea minelor nr.85/2003, cu  20160104  L  25 a lunii urmatoare  25LU  1#
  (poz.25)  prospecţiune, explorare,  modificările şi completările  20A160400  perioadei de raportare  sau
  exploatare a resurselor  ulterioare  sau  2512 AC
  minerale  25.12 al anului de  (pt.luna=12)
  raportare pt.luna=12
26.  755  Redevenţe miniere  Legea nr.85/2003, cu  2030010501  T  25 a lunii urmatoare  25LU  1#
  (poz.26)  modificările şi completările  20A300501  L pentru  perioadei de raportare
  ulterioare  d_dizolv=1

  Obs.:
  Pt. PJ care se
  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai
  3,6,9,12

27.  756  Redevenţe petroliere  Legea petrolului nr.238/2004, cu  2030010502  T  25 a lunii urmatoare  25LU  1#
  (poz.27)  modificările şi completările  20A300502  L pentru  perioadei de raportare
  ulterioare  d_dizolv=1

  Obs.:
  Pt. PJ care se
  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai
  3,6,9,12

28.  780  Vărsăminte din profitul  Ordonanţa Guvernului  20470101  L  2807AC  1#
  (poz.28)  net al regiilor autonome  nr.64/2001 privind repartizarea  5503  (AC)  28/29 iulie  (an bisect)
  profitului la societăţiile naţionale,  an de raportare curent
  companiile naţionale şi  2907AC
  societăţile comerciale cu capital  (#an bisect)
  integral sau majoritar de stat,
  precum şi la regiile autonome,
  aprobată cu modificări prin
  Legea nr.769/2001, cu
  modificările şi completările
  ulterioare
29.  781  Dividende de virat la  Ordonanţa Guvernului  2030010803  L  2807AC  1#
  (poz.29)  bugetul de stat de către  nr.64/2001 privind repartizarea  20A300804  (AC)  (an bisect)
  autorităţile publice  profitului la societăţiile naţionale,  28/29 iulie
  centrale  companiile naţionale şi  an de raportare curent  2907AC
  societăţile comerciale cu capital  (#an bisect)
  integral sau majoritar de stat,

  13

  precum şi la regiile autonome,
  aprobată cu modificări prin
  Legea nr.769/2001, cu
  modificările şi completările
  ulterioare
30.  211  Accize pentru bere  art.346 şi 349 din Legea  2014010205  L  25 a lunii urmatoare  25LU /  5#
  (poz.30)  nr.227/2015 privind Codul fiscal  20A140205  perioadei de raportare  FREE

31.  216  Accize pentru vinuri  art.346 şi 350 alin.1 lit.a) din  2014010208  L  25 a lunii urmatoare  25LU /  5#
  (poz.31)  liniştite  Legea nr.227/2015 privind Codul  20A140208  perioadei de raportare  FREE
  fiscal
32.  212  Accize pentru vinuri  art.346 şi 350 alin.1 lit.b) din  2014010203  L  25 a lunii urmatoare  25LU /  5#
  (poz.32)  spumoase  Legea nr.227/2015 privind Codul  20A140203  perioadei de raportare  FREE
  fiscal
33.  217  Accize pentru băuturi  art.346 şi 351 alin.1 lit.a) din  2014010207  L  25 a lunii urmatoare  25LU /  5#
  (poz.33)  fermentate liniştite, altele  Legea nr.227/2015 privind Codul  20A140207  perioadei de raportare  FREE
  decât bere şi vinuri  fiscal
34.  213  Accize pentru băuturi  art.346 şi 351 alin.1 lit.b) din  2014010204  L  25 a lunii urmatoare  25LU /  5#
  (poz.34)  fermentate spumoase,  Legea nr.227/2015 privind Codul  20A140204  perioadei de raportare  FREE
  altele decât bere şi vinuri  fiscal
35.  214  Accize pentru produse  art.346 şi 352 din Legea  2014010202  L  25 a lunii urmatoare  25LU /  5#
  (poz.35)  intermediare  nr.227/2015 privind Codul fiscal  20A140202  perioadei de raportare  FREE
36.  215  Accize pentru alcool etilic  art.346 şi 353 din Legea  2014010201  L  25 a lunii urmatoare  25LU /  5#
  (poz.36)  nr.227/2015 privind Codul fiscal  20A140201  perioadei de raportare  FREE
37.  221  Accize pentru ţigarete  art.346 şi 354 alin.(1) lit.a) din  2014010301  L  25 a lunii urmatoare  25LU /  5#
  (poz.37)  Legea nr.227/2015 privind Codul  20A140301  perioadei de raportare  FREE
  fiscal
38.  222  Accize pentru ţigări şi  art.346 şi 354 alin.(1) lit.b) din  2014010302  L  25 a lunii urmatoare  25LU /  5#
  (poz.38)  ţigări de foi  Legea nr.227/2015 privind Codul  20A140302  perioadei de raportare  FREE
  fiscal
39.  224  Accize pentru tutun de  art.346 şi 354 alin.(1) lit.c) pct.1  2014010303  L  25 a lunii urmatoare  25LU /  5#
  (poz.39)  fumat fin tăiat, destinat  din Legea nr.227/2015 privind  20A140303  perioadei de raportare  FREE
  rulării în ţigarete  Codul fiscal
40.  225  Accize pentru alte  art.346 şi 354 alin.(1) lit.c) pct.2  2014010304  L  25 a lunii urmatoare  25LU /  5#
  (poz.40)  tutunuri de fumat  din Legea nr.227/2015 privind  20A140304  perioadei de raportare  FREE
  Codul fiscal
41.  231  Accize pentru benzină cu  art.346 şi 355 alin.(3) lit.a) din  2014010101  L  25 a lunii urmatoare  25LU /  5#
  (poz.41)  plumb  Legea nr.227/2015 privind Codul  20A140101  perioadei de raportare  FREE
  fiscal
42.  232  Accize pentru benzină  art.346 şi 355 alin.(3) lit.b) din  2014010102  L  25 a lunii urmatoare  25LU /  5#
  (poz.42)  fără plumb  Legea nr.227/2015 privind Codul  20A140102  perioadei de raportare  FREE
  fiscal
43.  233  Accize pentru motorină  art.346 şi 355 alin.(3) lit.c) din  2014010103  L  25 a lunii urmatoare  25LU /  5#
  (poz.43)  Legea nr.227/2015 privind Codul  20A140103  perioadei de raportare  FREE
  fiscal
44.  238  Accize pentru kerosen  art.346 şi 355 alin.(3) lit.d) din  2014010108  L  25 a lunii urmatoare  25LU /  5#
  (poz.44)  Legea nr.227/2015 privind Codul  20A140108  perioadei de raportare  FREE
  fiscal
45.  235  Accize pentru gaz  art.346 şi 355 alin.(3) lit.e) din  2014010105  L  25 a lunii urmatoare  25LU /  5#
  (poz.45)  petrolier lichefiat  Legea nr.227/2015 privind Codul  20A140105  perioadei de raportare  FREE

  14

  fiscal
46.  236  Accize pentru gaz natural  art.346 şi 355 alin.(3) lit.f) din  2014010106  L  25 a lunii urmatoare  25LU /  5#
  (poz.46)  Legea nr.227/2015 privind Codul  20A140106  perioadei de raportare  FREE
  fiscal
47.  234  Accize pentru păcură  art.346 şi 355 alin.(3) lit.g) din  2014010104  L  25 a lunii urmatoare  25LU /  5#
  (poz.47)  Legea nr.227/2015 privind Codul  20A140104  perioadei de raportare  FREE
  fiscal
48.  237  Accize pentru cărbune şi  art.346 şi 355 alin.(3) lit.h) din  2014010107  L  25 a lunii urmatoare  25LU /  5#
  (poz.48)  cocs  Legea nr.227/2015 privind Codul  20A140107  perioadei de raportare  FREE
  fiscal
49.  270  Accize pentru energie  art.346 şi 358 din Legea  20140106  L  25 a lunii urmatoare  25LU /  5#
  (poz.49)  electrică  nr.227/2015 privind Codul fiscal  20A140600  perioadei de raportare  FREE

50.  226  Accize pentru produse  Art.439 alin.(2) lit.a) și 446 din  20A140306  L  25 a lunii urmatoare  25LU /  5#
  (poz.50)  din tutun încălzit  Legea nr.227/2015 privind Codul  perioadei de raportare  FREE
  fiscal
  Accize pentru produse
  care conţin tutun,
  destinate inhalării fără
  ardere
51.  227  Accize pentru lichidele cu  Art.439 alin.(2) lit.b) și 446 din  20A140307  L  25 a lunii urmatoare  25LU /  5#
  (poz.51)  continut de nicotină  Legea nr.227/2015 privind Codul  perioadei de raportare  FREE
  destinate inhalării cu  fiscal
  ajutorul unui dispozitiv
  electronic tip tigareta
  electronic

  Accize pentru lichide cu
  sau fără nicotină,
  destinate inhalării fără
  ardere
52.  945  (poz.52)
53.  941  (poz.53)
54.  942  (poz.54)
55.  943  (poz.55)
56.  944  (poz.56)
57.  450  Contribuţie trimestrială  T  7#
  (poz.57)  datorată pentru  L pentru
  medicamentele  d_dizolv=1
  suportate din FNUASS şi  art.5 alin.(3) din Ordonanţa de
  din bugetul Ministerului  urgenţă a Guvernului nr.77/2011
  privind stabilirea unei contribuţii  Obs.:  25 a celei de a 2-a luni
  Sănătăţii  26120509  Pt. PJ care se
  pentru finanţarea unor cheltuieli  urmatoare perioadei de  25LU2
  26A120900  dizolva cu/
  în domeniul sănătăţii", cu  raportare
  modificările şi completările  fara lichidare
  ulterioare  , poate fi orice
  luna, nu numai
  3,6,9,12

58.  455  Contribuţie trimestrială  art.14 alin.(1) din Ordonanţa de  26A121400  T  25 a celei de a 2-a luni  7#
  (poz.58)  datorată pentru  urgenţă a Guvernului nr.77/2011  L pentru  urmatoare perioadei de  25LU2/
  contractele :  privind stabilirea unor contribuţii  d_dizolv=1  raportare  25LU4
  -cost-volum – scadenta  pentru finanţarea unor cheltuieli  sau/ si  FREE*
  25LU2  în domeniul sănătăţii, cu  Obs.:  25 a celei de a 4-a luni

  15

  -cost-volum-rezultat –  modificările şi completările  Pt. PJ care se  urmatoare perioadei de
  scadenta FREE  ulterioare  dizolva cu/  raportare
  fara lichidare
  , poate fi orice  (Modif.valabila incepand
  luna, nu numai  cu luna de raportare
  3,6,9,12  09.2018)

59.  237
60.  456  Contribuţie datorată  art.14 alin.(1) din Ordonanţa de  26A121500  T  7#
  (poz.59)  pentru volume de  urgenţă a Guvernului nr.77/2011  L pentru
  medicamente  privind stabilirea unor contribuţii  d_dizolv=1
  consumate care  pentru finanţarea unor cheltuieli
  depăşesc volumele  în domeniul sănătăţii, cu  Obs.:
  stabilite prin contracte  modificările şi completările  25 a celei de a 2-a luni
  Pt. PJ care se  urmatoare perioadei de  25LU2
  ulterioare  dizolva cu/  raportare
  fara lichidare
  , poate fi orice
  luna, nu numai
  3,6,9,12

61.  758  Redevenţe rezultate din  2030010505  T  1#
  (poz.60)  contractele de  Legea nr.268/2001 privind  20A300505  L pentru
  concesiune, arendă şi  privatizarea societăţilor  d_dizolv=1
  alte contracte de  comerciale ce deţin în
  exploatare eficientă a  administrare terenuri proprietate  Obs.:
  terenurilor cu destinaţie  publică şi privată a statului cu  Pt. PJ care se  25 a lunii urmatoare
  agricolă  25LU
  destinaţie agricolă şi înfiinţarea  dizolva cu/  perioadei de raportare
  Agenţiei Domeniilor Statului, cu  fara lichidare
  modificările şi completările  , poate fi orice
  ulterioare  luna, nu numai
  3,6,9,12

62.  713  Impozit pe monopolul  Ordonanţa Guvernului nr.5/2013  20120113  1#
  (poz.61)  natural din sectorul  privind stabilirea unor măsuri  20A121300
  energiei electrice şi al  speciale de impozitare a
  gazului natural  activităţilor cu caracter de  25 a lunii urmatoare
  L  25LU
  monopol natural din sectorul  perioadei de raportare
  energiei electrice şi al gazului
  natural

63.  712  Impozit pe veniturile din  Ordonanţa Guvernului nr.6/2013  20120112  1#
  (poz.62)  activităţile de exploatare  privind instituirea unor măsuri  20A121200
  a resurselor naturale,  speciale pentru impozitarea
  altele decât gazele  exploatării resurselor naturale,  25 a lunii urmatoare
  L  25LU
  naturale  altele decât gazele naturale cu  perioadei de raportare
  modificările şi completările
  ulterioare

64.  711  Impozit asupra veniturilor  Ordonanţa Guvernului nr.7/2013  20120111  1#
  (poz.63)  suplimentare obţinute ca  privind instituirea impozitului  20A121100
  25 a lunii urmatoare
  urmare a dereglementării  asupra veniturilor suplimentare  L  25LU
  perioadei de raportare
  preţurilor din sectorul  obţinute ca urmare a
  gazelor naturale  dereglementării preţurilor din

  16

  sectorul gazelor naturale cu
  modificările şi completările
  ulterioare

65.  701  Impozit pe construcţii  art.496 şi 499 din Legea  L  25.05 an de raportare  2505AC  1#
  (poz.64)  nr.227/2015 privind Codul fiscal  (AC)  curent
  eliminat
  02.2017
  (Are 2 termene de plata
  25/05 si 25/09, adica suma
  de plata se imparte in doua
  20070104  dar se declara integral
  pana la 25/05.)

66.  504  Taxa anuală de  art.14 alin.(2) lit.b) pct.iii) și lit.c)  2016010103  L  25 a lunii urmatoare  25LU  6#
  (poz.65)  autorizare a jocurilor de  teza 2 din OUG nr.77/2009  20A160103  perioadei de raportare
  noroc, regularizată  privind organizarea şi
  periodic, în funcţie de  exploatarea jocurilor de noroc,
  realizări  aprobată cu modificări şi
  completări prin Legea
  nr.246/2010, cu modificările şi
  completările ulterioare
67.  Art.14 alin.(2) și alin.(4) din  L  1#
  536  Ordonanţa de urgenţă a
  (poz.66)  Guvernului nr.77/2009,
  aprobată cu modificări şi
  completări prin Legea
  nr.246/2010, cu modificările şi
  Taxa pentru obţinerea  completările ulterioare; art.13  Pana la termenul de plata
  2016010107
  licenţei de organizare a  alin.(1) din Hotărârea  prevazut de lege  FREE*
  20A160107
  jocurilor de noroc  Guvernului nr.111/2016 pentru
  aprobarea Normelor
  metodologice de aplicare a
  Ordonanţei de urgenţă a
  Guvernului nr.77/2009 privind
  organizarea şi exploatarea
  jocurilor de noroc
68.  537  Taxa anuală pentru  art.14 alin.(2) lit.b) pct.i), pct.iv)  L  1#
  534  obţinerea autorizaţiei de  și pct.v) din OUG nr.77/2009
  (poz.67)  exploatare a jocurilor de  privind organizarea şi
  noroc  exploatarea jocurilor de noroc,
  Pana la termenul de plata
  aprobată cu modificări şi  20A160108  FREE*
  prevazut de lege
  Taxa aferentă autorizației  completări prin Legea
  de exploatare a jocurilor  nr.246/2010, cu modificările şi
  de noroc pentru care  completările ulterioare
  obligația declarării și
  plății este lunară
69.  535  Art.13 alin.(4) și art.14 alin.(2)  1#
  (poz.68)  lit.d) din Ordonanţa de urgenţă a
  Taxa de acces pentru  2016010104  25 a lunii urmatoare
  Guvernului nr.77/2009, aprobată  L  25LU
  jocurile de noroc  20A160104  perioadei de raportare
  cu modificări şi completări prin
  Legea nr.246/2010, cu
  17

  modificările şi completările
  ulterioare; art.13 alin.(1) din
  Hotărârea Guvernului
  nr.111/2016 pentru aprobarea
  Normelor metodologice de
  aplicare a Ordonanţei de
  urgenţă a Guvernului nr.77/2009
  privind organizarea şi
  exploatarea jocurilor de noroc
70.  539  Pct.3 lit.C din Anexa la  L  1#
  (poz.70)  Ordonanţa de urgenţă a
  Pana la termenul de plata
  Guvernului nr.77/2009, aprobată
  prevazut de lege
  cu modificări şi completări prin
  4 rate trimestriale egale,
  Legea nr.246/2010, cu
  astfel:
  modificările şi completările
  -pentru primul trimestru
  ulterioare; art.13 alin.(1) din
  - până la data de 25
  Hotărârea Guvernului
  inclusiv a lunii următoare
  nr.111/2016 pentru aprobarea
  celei în care documentaţia
  Normelor metodologice de
  a fost aprobată;
  Taxa de viciu  aplicare a Ordonanţei de  FREE**
  -pentru celelalte
  urgenţă a Guvernului
  trimestre - până la data de
  nr.77/2009 privind organizarea
  25 inclusiv a ultimei luni
  şi exploatarea jocurilor de noroc
  din trimestru (respectiv 25
  martie, 25 iunie, 25
  septembrie şi 25
  decembrie) pentru
  20A160110
  trim.următor;

71.  Pct.3 lit.A din Anexa la  L  1#
  Ordonanţa de urgenţă a
  Guvernului nr.77/2009,
  aprobată cu modificări şi
  completări prin Legea
  nr.246/2010, cu modificările şi
  completările ulterioare; art.13  Pana la termenul de plata
  Taxa pentru videoloterie  alin.(3) din Hotărârea  prevazut de lege  FREE*
  Guvernului nr.111/2016 pentru
  538  aprobarea Normelor
  (poz.71)  metodologice de aplicare a
  Ordonanţei de urgenţă a  20A160109
  Guvernului nr.77/2009 privind
  organizarea şi exploatarea
  jocurilor de noroc
72.  Contribuție individuală la  1#
  bugetul de stat  art. 31 din Legea nr. 223/2015  20A215000  25 a lunii urmatoare
  L  25LU
  825  (contributie pensie  privind pensiile militare de stat  perioadei de raportare
  (poz.69)  militari)
73.  130  Impozit specific unor  20470101  S  25 a lunii urmatoare  1#
  (poz.72)  activități  art.1 și art.8 din Legea  5503  perioadei de raportare  10#
  (Valabil de la 02.2017 pana  nr.170/2016 privind impozitul  25LU
  la 12.2023)  specific unor activităţi  Exceptie  Exceptie 25.08.2017  -din 12/2021
  s-a introdus
  luna 7/2017  pentru cei care trec la  Reducere

  18

  pentru cei care  micro incepand cu  impozit
  trec la micro  01.08.2017
  incepand cu
  01.08.2017  Exceptie 25.10.2020
  pentru sem.I 2020

  ------------------
  L pentru  Exceptie 25.12.2021
  d_dizolv=1  pentru sem.I 2021

  Obs.:  Exceptie 25.06.an+1
  Pt. PJ care se  pentru sem.II an
  dizolva cu/  (pana in anul de raportare
  fara lichidare  2025 inclusiv)
  , poate fi orice
  luna, nu numai
  3,6,9,12  Exemplu:
  Exceptie 25.06.2022
  pentru sem.II 2021

74.  607

75.  611
76.  619

77.  622
78.  624
79.  623
80.  107  Impozit pe profit scutit  Legea cooperaţiei agricole  XXXXXXXXXX  T  25 a lunii urmatoare  25LU  2#
  (poz.000)  (Valabil de la 05.2018 pana
  nr.566/2004, cu modificările şi  L pentru  perioadei de raportare
  completările ulterioare  d_dizolv=1
  la 12.2022)

  Obs.:
  Pt. PJ care se
  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai
  3,6,9,12

81.  127  Impozit pe veniturile  Legea cooperaţiei agricole  XXXXXXXXXX  T  25 a lunii urmatoare  25LU  2#
  (poz.000)  microîntreprinderilor  L pentru  perioadei de raportare
  nr.566/2004, cu modificările şi
  scutit  d_dizolv=1
  (Valabil de la 05.2018)  completările ulterioare
  Obs.:
  Pt. PJ care se
  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai

  19

  3,6,9,12

82.  128  Impozit asupra veniturilor  Legea nr.256/2018  500401XXXX  L  25 a lunii urmatoare  25LU  1#
  (poz.74)  suplimentare offshore  5507XXXXXX  perioadei de raportare
  Impozit asupra veniturilor
  suplimentare datorate de
  titularii de acorduri
  petroliere referitoare la
  perimetrele offshore si
  onshore de adancime
  (modif.22.07.2022)

83.  754  Compensatii aferente  Legea nr.256/2018  20A332600X  L  25 a lunii urmatoare  3103AC /  1#
  (poz.75)  dreptului de trecere in  perioadei de raportare  25LU
  schimbul limitarilor aduse
  dreptului de folosinta  pentru lunile=01,02,03
  pentru primul an  scadenta poate fi:
  scadenta 25LU  25 a lunii urmatoare
  pentru anii urmatori  perioadei de raportare
  scadenta 3103AC in  sau
  lunile 1,2 sau 3  31.03.an curent

84.  759  Despagubiri acordate  Legea nr.256/2018  20A332600X  L  25 a lunii urmatoare  25LU  1#
  (poz.76)  pentru toate pagubele  perioadei de raportare
  cauzate prin exercitarea
  dreptului de trecere
85.  541  Taxa lunara calculata la  Art.53 din OUG 114/2018 privind  201160113XX  L  25 a lunii urmatoare  25LU  1#
  (poz.77)  totalul taxelor de  instituirea unor masuri in  20A160113  perioadei de raportare
  participare incasate  domeniul investitiilor publice si a
  lunar, datorata de  unor masuri fiscal-bugetare,
  organizatorii de jocuri de  modificarea si completarea unor
  noroc online prev.in  acte normative si prorogarea
  OUG 77/2009 privind  unor termene
  org.si exploatarea
  jocurilor de noroc

86.  763  Taxa pe activele
  (poz.78)  financiare nete
  (desfiintat din 03.2020)
87.  626  Plăți anticipate ale  art.68^2 și 132 din Legea  5503  L  25 a lunii urmatoare  25LU  1#
  (poz.79)  impozitului pentru unele  nr.227/2015, cu modificările și  perioadei de raportare
  venituri din activități  completările ulterioare
  independente , precum și
  pentru venituri din alte
  surse prevãzute la
  art.114 alin.(2) lit.k ^1)
  (se aplica din 01.2021)

  20

88.  161  Impozit pe venitul  Legea nr.259/2021 pentru  20A121700X  L  25 a lunii urmatoare  25LU  1#
  (poz.80)  suplimentar realizat de  aprobarea Ordonanței de  perioadei de raportare
  producătorii de energie  urgență a Guvernului
  electrică  nr.118/2021 privind stabilirea  (se raporteaza cumulat
  (se aplica din 12.2021 pana  unei scheme de compensare  lunile 11 si 12/2021 in luna
  in  pentru consumul de energie  12/2021 cu scadenta
  03.2023)  electrică și gaze naturale pentru  25.01.2022; lunile 01-
  sezonul rece 2021-2022,  03/2022 se vor raporta
  precum și pentru completarea  separat cu scadenta
  Ordonanței Guvernului  25/LU/2022)
  nr.27/1996 privind acordarea de
  facilități persoanelor care
  domiciliază sau lucrează în
  unele localități din Munții
  Apuseni și în Rezervația
  Biosferei “Delta Dunării”

  OUG nr.27/2022 privind
  masurile aplicabile clientilor finali
  din piata de energie electrică și
  gaze naturale in perioada
  01.04.2022-31.03.2023, precum
  si pentru modificarea si
  completarea unor acte
  normative din domeniul energiei
89.  766  Redevență obținută prin  Legea Minelor nr.85/2003, cu  20A300501X  1#
  (poz.81)  concesionare din  modificările şi completările
  activități de exploatare a  ulterioare
  resurselor la suprafață  Hotărârea Guvernului
  ale statului și a apelor  nr.70/2022 pentru aprobarea
  minerale naturale  Procedurii privind încasarea  25 a lunii urmatoare
  L  25LU
  carbogazoase sau  redevenței obținute prin  perioadei de raportare
  necarbogazoase  concesionare din activități de
  exploatare a resurselor la
  suprafață ale statului și a apelor
  minerale naturale carbogazoase
  sau necarbogazoase
90.  767  Redevență obținută prin  Ordonanța de urgență a  20A300505X  1#
  (poz.82)  concesionare din  Guvernului nr.57/2019 privind
  activități de exploatare a  Codul administrativ, cu
  resurselor la suprafață  modificările şi completările
  ale statului, reprezentând  ulterioare
  terenuri cu destinație  Hotărârea Guvernului
  agricolă  nr.70/2022 pentru aprobarea  25 a lunii urmatoare
  L  25LU
  Procedurii privind încasarea  perioadei de raportare
  redevenței obținute prin
  concesionare din activități de
  exploatare a resurselor la
  suprafață ale statului și a apelor
  minerale naturale carbogazoase
  sau necarbogazoase
91.  108  Impozit pe profit datorat  Legea nr.227/ 2018 privind  20A020800X  25 a lunii urmatoare  1#
  T  25LU
  (poz.83)  in conformitate cu  Codul Fiscal  perioadei de raportare

  21

  prevederile art.40^3 din
  Legea nr. 227/2015
  privind Codul Fiscal
92.  551  Taxă datorată  Legea nr.30/2022 pentru  5505  1#
  (poz.84)  Comitetului Olimpic și  modificarea şi completarea
  Sportiv Român (se aplica  art.13 din Ordonanţa de urgenţă
  din 05.2022)  a Guvernului nr.77/2009 privind
  Pana la termenul de plata
  organizarea şi exploatarea  L
  prevazut de lege  FREE*
  jocurilor de noroc şi pentru
  completarea art.20^2 alin.(3) din
  Legea educaţiei fizice şi
  sportului nr.69/2000

93.  552  Taxă datorată  Legea nr.30/2022 pentru  5506  L  Pana la termenul de plata  1#
  (poz.85)  Comitetului Național  modificarea şi completarea  prevazut de lege
  Paralimpic  art.13 din Ordonanţa de urgenţă
  (se aplica din 05.2022)  a Guvernului nr.77/2009 privind
  organizarea şi exploatarea  FREE*
  jocurilor de noroc şi pentru
  completarea art.20^2 alin.(3) din
  Legea educaţiei fizice şi
  sportului nr.69/2000
94.  553  Taxa de promovare a  art.1^2 din Ordonanța de  16010114XX  L  25 a lunii urmatoare
  (poz.86)  activităților de jocuri de  urgență a Guvernului nr.77/2009  20A160114  perioadei de raportare  1#
  25LU
  noroc  privind organizarea și  sau
  (se aplica din 07.2022)
  FREE*
  exploatarea jocurilor de noroc  oricare data din luna de
  raportare
95.  708  Contributie la Fondul de  OUG nr.27/2022 6/2025 privind  5508  L  25 a lunii urmatoare  25LU  1#
  (poz.87)  Tranzitie Energetica  măsurile aplicabile clienţilor finali  perioadei de raportare
  (se aplica din 09.2022)  din piaţa de energie electrică si
  gaze naturale in perioada
  01.04.2022-31.03.2023
  in perioada
  01.04.2025-30.06.2025,
  respectiv măsurile aplicabile
  clienţilor finali din piaţa de gaze
  naturale în perioada
  01.04.2025-31.03.2026, precum
  şi pentru modificarea şi
  completarea unor acte
  normative din domeniul energiei,
  cu modificările și completările
  ulterioare

96.  709  Contributia de solidaritate  OUG nr.186/2022 privind unele  5509  A  Pana la 25.06 anul urmator  2506AU  1#
  (poz.88)  (OUG nr.186/2022)  masuri de punere in aplicare  L pt.an fiscal  (6 luni dupa inchiderea
  (se aplica din 12.2022)  aRegulamentului (UE)  modificat  anului fiscal modificat/
  2022/1854 al Consiliului din  (per.de  exercitiului financiar diferit
  06.10.2022 privind o interventie  raportare=  de anul calendaristic)
  de urgent pentru abordarea  LLAA)
  problemei preturilor ridicate la  If(LL<7) luna=LL+6 si
  energie  an=AA

  22

  Else luna=LL+6-12 si
  an=AA+1
  Scadenta=25.luna.an
97.  162  Impozit pe veniturile din  Art.4^2 alin.(1) si (7) din Legea  20A121800X  L  25 a lunii urmatoare  25LU  1#
  (poz.89)  instrainarea prin vanzare  nr.17/ 2014 privind unele masuri  perioadei de raportare
  a terenurilor agricole  de reglementare a vanzarii
  situate in extravilan  terenurilor agricole situate in
  (se aplica din 01.2023)  extravilan si de modificare a
  Legii nr.268/ 2001
98.  642  Impozit pe veniturile din  Art.97 alin.(8^4) si 132 alin.(1)  5503  L  25 a lunii urmatoare  25LU  1#
  (poz.90)  transferul titlurilor de  din legea nr.227/2015 privind  perioadei de raportare
  valoare si din operatiuni  Codul fiscal
  cu instrumente financiare
  derivate
  (se aplica din 01.2023)

99.  115  Diferenta de impozit pe  art.42 alin.(4^1) din Legea  20A010100  L  perioada de raportare  Scadenta ca la  1#
  (poz.91)  profit care a fost  nr.227/2015 privind Codul fiscal,  poate sa fie :  cod_imp=103
  redirectionata in plus  cu modificările și completările  luna=luna de sfarsit
  (se aplica pt. an>=2021)  ulterioare  exercitiu financiar si
  an>=2021

  Calcul scadenta
  LL=luna
  AAAA=an
  Daca
  AAAA=[2021,2025]
  atunci LL=LL+6
  altfel LL=LL+3
  Daca LL>12
  atunci LL=LL-12 si
  AAAA=AAAA+1

  scadenta=25.LL.AAAA
100. 125  Diferenta de impozit pe  art.56 alin.(2^3) din Legea  20A020600  L  perioada de raportare  Scadenta  1#
  (poz.92)  veniturile  nr.227/2015 privind Codul fiscal,  poate sa fie :  ca la cod_imp=121
  microintreprinderilor care  cu modificările și completările  luna=12 si
  a fost redirectionata in  ulterioare  an>=2021
  plus
  (se aplica pt. an>=2021)
  Calcul scadenta
  LL=luna
  AAAA=an
  Daca
  AAAA=[2021,2025]
  atunci LL=LL+6
  altfel LL=LL+1
  Daca LL>12
  atunci LL=LL-12 si
  AAAA=AAAA+1

  scadenta=25.LL.AAAA
101. 537  Taxa aferentă autorizației  art.14 alin.(2) lit.b) pct.ii) și  20A160108  A  Pana la termenul de plata  FREE*  1#

  23

  (poz.93)  de exploatare a jocurilor  pct.vi), art.14 alin.(2) lit.c) teza 1,  prevazut de lege
  de noroc pentru care  precum și art.14 alin.(4) din
  obligația declarării și  OUG nr.77/2009 privind
  plății este  organizarea şi exploatarea
  anuală/integrală  jocurilor de noroc, aprobată cu
  (se aplica din 12.2023)  modificări şi completări prin
  Legea nr.246/2010, cu
  modificările şi completările
  ulterioare
102. 117  Impozit specific pe cifra  art.461 din Legea nr.227/2015  5503  T/  25 a lunii urmatoare  25LU pentru  1#
  (poz.94)  20A122100  L  perioadei de raportare  trim.I(03),II(06),III(09)  7#
  de afaceri datorat de  privind Codul fiscal, cu
  L pentru  pt.trim.I,II,III  si pentru d_dizolv=1
  instituțiile de credit - PJ  modificările și completările  d_dizolv=1
  române și sucursalele din  ulterioare
  Obs.:  25.03 pt. trim IV
  România ale instituțiilor  Pt. PJ care se  (luna_r=12)  2503 pentru trim.IV
  de credit – PJ străine  dizolva cu/
  fara lichidare
  (se aplica din 01.2024)
  , poate fi orice
  luna, nu numai
  3,6,9,12

  Nu au an
  fiscal
  modificat.

103. 116  Impozit specific pe cifra  art.462 din Legea nr.227/2015  5503  T/  25 a lunii urmatoare  25LU pentru trim.I,II,III  1#
  (poz.95)  20A122200  L  perioadei de raportare  7#
  de afaceri datorat de PJ  privind Codul fiscal, cu
  L pentru  pt.trim.I,II,III
  care desfășoară activități  modificările și completările  d_dizolv=1
  25L6 pentru trim.IV
  în sectoarele petrol și  ulterioare
  Obs.:  25 a lunii a 6-a urmatoare
  gaze naturale  Pt. PJ care se  a trim IV
  (se aplica din 01.2024)  dizolva cu/  (Pana la depunerea
  fara lichidare  D101,pentru trim.IV)
  , poate fi orice
  luna, nu numai
  3,6,9,12

  Obs.:
  Pt. an fiscal
  modificat ,
  luna de sf.de
  trim.poate fi
  orice luna, nu
  numai 3,6,9,12

104. 707  Plati anticipate in contul  art.XLIV din Legea nr.296/2023  20A363300  T  25 a lunii urmatoare  25LU  1#
  (poz.96)  perioadei de raportare
  taxei speciale anuale,  privind unele măsuri fiscal-
  datorate trimestrial în  bugetare pentru asigurarea
  conformitate cu  sustenabilității financiare a

  24

  prevederile art.XLIV din  României pe termen lung
  Legea nr.296/2023
  (se aplica din 01.2024)

105. 706  Taxă specială anuala  art.XLIV din Legea nr.296/2023  20A363300  A  până maximum la data de  3006AU  1#
  (poz.97)  30 iunie a anului următor,
  regularizata în  privind unele măsuri fiscal-
  odată cu depunerea
  conformitate cu  bugetare pentru asigurarea  situațiilor financiare
  prevăzute de lege
  prevederile art.XLIV din  sustenabilității financiare a
  Legea nr.296/2023  României pe termen lung  prima declaratie depusa
  pt.12/2024 cu scadenta
  (se aplica din 12.2024)  (declară de către
  300625
  agențiile/autoritățile/instituțiile
  autonome care se află în
  coordonarea/subordonarea
  Parlamentului României,
  precum și de unele instituţii
  publice de interes naţional)

106. 228  Accize pentru produse  art.439 alin.(2) lit.c) şi 446 din  20A140307  L  25 a lunii urmatoare  25LU /  5#
  (poz.98)  perioadei de raportare  FREE
  destinate inhalării fără  Legea nr.227/2015, cu
  sau conf.legii
  ardere, care conţin  modificările și completările
  înlocuitori de tutun, cu  ulterioare
  sau fără nicotină, inclusiv
  cele continute in rezerve
  livrate impreuna cu tigari
  electronice si alte
  dispozitive de vaporizare
  electrice personale
  similare
  (se aplica din 01.2024)

107. 245  Accize pentru băuturi  art.439 alin.(2) lit.d) şi 446 din  20A141000  L  25 a lunii urmatoare  25LU /  5#
  (poz.99)  perioadei de raportare  FREE
  nealcoolice cu zahăr  Legea nr.227/2015, cu
  sau conf.legii
  adăugat pentru care  modificările și completările
  nivelul total de zahăr este  ulterioare
  cuprins între 5 g - 8
  g/100 ml

  25

  (se aplica din 01.2024)

108. 246  Accize pentru băuturi  art.439 alin.(2) lit.e) şi 446 din  20A141000  L  25 a lunii urmatoare  25LU /  5#
  (poz.100)  perioadei de raportare  FREE
  nealcoolice cu zahăr  Legea nr.227/2015, cu
  sau conf.legii
  adăugat pentru care  modificările și completările
  nivelul total de zahăr este  ulterioare
  peste 8 g/100 ml
  (se aplica din 01.2024)

109. 628  Impozit pe veniturile din  art.841 și 132 alin.(1) din Legea  5503  L  25 a lunii urmatoare  25LU  1#
  (poz.101)  perioadei de raportare
  cedarea folosinței  nr.227/2015 privind Codul fiscal,
  bunurilor, altele decât  cu modificările și completările
  cele din arendarea  ulterioare
  bunurilor agricole și din
  închirierea în scop turistic
  a camerelor situate în
  locuințe proprietate
  personală, plătite de
  persoane juridice sau
  alte entități care au
  obligația de a conduce
  evidență contabilă
  (se aplica din 01.2024)

110. 229  Accize pentru produse cu  art.439 alin.(2) lit.f) şi 446 din  20A140309  L  25 a lunii urmatoare  25LU /  5#
  (poz.102)  perioadei de raportare  FREE
  nicotina, care nu contin  Legea nr.227/2015, cu
  sau conf.legii
  tutun, destinate  modificările și completările
  consumului pe cale orala,  ulterioare
  prezentate sub forma de
  pulbere sau particule sau
  in orice combinatie a
  formelor respective,
  comercializate in portii
  ambalate in pliculete
  (se aplica din 06.2024)

111. 714  Redeventa stabilita  Art.15 alin.(2), art.41 si art.43  20A300506  A  Pana la 30.03.AC  3003AC  1#
  (poz.103)  Lunile
  pentru perimetrul eolian  din Legea 121/2024 privind
  01,02,03

  26

  offshore concesionat  energia eoliana offshore
  (se aplica din 2025)

112. 715  Taxa pentru supraf.  Art.15 alin.(3), alin.(6), art.42  20A165000  A  Pana la 30.03.AC  3003AC  1#
  (poz.104)  Lunile
  concesionata a  alin.(1) si art.43 din Legea
  01,02,03
  perimetrului eolian  121/2024 privind energia eoliana
  offshore construit si  offshore
  pentru supraf.ocupata de
  cablurile electrice
  subacvatice de legatura
  cu punctele de racordare
  la retea din afara
  perimetrului concesionat
  – pentru perimetrele
  situate in afara apelor
  maritime interioare si a
  marii teritoriale
  (se aplica din 2025)

113. 716  Taxa pentru supraf.  Art.15 alin.(4), alin.(6), art.42  20A165000  A  Pana la 30.03.AC  3003AC  1#
  (poz.105)  Lunile
  concesionata a  alin.(1) si art.43 din Legea
  01,02,03
  perimetrului eolian  121/2024 privind energia eoliana
  offshore construit –  offshore
  pentru perimetrele situate
  pe supraf.bunurilor
  administrate de A.N.
  ‘Apele Romane’
  (se aplica din 2025)

114. 717  Compensatii acordate  Art.35 din Legea 121/2024  20A332600  A  A  3103AC /  1#
  (poz.106)  25LU
  pentru limitarile aduse  privind energia eoliana offshore
  In primul an  In primul an (orice luna)
  dreptului de proprietate  (orice luna)  scadenta poate fi
  (se aplica din 2025)
  25 a lunii urmatoare
  perioadei de raportare

  In anii urmatori  In anii urmatori (lunile
  (lunile  01,02,03)
  01,02,03)  scadenta poate fi
  31.03.an curent
115. 718  Despagubiri acordate  Art.35 din Legea 121/2024  20A332600  A  Pana la 31.03.AC  3103AC  1#

  27

  (poz.107)  pentru pagube cauzate  privind energia eoliana offshore  Lunile
  prin exercitarea  01,02,03
  drepturilor prev.la art.32
  alin.(3) din lege (se aplica
  din 2025)

116. 719  Taxa pentru activitatea  Art.42 alin.(2) si art.43 din Legea  20A161200  A  Pana la 30.03.AC  3003AC  1#
  (poz.108)  Lunile
  de exploatare a  121/2024 privind energia eoliana
  01,02,03
  perimetrului eolian  offshore
  offshore
  (se aplica din 2025)

117. 131  Impozit suplimentar  Legea nr.431/ 2023 privind  20A020900  A/  1#
  (poz.109)  L
  (pentru an >=2023)  asigurarea unui nivel minim
  L pentru  Pana la 15luni de la  15LUNI sau
  global de impozitare a grupurilor  d_dizolv=1  incheierea ex.financiar  18LUNI
  de intreprinderi multinationale si
  Obs.:  Scadenta=Data_I +
  a grupurilor nationale de mari  Pt. PJ care se  15luni sau 18luni
  dimensiuni  dizolva cu/
  fara lichidare
  , poate fi orice
  luna, nu numai
  12

  Obs.:
  Pt. an fiscal
  modificat ,
  luna de sf.de
  an poate fi
  orice luna, nu
  numai 12

118. 132  Impozit suplimentar  Legea nr.431/ 2023 privind  20A021000  A/  1#
  (poz.110)  L  Pana la 15luni de la  15LUNI sau
  national  asigurarea unui nivel minim
  L pentru  incheierea ex.financiar  18LUNI
  (pentru an >=2023)  global de impozitare a grupurilor  d_dizolv=1  sau
  Pana la 18luni de la
  de intreprinderi multinationale si
  Obs.:  incheierea ex.financiar
  a grupurilor nationale de mari  Pt. PJ care se  Pentru I an de aplicare
  dimensiuni  dizolva cu/
  fara lichidare  Scadenta=Data_I +15luni
  , poate fi orice  Sau 18luni
  luna, nu numai
  12

  Obs.:
  Pt. an fiscal
  modificat ,
  luna de sf.de
  an poate fi
  28

  orice luna, nu
  numai 12

119. 629  Impozit pe veniturile din  art.111 alin.( 64) si alin.( 66) din  20A031800  L  25 a lunii urmatoare  25LU  1#
  (poz.111)  perioadei de raportare
  transferul  Legea nr.227/2015, cu
  dezmembramintele  modificările și completările
  dreptului de proprietate  ulterioare
  sub conditie suspensiva
120. 701  Impozit pe construcții  art.499 alin.(1) din Legea  20A070400  L  Termen declarare:  FREE***  6#
  (poz.112)  se declară anticipat până
  nr.227/2015 privind Codul fiscal,
  Per.de  la data de 25.LL/ 25.L5  Scadenta de plata:
  cu modificările și completările  raportare:  sau orice ZZLL
  LLAC  25LLAC/
  ulterioare
  L5AC  daca  25L5AC/ ZZL6AC
  AC>=2025  Anul(Data_IC)>=2025  (ultima zi din luna)/
  atunci  ZZLLAC
  25LL (daca d_nInf=1) ,  AC>=2025
  25L5 (daca d_bonif =1/0
  sau null) ,
  ZZLL (daca d_dizolv=1)
  fata de Data_IC

  25.L5.AC se coreleaza cu
  suma_ded>0 (in D100)
  sau
  suma_ded_C>0 (in D710)

121. 702  Taxa logistica pentru  Legea nr..../2025 pentru  20A333400X  L  25 a lunii urmatoare  25LU  1#
  (poz.113)  perioadei de raportare
  gestionarea fluxurilor de  stabilirea unor masuri de
  bunuri extracomunitare  redresare si eficientizare a  (se aplica incepand cu
  resurselor publice si pentru  luna de raportare
  01/2026)
  modificarea si completarea unor
  acte normative
122. 247  Accize pentru tutunuri  art.439 alin.(2) lit.g) si art.446  20A140310X  L  25 a lunii urmatoare  25LU /  5#
  (poz.114)  perioadei de raportare  FREE
  pentru mestecat si  din Legea nr.227/2015, cu
  sau conf.legii
  tutunuri pentru uz nazal  modificările și completările  (se aplica incepand cu
  ulterioare  luna de raportare
  12/2025)
123. 494  Contributie trimestriala  art.19 din OUG nr.77/ 2011  26A120900  T  25 a lunii a doua  25LU2  7#
  (poz.115)  urmatoare perioadei de
  temporara de solidaritate  privind stabilirea unor contributii
  raportare
  pentru finantarea unor cheltuieli  (se aplica in
  in domeniul sanatatii, cu  per.03,06,09,12/2026)
  modificările și completările

  29

  ulterioare
  124. 703  Contributie de solidaritate  OUG nr.24/ 2026 privind  20A122000  L  25 a lunii urmatoare  25LU  1#
  (poz.116)  perioadei de raportare
  (OUG nr.24/ 2026)  reducerea temporara a nivelului
  (se aplica in per.04.2026-
  accizei aplicabil motorinei si  03.2027)
  instituirea contributiei de
  solidaritate asupra veniturilor din
  comercializarea titeiului si a
  produselor energetice obtinute
  din prelucrarea titeiului extras de
  pe teritoriul Romaniei precum si
  pentru modificarea si
  completarea OUG nr.19/2026 si
  OUG nr.12/2026 privind
  masurile aplicabile clientilor
  casnici din piata de gaze
  naturale in perioada 01.04.2026-
  31.03.2027
  125. 704  Contributie pe venituri  Legea nr.162/2026 privind  20A122000  L  25 a lunii urmatoare  25LU  1#
  (poz.117)  perioadei de raportare
  exceptionale (L162/2026)  declararea situaţiei de criză pe
  (se aplica incepand cu
  piaţa ţiţeiului şi/sau a produselor  luna de raportare 08.2026)
  petroliere, reducerea temporară
  a nivelului accizei la motorină,
  instituirea contribuției de
  solidaritate, precum şi pentru
  stabilirea unor măsuri de
  protecție a economiei, populaţiei
  și de funcționare a pieței
  energiei

Obs.:

  25LU = scadenta la 25 a lunii urmatoare perioadei de raportare
  25LLU = scadenta la 25 a lunii urmatoare perioadei de raportare inainte de modificare an fiscal (oblig.103 si d_modif=1)

  25LU2 = scadenta la 25 a lunii a 2-a urmatoare perioadei de raportare (oblig.450,456,494)

  25L3 /25L6 = scadenta la 25 a lunii a 3-a/ a 6-a urmatoare a trim.IV (oblig.116,117)

  30

  25LS = scadenta la 25 a lunii de sfarsit din anul de raportare (oblig.102,103,105)
  2512AC (pt.luna=12) = scadenta in anul de raportare AC (oblig.750)
  2807AC(an bisect) sau 2907AC = scadente in anul de raportare AC (oblig.780,781)
  2505AC = scadenta in anul de raportare AC (oblig.701)
  3103AC = scadenta in anul de raportare AC pentru lunile 1/2/3 (oblig.754,717,718)
  3003AC = scadenta in anul de raportare AC pentru lunile 1/2/3 (oblig.714-716,719)
  251020 = scadenta pt. oblig.130 in luna de raportare 06/2020
  251221 = scadenta pt. oblig.130 in luna de raportare 06/2021

  15LUNI/18LUNI= scadenta pt. oblig.131,132

  FREE - pentru accize scadenta libera trebuie sa se incadreze in luna de raportare sau 25LU
  FREE* - pentru oblig. 536,537,455,551,552, 553,534 scadenta libera poate fi oricare data din luna de raportare sau 25LU
  FREE** - pentru oblig. 539 pot fi 4 scadente (trimestriale) fata de luna de raportare=data aprobarii documentatiei : 25LU, 2503, 2506, 2509, 2512
  FREE*** - pentru oblig. 701 pot fi 4 scadente de plata: 25LL (d_nInf=1) , 25L5 (d_bonif =1) , ZZL6(ultima zi din luna) (d_bonif=0) , ZZLL (d_dizolv=1)

  Accizele se pot incarca de mai multe ori in D100 dar cu scadente diferite !

Modele de completare
Atentie ! Modificari din 12/2021:
-  se scoate suma_bonif care se aplica la oblig.102,103,105;
-  se introduce suma_redu care se foloseste pentru ‘Reducere impozit. cf. OUG 53/2020’ si se aplica la oblig.121,130.

Model 1#
 Pentru cod_oblig in  suma_dat >= 0
 (150,604,605,606,608,621,  suma_plata = suma_dat
 620,690,
 631,632,633,634,635,636,637,638,639,640,641,
 810,750,755,756,780,781,
 758,713,712,711,536,537,534, 535,539,538,
 825, 130, 607, 128,754,759, 541, 763,
 626,161,766,767,551,552,553, 708,115,125,537,
 117,116,707,706,628,714-
 719,131,132,629,702,703)
Model 2#
 Pentru cod_oblig in (107,127) (medicamente)  suma_dat >= 0
 (scutite)  suma_plata = 0

Model 5#
 Pentru cod_oblig in  suma_dat >= 0
 (211,216,212,217,213,214,215,221,222,224,225,  suma_dedu >= 0
 231,232,233,238,235,236,234,237,270,226,227,  suma_plata = suma_dat – suma_dedu >= 0
 228,245,246) (accize)  suma_rest >= 0

Model 6#
 Pentru cod_oblig in (504) (jocuri de noroc),  suma_dat >= 0
 701(imp.constr.)  suma_dedu >= 0
  suma_plata = suma_dat – suma_dedu >= 0
Model 7#
 Pentru cod_oblig in (450,455,456(medicamente),  suma_dat >= 0
  31

 117,116 (imp.specific))  suma_dedu >= 0
  suma_plata = suma_dat – suma_dedu >= 0
  suma_rest = suma_dedu – suma_dat >= 0
Model 8# (din 01.2022) identic cu 1#
 Pentru cod_oblig in  suma_dat >= 0
 (102,103,105)(imp.profit)  suma_plata = suma_dat

Model 9# (din 12.2021)
 Pentru cod_oblig in  suma_dat >= 0
 (121) (micro)  suma_dedu >= 0
  0<= suma_redu<= suma_dat
  suma_spons >=0
  suma_AMEF >=0
  suma_plata =
  suma_dat – suma_dedu – suma_redu
  –suma_spons–suma_AMEF>=0
  suma_rest = 0
Model 10# (din 12.2021)
 Pentru cod_oblig in  suma_dat >= 0
 (130)(specific)  0<= suma_redu<= suma_dat
  suma_plata = suma_dat – suma_redu >= 0
  suma_rest = 0

  32

---
kind: "structura"
title: "D212: structura fișierului XML și validările (Declarația unică privind impozitul pe venit și contribuțiile sociale datorate de persoanele fizice)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/declaratie_unica.html"
version: "Declaraţie unică (212) - privind impozitul pe venit şi contribuţiile sociale datorate de persoanele fizice, conform OpANAF nr. 1929/30.07.2025. Se utilizează de persoanele fizice pentru declararea impozitului pe veniturile realizate şi a contribuţiilor de asigurari sociale de sănătate datorată de către persoanele fizice care optează pentru plată contribuţiei in cursul anului 2025. - publicat în data de 01.08.2025 soft A actualizat în data de 08.12.2025 soft J actualizat în data de 01.08.2025 Structura actualizat în data de 01.08.2025 Schema XSD actualizat în data de 13.01.2025"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D212_2025_v1.0.3_01082025.pdf"
file: "anaf/files/structura_D212_2025_v1.0.3_01082025.pdf"
file_sha256: "b01d056ed97c9d12cc1ad4dd5f358ec2c04f539c41840a9def42b0e3e424e39d"
last_modified: "2025-08-01"
observed_at: "2026-12-19"
---

# D212: structura fișierului XML și validările (Declarația unică privind impozitul pe venit și contribuțiile sociale datorate de persoanele fizice)

DECLARATIE  212

DECLARAŢIE UNICĂ privind impozitul pe venit și contribuțiile sociale datorate de persoanele fizice
Acest formular se utilizează de persoanele fizice pentru declararea impozitului pe veniturile realizate şi a contribuţiilor sociale datorate
pentru anul 2024, precum şi pentru declararea contribuţiei de asigurări sociale de sănătate datorată de către persoanele fizice care
optează pentru plata contribuţiei în cursul anului 2025

universalCode D212_A1.0.3
v11
data: 01.08.2025

 Versiunea/  nr.crt element/ atribut  semnificatie  tipDate  cardinalitate reguli operationale  eroare/
 Data  0..1 =  atentionare
 Modificare  optional
  maxim
  o aparitie
  0..n =
  optional
  maxim
  n aparitii
  1..1 =
  obligatoriu
  maxim
  1 aparitie
  1..n =
  obligatoriu
  maxim
  n aparirii
  <d212>  1..1
  1 d_rec  Declaratie  N(1)  1..1  d_rec IN (0,1)  ERR
  rectificativa  0 – initiala  atribut absent
  1 – rectificativa

  valoare
  daca rectif1 || rectif2  incorecta
  == 1
  atunci d_rec = 1
  altfel d_rec = 0
  2 rectif1  Se rectifica doar N(2)  1..1  rectif1 IN (0,1)  ERR
  Capitolul 1,  0 – initiala  atribut absent
  cap11, cap12,  1 – rectificativa
  cap14, cap15,  valoare
  cap17  incorecta

  3 rectif2  Se rectifica doar N(2)  1..1  rectif2 IN (0,1)  ERR
  Capitolul 2  0 – initiala  atribut absent
  1 – rectificativa
  valoare
  incorecta
  4 totalPlata_A  Suma de control N(5)  1..1  totalPlata_A = sum (cif(i))  ERR
  suma cifrelor care compun cif  atribut absent

  valoare
  incorecta
  5 luna_r  Luna de  N(2)  1..1  luna_r = 12  ERR
  raportare  atribut absent

  valoare
  incorecta
  6 an_r  Anul de  N(4)  1..1  an_r = 2025  ERR
  raportare  atribut absent

  valoare
  incorecta
6.1 bifa_succesor  Declarație depusă N(1)  1..1  bifa_succesor IN (0,1)
  potrivit art.90
  alin.(4) din Legea

  nr.207/2015
  privind Codul de
  procedură fiscală.

6.2 cif_succesor  Cod de identifi-  N(13)  0..1  IF (bifa_succesor = 1) THEN
  care fiscală a  cif_succesor <> null
  succesorului  validare CNP/CUI
  (CNP/ NIF)

6.3 anulare_litA  Declaraţie depusă N(1)  1..1  anulare_litA IN (0, 1)
  după anularea
  rezervei verificării
  ulterioare,
  conform Codului
  de procedură fis-
  cală art105 alin(6)
  lit.A

6.4 anulare_litB  Declaraţie depusă N(1)  1..1  anulare_litB IN (0, 1)
  după anularea
  rezervei verificării
  ulterioare,
  conform Codului
  de procedură fis-
  cală art105 alin(6)
  lit.B

6.5 bifa_conformare  Declarație recti-  N(1)  1..1  bifa_conformare IN (0,1)
  ficativă ca ur-
  mare a unei no-
  tificări
  de conformare
  7 bifa111  Date privind  N(1)  1..1  bifa111 IN (0,1)  ERR
  impozitul pe  0 - nu  atribut absent
  veniturile  1 – da
  realizate din  valoare
  România, impuse  IF bifa111 = 1  incorecta
  în sistem real/pe  THEN cap11
  baza cotelor  MUST EXISTS
  forfetare de
  cheltuieli

  8 bifa112  Date privind  N(1)  1..1  bifa112 = (0,1)  ERR

  impozitul pe  0 - nu  atribut absent
  veniturile din  1 – da
  activități  valoare
  independente  IF bifa112 = 1  incorecta
  realizate din  THEN cap12
  România,  MUST EXISTS
  impuse pe bază
  de norme de
  venit în cazul
  contribuabililor
  care au început
  activitatea în
  luna decembrie
  a anului 2024

 9 bifa113  Date privind  N(1)  1..1  bifa113 = (0,1)  ERR
  impozitul pe  0 - nu  atribut absent
  veniturile din  1 – da
  închirierea în  valoare
  scop turistic a  incorecta
  camerelor
  situate în
  locuințe
  proprietate
  personală,
  impuse pe baza
  normelor de
  venit

10 bifa121  Date privind  N(1)  1..1  bifa121 = (0,1)  ERR
  impozitul pe  0 - nu  atribut absent
  veniturile din  1 – da
  străinătate  valoare
  IF bifa121 = 1 THEN cap14  incorecta
  MUST EXISTS
11 bifa122  Date privind  N(1)  1..1  bifa122 = (0,1)  ERR
  contribuția de  0 - nu  atribut absent
  asigurări sociale  1 – da

  și contribuția de  valoare
  asigurări sociale  incorecta
  de sănătate
  datorate pentru
  venituri asimilate
  salariilor pentru
  activitatea
  desfășurată în
  străinătate

  12 bifa131  Date privind  N(1)  1..1  bifa131 = (0,1)  ERR
  contribuția de  0 - nu  atribut absent
  asigurări  1 – da
  sociale(CAS)  valoare
  datorată  incorecta

  13 bifa132  Date privind  N(1)  1..1  bifa132 = (0,1)  ERR
  contribuția de  0 - nu  atribut absent
  asigurări sociale  1 - da
  de  valoare
  sănătate(CASS)  incorecta
  datorată

An 2025  13.1 bifa14  Stabilirea  N(1)  1..1  bifa14 = (0,1)  ERR
  impozitului anual  0 - nu  atribut absent
  datorat pe  1 – da
  venitul net anual  valoare
  impozabil  incorecta
  realizat din  IF(det_ven_net(i) == 1 &&
  activități  categ_venit (i) = 1016 && im-
  independente,
  impuse în  pozit11(i) > 0)
  sistem real
  THEN

  bifa14 = 1

An 2025  13.2 bifa15  Stabilirea im-  N(1)  1..1  bifa15 = (0,1)  ERR
  pozitului anual  0 - nu  atribut absent
  datorat pe veni-  1 – da
  tul net anual  valoare
  impozabil reali-  incorecta
  zat din drepturi  I IF(det_ven_net(i) == 1 &&
  pe proprietate  categ_venit (i) = 1003)
  intelectuală,
  impus în sistem
  real  THEN
  bifa15 = 1

  13.3 bifa18  Bonificație  N(1)  1..1  bifa18 = (0,1)  ERR
  pentru plata  0 - nu  atribut absent
  1 – da
  impozitului pe  valoare
  venitul anual  IF bifa18 == 1  incorecta
  și a con-  THEN (oblimpozit_real_bonif OR
  tribuțiilor so-  oblcas_real_bonif OR
  ciale  oblcass_real_boni} MUST EXISTS

  A. Date de identificare a contribuabilului

  13.4 nume_c  Nume  C(250)  1..1  Doar caractere alfabetice si  ERR
  Initiala  semnul - (minus)  atribut absent
  Prenume
  caractere
  nepermise
  14 adresa_c  Adresa  C(200)  1..1  Doar literele alfabetului latin (A-  ERR
  Z, a-z), cifrele arabe (0-9),  atribut absent

  semnul virgula (,), semnul punct
  (.), semnul minus (-) si spatii ( ).  caractere
  nepermise
15 telefon_c  Telefon  C(15)  0..1  Doar caractere numerice  ATT
  format invalid
  Numar valid in retele telefonice
  din Romania

16 fax_c  Fax  C(15)  0..1  Doar caractere numerice  ATT
  format invalid
  Numar valid in retele telefonice
  din Romania

17 email_c  Email  C(200)  0..1  Format valid adresa email  ERR
  format invalid
18 cif  Cod numeric  N(13)  1..1  Format CNP/ NIF valid  ERR
  personal/ Numar  format invalid
  de identificare
  fiscala din
  Romania
19 nerezident  Bifa Nerezident  N(1)  1..1  nerezident = (0,1)  ERR
  0 - nu  atribut absent
  1 - da
  valoare
  incorecta
20 stat_rezidenta  Statul de  C(2)  0..1  stat_rezidenta <> null <=>  ERR
  rezienta  nerezident == 1  valoare
  incorecta
  Valori conform Nomenclator tari
  (simbolizare ALFA2)
  (ISO 3166-1 Alpha-2)

  21 cif_str  Cod de  C(50)  0..1  cif_str <> null  ERR
  identificare  <=> nerezident == 1  regula
  fiscala din  nerespecata
  strainatate

  22 cont_bancar  Cont bancar  C(24)  0..1  Format valid IBAN  ERR
  (IBAN)  format invalid

D. Date de identificare a imputernicitului/ curatorului

  23 den_i  Nume, prenume/ C(60)  0..1
  Denumire
  24 cif_i  Cod de  N(13)  0..1  Format valid CNP, NIF sau CUI  ERR
  identificare  format invalid
  fiscala
  24.1 adresa_i  Adresa  C(200)  0..1
  25 telefon_i  Telefon  C(15)  0..1  Doar caractere numerice  ATT
  format invalid
  Numar valid in retele telefonice
  din Romania

  26 fax_i  Fax  C(15)  0..1  Doar caractere numerice  ATT
  format invalid
  Numar valid in retele telefonice
  din Romania

  27 email_i  Email  C(200)  0..1  Format valid adresa email  ERR
  format invalid
  28 <oblig_realizat>  0..1

Capitolul 1.
Sectiunea 1.Subsectiunea 3
Date privind impozitul pe veniturile din închirierea în scop turistic a camerelor situate în locuințe proprietate personală,
impuse pe baza normelor de venit

  29 real_ camere_inchiriere  Număr camere  N(3)  0..1  Doar valori pozitive  ERR
  regula
  IF bifa 113 == 1  nerespecata
  THEN
  real_ camere_inchiriere <> null

  30 real_venit _inchiriere  1.Venit anual  N(15)  0..1  Doar valori positive
  IF bifa 113 == 1
  THEN
  real_venit _inchiriere<> null
  31 real_impozit_inchiriere  2.Impozit anual  N(15)  0..1  real_impozit_inchiriere =  ERR
  (rd.1 *10%)  math.round(real_venit  regula
  _inchiriere *10/100)  nerespecata

Capitolul 1.
Sectiunea 2. Subsectiunea 2
Date privind contribuția de asigurări sociale și contribuția de asigurări sociale de sănătate datorate pentru venituri asimilate salariilor pentru activi-
tatea desfășurată în străinătate
  32 str_cas_baza  1. Baza anuală N(15)  0..1  Doar valori positive
  de calcul al CAS
  IF bifa 122 == 1
  THEN
  str_cas_baza <> null
  33 str_cas_datorat  2.CAS datorată  N(15)  0..1  Doar valori pozitive  ERR
  (rd.1 x 25%)  regula
  str_cas_datorat =  nerespecata
  mat.round(str_cas_baza
  *25/100)  valoare
  incorecta
  34 str_cass_baza  3. Baza anuală  N(15)  0..1  Doar valori positive
  de calcul al
  CASS  IF bifa 122 == 1
  THEN
  str_cass_baza <. null
  35 str_cass_datorat  4.CASS dato-  N(15)  0..1  Doar valori pozitive  ERR
  rată (rd.3 x 10%)  regula
  str_cass_datorat =  nerespecata

  mat.round(str_cass_baza
  *10/100)  valoare
  incorecta
Capitolul 1.
Sectiunea 3. Subsectiunea 1
Date privind contribuția de asigurări sociale CAS datorată
  36 bifa_cas_real  Bifa optiune  N(1)  0..1  IF bifa131 == 1  ERR
  venituri realizate  THEN  valoare
  bifa_cas_real IN (1,2)  incorecta

  1 = Am realizat venituri între 12
  salarii minime brute, inclusiv și
  24 salarii minime brute *)

  2 = Am realizat venituri cel puțin
  egale cu
  24 salarii minime brute **)
  37 cas_total_ven  1.Total venituri  N(15)  0..1  Doar valori pozitive  ERR
  anuale realizate  regula
  din activități  IF bifa131 == 1  nerespecata
  independente și  THEN
  drepturi de  cas_total_ven <> nul
  proprietate inte-
  lectuală, potrivit
  art.148 alin.(2)
  din Codul fiscal
  38 cas_baza  2.Bază anuală  N(15)  0..1  Doar valori pozitive  ERR
  calcul a CAS (  regula
  Venit ales pen-  IF bifa_cas_real = 1,  nerespecata
  tru plata CAS)  THEN
  cas_baza >= 12*3300

  IF bifa_cas_real = 2,
  THEN
  cas_baza >= 24*3300

  39 cas_datorat  3.CAS datorată  N(15)  0..1  Doar valori pozitive  ERR
  (rd.2 x 25%)  regula

  cas_datorat =  nerespecata
  math.round(cas_baza *25/ 100)
  rotunjire la numar intreg
  40 cas_retinut_platitor  4. CAS reținută  N(15)  0..1  Doar valori pozitive  ERR
  de plătitorul de  regula
  venit conform  cas_retinut_platitor <=  nerespecata
  art.151 alin.  cas_datorat
  (6^1)
  din Codul fiscal
  41 cas_dif_plus  5. Diferența  N(15)  0..1  Doar valori pozitive  ERR
  stabilită în plus  regula
  (rd.3 - rd.4)  cas_dif_plus = cas_datorat -  nerespecata
  cas_retinut_platitor
Capitolul 1.
Sectiunea 3. Subsectiunea 2
Date privind contribuția de asigurări sociale de sănătate CASS datorată
  42 bifa_cass_datorat_ai  CASS datorată  N(1)  0..1  IF bifa132 == 1  ERR
  pentru veniturile  THEN  valoare
  din activități  bifa_cass_datorat_ai IN (0,1)  incorecta
  independente
  prevăzute la
  art.155 alin.(1)
  lit.b) din Codul
  fiscal
  43 bifa_cass_datorat_dpi  CASS datorată  N(1)  0..1  IF bifa132 == 1  ERR
  pentru veniturile  THEN  valoare
  din drepturi de  bifa_cass_datorat_dpi IN (0,1)  incorecta
  proprietate
  intelectuală,
  asocierea cu o
  persoană
  juridică,
  contribuabil
  potrivit titlului II
  sau titlului III din
  Codul fiscal,
  cedarea
  folosinţei
  bunurilor,

  activităţi
  agricole,
  silvicultură şi
  piscicultură,
  venituri din
  investiţii și/sau
  din alte surse
  prevăzute la art.
  155 alin. (1) lit.
  c) - h) din Codul
  fiscal
Capitolul 1.
Sectiunea 3. Subsectiunea 2
2.1. CASS datorată pentru veniturile din activități independente prevăzute la art.155 alin.(1) lit.b) din Codul fiscal
  44 cass_total_ven_ai  1. Total venituri  N(15)  0..1  Doar valori pozitive  ERR
  anuale realizate  regula
  din activități  IF bifa_cass_datorat_ai == 1  nerespecata
  independente și  THEN
  drepturi de  cass_total_ven_ai <> null
  proprietate
  intelectuală,
  potrivit art.148
  alin.(2) din
  Codul fiscal
  45 baza_cass_datorat_ai  2. Bază anuală  N(15)  0..1  Doar valori pozitive  ERR
  de calcul al  regula
  CASS  IF bifa_cass_datorat_ai <> null  nerespecata
  THEN
  baza_cass_datorat_ai <> nul

  baza_cass_datorat_ai <=
  198000
  46 cass_datorat_ai  3. CASS  N(15)  0..1  Doar valori pozitive  ERR
  datorată (rd.2 x  regula
  10%)  cass_datorat_ai =  nerespecata
  math.round(baza_cass_datorat_
  ai *10/100)
  rotunjire la numar intreg

47 cass_retinut_platitor_alin6_ai  4. CASS reținută N(15)  0..1  Doar valori pozitive  ERR
  de plătitorul de  regula
  venit conform  nerespecata
  art.174 alin. (6)
  din Codul fiscal
48 cass_dif_plus_ai  5. Diferența  N(15)  0..1  Doar valori pozitive  ERR
  stabilită în plus  regula
  (rd.3 - rd.4)  IF cass_datorat_ai –  nerespecata
  cass_retinut_platitor_alin6_ai >
  0
  THEN
  cass_dif_plus_ai =
  cass_datorat_ai –
  cass_retinut_platitor_alin6_ai

49 cass_dif_minus6_ai  6. Diferența  N(15)  0..1  Doar valori pozitive  ERR
  stabilită în minus  regula
  (rd.4 - rd.3)  IF cass_datorat_ai –  nerespecata
  cass_retinut_platitor_alin6_ai <
  0
  THEN
  cass_dif_minus6_ai =
  cass_retinut_platitor_alin6_ai -
  cass_datorat_ai
50 cass_retinut_platitor_alin7_ai  7. CASS reținută N(15)  0..1  Doar valori pozitive  ERR
  de plătitorii de  regula
  venituri conform  cass_retinut_platitor_alin7_ai <> nerespecata
  art.174 alin.(7)  null
  din Codul fiscal  <=>
  cass_retinut_platitor_alin6_ai ==
  null

  cass_retinut_platitor_alin7_ai >
  19800
51 cass_dif_minus8_ai  8. Diferența  N(15)  0..1  Doar valori pozitive  ERR
  stabilită în minus  regula
  (suma de la rd.7  IF cass_retinut_platitor_alin7_ai  nerespecata
  - 19.800 lei)  <> null
  THEN

  cass_dif_minus8_ai =
  cass_retinut_platitor_alin7_ai -
  19800
Capitolul 1.
Sectiunea 3. Subsectiunea 2
2.2.CASS datorată pentru veniturile din drepturi de proprietate intelectuală, asocierea cu o persoană juridică, contribuabil potrivit titlului II sau
titlului III din Codul fiscal, cedarea folosinţei bunurilor, activităţi agricole, silvicultură şi piscicultură, venituri din investiţii și/sau din alte surse
prevăzute la art. 155 alin. (1) lit. c) - h) din Codul fiscal
  52 bifa_cass_real  Bifa optiune  N(1)  0..1  bifa_cass_datorat_dpi == 1  ERR
  venituri realizate  THEN
  bifa_cas_real IN (0,1,2,3)  regula
  0 = Am realizat venituri sub 6  nerespecata
  salarii minime brute
  Valoare
  0 = Am realizat venituri incorecta
  sub nivelul a 6 salarii
  minime brute pe ţară
  (cass_total_ven < 6*
  salMin)

  1 = Am realizat venituri
  între 6 salarii minime
  brute, inclusiv și 12
  salarii minime brute (6*
  salMin <= cass_total_ven <
  12* salMin)

  2 = Am realizat venituri
  între 12 salarii minime
  brute, inclusiv și 24
  salarii minime brute
  (12* salMin <=
  cass_total_ven < 24*
  salMin)

  3 = Am realizat venituri
  cel puțin egale cu 24
  salarii minime brute
  (cass_total_ven >= 24*
  salMin)

53  1.1. Venit din  N(15)  0..1  Doar valori pozitive  ERR
  drepturi de pro-  regula
  prietate intelec-  IF bifa_cass_real <> null  nerespecata
  cass_ven_dpi  tuală
  THEN

  cass_ven_dpi <> null

54  1.2.Venit dis-  N(15)  0..1  Doar valori pozitive
  tribuit din aso-
  cieri cu per-  IF bifa_cass_real <>
  soane juridice,
  cass_ven_asc  contribuabili po-  THEN
  trivit prevederilor  cass_ven_asc <> null
  titlului II sau titlu-
  lui III din Codul
  fiscal

55 cass_ven_cfb  1.3.  N(15)  0..1  Doar valori pozitive  ERR
  venit din  regula
  cedarea  IF bifa_cass_real <>  nerespecata
  folosinţei
  bunurilor
  THEN

  cass_ven_cfb<> null
56 cass_ven_inv  1.4.  N(15)  0..1  Doar valori pozitive  ERR
  venit şi/sau  regula
  câştig din  IF bifa_cass_real <>  nerespecata
  investiţii
  THEN

  cass_ven_inv<> null
57 cass_ven_asp  1.5.venit din  N(15)  0..1  Doar valori pozitive  ERR
  activităţi  regula
  agricole,  IF bifa_cass_real <>  nerespecata
  silvicultură şi

  piscicultură
  THEN

  cass_ven_asp<> null
58 cass_ven_alt  1.6.  N(15)  0..1  Doar valori pozitive  ERR
  venit din alte  regula
  surse  IF bifa_cass_real <>  nerespecata

  THEN

  cass_ven_alt<> null
59 cass_total_ven  TOTAL  N(15)  0..1  ERR
  Doar valori pozitive  regula
  nerespecata
  cass_total_ven = cass_ven_dpi
  + cass_ven_asc + cass_ven_cfb
  + cass_ven_inv + cass_ven_asp
  + cass_ven_alt

60 cass_baza  2.Baza anuală  N(15)  0..1  Doar valori pozitive
  de calcul a
  CASS(numar  IF bifa_cass_real = 1,
  luni x salariu  THEN
  minim  cass_baza = 6*3300

  IF bifa_cass_real = 2,
  THEN
  cass_baza = 12*3300

  IF bifa_cass_real = 3,
  THEN
  csas_baza = 24*3300

61 cass_datorat  3.CASS  N(15)  0..1  Doar valori pozitive  ERR
  datorată (rd.2 x  regula
  10%)  nerespecata

  cass_datorat =
  math.round(cass_baza *10/ 100)

  rotunjire la numar intreg

  62 cass_retinut  4. CASS reținută N(15)  0..1  Doar valori pozitive  ERR
  de plătitorul de  regula
  venit conform  cass_retinut <= cass_datorat  nerespecata
  art.174^1 alin.
  (8) din Codul
  fiscal
  63 cass_dif_plus  5. Diferența  N(15)  0..1  cass_dif_plus = cass_datorat -  ERR
  stabilită în plus  cass_retinut  regula
  (rd.3 - rd.4)  nerespecata
Capitolul 1.
Sectiunea 4
Stabilirea impozitului anual datorat pe venitul net anual impozabil realizat din activități independente,
impuse în sistem real
  64  1. Suma veni-  N(15)  0..1  Doar valori pozitive  ERR
  turilor nete re-  regula
  calculate din  IF bifa14 ==1  nerespecata
  activităţi inde-
  pendente, im-
  puse în sistem  THEN
  real (rd.7 de la
  1.1.B)  real_venit_net_recalculat_ai <> null
  real_venit_net_recalculat_ai

  IF(scutire (i) = 0 && det_ven_net(i)
  == 1 && categ_venit (i) = (1016))
  THEN

  real_venit_net_recalculat_ai =
  SUM(venit_recalculat (i))

  real_venit_net_recalculat_ai >= re-
  al_cas-deductibil_ai + real_cass-
  deductibil_ai

65 real_cas-deduc_ai  2.CAS  N(15)  0..1  Doar valori positive  ERR
  deductibilă(rd.5  regula
  de la  IF real_cas_deductibila_ai <> null  nerespecata
  subsecțiunea
  4.1)
  THEN

  real_cas-deduc_ai =

  real_cas_deductibila_ai

66 real_cass-deductibil_ai  3.CASS  N(15)  0..1  Doar valori pozitive  ERR
  deductibilă (rd.6  regula
  de la  nerespecata
  subsecțiunea
  4.2)
67 real_venit_net_impozabil_ai  4.Venit net  N(15)  0..1  Doar valori pozitive  ERR
  anual impozabil  regula
  (rd.1-rd.2 - rd.3 )  IF (real_venit_net_recalculat_ai >=  nerespecata
  real_cas-deductibil_ai + real_cass-
  deductibil_ai)
  THEN
  real_venit_net_impozabil_ai =
  real_venit_net_recalculat_ai –
  real_cas-deductibil_ai –
  real_cass-deductibil_ai
  ELSE
  real_venit_net_impozabil_ai = 0

  68 real_venit_net_impozabil_redus_ai  5.Venit net  N(15)  0..1  Doar valori positive
  anual impozabil
  redus

  real_venit_net_impozabil_redus_ai
  <= real_venit_net_impozabil_ai

  IF real_venit_net_impozabil_ai = 0
  THEN
  real_venit_net_impozabil_redus_ai
  =0
  69 real_impozit_datorat_ai  6.Total impozit  N(15)  0..1  Doar valori positive  ERR
  anual datorat  regula
  (rd.4x10% sau  nerespecata
  rd.5x10%)  IF
  (real_venit_net_impozabil_redus_ai
  <> null)
  THEN
  real_impozit_datorat_ai =
  math.round(real_venit_net_impozabil
  _redus_ai * 10/100)
  ELSE
  real_impozit_datorat_ai =
  math.round(real_venit_net_impozabil
  _ai * 10/100)

  Rotunjire la numar intreg

Capitolul 1.
Sectiunea 4
4.1.Stabilirea contribuției de asigurări sociale deductibile pentru calculul impozitului pe venit, potrivit art.118 din Codul fiscal
  70 real_cas_venit_net _ai  1.  N(15)  0..1  Doar valori pozitive
  Suma veniturilor
  nete anuale din  IF bifa14 ==1
  activităţi
  independente
  impuse în  THEN

  sistem real (rd.3
  de la 1.1.B)  real_cas_venit_net _ai <> null

  IF (scutire (i) = 0 && det_ven_net(i)
  == 1 && categ_venit (i) = (1016))
  THEN real_cas_venit_net _ai =
  SUM(venit_net_anual (i))

71 real_ cas_total_ven_ai  N(15)  0..1  Doar valori positive
  2. Total venituri
  anuale realizate
  din activități
  independente și
  drepturi de  real_ cas_total_ven_ai >= re-
  proprietate  al_cas_venit_net _ai
  intelectuală,
  potrivit art.148
  alin.(2) din  IF cas_total_ven_ai <> null
  Codul fiscal  THEN
  (rd.1 de la 3.1)
  real_ cas_total_ven_ai =
  cas_total_ven_ai

  real_ cas_total_ven_ai >=
  real_venit_net _ai

  real_ cas_total_ven_ai <> 0
72 real_cas_pondere_ai  N(15)  0..1  Doar valori pozitive
  3. Ponderea
  venitului net
  anual determinat  real_cas_pondere_ai =

  în sistem real în  math.round(real_cas_venit_net _ai /
  total venituri  real_ cas_total_ven_ai)
  cumulate potrivit
  art.148 alin.(2)  rotunjire la 5 zecimale
  din Codul fiscal
  (rd.1/rd.2)
  73 real_cas_datorata_ai  4.CAS datorată  N(15)  0..1  Doar valori pozitive
  (rd.3 de la
  subsecțiunea 1,
  secțiunea 3)
  74 real_cas_deductibila_ai  Doar valori positive
  5. CAS
  deductibilă (rd.3  real_cas_deductibila_ai = re-
  x rd.4)
  al_cas_pondere_ai * re-
  al_cas_datorata_ai

Capitolul 1.
Sectiunea 4
4.2. .Stabilirea contribuției de asigurări sociale de sănătate deductibile pentru calculul impozitului pe venit, potrivit art.118 din Codul fiscal
  75 real_cass_venit_net _ai  1.Suma  N(15)  0..1  Doar valori pozitive
  veniturilor nete
  anuale din  IF bifa14 ==1
  activităţi
  independente
  impuse în  THEN
  sistem real (rd.3
  de la 1.1.B)  real_cass_venit_net _ai <> null

  IF (scutire (i) = 0 && det_ven_net(i)
  == 1 && categ_venit (i) = (1016))
  THEN real_cass_venit_net _ai =

  SUM(venit_net_anual (i))

76 real_ cass_total_ven_ai  2.Total venit  N(15)  0..1  Doar valori pozitive
  anual cumulat
  din activități
  independente
  stabilit potrivit  real_ cass_total_ven_ai >=
  art.170 alin. (1)  real_cass_venit_net _ai
  din Codul fiscal
  (rd.1 de la 3.2.1)
77 real_cass_pondere_ai  3. Ponderea  N(15)  0..1  Doar valori pozitive
  venitului net
  anual determinat
  în sistem real în
  total venit
  cumulat potrivit
  art.170 alin.(1)
  din Codul fiscal
  (rd.1/rd.2)
78 real_cass_datorata_ai  4. CASS  N(15)  0..1  Doar valori pozitive
  datorată (rd.2 de
  la subsecțiunea
  2.1, secțiunea 3)
79 real_cass_calculata_ai  5. CASS  N(15)  0..1  Doar valori pozitive
  calculată asupra
  veniturilor
  nete/brute
  realizate sau
  norma anuală
  de venit, potrivit
  art.174 alin.(1)
  din Codul fiscal
  1)
80 real_cass_deductibila_ai  6. CASS deduct- N(15)  0..1  Doar valori pozitive
  ibilă
  (rd.3 x rd.4 sau
  rd.3 x rd.5)

Capitolul 1.
Sectiunea 5
Stabilirea impozitului anual datorat pe venitul net anual impozabil realizat din drepturi pe proprietate intelectuală,
impus în sistem real
  81  1. Suma veni-  N(15)  0..1  Doar valori pozitive
  turilor nete re-
  calculate din  IF bifa14 ==1
  drepturi pe pro-
  prietate intelec-
  tuală, impuse în  THEN
  sistem real (rd.7
  de la 1.1.B)  real_venit_net_recalculat_dpi <> null

  real_venit_net_recalculat_dpi

  IF(scutire (i) = 0 && det_ven_net(i)
  == 1 && categ_venit (i) = (1003))
  THEN

  real_venit_net_recalculat_dpi =
  SUM(venit_recalculat (i))

  real_venit_net_recalculat_dpi >= re-
  al_cas-deductibil_dpi + real_cass-
  deductibil_dpi

  81.1 real_cas_dpi  2.CAS  N(15)  0..1  Doar valori positive
  deductibilă(rd.5
  de la  IF real_cas_dpi EXISTS AND re-
  subsecțiunea
  51)  al_cas_deductibila_dpi EXISTS
  THEN
  real_cas_dpi =
  real_cas_deductibila_dpi

82 real_venit_net_impozabil_dpi  3.Venit net  N(15)  0..1  Doar valori pozitive
  anual impozabil
  (rd.1-rd.2)  real_venit_net_impozabil_dpi =
  real_venit_net_recalculat_dpi –
  real_cas- deductibila _dpi

83 real_venit_net_impozabil_redus_dpi  4.Venit net  N(15)  0..1  Doar valori positive
  anual impozabil
  redus

  real_venit_net_impozabil_redus_dpi
  <= real_venit_net_impozabil_dpi

  IF real_venit_net_impozabil_dpi = 0
  THEN
  real_venit_net_impozabil_redus_dpi
  =0
84 real_impozit_datorat_dpi  5.Total impozit  N(15)  0..1  Doar valori positive
  anual datorat
  (rd.3x10% sau
  rd.4x10%)  IF
  (real_venit_net_impozabil_redus_dpi
  <> null)
  THEN
  real_impozit_datorat_dpi =
  math.round(real_venit_net_impozabil
  _redus_dpi * 10/100)
  ELSE
  real_impozit_datorat_dpi =
  math.round(real_venit_net_impozabil
  _dpi * 10/100)

  Rotunjire la numar intreg

Capitolul 1.
Sectiunea 5
Subsectiunea 5.1 Stabilirea contribuției de asigurări sociale deductibile pentru calculul impozitului pe venit, potrivit art.118 din Codul fiscal
  85 real_cas_venit_net _dpi  1.  N(15)  0..1  Doar valori pozitive
  Suma veniturilor
  nete anuale din  IF bifa14 ==1
  activităţi
  independente
  impuse în  THEN
  sistem real (rd.3
  de la 1.1.B)  real_cas_venit_net _dpi <> null

  IF (scutire (i) = 0 && det_ven_net(i)
  == 1 && categ_venit (i) = (1003))
  THEN real_cas_venit_net _dpi =
  SUM(venit_net_anual (i))

  86 real_ cas_total_ven_dpi  N(15)  0..1  Doar valori pozitive
  2. Total venituri
  anuale realizate
  din activități  IF cas_total_ven_dpi <> null
  independente și  THEN
  drepturi de
  proprietate  real_ cas_total_ven_dpi =
  intelectuală,  cas_total_ven_dpi
  potrivit art.148
  alin.(2) din  real_ cas_total_ven_dpi >=
  Codul fiscal  real_venit_net _dpi
  (rd.1 de la 3.1)
  real_ cas_total_ven_dpi <> 0

  87 real_cas_pondere_dpi  N(15)  0..1  Doar valori pozitive
  3. Ponderea
  venitului net
  anual determinat  real_cas_pondere_dpi =
  în sistem real în  math.round(real_cas_venit_net _dpi /
  total venituri  real_ cas_total_ven_dpi)
  cumulate potrivit
  art.148 alin.(2)  rotunjire la 5 zecimale
  din Codul fiscal
  (rd.1/rd.2)
  88 real_cas_datorata_dpi  4.CAS datorată  N(15)  0..1  Doar valori pozitive
  (rd.3 de la
  subsecțiunea 1,
  secțiunea 3)
  89 real_cas_deductibila_dpi  N(15)  0..1  Doar valori positive
  5. CAS
  deductibilă (rd.3  real_cas_deductibila_dpi = re-
  x rd.4)
  al_cas_pondere_dpi * re-
  al_cas_datorata_dpi

Capitolul 1.
Sectiunea 6
Stabilirea impozitului aferent diferenței de CASS stabilită în minus rezultată în urma recalculării potrivit
art.174 alin.(7) din Codul fiscal
  90 real _diferenta_CASS  1.Diferență de  N(15)  0..1  Doar valori positive
  CASS stabilită
  în minus re-  IF cass_dif_minus8_ai <> null
  zultată în urma
  recalculării po-
  trivit art.174 alin.  THEN
  (7) din Codul
  fiscal  real _diferenta_CASS =
  (rd.8 de la
  cass_dif_minus8_ai
  subsecțiunea
  2.1, secțiunea 3)

  91 real_impozit_diferenta_CASS  2.Impozit datorat N(15)  0..1  Doar valori positive
  (rd.1 x 10%)
  real_impozit_diferenta_CASS =
  math.round(real _diferenta_CASS *
  10/100)

  rotunjire la numar intreg

Capitolul 1.
Sectiunea 7
Sumarul obligațiilor privind impozitul pe venitul realizat și contribuțiile sociale datorate, stabilite prin declarația curentă
Subsectiunea 1. Obligații privind impozitul pe venitul realizat, stabilite prin declarația curentă

  92 oblimpoz_real_total  1.Impozit pe  N(15)  0..1  Doar valori positive
  venitul anual
  oblimpoz_real_total =
  Se insumeaza
  - rd.9 "Impozit
  anual  ∑impozit11(i) +
  datorat/Impozit
  pe venit datorat"  ∑real_impozit(j) +
  de la lit. B,
  subsecţiunea 1,  ∑str_dif_impozit_datorat(l) +
  secţiunea 1;
  - rd.4 "Impozit  real_impozit_inchiriere +
  anual" de la lit.
  B, subsecţiunea
  real_impozit_datorat_ai +
  2, secţiunea 1;
  - rd. 2 "Impozit
  anual" de la  real_impozit_datorat_dpi +
  subsecţiunea 3,
  secţiunea 1;  real_impozit_diferenta_CASS
  - rd.11
  "Diferenţă de
  impozit de plată"
  de la lit. B,
  subsecţiunea 1,

  secţiunea 2;
  - rd.6 "Total
  impozit anual
  datorat" de la
  secţiunea 4;
  - rd.5 "Total
  impozit anual
  datorat" de la
  secţiunea 5;
  - rd.2 “Impozit
  datorat” de la
  secțiunea 6.
93 oblimpoz_real_anticipat  2. Plăți  N(15)  0..1  Doar valori positive
  anticipate,
  potrivit
  dispozițiilor
  art.68^2 și
  art.115 alin.(2^1)
  din Legea
  nr.227/2015, cu
  modificările și
  completările
  ulterioare
94 oblimpoz_real_dif_deplata  3. Diferențe de  N(15)  0..1  Doar valori positive
  impozit în plus
  rezultate din  IF oblimpoz_real_total - oblim-
  definitivarea  poz_real_anticipat > 0
  impozitului anual
  datorat (rd.1 -
  rd.2)  THEN oblimpoz_real_dif_deplata =
  oblimpoz_real_total - oblim-
  poz_real_anticipat

  ELSE oblimpoz_real_dif_deplata =
  null
95 oblimpoz_real_dif_restituit  4. Diferențe de  N(15)  0..1  Doar valori positive
  impozit în minus
  rezultate din  IF oblimpoz_real_anticipat - oblim-
  definitivarea  poz_real_total > 0 THEN oblim-
  impozitului anual

  datorat (rd.2 -  poz_real_dif_restituit = oblim-
  rd.1)  poz_real_anticipat - oblim-
  poz_real_total

  ELSE oblimpoz_real_dif_restituit =
  null
Subsectiunea 2. Obligații privind contribuția de asigurări sociale

  96 oblcas_real_difPlus  1.Diferența  N(15)  0..1  Doar valori positive
  stabilită în plus
  oblcas_real_difPlus = cas_dif_plus

  97 oblcas_real_str  2.CAS datorată  N(15)  0..1  Doar valori positive
  pentru venituri
  asimilate  oblcas_real_str = str_cas_datorat
  salariilor pentru
  activitatea
  desfășurată în
  străinătate

Subsectiunea 3. Obligații privind contribuția de asigurări sociale de sănătate

  98 oblcass_real_difPlus _ai  1. Diferența  N(15)  0..1  Doar valori positive
  stabilită în plus
  pentru veniturile  oblcass_real_difPlus _ai
  din activități
  independente
  = cass_dif_plus_ai

  99 oblcass_real_difMinus_ai  2. Diferența  N(15)  0..1  Doar valori positive
  stabilită în minus
  pentru veniturile  oblcass_real_difMinus_ai
  din activități
  independente
  = cas_dif_minus6_ai

  100 oblcass_real_difMinus_174  3. Diferența  N(15)  0..1  Doar valori positive
  stabilită în minus
  conform art.174  oblcass_real_difMinus_174 =

  alin. (7) din  cass_dif_minus8_ai
  Codul fiscal

  101 oblcass_real_difPlus _dpi  4. Diferența  N(15)  0..1  oblcass_real_difPlus _dpi =
  stabilită în plus  cass_dif_plus
  pentru venituri
  din drepturi de
  proprietate
  intelectuală,
  asocierea cu o
  persoană
  juridică,
  contribuabil
  potrivit titlului II
  sau titlului III din
  Codul fiscal,
  cedarea
  folosinţei
  bunurilor,
  activităţi
  agricole,
  silvicultură şi
  piscicultură,
  venituri din
  investiţii și/sau
  din alte surse
  102 oblcass_real_str  5. CASS  N(15)  0..1  Doar valori positive
  datorată pentru
  venituri asimilate  oblcass_real_str = str_cass_datorat
  salariilor pentru
  activitatea
  desfășurată în
  străinătate
Subsectiunea 4. Obligații fiscale de plată/de restituit

  103 impozit_venit_plus  1. Impozit pe  N(15)  0..1  Doar valori positive
  venit stabilit în
  plus (rd.3 de la  impozit_venit_plus = oblim-
  subsecțiunea I  poz_real_dif_deplata

104 impozit_venit_minus  2. Impozit pe  N(15)  0..1  Doar valori positive
  venit stabilit în
  minus (rd.4 de la  impozit_venit_minus = oblim-
  subsecțiunea I)  poz_real_dif_restituit
105 cas_plus  3. CAS stabilită  N(15)  0..1  Doar valori positive
  în plus (rd.1+rd
  2 de la
  subsecţiunea II)  cas_plus = oblcas_real_difPlus +
  oblcas_real_str
106 cass_plus  4. CASS  N(15)  0..1  Doar valori positive
  stabilită în plus
  (rd.1+rd.4+rd.5  cass_plus = oblcass_real_difPlus
  de la  _ai + oblcass_real_difPlus _dpi +
  subsecţiunea III)  oblcass_real_str

107 cass_minus  5. CASS  N(15)  0..1  Doar valori positive
  stabilită în minus
  (rd.2+rd.3 de la  cass_minus =
  subsecţiunea III)
  oblcass_real_difMinus_ai +
  oblcass_real_difMinus_174
108 dif_de_plata  6. Diferență de  N(15)  0..1  Doar valori positive
  plată (rd.1 + rd.3
  + rd.4) - (rd.2 +  dif_de_plata = impozit_venit_plus +
  rd. 5)
  cas_plus + cass_plus - im-
  pozit_venit_minus - cass_minus

  IF dif_de_plata EXISTS THEN
  de_restituit = null

109 dif_de_restituit  7. Diferență de  N(15)  0..1  Doar valori positive
  restituit (rd.2 +
  rd.5) - (rd.1 +  dif_de_restituit = im-
  rd.3 + rd.4)

  pozit_venit_minus + cass_minus -
  impozit_venit_plus + cas_plus -
  cass_plus

  IF dif_de_restituit EXISTS THEN
  dif_de_plata = null

Capitolul 1.
Sectiunea 8.
Bonificație pentru plata impozitului pe venitul anual și a contribuțiilor sociale
  a  1.Bonificație
  oblimpozit_real_bonif  privind impozitul N(15)  0..1
  pe venitul anual

  b  2.Bonificație
  privind con-
  oblcas_real_bonif  N(15)  0..1
  tribuția de asig-
  urări sociale

  c  3.Bonificație
  privind con-
  oblcass_real_bonif  tribuția de asig-  N(15)  0..1
  urări sociale de
  sănătate

  </oblig_realizat>

CAPITOLUL 2.
DATE PRIVIND CONTRIBUȚIA DE ASIGURĂRI SOCIALE DE SĂNĂTATE DATORATĂ DE CĂTRE PERSOANELE FIZICE CARE OPTEAZĂ
PENTRU PLATA CONTRIBUȚIEI PENTRU ANUL2025
  110 <oblig_estimat>  0..1

111 bifa_optiune  Declar că optez  N(1)  0..1  bifa_optiune = 1
  pentru plata
  CASS …
112 situatie_optiune  și mă încadrez  C(1)  0..1  situatie_optiune IN (A, B, C,D,E F)
  în una din
  următoarele  A. Încep în cursul anului fiscal să des-
  situații:  fășor activități independente, altele decât
  cele din contracte sportive încheiate po-
  trivit Legii nr.69/2000, cu modificările și
  completările ulterioare

  B. Desfășor activități independente și am
  înregistrat pierdere fiscală în anul fiscal
  anterior

  C. Desfășor activități independente și am
  înregistrat un venit net anual egal cu zero
  în anul fiscal anterior

  D. Realizez venituri din drepturi de pro-
  prietate intelectuală, asocierea cu o per-
  soană juridică, contribuabil potrivit titlului
  II sau titlului III din Codul fiscal, venituri
  din cedarea folosinţei bunurilor, activităţi
  agricole, silvicultură şi piscicultură, veni-
  turi din investiţii și/sau din alte surse,
  prevăzute la art.155 alin.(1) lit.c) - h) din
  Codul fiscal

  E. Sunt persoană fără venituri

  F. Realizez venituri de natura celor
  prevăzute la art.155 din Codul fiscal,
  pentru care nu se datorează CASS

  IF bifa_optiune = 1 THEN situ-

  atie_optiune <> null

  113 baza_optiune  1.Bază de calcul N(15)  0..1  Doar valori positive
  al CASS  baza_optiune = 24300

  IF bifa_optiune = 1 THEN ba-
  za_optiune <> null

  114 cass_optiune  2.CASS datorat  N(15)  0..1  Doar valori positive
  (rd.1 x 10%)  cass_optiune =
  math.round(baza_optiune * 10/ 100)
  = 2430
  rotunjjire la numar intreg
  bifa_optiune_coasigurat  Declar ca optez N(1)  0..1  bifa_optiune_coasigurat = 1
  pentru plata
  CASS pentru:
  totalCassDatorat  3. Total CASS N(15)  0..1  totalCassDatorat = cass_optiune +
  datorata (rd.1 +  totalCassDatoratCoasigurat
  rd.2)
  totalCassDatoratCoasigurat  2.Total CASS N(15)  0..1  totalCassDatoratCoasigurat =
  datorata pentru  SUM(cassDatoratCoasigurat)
  persoanele
  aflate in
  intretinere
  115 </oblig_estimat>

Capitolul 1.
Sectiunea 1.
Subsectiunea 1.
Date privind impozitul pe veniturile realizate din România, impuse în sistem real/pe baza cotelor forfetare de cheltuieli
  116 <cap11>  0..n

A.Date privind activitatea desfasurata

117 scutire  Bifa - Venit scu- N(1)  0..1  IF cap11 EXISTS, THEN
  tit conform con-
  venției de evi-  scutire <> null
  tare a dublei
  impuneri și a
  legislației Uniunii
  Europene  scutire = (0,1)

  0 - nu

  1 – da

  IF nerezident == 1 THEN scutire =
  (0,1)

  IF nerezident == 0 THEN scutire = 0

118 reg  Bifa - Opțiune  N(1)  0..1  IF cap11 EXISTS, THEN
  privind regulari-
  zarea în Româ-  reg <> null
  nia a impozitului
  pe venit*)

  reg = (0,1)

  0 - nu

  1 - da

119 categ_venit  1.Categoria de  N(4)  0..1  IF cap11 EXISTS, THEN
  venit
  reg <> null

  Valori in Nomenclator categ_venit

  IF categ_venit = (1012),

  THEN categ_venit are aparitie unica

120 det_ven_net  2.Determinarea  N(1)  0..1  det_ven_net = (1,2)
  venitului net
  1 - sistem real

  2 - cote forfetare de cheltuieli

  IF categ_venit IN (1012 , 1021, 1022
  ,1023, 1024), THEN det_ven_net
  MUST NOT EXISTS

  IF categ_venit IN (1016, 1004, 1006
  ,1009,1010,1011),THEN
  det_ven_net = 1

  IF categ_venit == (1015) THEN
  det_ven_net = 1 OR NOT EXISTS

  IF categ_venit == (1003) THEN
  det_ven_net IN (1, 2)

121 forma_org  3.Forma de or-  N(1)  0..1  forma_org = (1,2,3)
  ganizare
  1 - individual

  2 - asociere fara personalitaet juridi-
  ca

  3 - entitati supuse regimului trans-
  parentei fiscale

  IF categ_venit NOT IN (1004, 1006,
  1012, 1021, 1022, 1023, 1024)
  THEN forma_org MUST EXISTS

  ELSE forma_org MUST NOT EX-
  ISTS

  IF categ_venit IN (1003, 1009, 1010,
  1011), THEN forma_org <> 3

122 mod_forma_org  Modificarea mo- N(1)  0..1  mod_forma_org = (0,1)
  dalitatii/ formei
  de exercitare a  0 - NU
  activitatii
  1 – DA

  IF categ_venit== (1016) THEN
  mod_forma_org <> 0

  ELSE mod_forma_org = 0

123 caen  Obiectul princi-  C(4)  0..1  Nomenclator CAEN
  pal de activitate
  IF categ_venit == 1016, THEN
  caen <> null

124 descriere_sediu_bun  Sediul/ date de C(250)  0..1  IF categ_venit NOT IN (1003, 1012,
  identificare a  1021, 1022, 1023, 1024) THEN de-
  bunului pentru  scriere_sediu_bun <> null
  caer se cedeaza
  folosinta

125 nr_doc_autoriz  Nr. document  C(15)  0..1  IF categ_venit IN (1016 sau
  autorizare/ Con-  (categ_venit== (1003, 1009, 1010,
  tract de aso-  1011)&& forma_org == 2))), THEN
  ciere/ inchiriere  nr_doc_autoriz <> null

  IF nr_doc_autoriz <> null, THEN da-
  ta_doc_autoriz <> null

126 data_doc_autoriz  Data document D(10)  0..1  zz.ll.aaaa
  autorizare/ Con-
  tract de aso-  IF data_doc_autoriz <> null, THEN
  ciere/ inchiriere  nr_doc_autoriz <> null

127 data_incep  Data inceperii  D(10)  0..1  zz.ll.aaaa
  activitatii  data_incep < = data_sf
  anul din data_incep <= an_r - 1

128 data_sf  Data incetarii  D(10)  0..1  zz.ll.aaaa
  activitatii
  anul din data_sf <= an_r - 1

129 nr_zile_scutite  Numar zile de  N(3)  0..1  IF categ_venit NOT IN (1016,1003,
  scutire  1009, 1010, 1011),
  THEN nr_zile_scutite MUST NOT

  EXISTS
  IF an = an_r-1 IS REGULAR YEAR
  THEN nr_zile_scutite <= 365

  IF an = an_r -1 IS LEAP YEAR
  THEN nr_zile_scutite <= 366
B.Date privind impozitul anual datorat

  130 venit_brut  1.Venitul brut  N(15)  0..1  Doar valori pozitive

  131 chelt_deduc  2.Cheltuieli de-  N(15)  Doar valori pozitive
  ductibile, potrivit
  legii

  132  3.Venit net anu-  N(15)  0..1  Doar valori pozitive
  al(rd.1-rd.2)/
  Câştig net anual  IF (venit_brut <> null || chelt_deduc
  <> null)
  {
  IF (venit_brut - chelt_deduc > = 0),
  venit_net_anual  THEN venit_net_anual = venit_brut -
  chelt_deduc
  ELSE venit_net_anual = null
  }

  IF pierdere <> null,
  THEN venit_net_anual = null

  133  4.Pierdere fiscală N(15)  0..1  Doar valori pozitive
  anuală (rd.2.-rd.1)
  pierdere
  /Pierdere netă
  anuala

  134  5.Pierderi  N(15)  0..1  Doar valori pozitive
  fiscale/nete re-
  pierdere_precedenta
  portate din anii
  precedenți

  135 pierdere_compensata  6.Pierdere fiscală  N(15)  0..1  Doar valori pozitive
  compensată în
  anul de raportare
  136  7.Venit/câștig net  N(15)  0..1  Doar valori pozitive
  anual im-
  pozabil/Venit net
  venit_recalculat  anual recalcu-
  lat(rd.3- rd.6)
  /Câștig/ Venit im-
  pozabil
  137 venit_redus  8. Venit net anual  N(15)  0..1  Doar valori pozitive
  impozabil redus

  138  9.Impozit pe veni- N(15)  0..1  Doar valori pozitive
  tul/câștigul net
  impozit11  anual impozabil
  datorat (rd.7x10%
  sau rd.8x10%)

  139 </cap11>

Capitolul 1.
Sectiunea 1.
Subsectiunea 2.
Date privind impozitul pe veniturile din activități independente realizate din România, impuse pe bază de norme de venit în cazul contribuabililor
care au început activitatea în luna decembrie a anului 2024
  140 <cap12>  0..n

A.Date privind activitatea desfasurata

  141 norma_forma_org  1.Forma de or-  N(1)  0..1  norma_forma_org = (1,2)

  ganizare
  1 - individual

  2 - asociere fara personalitate juridi-
  cal

  IF cap12 EXISTS, THEN
  norma_forma_org <> null

142 norma_caen  2.Obiectul prin-  C(4)  0..1  Nomenclator CAEN
  cipal de activi-
  tate  IF cap12 EXISTS, THEN
  norma_ caen <> null

143 norma_descriere_sediu_bun  3.Sediul  C(250)  0..1  IF cap12 EXISTS, THEN

  norma_descriere_sediu_bun <> null

144 norma_nr_doc_autoriz  4.1.Nr. docu-  C(15)  0..1  IF cap12 EXISTS, THEN
  ment autorizare
  norma_nr_doc_autoriz <> null

  IF norma_nr_doc_autoriz <> null,
  YHEN norma_data_doc_autoriz <>
  null

145 norma_data_doc_autoriz  4.2.Data docu-  D(10)  0..1  zz.ll.aaaa
  ment autorizare
  IF cap12 EXISTS, THEN

  norma_data_doc_autoriz <> null

146 norma_data_incep  5.Data inceperii  D(10)  0..1  zz.ll.aaaa
  activitatii
  IF cap12 EXISTS, THEN

  norma_data_incep <> null

  norma_data_incep < = data_sf

  anul din norma_data_incep == 2024

  luna din norma_data_incep == 12

  147 norma_data_sf  6.Data incetarii  D(10)  0..1  zz.ll.aaaa
  activitatii
  norma_data_incep < = nor-
  ma_data_sf

  anul din norma_ data_sf == 2024

  luna din norma_data_sf == 12

  148 norma_data_susp  7.Data intre-  D(10)  0..1  zz.ll.aaaa
  ruperii tempo-
  rare a activitatii  norma_data_incep <nor-
  ma_data_susp <norma_data_sf

  anul din norma_data_susp == 2024

  luna din norma_ data_susp == 12

  149 norma_nr_zile_scutite  8.Numar zile de  N(3)  0..1  0 < norma_nr_zile_scutite <=31
  scutire

B.Date privind impozitul anual datorat

  150 real_norma_venit  1.Norma de ve-  N(15)  0..1  IF cap12 EXISTS, THEN
  nit
  real_norma_venit<> null

  Doar valori pozitive

  real_norma_venit>= 0

151 real_ajustare  2.Norma ajus-  N(15)  0..1  IF cap12 EXISTS, THEN
  tata potrivit
  Codului Fiscal  real_ajustare<> null

  Doar valori pozitive

  IF (categ_venit == 1006) ,

  THEN real_ajustare <= re-
  al_norma_venit

152 real_venit_net_anual  3.Venit net anu-  N(15)  0..1  IF cap12 EXISTS, THEN
  al, din care
  real_venit_net_anual<> null

  Doar valori pozitive
153 real_venit_impozit  3.1.Venit im-  N(15)  0..1  IF cap12 EXISTS, THEN
  pozabil
  real_venit_impozit<> null

  Doar valori pozitive

  real_venit_impozit < = re-
  al_venit_net_anual

  IF (nr_zile_scutite<> null),

  THEN real_venit_impozit = re-
  al_venit_net_anual (1 -
  nr_zile_scutite/ zileAn), unde zileAn
  = 31

  154 real_impozit  4.Impozit anual  N(15)  0..1  IF cap12 EXISTS, THEN
  (rd.3.1. x 10%)
  real_impozit<> null

  Doar valori pozitive
  real_impozit = math.round
  (real_venit_impozit * 10 / 100)
  rotunjire la numar intreg

  155 </cap12>

Capitolul 1
Sectiunea 2.
Subsectiunea 1.

Date privind impozitul pe veniturile realizate din străinătate
  156 <cap14>  0..n  IF bifa121 == 1

  THEN

  cap14 MUST EXISTS
A.Date privind activitatea desfasurata

  157  Tara in care s-a  C(2)  0..1  IF cap14 EXISTS,
  str_stat_realiz_v  realizat venitul
  THEN

  str_stat_realiz_v <> null

  Nomenclator tari ISO 3166-1 al-
  pha-2

158  Categoria de  N(4)  0..1  IFcap14 exista,
  venit
  THEN

  str_categ_venit<> null

  Nomenclator str_categ_venit

  str_categ_venit

  IF str_categ_venit = 2012,

  THEN

  CONCAT(str_categ_venit ,
  str_stat_realiz_v ) IS UNIQUE

  159  Metoda de evi-  N(1)  0..1  dubla_impunere IN (1,2, 4)
  tare a dublei
  impuneri  1 - metoda creditului fiscal

  dubla_impunere  2 - metoda scutirii

  4 - Venit scutit în baza unui acord
  internațional la care România este
  parte

  160

  zz.ll.aaaa

  Data începerii
  str_data_incep  activităţii  D(10)  0..1
  (zz/ll/aaaa)  str_data_incep < str_data_sf

  anul din str_data_incep < = an_r -1

  1661  zz.ll.aaaa

  Data încetării
  str_data_sf  activităţii  D(10)  0..1  str_data_sf > str_data_incep
  (zz/ll/aaaa)

  anul din str_data_sf > = an_r -1

B.Date privind impozitul anual datorat

162  Doar valori positive

  0..1  IF str_categ_venit<> (2012 || 2016)
  str_venit_brut  1. Venit brut  N(15)
  THEN

  str_venit_brut<> null

163  Doar valori positive

  2. Cheltuieli
  Daca str_categ_venit == (2012 ||
  str_chelt_deduc  deductibile/alte  N(15)  0..1
  2016), atunci str_chelt_deduc= null
  sume deducti-
  bile

  str_chelt_deduc >= 0

164  Doar valori positive

  IF cap14 EXISTS, TEHN
  3. Venit net  str_venit_net_anual<> null
  str_venit_net_anual  (rd.1-2)/ Castig  N(15)  0..1
  net anual  IF str_categ_venit<> (2012 || 2016),
  THEN IF (str_venit_brut -
  str_chelt_deduc> 0),

  THEN

  str_venit_net_anual = str_venit_brut -

  str_chelt_deduc,

  IF str_pierdere_anuala > 0 THEN
  str_venit_net_anual = null

165  Doar valori positive

  IF str_categ_venit == 2016, THEN
  str_pierdere_anuala = null

  IF (str_categ_venit == (2012, 2016) )
  {
  4. Pierdere fis-
  cală (rd.2-1)/  IF (str_categ_venit == 2012), THEN
  str_pierdere_anuala  N(15)  0..1
  Pierdere neta  str_pierdere_anuala <> null
  anuala  str_venit_net_anual = null;

  IF str_categ_venit == 2016, THEN
  str_pierdere_anuala = null

  }

  ELSE str_pierdere_anuala =
  str_chelt_deduc - str_venit_brut
  str_chelt_deduc - str_venit_brut> 0

  IF str_venit_net_anual > 0 THEN
  str_pierdere_anuala = null

166  5.Pierderi
  fiscale/nete re-  Doar valori positive
  str_pierdere_precedenta  N(15)  0..1
  portate din anii
  precedenți

167  Doar valori positive

  6. Pierdere fis-  IF str_pierdere_precedenta <> null
  str_pierdere_compensata
  cală compen-
  N(15)  0..1
  sată în anul de  THEN str_pierdere_compensata <>
  raportare  null

168  Doar valori positive

  7.Venit/câștig
  (str_venit_recalculat =
  net anual im-
  str_venit_recalculat  N(15)  0..1  str_venit_net_anual -
  pozabil (rd.3-
  str_pierdere_compensata)
  rd.6)
  (str_venit_net_anual -
  str_pierdere_compensata > 0)

169  8.Impozit pe  Doar valori positive
  str_impozit_datorat_Ro  venit datorat în  N(15)  0..1
  România

  IF dubla_impunere == 2, THEN

  str_impozit_datorat_Ro = 0

170  9.Impozit pe  Doar valori positive
  str_impozit_platit  venit plătit în  N(15)  0..1
  străinătate

171 str_credit_fiscal  10.Credit fiscal
  N(15)  0..1  Doar valori positive
  recunoscut

172  Doar valori positive

  (str_dif_impozit_datorat =
  11.Diferență de  str_impozit_datorat_Ro -
  str_dif_impozit_datorat  impozit de plată  N(15)  str_credit_fiscal)
  (rd.8-rd.10)  (str_impozit_datorat_Ro -
  str_credit_fiscal> 0)

173 </cap14>

  <coasigurat>  SECȚIUNEA 2:  0..3
  Date privind
  CASS datorată
  de către
  persoane fizice
  pentru
  persoanele
  aflate în
  întreținere
  potrivit art.

  180^1 din Codul
  Fiscal
  tipCoasigurat  Optiune Sot/  N(1)  1..1  tipCoAsigurat IN (1,2)
  Sotie/ Parinte  1 = sot/ sotie, o singura aparitie
  2 = parinte, max 2 aparitii
  numeCoasigurat  Prenume si  C(250)  1..1  Prenume-Nume
  Nume
  cnpCoasigurat  Cod de  N(13)  1..1  Validare CNP, strict 13 caratere
  identificare  aparitie unica in formular
  fiscala
  bazaCassCoasigurat  1.Baza de calcul N(15)  1..1  bazaCassCoasigurat = 6 *salMin
  al CASS  = 24300
  salMin = 4050
  cassDatoratCoasigurat  2. CASS datorat N(15)  1..1  cassDatoratCoasigurat =
  (rd.1 * 10%)  bazaCassCoasigurat * 10/ 100 =
  2430
  </coasigurat>

  174 </d212>

Nomenclatoare :

  Nomenclator categ_venit (cap11, cap12)

  Semnificatie  Valoare

  1. Activitati independente  1016

  2.Drepturi de proprietate intelectuala  1003

  3.Cedarea folosinţei bunurilor (altele decât cele de la pct .4.  1015

  4.Cedarea folosinţei bunurilor calificată în categoria venituri din activităţi inde-  1004
  pendente

  5.Cedarea folosinţei bunurilor, în scop turistic  1006

  6.Activităţi agricole  1009

  7.Silvicultură  1010

  8.Piscicultură  1011

  9.Transferul titlurilor de valoare și orice alte operațiuni cu instrumente financiare,  1012
  inclusiv instrumente financiare derivate, precum și transferul aurului financiar

  Alte surse, venituri prevăzute la art.114 alin.(2) lit.k^1) din Codul fiscal  1021

  Alte surse, venituri prevăzute la art.114 alin.(2) lit.l) din Codul fiscal  1022

  Alte surse, venituri prevăzute la art.114 alin.(2) lit.m) din Codul fiscal  1023

  Alte surse, alte venituri decât cele prevăzute la pct.1.6.1., pct.1.6.2 și pct.1.6.3  1024

Nomenclator str_categ_venit (cap14)
Semnificatie  Valoare

1.Activitati independente  2027

2.Drepturi de proprietate intelectuală  2003

3.Cedarea folosinţei bunurilor  2004

4.Activităţi agricole  2009

5.Silvicultură  2010

6.Piscicultură  2011

7.Transferul titlurilor de valoare si orice alte operatiuni cu instr. financiare, incl. in-  2012
str. fin. derivate, precum si din transf. aurului financiar

8.Remuneratii/ indemnizatii ale membrilor consiliului de adminis-  2015
tratie/administratori/ cenzori si alte venituri similare
9.Salarii plătite din România pentru activitatea desfăşurată în străinătate  2016

10.Dobânzi  2017

11.Pensii  2020

12.Premii  2025

13.Dividende  2018

14.Jocuri de noroc  2013

15.1. Transferul proprietăţilor imobiliare din patrimoniul personal deținute o perioadă  2029
de până la 3 ani, inclusiv

15.2. Transferul proprietăţilor imobiliare din patrimoniul personal deținute o perio-  2030
adă mai mare de 3 ani

16.Transferul proprietăţilor imobiliare din patrimoniul personal cu titlu de moştenire  2024

17. Lichidarea unei persoane juridice  2028

18.Alte venituri  2014

Nomenclator listaJUDET:

1 ALBA
2 ARAD
3 ARGES
4 BACAU
5 BIHOR
6 BISTRITA-NASAUD
7 BOTOSANI
8 BRASOV
9 BRAILA
10 BUZAU
11 CARAS-SEVERIN
51 CALARASI
12 CLUJ
13 CONSTANTA
14 COVASNA
15 DAMBOVITA
16 DOLJ
17 GALATI
52 GIURGIU
18 GORJ
19 HARGHITA
20 HUNEDOARA
21 IALOMITA
22 IASI
23 ILFOV
24 MARAMURES
25 MEHEDINTI
26 MURES
27 NEAMT
28 OLT
29 PRAHOVA
30 SATU MARE
31 SALAJ
32 SIBIU

33 SUCEAVA
34 TELEORMAN
35 TIMIS
36 TULCEA
37 VASLUI
30 VALCEA
39 VRANCEA
40 MUN. BUCURESTI

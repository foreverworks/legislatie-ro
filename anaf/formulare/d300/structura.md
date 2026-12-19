---
kind: "structura"
title: "D300: structura fișierului XML și validările (Decont de taxă pe valoarea adăugată)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/300.html"
version: "300 - Decont de taxă pe valoarea adăugată conform OPANAF nr. 174/2026, utilizat începând cu declararea obligaţiilor fiscale aferente lunii ianuarie 2026 - publicat în data 11.02.2026 soft A soft J* Anexa validări Schema XSD"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D300_v12.0.0_10022026.pdf"
file: "anaf/files/structura_D300_v12.0.0_10022026.pdf"
file_sha256: "fedbf3b11b3e06e72a5f4be8be3c5b0fafd267a87d71de3261b0fd8af2a89b3e"
last_modified: "2026-02-11"
observed_at: "2026-12-19"
---

# D300: structura fișierului XML și validările (Decont de taxă pe valoarea adăugată)

  Structura fişier XML pentru declaratia 300
  Pentru an >= 2025 august
  UniversalCode= D300_A10.0.0 (din 01.08.2025)

  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="mfp:anaf:dgti:d300:declaratie:v12 D300.xsd"
  xmlns="mfp:anaf:dgti:d300:declaratie:v12"

 Data  Nr. crt.  Nr.rd.  Elemente/ atribute  Denumire câmp  Tip şi lungime câmp  Câm  Câmp
modificăr  decon  p  calcul
  ii  t  oblig  at  Formule şi restricţii  Erori
  atori
  u
  1.  <declaratie300>
  2.  1>=luna <=12

  IF an = 2024
05.2024  luna  Perioada de raportare - Luna  N(2)  DA  ERR - luna raportare
  THEN 5 ≥= luna ≤ 12

  3.  an >= 2016
  an >= 2017
01.01.16
  an >= 2019
10.01.17
  an >= 2023
06.2023  an  Perioada de raportare - An  N(4)  DA  ERR - an raportare
  an >= 2024
05.2024
  an >= 2025
01.08.25

  3.a  Decont consolidat de TVA,
  depus  de  reprezentantul
  depusReprezentant =
  grupului fiscal unic, constituit
  (0,1)
  potrivit art.269 alin.(9) din
10.03.21  depusReprezentant  N(1)  DA  0 = nu s-a bifat  ERR – valoare eronata
  Legea  nr.227/2015  privind
  optiunea
  Codul fiscal, cu modificările și
  1 – s-a bifat optiunea
  completările ulterioare

  4.  bifa_interne = (0,1)
  Se bifeaza daca se aplica  bifa_interne = 0 daca
12.12.11  bifa_interne  metoda simplificata pentru  N(1)  DA  NU se aplica metoda
  operatiuni interne  simplificata pentru
  operatiuni interne

  bifa_interne = 1 daca
  se aplica metoda
  simplificata pentru
  operatiuni interne

  5.  temei=0 nu s-a bifat
  temeiul

  Temeiul legal pentru depunerea  temei = 2 cf art. 105
  decontului de taxă pe valoarea  alin. (6) lit. b) din
01.01.16  temei  N(1)  DA  Legea nr. 207/2015  ERR – valoare eronata
  adăugată  după  anularea
  rezervei verificării ulterioare:  privind Codul de
  procedură fiscală, cu
  modificările şi
  completările
  ulterioare
  5.a  Codul  de  identificaer  al  ERR- cuiSuccesor
  cuiSuccesor  N(10)  Valiadre cui
  succesorului  invalid
  6.  ERR - nume declarant
  nume_declar  Nume declarant  C(75)  DA
  necompletat
  7.  ERR - prenume
  prenume_declar  Prenume declarant  C(75)  DA
  declarant necompletat
  8.  ERR – functie declarant
  functie_declar  Functie declarant  C(50)  DA
  necompletată
  9.  Cod de înregistrare în scopuri  ERR - cui invalid sau
  cui  N(10)  DA  Verificare cui
  de tva  inexistent
  10.  Denumire sau Nume şi  ERR - denumire
  den  C(200)  DA
  Prenume  necompletată
  11.  ERR – adresă
  adresa  Adresă domiciliu fiscal  C(1000)  DA
  necompletată
  12.  telefon  Telefon domiciliu fiscal  C(15)
  13.  fax  Fax domiciliu fiscal  C(15)
  14.  mail  E-mail domiciliu fiscal  C(200)
  15.  ERR – banca
  necompletată
  banca  Banca  C(50)  DA
  ERR – banca contine
  caracterele , #

  16.  ERR – cont necompletat
  ERR – contul contine
  cont  Contul  C(50)  DA  caracterele , #

  17.  caen in lista de valori  ERR – cod caen
  rev2 si rev3 se  necompletat
01.08.25  caen  Cod CAEN  C(4)  DA
  accepta si valori din
  rev2
  18.  tip_decont in  ERR –
  (L,T,S,A)  tip_decont=T si luna #
  (02,03,05,06,08,09,11,12
  ) tip_decont = S si luna
  Atentie pentru  # (06,12)
  platitorii de TVA  tip_decont = A si luna
  TRIMESTRIAL si  #12
  achizitii
  intracomunitare!
  Daca in lunile
  02,05,08 sau 11 se
  opereaza achizitii
  intracomunitare,
  pentru aceste luni se
  va incarca decont
  TRIMESTRIAL, cu
  Tip decont lunar/ trimestrial/  valoarea cumulata
  tip_decont  C(1)  DA
  semestrial/ anual  din lunile 01+02,
  04+05, 07+08,
  respectiv 10+11
  Decontul urmator va
  trebui sa fie LUNAR
  (pentru lunile
  03,06,09,12).

  Daca tip_decont = L
  ,
  atunci luna_r in
  (01,02,03,04,05,06,0
  7,08,09,10,
  11,12)
  Daca tip_decont = T
  ,
  atunci luna_r in

  (02,03,05,06,08,09,1
  1,12)
  Daca tip_decont =
  S , atunci luna_r in
  (06,12)
  Daca tip_decont =
  A , atunci luna_r =12

  19.  pro_rata  Pro-rata  N(7.2)  DA  pro_rata in [0,100]
  20.  bifa_cereale = (N,D)
  Aţi efectuat livrari de cereale şi  bifa_cereale = N
  plante tehnice pentru care se  daca NU s-au
  aplică taxarea inversă în  efectuat livrari
12.12.11
  bifa_cereale  conformitate cu prevederile  C(1)  DA
01.01.16
  art.160 din Codul fiscal, a căror  bifa_cereale = D
  exigibilitate intervine în perioada  daca s-au efectuat
  de raportare ?  livrari

  21.  Aţi efectuat livrari de telefoane
  bifa_mob = (N,D)
  mobile pentru care se aplică
  bifa_mob = N daca
  taxarea inversă în
  NU s-au efectuat
01.01.16  bifa_mob  conformitate cu prevederile  C(1)  DA
  livrari
  art.331 din Codul fiscal, a căror
  bifa_mob = D daca s-
  exigibilitate intervine în perioada
  au efectuat livrari
  de raportare ?
  22.  Aţi efectuat livrari de dispozitive
  cu circuite integrate inainte de  bifa_disp = (N,D)
  integrarea lor in produse  bifa_disp = N daca
  destinate utilizatorului final  NU s-au efectuat
  pentru care se aplică taxarea  livrari
01.01.16  bifa_disp  C(1)  DA
  inversă în
  conformitate cu prevederile  bifa_disp = D daca s-
  art.331 din Codul fiscal, a căror  au efectuat livrari
  exigibilitate intervine în perioada
  de raportare ?
  23.  Aţi efectuat livrari de console
  de jocuri, tablete PC si laptopuri  bifa_cons = (N,D)
  pentru care se aplică taxarea  bifa_cons = N daca
  inversă în  NU s-au efectuat
01.01.16  bifa_cons  C(1)  DA
  conformitate cu prevederile  livrari
  art.331 din Codul fiscal, a căror
  exigibilitate intervine în perioada  bifa_cons = D daca
  de raportare ?  s-au efectuat livrari

  24.  ERR -
  solicit_ramb in ( D,
  rd. ‘42 46.Soldul sumei
  N)
  negative de TVA la
12.12.11  solicit_ramb  Solicitare rambursare TVA  C(1)  DA  solicit_ramb = N daca
  sfarsitul perioadei de
  R40_2 R42_2 < 5000
  raportare’ < 5000 si
  solicit_ramb=D
  25.  Ex.nr.evid.a platii :
  10301010111250211
  000020

  Verificare
  componenta si suma
  de control :
  Poz.1-2 :10
  Poz.3-5 :
  301,302,303,304
  ERR – ‘Nr.de evidenta a
  corelat cu tip_decont
  nr_evid  Nr.de evidenta a platii  C(23)  DA  DA  platii’ este eronat
  = L/T/S/A
  Poz.6-7 :01
  Poz.8-11 : LLAA
  (sf.per.de raportare)
  Poz.12-17 : ZZLLAA
  (scadenta platii)
  Poz.18-21 : 0000
  Poz.22-23 : suma de
  control = suma
  primelor 21 pozitii (se
  iau ultimele 2 cifre)
  26.  totalPlata_A=
  suma(camp 27 la
12.12.11  124)  ERR – suma de control
  totalPlata_A  Suma de control  N(18)  DA  DA
05.2024  ATENTIE au fost  eronata
  eliminate campurile
  62 (14.1 ) si 63 (14.2)
  27.  1  Rd.1 col.1
  Livrări intracomunitare de
  R1_1  bunuri, scutite conform art. 294  N(15)
  alin.(2) lit.a) şi d) din Codul
  fiscal
  28.  2  R2_1  Rd.2 col.1
  N(15)
  Regularizări livrări

  intracomunitare scutite conform
  art. 294 alin.(2) lit.a) şi d) din
  Codul fiscal
29.  3  R3_1  Rd.3 col.1
  Livrări de bunuri sau prestări de
  servicii pentru care locul
  livrării/locul prestării este în
  afara României (în UE sau în
  N(15)
  afara UE), precum şi livrări
  intracomunitare de bunuri,
  scutite conform art. 294 alin.(2)
  lit.b) şi c) din Codul fiscal, din
  care:
30.  3.1  R3_1_1  Rd.3.1 col.1
  Prestări de servicii
  intracomunitare care nu
  N(15)
  beneficiază de scutire in statul
  membru in care taxa este
  datorată
31.  4  R4_1  Rd.4 col.1
  Regularizări privind prestări de
  servicii intracomunitare care nu
  N(15)
  beneficiază de scutire in statul
  membru in care taxa este
  datorată
32.  5  R5_1  Rd.5 col.1
  Achizitii intracomunitare de
  bunuri pentru care cumpărătorul  N(15)
  este obligat la plata TVA (taxare
  inversă), din care:
33.  R5_2  Rd.5 col.2
  Achizitii intracomunitare de
  bunuri pentru care cumpărătorul  N(15)
  este obligat la plata TVA (taxare
  inversă), din care:
34.  5.1  R5_1_1  Rd.5.1 col.1
  Achiziţii intracomunitare pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă),
  N(15)
  iar furnizorul este înregistrat în
  scopuri de TVA în statul
  membru din care a avut loc
  livrarea intracomunitară

35.  R5_1_2  Rd.5.1 col.2
  Achiziţii intracomunitare pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă),
  N(15)
  iar furnizorul este înregistrat în
  scopuri de TVA în statul
  membru din care a avut loc
  livrarea intracomunitară
36.  6  R6_1  Rd.6 col.1
  Regularizări privind achiziţiile
  intracomunitare de bunuri
  N(15)
  pentru care cumpărătorul este
  obligat la plata TVA(taxare
  inversă)
37.  R6_2  Rd.6 col.2
  Regularizări privind achiziţiile
  intracomunitare de bunuri
  N(15)
  pentru care cumpărătorul este
  obligat la plata TVA(taxare
  inversă)
38.  7  R7_1  Rd.7 col.1
  Achizitii de bunuri, altele decat
  cele de la rd.5 şi 6 si achizitii de
  servicii pentru care beneficiarul  N(15)
  din Romania este obligat la
  plata TVA (taxare inversa) din
  care:
39.  R7_2  Rd.7 col.2
  Achizitii de bunuri, altele decat
  cele de la rd.5 şi 6 si achizitii de
  servicii pentru care beneficiarul  N(15)
  din Romania este obligat la
  plata TVA (taxare inversa) din
  care:
40.  7.1  R7_1_1  Rd.7.1 col.1
  Achiziţii de servicii
  intracomunitare pentru care  N(15)
  beneficiarul este obligat la plata
  TVA (taxare inversa)
41.  R7_1_2  Rd.7.1 col.2
  Achiziţii de servicii
  N(15)
  intracomunitare pentru care
  beneficiarul este obligat la plata

  TVA (taxare inversa)
12.12.11  42.  7.1.1  R7_1_1_1  Rd.7.1.1 col.1  N(15)
12.12.11  43.  R7_1_1_2  Rd.7.1.1 col.2  N(15)
  44.  8  R8_1  Rd.8 col.1
  Regularizări privind achiziţii de
  servicii intracomunitare pentru  N(15)
  care beneficiarul este obligat la
  plata TVA (taxare inversa)
  45.  R8_2  Rd.8 col.2
  Regularizări privind achiziţii de
  servicii intracomunitare pentru  N(15)
  care beneficiarul este obligat la
  plata TVA (taxare inversa)
  46.  9  R9_1  Rd.9.1 col.1
01.08.25
  9.1  Livrări de bunuri şi prestări de  N(15)
01.01.26
  R69_1  servicii taxabile cu cota 19%
12.12.11  47.  R9_2  Rd.9.1 col.2
  Round(18% *
01.01.16  Livrări de bunuri şi prestări de  ATT : TVA(9.1) nu se
  R9_1,0)<=
10.01.17  R69_2  servicii taxabile cu cota 19%  N(15)  incadreaza in 20 19%+-
  R9_2 <=
01.08.25  marja 1%
  Round(20%* R9_1,0)
01.01.26
  47.a  9  R9_1  Rd.9 col.1
01.08.25  Livrări de bunuri şi prestări de  N(15)
  servicii taxabile cu cota 21%
  47.b  R9_2  Rd.9 col.2  Round(20% *
  ATT : TVA(9.) nu se
  R9_1,0)<=
01.08.25  N(15)  incadreaza in 21%+-
  R9_2 <=
  marja 1%
  Round(22%* R9_1,0)
  48.  10  R10_1  Rd.10.1 col.1
  10.1  Livrări de bunuri şi prestări de
01.08.25  R70_1  servicii, taxabile cu cota 9%,  N(15)
01.01.26
  cu excepția operațiunilor care
  se declară la rd. 11.
  49.  R10_2  Rd.10.1 col.2  Round(8% *
12.12.11  R10_1,0)<=  ATT : TVA(10.1) nu se
01.08.25  R70_2  N(15)  R10_2 <=  incadreaza in 9%+-marja
01.01.26  Round(10% *  1%
  R10_1,0)
  49.a  10  R10_1  Rd.10 col.1
01.08.25  Livrări de bunuri şi prestări de  N(15)
  servicii taxabile cu cota 11%
01.08.25  49.b  R10_2  Rd.10 col.2  N(15)  Round(10% *  ATT : TVA(10) nu se

  R69_1,0)<=  incadreaza in 11%+-
  R79_2 <=  marja 1%
  Round(21%* R9_1,0)
  50.  11  R11_1  Rd.11.1 col.1
01.08.25
  11.1  R71_1  Livrări de bunuri şi prestări de  N(15)
01.01.26
  servicii taxabile cu cota 5%
  51.  R11_2  Rd.11.1 col.2  Round(4% *
12.12.11  R71_2  Livrări de bunuri şi prestări de  R11_1,0) <=  ATT : TVA(11.1) nu se
01.08.25  servicii taxabile cu cota 5%  N(15)  R11_2 <=  incadreaza in 5%+-marja
01.01.26  Round(6% *  1%
  R11_1,0)
  51.a  11  R11_1  Rd.11 col.1
  Livrări de bunuri taxabile cu
01.08.25  N(15)
  cota 9% conform art. III din
  Legea nr. 141/2025
  51.b  R11_2  Rd.11 col.2  Round(8% *
  R11_1,0)<=  ATT : TVA(11) nu se
01.08.25  N(15)  R11_2 <=  incadreaza in 9%+-marja
  Round(10% *  1%
  R11_1,0)
  52.  12  R12_1  Rd.12 col.1
  Achiziţii de bunuri şi servicii  ERR : Baza(12) trebuie
  supuse măsurilor de simplificare  R12_1>= R12_1_1 +  să fie mai mare sau egal
01.01.16  N(15)
  pentru care beneficiarul este  R12_2_1 + R12_3_1  cu Baza(12.1) +
  obligat la plata TVA (taxare  Baza(12.2) + Baza(12.3)
  inversă) , din care:
  53.  R12_2  Rd.12 col.2  ERR : TVA(12) trebuie
  R12_2>= R12_1_2 +  să fie mai mare sau egal
01.01.16  N(15)
  R12_2_2 + R12_3_2  cu TVA(12.1) +
  TVA(12.2) + TVA(12.3)
  54.  12.1  R12_1_1  Rd.12.1 col.1
01.01.16
  Achizitii de bunuri si servicii,  N(15)
01.08.25
  taxabile cu cota 19 21%
  55.  R12_1_2  Rd.12.1 col.2  Round(20% *
01.01.16  R12_1_1,0)<=  ATT : TVA(12.1) nu se
10.01.17  N(15)  R12_1_2<=  incadreaza in 21%+-
01.08.25  Round(22%*  marja 1%
  R12_1_1,0)
  56.  12.2  R12_2_1  Rd.12.2 col.1
01.01.16
  Achizitii de bunuri, taxabile cu  N(15)
01.08.25
  cota 9 11%
01.01.16  57.  R12_2_2  Rd.12.2 col.2  N(15)  Round(10% *  ATT : TVA(12.2) nu se

01.08.25  R12_2_1,0)<=  incadreaza in 11%+-
  R12_2_2 <=  marja 1%
  Round(12% *
  R12_2_1,0)
  58.  12.3  R12_3_1  Rd.12.3 col.1
01.08.25
  Achiziţii de bunuri şi servicii,  N(15)
01.01.26
  taxabile cu cota 19%
  59.  R12_3_2  Rd.12.3 col.2  Round(18% *
  R12_3_1 ,0) <=  ATT : TVA(12.3) nu se
01.08.25
  N(15)  R12_3_2 <=  incadreaza in 19%+-
01.01.26
  Round(20% *  marja 1%
  R12_3_1,0)
  59.a  12.4  R72_1  Rd.12.4 col.1
01.08.25
  Achiziţii de bunuri şi servicii,  N(15)
01.01.26
  taxabile cu cota 9%
  59.b  R72_2  Rd.12.4 col.2  Round(8% * R72_1
  ,0) <=  ATT : TVA(12.4) nu se
01.08.25
  N(15)  R72_2 <=  incadreaza in 9%+-marja
01.01.26
  Round(10% *  1%
  R72_1,0)
  59.c  12.5  R73_1  Rd.12.5 col.1
01.08.25  Achiziţii de bunuri, taxabile cu  N(15)
01.01.26  cota 5%
  59.d  R73_2  Rd.12.5 col.2  Round(4% * R73_1
  ,0) <=  ATT : TVA(12.5) nu se
01.08.25
  N(15)  R73_2 <=  incadreaza in 5%+-marja
01.01.26
  Round(6% *  1%
  R73_1,0)
12.12.11  60.  13  R13_1  Rd.13 col.1
  Livrări de bunuri şi prestări de
  N(15)
  servicii supuse măsurilor de
  simplificare (taxare inversă)
  61.  14  R14_1  Rd.14 col.1
  Livrări de bunuri şi prestări de
06.2023  servicii scutite fără drept de  N(15)
  deducere altele decat cele de la
  rd.1-3 , din care:
  62.  14.1  R67_1  Livrări de bunuri şi prestări de
  servicii scutite cu drept de
05.2024  N(15)
  deducere, prevăzute la art. 294
  alin. (5) lit. a) și b) din Codul

  fiscal
  63.  14.2  R68_1  Livrări de bunuri scutite cu
  drept de deducere, prevăzute la
05.2024  N(15)
  art. 294 alin. (5) lit. c) și d) din
  Codul fiscal
  64.  15  R15_1  Rd.15 col.1
  Livrări de bunuri şi prestări de
  N(15)
  servicii scutite fără drept de
  deducere
  65.  16  R16_1  Rd.16 col.1
  N(15)
  Regularizări taxă colectată
  66.  R16_2  Rd.16 col.2
  N(15)
  Regularizări taxă colectată
  64.a  17  R64_1  Rd.17 col.1
  Prestări de servicii
  intracomunitare conform art.278
  alin.(8) din Codul fiscal pentru
  care locul prestării este în
  România
  Vânzări intracomunitare de
  bunuri la distanță și prestări de
01.08.25  servicii de telecomunicaţii, de  N(15)
  radiodifuziune şi televiziune,
  precum și servicii furnizate pe
  cale electronică către persoane
  neimpozabile dintr-un alt stat
  membru,  pentru care locul
  livrării/prestării  este  în
  România, conform art. 2781
  alin. (1) din Codul fiscal
  64.b  R64_2  Rd.17 col.2
  N(15)
  64.c  18  R65_1  Rd.18 col.1
  Regularizări privind prestări de
  servicii intracomunitare conform
  art.278 alin.(8) din Codul fiscal
01.08.25  pentru care locul prestării este  N(15)
  în România
  Regularizări privind vânzările
  intracomunitare de bunuri la
  distanță și prestările de servicii

  de  telecomunicaţii,  de
  radiodifuziune şi televiziune,
  precum și servicii furnizate pe
  cale electronică către persoane
  neimpozabile dintr-un alt stat
  membru, conform art. 2781 alin.
  (1) din Codul fiscal
  64.d  R65_2  Rd.18 col.2
  N(15)
  67.  17  R17_1  Rd.17 col.1
  19  Rd.19col.1  R17_1 = R1_1+
  TOTAL TAXĂ COLECTATĂ  R2_1+ R3_1+ R4_1+
  (sumă de la rd.1 până la rd.18,  R5_1+ R6_1+ R7_1+
12.12.11  cu excepţia celor de la rd.3.1,  R8_1+ R9_1+
  7.1 , 9.1, 14.1, 14.2 , 14.3)  R10_1+ R11_1+
06.2023  N(15)  DA  ERR : calcul VAL(1719)
  R12_1+ R14_1+
01.08.25
  R15_1+ R16_1+
  ( sumă de la rd.1 până la  R13_1 + R64_1 +
  rd.18, cu excepţia celor de la  R65_1+ R69_1 +
  rd. 3.1, 5.1, 7.1, 12.1, 12.2,  R70_1 + R71_1
  12.3, 12.4, 12.5)
  68.  R17_2  Rd.17 col.2
  Rd.19 col.1
  TOTAL TAXĂ COLECTATĂ  R17_2 =R5_2+
  (sumă de la rd.1 până la rd.18,  R6_2+ R7_2+ R8_2+
12.12.11  cu excepţia celor de la rd.3.1,  R9_2+ R10_2+
06.2023  7.1 , 9.1, 14.1, 14.2 , 14.3)  N(15)  DA  R11_2+ R12_2 +  ERR : calcul TVA(1719)
01.08.25  R16_2 + R64_2 +
  ( sumă de la rd.1 până la  R65_2+ R69_2 +
  rd.18, cu excepţia celor de la  R70_1 + R71_2
  rd. 3.1, 5.1, 7.1, 12.1, 12.2,
  12.3, 12.4, 12.5)
16.11.12  69.  17.1  R17_1_1  Rd.17.1 col.1  N(15)
16.11.12  70.  R17_1_2  Rd.17.1 col.2  N(15)
  71.  18  R18_1  Rd.18 col.1
  20  Rd.20 col.1
  Achiziţii intracomunitare de
  N(15)
  bunuri pentru care cumpărătorul
  este obligat la plata TVA (taxare
  inversă), din care:
  72.  R18_2  Rd.18 col.2
  N(15)
  Rd.20 col.2

  Achiziţii intracomunitare de
  bunuri pentru care cumpărătorul
  este obligat la plata TVA (taxare
  inversă), din care:
73.  18.1  R18_1_1  Rd.18.1 col.1
  20.1  Rd.20.1 col.1
  Achiziţii intracomunitare pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă),  N(15)
  iar furnizorul este înregistrat în
  scopuri de TVA în statul
  membru din care a avut loc
  livrarea
74.  R18_1_2  Rd.18.1 col.2
  Rd.20.1 col.2
  Achiziţii intracomunitare pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă),  N(15)
  iar furnizorul este înregistrat în
  scopuri de TVA în statul
  membru din care a avut loc
  livrarea
75.  19  R19_1  Rd.19 col.1
  21  Rd.21 col.1
  Regularizări privind achiziţiile
  N(15)
  intracomunitare bunuri pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă)
76.  R19_2  Rd.19 col.2
  Rd.21col.2
  Regularizări privind achiziţiile
  N(15)
  intracomunitare bunuri pentru
  care cumpărătorul este obligat
  la plata TVA (taxare inversă)
77.  20  R20_1  Rd.20 col.1
  22  Rd.22 col.1
  Achizitii de bunuri, altele decat
  cele de la rd.20 şi 21 si achizitii
  N(15)
  de servicii pentru care
  beneficiarul din Romania este
  obligat la plata TVA (taxare
  inversa) din care:
78.  R20_2  Rd.20 col.2  N(15)

  Rd.22 col.2
  Achizitii de bunuri, altele decat
  cele de la rd.20 şi 21 si achizitii
  de servicii pentru care
  beneficiarul din Romania este
  obligat la plata TVA (taxare
  inversa) din care:
  79.  20.1  R20_1_1  Rd.20.1 col.1
  22.1  Rd.22.1 col.1
  Achiziţii de servicii
  N(15)
  intracomunitare pentru care
  beneficiarul este obligat la plata
  TVA (taxare inversa)
  80.  R20_1_2  Rd.20.1 col.2
  Rd.22.1 col.2
  Achiziţii de servicii
  N(15)
  intracomunitare pentru care
  beneficiarul este obligat la plata
  TVA (taxare inversa)
12.12.11  81.  20.1.1  R19_1_1_1  Rd.20.1.1 col.1  N(15)
12.12.11  82.  R19_1_1_2  Rd.20.1.1 col.2  N(15)
  83.  21  R21_1  Rd.21 col.1
  23  Rd.23 col1
  Regularizări privind achiziţii de
  N(15)
  servicii intracomunitare pentru
  care beneficiarul este obligat la
  plata TVA (taxare inversa)
  84.  R21_2  Rd.21 col.2
  Rd.23 col.2  N(15)

  85.  22  R22_1  Rd.22 col.1
  24  Rd.24 col.1
  Achiziţii de bunuri şi servicii
01.08.25  taxabile cu cota de 19 21%,  N(15)
  altele decât cele de la rd.27

  86.  R22_2  Rd.22 col.2  Round(20% *
12.12.11  Rd.24 col.2  R22_1,0) <= R22_2  ATT : TVA(2224) nu se
01.01.16  N(15)  <=  incadreaza in 20 21%+-
10.01.17  Round(22% *  marja 1%
  R22_1,0)

  86.a  24.1  R74_1  Rd.24.1 col.1
  Achiziţii de bunuri şi servicii
  taxabile cu cota de 19%, altele
01.08.25
  decât cele de la rd.27  N(15)
01.01.26

  86.b  R74_2  Rd.24.1 col.2  Round(18% *
  R74_1,0) <=  ATT : TVA(24.1) nu se
01.08.25
  N(15)  R74_2 <=  incadreaza in 19%+-
01.01.26
  Round(20% *  marja 1%
  R74_1,0)
  87.  23  R23_1  Rd.23 col.1
  25  Rd.25 col.1
01.08.25  N(15)
  Achiziţii de bunuri şi servicii
  taxabile cu cota de 11%
01.08.25  87.a  25.1  R75_1  Achiziţii de bunuri, taxabile cu
  N(15)
01.01.26  cota 9%
  87.b  R75_2  Round(8% *
  R75_1,0) <=  ATT : TVA(25.1) nu se
01.08.25
  N(15)  R75_2 <=  incadreaza in 9%+-marja
01.01.26
  Round(10% *  1%
  R75_1,0)
  88.  R23_2  Rd.23 col.2  Round(10% *
  Rd.25 col.2  R23_1,0) <=  ATT : TVA(25) nu se
12.12.11
  N(15)  R23_2 <=  incadreaza in 11%+-
01.08.25
  Round(12% *  marja 1%
  R23_1,0)
  89.  24  R24_1  Rd.24 col.1
  26  Rd.26 col.1
01.01.26  Achiziţii de bunuri și servicii,  N(15)
  taxabile cu cota de 5%

  90.  R24_2  Rd.24 col.2  Round(4% *
  Rd.26 col.2  R24_1,0) <=  ATT : TVA(2426) nu se
12.12.11
  N(15)  R24_2 <=  incadreaza in 5%+-marja
01.01.26
  Round(6% *  1%
  R24_1,0)
12.12.11  91.  25  R25_1  Rd.25 col.1  ERR : Baza(2527)
 01.01.16  27  Rd.27 col.1  R25_1>= R25_1_1 +  trebuie să fie mai mare
  N(15)
  Rd.26 col.1  R25_2_1 + R25_3_1  sau egal cu
  Baza(2527.1) +

  Achiziţii de bunuri şi servicii  Baza(2527.2) +
  supuse măsurilor de simplificare  Baza(2527.3)
  pentru care beneficiarul este
  obligat la plata TVA (taxare
  inversă) ), din care:

12.12.11  92.  R25_2  Rd.25 col.2
  ERR : TVA(2527) trebuie
 01.01.16  Rd.27 col.2
  să ie mai mare sau egal
  Rd.26 col.2  R25_2>= R25_1_2 +
  N(15)  cu TVA(2527.1) +
  R25_2_2 + R25_3_2
  TVA(2527.2) +
  TVA(2527.3)
01.01.16  93.  25.1  R25_1_1  Rd.25.1 col.1
01.08.25  27.1  Rd.27.1 col.1
  Rd.26.1 col.1
  N(15)
  Achiziţii de bunuri şi servicii,
  taxabile cu cota 19 21%

01.01.16  94.  R25_1_2  Rd.25.1 col.2
  Round(20% *
10.01.17  Rd.27.1 col.2
  R25_1_1,0)<=  ATT : TVA(2527.1) nu se
01.08.25  Rd.26.1 col.2
  N(15)  R25_1_2<=  incadreaza in 20 21%+-
  Round(21%*  marja 1%
  R25_1_1,0)
 01.01.1  95.  25.2  R25_2_1  Rd.25.2 col.1
01.08.256  27.2  Rd.27.2 col.1
  Rd.26.2 col.1
  N(15)
  Achiziţii de bunuri, taxabile cu
  cota 9 11%

01.01.16  96.  R25_2_2  Rd.25.2 col.2
  Round(10% *
01.08.25  Rd.27.2 col.2
  R25_2_1,0)<=  ATT : TVA(2527.2) nu se
  Rd.26.2 col.2
  N(15)  R25_2_2 <=  incadreaza in 11%+-
  Round(12% *  marja 1%
  R25_2_1,0)
01.01.16  97.  25.3  R25_3_1  Rd.25.3 col.1
01.08.25  27.3  Rd.27.3 col.1
01.01.26  Achiziţii de bunuri, taxabile cu  N(15)
  cota 5 19%

01.01.16  98.  R25_3_2  Rd.25.3 col.2  Round(18% *
01.08.25  Rd.27.3 col.2  R25_3_1 ,0) <=  ATT : TVA(2527.3) nu se
01.01.26  N(15)  R25_3_2 <=  incadreaza in 19%+-
  Round(20% *  marja 1%
  R25_3_1,0)
01.08.25  98.a  27.4  R76_1  Rd.27,4 col.1
01.01.26  Achiziţii de bunuri, taxabile cu  N(15)
  cota 9%
01.08.25  98.b  R76_2  Rd.27,4 col.2  Round(8% *
01.01.26  R76_1,0) <=  ATT : TVA(27.4) nu se
  N(15)  R76_2 <=  incadreaza in 9%+-marja
  Round(10% *  1%
  R76_1,0)
01.08.25  98.c  27.5  R77_1  Rd.27,5col.1
01.01.26  Achiziţii de bunuri, taxabile cu  N(15)
  cota 5%
01.08.25  98.d  R77_2  Rd.27,5col.2  Round(4% *
01.01.26  R77_1,0) <=  ATT : TVA(27.5) nu se
  N(15)  R77_2 <=  incadreaza in 5%+-marja
  Round(6% *  1%
  R77_1,0)
10.01.17  96.a  26  R43_2  Rd. 26 col. 2
  28  Rd. 28 col. 2
  Rd. 27 col. 2

  Compensația în cotă forfetară
  N(15)
  pentru achiziții de produse și
  servicii agricole de la furnizori
  care aplică regimul special
  pentru agricultori

10.01.17  96.b  27  R44_2  Rd. 27 col. 2
  29  Rd. 29 col. 2
  Rd. 28 col. 2
  N(15)
  Regularizări privind
  compensația în cotă forfetară

  99.  28  R26_1  Rd.28 col.1
  30  Rd.30 col.1
  N(15)
  Rd. 29 col. 1

  Achiziţii de bunuri şi servicii
  scutite de taxă sau
  neimpozabile, din care :
  100. 28.1  R26_1_1  Rd.28.1 col.1
  30.1  Rd.30.1 col.1
  Rd. 29.1 col. 1
  N(15)
  Achiziţii de servicii
  intracomunitare scutite de taxă

12.12.11  101. 29  R27_1  Rd.29 col.1
  31  Rd.31 col.1
  Rd. 30 col. 1  R27_1 = R18_1+
  R19_1+ R20_1+
  TOTAL TAXĂ DEDUCTIBILĂ  R21_1+ R22_1+
  N(15)  DA  ERR : calcul VAL(2931)
  (sumă de la rd.20 până la  R23_1+ R24_1+
  rd.28, cu excepţia celor de la rd.  R25_1 + R74_1 +
  20.1, 22.1, 26.1, 26.2, 27.3)  R75_1

12.12.11  102.  R27_2  Rd.29 col.2
10.01.17  Rd.31 col.2
  R27_2 = R18_2+
  Rd.30 col.2
  R19_2+ R20_2+
  R21_2+ R22_2+
  TOTAL TAXĂ DEDUCTIBILĂ
  N(15)  DA  R23_2+ R24_2+  ERR : calcul TVA(29 31)
  (sumă de la rd.20 până la
  R25_2+ R43_2 +
  rd.29, cu excepţia celor de la rd.
  R44_2+ + R74_2 +
  20.1, 22.1, 26.1, 26.2, 27.3,
  R75_2
  27.4, 27.5)

16.11.12  103. 27.1  R27_1_1  Rd.27.1 col.2  N(15)
16.11.12  104.  R27_1_2  Rd.27.1 col.2  N(15)
  105. 30  R28_2  Rd.30 col.2
  32  Rd.32 col.2
  Rd.31 col.2

  SUB-TOTAL TAXĂ DEDUSĂ
  CONFORM ART. 297 ŞI ART.  N(15)
  298 SAU ART. 300 ŞI ART.
  298 DIN CODUL FISCAL ȘI
  COMPENSAȚIE ÎN COTĂ
  FORFETARĂ

  106. 31  R29_2  Rd.31 col.2
  33  Rd.33 col.2
  Rd.32 col.2
  N(15)
  TVA efectiv restituită
  cumpărătorilor străini, inclusiv
  comisionul unităţilor autorizate

  107. 32  R30_1  Rd.32 col.1
  34  Rd.34 col.1
  Rd.33 col.1  N(15)

  Regularizări taxă dedusă
  108.  R30_2  Rd.32 col.2
  Rd.34 col.2
  Rd.33 col.2  N(15)

  Regularizări taxă dedusă
  109. 33  R31_2  Rd.33 col.2
  35  Rd.35 col.2
  Rd.34 col.2
  N(15)
  Ajustări conform pro-rata /
  ajustări de taxă

  110. 34  R32_2  Rd.34 col.2
  36  Rd.36 col.2
  Rd.35 col.2
  R32_2 = R28_2+
  ERR : calcul
12.12.11  N(15)  DA  R29_2+ R30_2+
  TOTAL TAXĂ DEDUSĂ  TVA(323436)
  R31_2
  (rd.32+rd.33+rd.34+rd.35)
  (rd.31+rd.32+rd.33+rd.34)

12.12.11  111. 35  R33_2  Rd.35 col.2
  37  Rd.37 col.2
  Rd.36 col.2  R33_2 = MAX
  ERR : calcul
  N(15)  DA  (R32_2 – R17_2 ,
  TVA(333537)
  Suma negativă a TVA în  0)
  perioada de raportare (rd.36-
  rd.19)
12.12.11  112. 36  R34_2  Rd.36 col.2  R34_2 = MAX
  ERR : calcul
  38  Rd.38 col.2  N(15)  DA  (R17_2 – R32_2 ,
  TVA(343638)
  Rd.37 col.2  0)

  Taxa de plată în perioada de
  raportare (rd.19-rd.36)

12.12.11  113. 37  R35_2  Rd.37col.2
  39  Rd.39col.2
  Rd.38 col.2

  Soldul TVA de plată din
  R35_2=0 daca
  decontul perioadei fiscale  N(15)  ERR : TVA(353739)
  R38_2 >0
  precedente (rd.45 din decontul
  perioadei fiscale precedente)
  neachitate până la data
  depunerii decontului de TVA

  114. 38  R36_2  Rd.38 col.2
  40  Rd.40 col.2
  Rd.39 col.2

  Diferenţe de TVA de plată
  stabilite de organele de
  N(15)
  inspecţie fiscală prin decizie
  comunicată şi neachitate până
  la data depunerii decontului de
  TVA

12.12.11  115. 39  R37_2  Rd.39 col.2
  41  Rd.41 col.2
  Rd.40 col.2
  R37_2 = R34_2 +  ERR : calcul
  N(15)  DA
  R35_2 + R36_2  TVA(373941)
  TVA de plată cumulat
  (rd.38+rd.39+rd.40)

12.12.11  116. 40  R38_2  Rd.40col.2
  42  Rd.42col.2
  Rd.41 col.2
  R38_2=0 daca
  Soldul sumei negative a TVA  N(15)  ERR : TVA(384042)
  R35_2 >0
  reportate din perioada
  precedentă pentru care nu s-a
  solicitat rambursare (rd.46 din
  decontul perioadei fiscale

  precedente)

  117. 41  R39_2  Rd.41 col.2
  43  Rd.43 col.2
  Rd.42 col.2

  Diferenţe negative de TVA
  N(15)
  stabilite de organele de
  inspecţie fiscală prin decizie
  comunicată până la data
  depunerii decontului de TVA

12.12.11  118. 42  R40_2  Rd.42 col.2
  44  Rd.44 col.2
  Rd.43 col.2
  R40_2 = R33_2 +  ERR : calcul
  N(15)  DA
  Suma negativă a TVA cumulate  R38_2 + R39_2  TVA(404244)
  (rd.37+rd.42+rd.43)
  (rd.36+rd.41+rd.42)

12.12.11  119. 43  R41_2  Rd.43 col.2
  45  Rd.45 col.2
  Rd.44 col.2
  R41_2 = MAX
  ERR : calcul
  N(15)  DA  (R37_2 – R40_2
  Sold TVA de plată la sfârşitul  TVA(414345)
  , 0)
  perioadei de raportare (rd.40-
  rd.43)

12.12.11  120. 44  R42_2  Rd.44 col.2
  46  Rd.46 col.2
  Rd.45 col.2
  R42_2 = MAX
  Soldul sumei negative de TVA  ERR : calcul
  N(15)  DA  (R40_2 – R37_2
  la sfârşitul perioadei de  TVA(424446)
  , 0)
  raportare (rd.44-rd.41)

  (rd.43-rd.40)

  121.  nr_facturi  Numar total facturi emise  N(15)
  122.  baza  Total baza de impozitare  N(15)
  123.  tva  Total TVA aferenta  N(15)
01.01.16  124.  nr_facturi_primite  Numar total facturi primite  N(15)
01.01.16  125.  baza_primite  Total baza de impozitare facturi  N(15)

  primite
  126.  tva_primite  Total TVA aferenta facturi
01.01.16  N(15)
  primite
  127.  valoare_a  Valoare livrari bunuri si prestari
  servicii a caror TVA a ramas
16.11.12  valoare_a ≥
  neexigibila ca urmare a aplicarii  N(15)  ERR
01.01.16  valoare_a1
  sistemului TVA la incasare, din
  care
  128.  valoare_a1  Valoare livrari de bunuri și
  prestari de servicii efectuate în
01.01.16  N(15)
  ultimele 6 luni/2 trimestre
  calendaristice
  129.  tva_a  TVA ramasa neexigibila pt
16.11.12  livrari bunuri si prestari servicii
  N(15)  tva_a ≥ tva_a1  ERR
01.01.16  ca urmare a aplicarii sistemului
  TVA la incasare, din care
  130.  tva_a1  Valoare TVA aferenta livrarilor
  de bunuri și prestarilor de
01.01.16  N(15)
  servicii efectuate în ultimele 6
  luni/2 trimestre calendaristice
16.11.12  131.  valoare_b  Valoare achizitii de bunuri si
01.01.16  servicii efectuate pt care nu s-a
  exercitat dreptul de deducere a  valoare_b ≥
  N(15)  ERR
  TVA, existenta in sold la  valoare_b1
  sfarsitul perioadei de raportare,
  din care
01.01.16  132.  valoare_b1  Valoare achizitii de bunuri și
  servicii efectuate în ultimele 6  N(15)
  luni/2 trimestre calendaristice
16.11.12  133.  tva_b  TVA aferenta achizitiilor de
01.01.16  bunuri si servicii efectuate pt
  care nu s-a exercitat dreptul de
  N(15)  tva_b ≥ tva_b1  ERR
  deducere, existenta in sold la
  sfarsitul perioadei de raportare,
  din care
01.01.16  134.  tva_b1  Valoare TVA aferenta achizitiilor
  de bunuri și servicii efectuate în
  N(15)
  ultimele 6 luni/2 trimestre
  calendaristice
10.01.17  135.  nr_fact_emise  Nr facturi emise după
  inregistrarea în scopuri de tva pt
  N(15)
  operațiuni efectuate în perioada
  în care codul de inregistrare în

  scopuri de tva a fost anulat
10.01.17  136.  total_baza  Total baza de impozitare pt
  facturi emise după inregistrarea
  în scopuri de tva pt operațiuni
  N(15)
  efectuate în perioada în care
  codul de inregistrare în scopuri
  de tva a fost anulat
10.01.17  137.  total_tva  Total tva aferenta facturilor
  emise după inregistrarea în
  scopuri de tva pt operațiuni
  N(15)
  efectuate în perioada în care
  codul de inregistrare în scopuri
  de tva a fost anulat
  138. Informații privind valoarea totală, fără TVA, a prestărilor de servicii către persoane neimpozabile din alte state
  membre UE
  prevăzute la art. 278 alin. (8) lit. b) din Codul fiscal, respectiv servicii de telecomunicaţii, de radiodifuziune şi
  televiziune,
  precum și servicii furnizate pe cale electronică
  139.  total_precedent  Total an precedent  N(15)
  140.  total_curent  Total an curent (inclusiv periada
  N(15)
  de raportare)
  141.  </ declaratie300>

  Alte validari :
  Data  Cod  Validare  Mesaje de eroare
 actualiz.  valid
  are

 12.12.11  V_1  - daca bifa_interne=1 , atunci campurile :  ERR: S-a bifat ca se aplica metoda
  R1_1, R2_1, R3_1, R3_1_1, R4_1, R5_1, R5_2,  simplificata pentru operatiuni interne
  R5_1_1, R5_1_2, R6_1, R6_2, R7_1, R7_2,  dar s-au gasit valori in randurile: 1, 2,
  R7_1_1, R7_1_2, R8_1, R8_2 si  3, 3.1, 4, 5, 5.1, 6, 7, 7.1, 8, 18, 18.1,
  R18_1,R18_2, R18_1_1, R18_1_2, R19_1, R19_2,  19, 20, 20.1, 21, 26.1 20, 20.1, 21,
  R20_1, R20_2, R20_1_1, R20_1_2, R21_1,  22, 22.1, 23, 28.1
  R21_2, R26_1_1 sunt nulle
 15.02.12  V_2  R17_1_1<= R17_1  ERR: rd.17.1>rd.17 (col.1)
 15.02.12  V_3  R17_1_2<= R17_2  ERR: rd.17.1>rd.17 (col.2)
 15.02.12  V_4  R27_1_1<= R27_1  ERR: rd.27.1>rd.27 (col.1)

15.02.12  V_5  R27_1_2<= R27_2  ERR: rd.27.1>rd.27 (col.2)
06.03.12  V_6  R28_2<= R27_2  ERR: rd.28>rd.27 (col.2)

12.12.11  V_7  R18_1= R5_1  ERR: rd.18<>rd.5  (col.1)
  ERR: rd.20<>rd.5  (col.1)

12.12.11  V_8  R18_2= R5_2  ERR: rd.18<>rd.5  (col.2)
  ERR: rd.20<>rd.5  (col.2)

12.12.11  V_9  R18_1_1= R5_1_1  ERR: rd.18.1<>rd.5.1 (col.1)
  ERR: rd.20.1<>rd.5.1 (col.1)

12.12.11  V_10  R18_1_2= R5_1_2  ERR: rd.18.1<>rd.5.1 (col.2)
  ERR: rd.20.1<>rd.5.1 (col.2)

12.12.11  V_11  R19_1= R6_1  ERR: rd.19<>rd.6  (col.1)
  ERR: rd.21<>rd.6  (col.1)

12.12.11  V_12  R19_2= R6_2  ERR: rd.19<>rd.6  (col.2)
  ERR: rd.21<>rd.6  (col.2)

12.12.11  V_13  R20_1= R7_1  ERR: rd.20<>rd.7  (col.1)
  ERR: rd.22<>rd.7  (col.1)

12.12.11  V_14  R20_2= R7_2  ERR: rd.20<>rd.7  (col.2)
  ERR: rd.22<>rd.7  (col.2)

12.12.11  V_15  R20_1_1= R7_1_1  ERR: rd.20.1<>rd.7.1 (col.1)
  ERR: rd.22.1<>rd.7.1 (col.1)

12.12.11  V_16  R20_1_2= R7_1_2  ERR: rd.20.1<>rd.7.1 (col.2)
  ERR: rd.22.1<>rd.7.1 (col.2)

12.12.11  V_17  R21_1= R8_1  ERR: rd.21<>rd.8 (col.1)
  ERR: rd.23<>rd.8 (col.1)

12.12.11  V_18  R21_2= R8_2  ERR: rd.21<>rd.8 (col.2)
  ERR: rd.23<>rd.8 (col.2)

12.12.11  V_19  R25_1= R12_1  ERR: rd.25<>rd.12 (col.1)
  ERR: rd.27<>rd.12 (col.1)

12.12.11  V_20  R25_2= R12_2  ERR: rd.25<>rd.12 (col.2)
  ERR: rd.27<>rd.12 (col.2)

  V_21  R25_1_1= R12_1_1  ERR: rd.27.1<>rd.12.1 (col.1)

  V_22  R25_1_2= R12_1_2  ERR: rd.27.1<>rd.12.1 (col.2)

  V_23  R25_2_1= R12_2_1  ERR: rd.27.2<>rd.12.2(col.1)

  V_24  R25_2_2= R12_2_2  ERR: rd.27.2<>rd.12.2 (col.2)

  V_25  R25_3_1= R12_3_1  ERR: rd.27.3<>rd.12.3(col.1)

  V_26  R25_3_2= R12_3_2  ERR: rd.27.3<>rd.12.3(col.2)

  Coduri CAEN – lista de valori
  CAE  CAE  CAE  CAE  CAE
  CAEN  N  N  N  N  N  CAEN
  0111  1414  2562  3900  4771  7211  9523
  0112  1419  2571  4110  4772  7219  9524
  0113  1420  2572  4120  4773  7220  9525
  0114  1431  2573  4211  4774  7311  9529
  0115  1439  2591  4212  4775  7312  9601
  0116  1511  2592  4213  4776  7320  9602
  0119  1512  2593  4221  4777  7410  9603
  0121  1520  2594  4222  4778  7420  9604
  0122  1610  2599  4291  4779  7430  9609
  0123  1621  2611  4299  4781  7490  9700
  0124  1622  2612  4311  4782  7500  9900
  0125  1623  2620  4312  4789  7711  8422
  0126  1624  2630  4313  4791  7712  5122
  0127  1629  2640  4321  4799  7721  9810

 0128  1711  2651  4322  4910  7722  9820
0129  1712  2652  4329  4920  7729
0130  1721  2660  4331  4931  7731
0141  1722  2670  4332  4932  7732
0142  1723  2680  4333  4939  7733
0143  1724  2711  4334  4941  7734
0144  1729  2712  4339  4942  7735
0145  1811  2720  4391  4950  7739
0146  1812  2731  4399  5010  7740
0147  1813  2732  4511  5020  7810
0149  1814  2733  4519  5030  7820
0150  1820  2740  4520  5040  7830
0161  1910  2751  4531  5110  7911
0162  1920  2752  4532  5121  7912
0163  2011  2790  4540  5210  7990
0164  2012  2811  4611  5221  8010
0170  2013  2812  4612  5222  8020
0210  2014  2813  4613  5223  8030
0220  2015  2814  4614  5224  8110
0230  2016  2815  4615  5229  8121
0240  2017  2821  4616  5310  8122
0311  2020  2822  4617  5320  8129
0312  2030  2823  4618  5510  8130
0321  2041  2824  4619  5520  8211
0322  2042  2825  4621  5530  8219
0510  2051  2829  4622  5590  8220
0520  2052  2830  4623  5610  8230
0610  2053  2841  4624  5621  8291
0620  2059  2849  4631  5629  8292
0710  2060  2891  4632  5630  8299
0721  2110  2892  4633  5811  8411
0729  2120  2893  4634  5812  8412
0811  2211  2894  4635  5813  8413
0812  2219  2895  4636  5814  8421

0891  2221  2896  4637  5819  8423
0892  2222  2899  4638  5821  8424
0893  2223  2910  4639  5829  8425
0899  2229  2920  4641  5911  8430
0910  2311  2931  4642  5912  8510
0990  2312  2932  4643  5913  8520
1011  2313  3011  4644  5914  8531
1012  2314  3012  4645  5920  8532
1013  2319  3020  4646  6010  8541
1020  2320  3030  4647  6020  8542
1031  2331  3040  4648  6110  8551
1032  2332  3091  4649  6120  8552
1039  2341  3092  4651  6130  8553
1041  2342  3099  4652  6190  8559
1042  2343  3101  4661  6201  8560
1051  2344  3102  4662  6202  8610
1052  2349  3103  4663  6203  8621
1061  2351  3109  4664  6209  8622
1062  2352  3211  4665  6311  8623
1071  2361  3212  4666  6312  8690
1072  2362  3213  4669  6391  8710
1073  2363  3220  4671  6399  8720
1081  2364  3230  4672  6411  8730
1082  2365  3240  4673  6419  8790
1083  2369  3250  4674  6420  8810
1084  2370  3291  4675  6430  8891
1085  2391  3299  4676  6491  8899
1086  2399  3311  4677  6492  9001
1089  2410  3312  4690  6499  9002
1091  2420  3313  4711  6511  9003
1092  2431  3314  4719  6512  9004
1101  2432  3315  4721  6520  9101
1102  2433  3316  4722  6530  9102
1103  2434  3317  4723  6611  9103

1104  2441  3319  4724  6612  9104
1105  2442  3320  4725  6619  9200
1106  2443  3511  4726  6621  9311
1107  2444  3512  4729  6622  9312
1200  2445  3513  4730  6629  9313
1310  2446  3514  4741  6630  9319
1320  2451  3521  4742  6810  9321
1330  2452  3522  4743  6820  9329
1391  2453  3523  4751  6831  9411
1392  2454  3530  4752  6832  9412
1393  2511  3600  4753  6910  9420
1394  2512  3700  4754  6920  9491
1395  2521  3811  4759  7010  9492
1396  2529  3812  4761  7021  9499
1399  2530  3821  4762  7022  9511
1411  2540  3822  4763  7111  9512
1412  2550  3831  4764  7112  9521
1413  2561  3832  4765  7120  9522

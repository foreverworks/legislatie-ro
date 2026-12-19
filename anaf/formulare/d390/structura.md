---
kind: "structura"
title: "D390: structura fișierului XML și validările (Declarație recapitulativă privind livrările, achizițiile și prestările intracomunitare (VIES))"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/390.html"
version: "390 - Declaraţia recapitulativă privind livrările/achiziţiile/prestările intracomunitare - conform OPANAF nr. 705/11.03.2020 - incepand cu perioada de raportare 02/2020 - publicat în data de 18.03.2020 soft A actualizat în data de 07.05.2024 Formular web soft J* actualizat în data de 25.06.2025 Anexa validări actualizat în data de 07.05.2024 Schema XSD actualizat în data de 12.02.2021"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D390_2020_300424.pdf"
file: "anaf/files/structura_D390_2020_300424.pdf"
file_sha256: "83ff54cee3c1a636e29a9a8556a92d06ef515f9f2424c36eb20c8d17d3f5ffec"
last_modified: "2024-05-07"
observed_at: "2026-12-19"
---

# D390: structura fișierului XML și validările (Declarație recapitulativă privind livrările, achizițiile și prestările intracomunitare (VIES))

  Structura fişier XML pentru D390:

  Conform OPANAF 705/ 11.03.2020
  Conform OPANAF 76/ 21.01.2010
  declaratie:v3 (in 2020)
  declaratie:v2 (in 2017)
  declaratie:v1 (< 2017)

  Data  Nr.  Elemente/ atribute  Denumire câmp  Tip şi  Câmp
modificării crt.  lungim  obligatoriu  Formule şi restricţii  Erori
  e câmp
  <declaratie390>
  1>=luna <=12
  1  luna  Perioada de raportare – Luna  N(2)  DA  ERR - luna raportare
  luna>=2 pentru an=2020
 01.02.17  2  an  Perioada de raportare - An  N(4)  DA  an >= 2020  ERR - an raportare
  N(1)  d_rec in (0,1) unde
  1=Rectificativa , 0=Initiala
  3  d_rec  Declaratie rectificativa
  Se raporteaza toata
  initiala corectata
  ERR - nume declarant
  4  nume_declar  Nume declarant  C(75)  DA
  necompletat
  ERR - prenume declarant
  5  prenume_declar  Prenume declarant  C(75)  DA
  necompletat
  ERR – functie declarant
  6  functie_declar  Functie declarant  C(50)  DA
  necompletată
  7  cui  Cod de înregistrare în scopuri de tva  N(10)  DA  Verificare cui  ERR - cui invalid sau inexistent
  8  den  Denumire sau Nume şi Prenume  C(200)  DA  ERR - denumire necompletată
  9  adresa  Adresă domiciliu fiscal  C(1000)  DA  ERR – adresă necompletată
  10  telefon  Telefon domiciliu fiscal  C(15)
  11  fax  Fax domiciliu fiscal  C(15)
  12  mail  E-mail domiciliu fiscal  C(200)
  totalPlata_A = nrOPI+
 01.02.17  13  totalPlata_A  Suma de control  N(15)  DA  bazaL+ bazaT+bazaA+  ERR - calcul
  bazaP+ bazaS+ bazaR
  <rezumat>  1 aparitie
  NUMĂR TOTAL PAGINI ANEXA LA
  14  nr_pag  N(1)  DA
  DECLARATIE

  1

  nrOPI=COUNT
  operatie
  ERR - NUMĂRUL TOTAL AL
  (tara+codO+denO)
  NUMĂRUL TOTAL AL OPERATORILOR  OPERATORILOR
  15  nrOPI  N(10)  DA
  INTRACOMUNITARI (operatii)  INTRACOMUNITARI (operatii)
  nrOPI=COUNT (operatie)
  – mod de calcul eronat
  (nr.total operatii intracom.)
  ERR - L-LIVRĂRI
  bazaL=Σ operatie(baza)
  L-LIVRĂRI INTRACOMUNITARE DE  INTRACOMUNITARE DE
  16  bazaL  N(15)  DA  pentru operatie(tip)=L
  BUNURI  BUNURI – mod de calcul
  eronat
  ERR - T-LIVRĂRI ÎN CADRUL
  bazaT=Σ operatie(baza)
  T-LIVRĂRI ÎN CADRUL UNEI  UNEI OPERAŢIUNI
  17  bazaT  N(15)  DA  pentru operatie(tip)=T
  OPERAŢIUNI TRIUNGHIULARE  TRIUNGHIULARE – mod de
  calcul eronat
  ERR - A-ACHIZIŢII
  bazaA=Σ operatie(baza)
  A-ACHIZIŢII INTRACOMUNITARE DE  INTRACOMUNITARE DE
  18  bazaA  N(15)  DA  pentru operatie(tip)=A
  BUNURI  BUNURI – mod de calcul
  eronat
  ERR - P-PRESTĂRI
  bazaP=Σ operatie(baza)
  P-PRESTĂRI INTRACOMUNITARE DE  INTRACOMUNITARE DE
  19  bazaP  N(15)  DA  pentru operatie(tip)=P
  SERVICII  SERVICII – mod de calcul
  eronat
  ERR - S-ACHIZIŢII
  bazaS=Σ operatie(baza)
  S-ACHIZIŢII INTRACOMUNITARE DE  INTRACOMUNITARE DE
  20  bazaS  N(15)  DA  pentru operatie(tip)=S
  SERVICII  SERVICII – mod de calcul
  eronat
  ERR - R-LIVRĂRI
  INTRACOMUNITARE DE
  R-LIVRĂRI INTRACOMUNITARE DE
  bazaR=Σ operatie(baza)  BUNURI EFECTUATE IN
  BUNURI EFECTUATE IN CADRUL
 01.02.17  20a bazaR  N(15)  DA  pentru operatie(tip)=R  CADRUL REGIMULUI
  REGIMULUI SPECIAL PENTRU
  SPECIAL PENTRU
  AGRICULTORI
  AGRICULTORI – mod de
  calcul eronat
  total_baza =
  21  total_baza  Total baza de impozitare din anexa  N(15)  DA
  Σ operatie(baza)
  </rezumat>
18.03.20  <cos>  0-n aparitii
  tip= A pt sectiunea A
  tip  Sectiunea din care fac parte inregistrarile  C(1)  DA
  tip= B pt sectiunea B
18.03.20  tara – verificare cu  ERR - tara operator
  m1  tara_m1  Tara pers.impozabila  C(2)  DA
  Nomenclator tari  necompletată sau invalida
18.03.20  m2  cod_m1  Cod pers.impozabila (fara codul de tara)  C(12)  DA  Daca cod_m1 este  ERR – cod_m1 invalid (nu

  2

20.03.20  completat, se verifica  respecta algoritmul de tara sau
  daca cod_m1 este valid  necompletat)
  conform algoritmilor
  pentru fiecare țara
  Se verifica unicitate pt
  (tip=A+tara_m1+cod_m1+
  den_m1)

18.03.20  m3
  Denumire / nume si prenume  ERR - denumire operator
20.03.20  den_m1  C(200)  DA
  pers.impozabila  necompletată
  m4  Valori (1-3)
  1-retur bunuri
  2-inlocuire client
  ERR – motiv # (1-3) sau motiv
  motiv  Motivul modificarii  N(1)
  Dacă tip=B atunci motiv  necompletat
  #null
  altfel motiv =null

18.03.20  m5  tara – verificare cu
  Nomenclator tari

  Daca motiv=2 atunci
  tara_m2#null  ERR – tara operator invalida
  tara_m2  Tara pers.impozabila  C(2)
  Dacă motiv= 1 atunci  ERR – tara operator
  tara_m2 = null  necompletata pentru motiv=2

  Dacă tip=A atunci
  tara_m2 = null

18.03.20  m6  Daca cod_m2 este
  completat, se verifica
  daca cod_m2 este valid  ERR – cod_m2 invalid (nu
  conform algoritmilor  respecta algoritmul de tara)
  pentru fiecare tara
  Cod pers.impozabila
  cod_m2  C(12)
  (fara codul de tara)
  Daca motiv=2 atunci
  cod_m2#null  ERR – cod operator
  necompletat pentru motiv=2
  Dacă motiv= 1 atunci
  cod_m2 = null

  3

  Dacă tip=A atunci cod_m2
  = null
18.03.20  m7
20.03.20  Daca motiv=2 atunci
  cod_m2#null

  Denumire / nume si prenume  Dacă motiv= 1 atunci  ERR - denumire operator
  den_m2  C(200)
  pers.impozabila  den_m2 = null  necompletată pentru motiv=2

  Dacă tip= A atunci
  den_m2 = null

 18.03.20  </cos>
  <operatie>  1-n aparitii
  tip in (L,T,A,P,S,R)  ERR – tip operaţiune diferit de
 01.02.17  22  tip  Tip operaţiune  C(1)  DA
  (L,T,A,P,S,R)
  tara – verificare cu
  23  tara  Tara operator intracomunitar  C(2)  DA
  Nomenclator tari
  ERR – codO invalid (nu
  Daca codO este
  respecta algoritmul de tara)
  completat, se verifica
  daca codO este valid
  conform algoritmilor
  pentru fiecare tara

  - pt. tip in (A,S)
  Cod operator intracomunitar  codO poate lipsi
 01.02.17  24  codO  C(12)  ERR – codO necompletat pt.
  (fara codul de tara)
  Tip in (L,T,P,R)
  - pt. tip in (L,T,P,R)
  codO este obligatoriu
  ERR- (tara+codO+denO+tip)
  Se verifica unicitate
  are apariţii multiple
  apariţie pentru
  (tara+codO+denO+tip)

  ERR - denumire operator
  Pentru perechea  necompletată
 01.02.17  Denumire / nume si prenume operator
  25  denO  C(200)  DA  (tara + codO#null +
  intracomunitar
  tip=”A”)
  pot fi asociate mai multe
  denO, ALTFEL NU.  ERR - denumire multipla

  4

  pentru un operator definit prin
  perechea (tara+codO)

  22.04.24  baza#0 daca d_rec=0  ERR - bază impozabilă
  26  baza  Bază impozabilă  N(15)  DA
  30.04.24  baza>0 daca d_rec=1  necompletată
  </operatie>
  </declaratie390>

  Caractere permise in campurile de tip caracter :
  spatiu + - . @
  0123456789
  ABCDEFGHIJKLMNOPQRSTUVWXYZ
  abcdefghijklmnopqrstuvwxyz

  Lista de valori Tip operatiune

L  LIVRĂRI INTRACOMUNITARE DE BUNURI
T  LIVRĂRI ÎN CADRUL UNEI OPERAŢIUNI TRIUNGHIULARE
A  ACHIZIŢII INTRACOMUNITARE DE BUNURI
P  PRESTĂRI INTRACOMUNITARE DE SERVICII
S  ACHIZIŢII INTRACOMUNITARE DE SERVICII
R  LIVRĂRI INTRACOMUNITARE DE BUNURI EFECTUATE IN CADRUL REGIMULUI
  SPECIAL PENTRU AGRICULTORI

  Nomenclator Tari

AT  Austria-AT
BE  Belgia-BE
BG  Bulgaria-BG
CZ  Cehia-CZ
CY  Cipru-CY
CR  Croatia-HR
DK  Danemarca-DK
EE  Estonia-EE
DE  Germania-DE
EL  Grecia-EL

  5

FI  Finlanda-FI
FR  Franta-FR
IE  Irlanda-IE
XI  Irlanda de nord-XI  Din 01.01.2021
  Se aplica algoritmul
  de verificare CIF-uri
  de la GB-Marea
  Britanie.
IT  Italia-IT
LV  Letonia-LV
LU  Luxemburg-LU
LT  Lituania-LT
MT  Malta-MT
GB  Marea Britanie-GB  Din 01.01.2021
NL  Olanda-NL
PL  Polonia-PL
PT  Portugalia-PT
SI  Slovenia-SI
SK  Slovacia-SK
ES  Spania-ES
SE  Suedia-SE
HU  Ungaria-HU

  6

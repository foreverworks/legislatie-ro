---
kind: "structura"
title: "D101: structura fișierului XML și validările (Declarație privind impozitul pe profit)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/101.html"
version: "101 - Declaraţie privind impozitul pe profit conform OPANAF nr. 206/11.02.2025. Valabil pentru an sfârşit de perioada >= 2024 publicat în 14.02.2025 . soft A actualizat în data de 09.10.2026 soft J* actualizat în data de 22.09.2026 Anexa validări actualizat în data de 26.01.2026 Schema XSD actualizat în data de 14.02.2025"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D101_2025_260126.pdf"
file: "anaf/files/structura_D101_2025_260126.pdf"
file_sha256: "c1b8f38c930cdd77aa2ba8d06dba4fea4e780b88b498f8d6f4364f35d40a5ea4"
last_modified: "2026-01-26"
observed_at: "2026-12-19"
---

# D101: structura fișierului XML și validările (Declarație privind impozitul pe profit)

Structura fişier XML pentru declaratia 101 (an sfarsit exercitiu >=2024 )
conf. OPANAF nr.206/ 11.02.2025
(universalCode: D101_A600, declaratie: v9 v10)
- cu atasament fisier .zip

Corectii 26.01.2026 – s-a modificat scadenta
Corectii 20.02.2025 – poz.88,105,106,106a

Nr. crt.  Elemente/  Denumire câmp  Tip şi  Câmp
  atribute  lungim  oblig.  Formule şi restricţii  Erori
  e câmp
  1.  <declaratie
  101>
  2.  d_rec =(0,1,2)
  0-initiala,
  d_rec  Declaratie rectifcativa  N(1)  DA  1-rectificativa
  2-rectificativa cu notificare
  d_rec =2 daca d_recN=1
2a  Declaraţie rectificativă ca urmare a unei  d_rec =1,null
  d_recN  N(1)
  notificari de conformare
  3.  Optiunea privind regularizarea impozitului,  d_reg =(0,1)
  d_reg  potrivit art.116^1 din Legea nr. 571/ 2003  N(1)  DA  0-optiune nebifata,
  privind Codul fiscal  1-optiune bifata
  4.  Stat_rezid in nomenclator N1  ERR – camp Stat_rezid
  Stat_rezid  Stat de rezidenta  C(2)  pentru d_reg=1  necompletat pt. d_reg=1 sau
  invalid
  4a  d_anulare  Declaraţie depusă/ corectata după  N(1)  DA  d_anulare = 0(nebifat), 1 (bifat)  ERR - camp d_anulare
  anularea rezervei verificării ulterioare.
  4b  temei  Temeiul legal pentru corectarea  N(1)  temei # null daca d_anulare=1 (bifat)  ERR - Temei necompletat
  declarației  pentru d_anulare=1 (bifat)
  1-art.105 alin(6) lit.a) din Legea nr.207/2015
  2-art.105 alin(6) lit.b) din Legea nr.207/2015

  4c  d_succ  Declaraţie depusă potrivit art.90 alin.(4)  N(1)  DA  d_succ = 0(nebifat), 1 (bifat)  ERR - camp d_succ
  din L207/2015
  4d  cifS  Cod de identificare fiscală  N(13)  DA  cifS # null daca d_succ=1 (bifat)  ERR - cif succesor invalid
  succesor
  Verificare CF sau CNP
  4e  Se bifeaza pentru  d_alte =(0,1)  ERR - camp d_alte
  d_alte  'Alte situatii'  N(1)  DA  0- nebifat
  1- bifat

  1

  -------------------------------
  If (d_alte)=1 then
  (
  Data_I si Data_S --> completare
  libera (nu se verifica)
  )

4f  d_reglem  Declaraţie depusă de contribuabilii pentru  N(1)  DA  d_reglem = 0(nebifat), 1 (bifat)  ERR - camp d_reglem
  care reglementările contabile sunt emise de
  B.N.R, respectiv A.S.F.
4g  d_grup  Declaraţie depusă de contribuabilii pentru  N(1)  d_grup = 1 (bifat)  ERR - camp d_grup
  care reglementările contabile sunt emise de
  B.N.R, respectiv A.S.F.
  5.  cod_obligati
  Tip impozit pe profit (nomenclator)  N(3)  DA  cod_obligatie=(102,103,104,105)  ERR - valoare invalida
  e
  6.  ERR- Luna de inceput de
  exercitiu financiar nu
  luna_i  Luna de inceput de exercitiu financiar  N(2)  DA  luna_i = Luna( Data_I)  corespunde cu Data de
  inceput de exercitiu
  financiar
  7.  ERR- Anul de inceput de
  an_i = Anul( Data_I)
  exercitiu financiar nu
  Anul de inceput de exercitiu financiar  an_i>= 2023 2024 (vers.v10)
  an_i  N(4)  DA  corespunde cu Data de
  (an raportare D101)
  inceput de exercitiu
  financiar
  8.  ERR- Luna de sfarsit de
  exercitiu financiar nu
  luna  Luna de sfarsit de exercitiu financiar  N(2)  DA  luna= Luna(Data_S)
  corespunde cu Data de
  sfarsit de exercitiu financiar
  9.  ERR- Anul de sfarsit de
  an = Anul( Data_S)
  exercitiu financiar nu
  an  Anul de sfarsit de exercitiu financiar  N(4)  DA  an>=2024
  corespunde cu Data de
  sfarsit de exercitiu financiar
  9a  d_prof =(0,1,2)
  Se bifeaza daca 'PJ trece de la profit la  0- nebifat
  d_prof  micro :  1- bifa pt. (cod_obligatie =103 sau
  nu se mai  - la 31.01.2017 sau  N(1)  104) si luna=01 an=2017
  foloseste  - la 31.07.2017  2- bifa pt. (cod_obligatie =103 sau
  104) si luna=07 an=2017

  10.  trim_micro =(1,2,3,4) pt. trim I,II,III,IV  ERR- Trimestrul in care PJ
  Trimestrul in care PJ trece de la micro la
  trim_micro  N(1)  trece de la micro la profit nu
  profit
  If (trim_micro =1) then luna_i =01  corespunde cu Luna de

  2

  If (trim_micro =2) then luna_i =04  inceput de exercitiu financiar
  If (trim_micro =3) then luna_i =07
  If (trim_micro =4) then luna_i =10  ERR- Trimestrul in care PJ
  trece de la micro la profit nu
  if (cod_obligatie=102) then  se completeaza pt. tip
  trim_micro=null  impozit=102

11.  primul_an_modif =(0,1)
  ERR- Primul an fiscal
  0- NU , 1- DA
  primul_an_m  modificat nu se bifeaza
  Primul an fiscal modificat  N(1)
  odif  pt.tip_impozit=102
  if (cod_obligatie=102) then
  primul_an_modif =null
 11a  ultimul_an_modif =(0,1)
  ERR- Ultimul an fiscal
  .  0- NU , 1- DA
  ultimul_an_  modificat nu se bifeaza
  Ultimul an fiscal modificat  N(1)
  modif  pt.tip_impozit=102
  if (cod_obligatie=102) then
  ultimul_an_modif =null
12.  ERR- Data de inceput an
  modificat nu se
  completeaza pt. tip_impozit
  if (cod_obligatie=102) then
  =102
  Data_M =null
  Data_M  Data de inceput de an modificat  D(10)
  ERR- Anul din data de
  if (Data_M<>null) then
  inceput de an modificat
  Anul(Data_M)=an_i
  trebuie sa fie egal cu anul de
  raportare

13.
  ERR - Data dizolvarii cu
  lichidare
  nu poate fi completata in
  acelasi timp cu Data
  daca Data_L<>null
  dizolvarii cu lichidare
  Data dizolvarii cu lichidare  atunci Data_B = null
  Data_L  D(10)
  AAAA(Data_L)>= an
  ERR - Data dizolvarii cu
  lichidare
  nu poate fi ulterioara anului
  de sfarsit de exercitiu
  financiar

14.  Data_B  Data dizolvarii fara lichidare  D(10)

  3

  ERR - Data dizolvarii fara
  daca Data_B<>null  lichidare
  atunci Data_L = null  nu poate fi completata in
  acelasi timp cu Data
  AAAA(Data_B)>= an  dizolvarii cu lichidare

  ERR - Data dizolvarii fara
  lichidare
  nu poate fi ulterioara anului
  de sfarsit de exercitiu
  financiar
15.  If (d_alte=0 si d_prof=0)
  [
  if (Data_M<>null) then
  (
  If (primul_an_modif=1) then
  Data_I= 01.01.Anul(Data_M)
  else Data_I=Data_M
  )
  --------------
  ERR- Data de inceput de
  Data de inceput de exercitiu financiar  if (trim_micro<>null) then
  Data_I  D(10)  DA  exercitiu financiar
  (
  If trim_micro =1 then Luna(Data_I)=01
  If trim_micro =2 then Luna(Data_I)=04
  If trim_micro =3 then Luna(Data_I)=07
  If trim_micro =4 then Luna(Data_I)=10
  )
  --------------
  if (Data_M=null and trim_micro=null)
  then Data_I= 01.01.an_i
  ]
16.  ERR- Data de sfarsit de
  exercitiu financiar

  If (d_alte=0 si d_prof=0)
  [
  Data de sfarsit de exercitiu financiar
  Data_S  D(10)  DA
  if (Data_M=null) then
  (  ERR- Data de sfarsit de
  Data_S=31.12.an_i  exercitiu financiar nu poate
  if (Data_L<>null) then Data_S = Data_L  fi anterioara Datei de inceput
  if (Data_B<>null) then Data_S = Data_B
  )

  4

  -------------------------------------

  if (Data_M<>null) then
  (
  If (ultimul_an_modif=1)
  Data_S=31.12.an
  (adica an= Anul( Data_M) +1)

  else
  Data_S=Data_M+364 zile
  (sau 365 zile in an bisect)
  )

  ]
  ------------------------------

  Data_S>= Data_I
17.  AA = Anul(Data_S)
  LL = Luna(Data_S)
  ZZ = 25
  -----------------
  Daca((AA=2021 si LL=12) sau (AA>=2022 si
  AA<=2025) ) atunci LL=LL+6
  Daca(AA>=2022) atunci LL=LL+6
  altfel
  (
  daca (cod_obligatie=104) atunci
  LL=LL+2
  altfel LL=LL+3
  )  ERR- ‘Scadenta platii‘
  scadenta  Scadenta platii  DA
  C(6)

  Daca cod_obligatie=105 atunci
  scadenta = LL=LL+3 sau scadenta = LL=LL+6

  Daca d_reglem=1 atunci
  scadenta = LL=LL+3

  Daca(Data_L<>null sau Data_B <> null) atunci
  LL=LL+1

  scadenta=ZZLLAA

  5

18.  cod_bug  Cod Bugetar  C(10)  DA  20470101XX 5503XXXXXX
19.  Ex.- nr.evid.a platii :  ERR – nr.de evidenta a platii
  11103011212250413000028  invalid

  Verificare componenta si suma de control
  pentru nr_evid :
  Poz.1-2 :11
  Poz.3-5 : cod_obligatie (nomenclator)
  Poz.6-7 :01
  Poz.8-11 : LLAA
  (unde LL = Luna(Data_S) si
  AA = Anul(Data_S) )
  nr_evid  Nr evidenta a platii  N(23)  DA
  Poz.12-17 : scadenta
  Poz.18: (1,0)
  if (Data_L = null si Data_B=null)
  then poz18=0
  else  poz18=1

  Poz.19-21 : 000
  Poz.22-23 : suma primelor 21 pozitii (se
  completeaza cu 0 in fata sau se iau ultimele 2
  cifre ale sumei)
20.  totalPlata_A =suma(P1 la P53)
  totalPlata_A  Suma de control  N(15)  DA  ERR-calcul suma de control
  (nu se insumeaza rd. de sub rd. ‘din care’)
21.  ERR – nume declarant
  nume_declar  Nume declarant  C(75)  DA
  necompletat
22.  prenume_de  ERR – prenume declarant
  Prenume declarant  C(75)  DA
  clar  necompletat
23.  functie_decl  ERR – functie declarant
  Functie declarant  C(50)  DA
  ar  necompletată
24.  A.DATE DE IDENTIFICARE PLATITOR
25.  cif  Cod de identificare fiscala  N(10)  DA  Validare CIF  ERR- CIF invalid
26.  caen  CAEN  N(4)  DA  Validare CAEN  ERR – valoare invalida
27.  denumire  Denumirea  C(200)  DA
28.  C(1000
  adresa  Adresa  DA
  )
29.  telefon  Telefon  C(15)
30.  fax  Fax  C(15)
31.  email  E-mail  C(200)
32.  C.DATE DE IDENTIFICARE

  6

  IMPUTERNICIT
 32a  cifR  Cod de identificare fiscala  N(13)  Validare CF(10) si CIF(13)  ERR- CIF invalid
 32b  denR  Denumirea  C(200)
 32c  C(1000
  adrR  Adresa
  )
 32d  telR  Telefon  C(15)
 32e  faxR  Fax  C(15)
  32f  emailR  E-mail  C(200)
33.  B.DATE PRIVIND IMPOZITUL PE
  PROFIT
34.  P1  Venituri din exploatare  N(15)  P1>=0
35.  P2  Cheltuieli de exploatare  N(15)  P2>=0
36.  P3  Rezultat din exploatare (rd.1 – rd.2)  N(15)  P3=(P1-P2)  ERR calcul
37.  P4  Venituri financiare  N(15)  P4>=0
38.  P5  Cheltuieli financiare  N(15)  P5>=0
39.  P6  Rezultat financiar (rd.4 – rd.5)  N(15)  P6=(P4-P5)  ERR calcul
40.  P7  Rezultat brut (rd.3+rd.6)  N(15)  P7=(P3+P6)  ERR calcul
41.  P8  Elemente similare veniturilor, din care:  N(15)  P8>=(P081+ P082+ P083+ P084)  ERR
42.  P081  Elemente similare veniturilor potrivit art.46
  N(15)  P081>=0
  din Codul Fiscal
43.  P082  Elemente similare veniturilor din retratări  N(15)  P082>=0
44.  P083  Elemente similare veniturilor din
  reducerea sau anularea filtrelor  N(15)  P0831>=0
  prudenţiale
 44a  P084  Elemente fferen veniturilor potrivit art.25
  N(15)  P084>=0
  alin.(10) din Codul fiscal
45.  P9  Elemente similare cheltuielilor, din care:  N(15)  P9>=P91  ERR
46.  P091  Elemente similare cheltuielilor din retratări  N(15)  P091>=0
47.  P10  Rezultat după includerea elementelor
  similare veniturilor/cheltuielilor  N(15)  P10=(P7+P8-P9)  ERR calcul
  (rd.7+rd.8-rd.9)
48.  P11  Amortizare fiscală, din care:  N(15)  P11>=(P111+P112+P113)  ERR
49.  P111  Amortizare fiscală integrală a mijloacelor
  fixe destinate prevenirii accidentelor de  N(15)  P111>=0
  muncă și bolilor profesionale
50.  P112  Amortizare fiscală integrală a mijloacelor
  fixe destinate înființării și funcționării  N(15)  P112>=0
  cabinetelor medicale
51.  P113  Amortizare fiscală integrală a mijloacelor
  fixe care la data intrării în patrimoniu au o  N(15)  P113>=0
  valoare fiscală mai mică decât limita

  7

  stabilită prin hotărâre a Guvernului
52.  P12  Cheltuieli cu dobânzile şi alte costuri
  echivalente dobanzii din punct de vedere
  N(15)  P12>=(P121+P122)  ERR
  economic, din care:

53.  P121  Cheltuielile cu dobânzile şi alte costuri
  echivalente dobânzii din punct de vedere  P121>=0
  N(15)
  economic, reportate din anii precedenți,
  potrivit art.40^2 din Codul fiscal
54.  P122  Sume din anul fferen reprezentand
  P122>=0
  dobânda capitalizată inclusă în valoarea  N(15)
  contabilă a unui mijloc fix
55.  Rezerva legală deductibilă  P13>=0
  P13  N(15)
56.  P14  Provizioane fiscale  N(15)  P14>=P141
57.  P141  Filtre prudenţiale
58.  P15  Alte sume deductibile, din care:  N(15)  P15>=P151  ERR
59.  Deduceri suplimentare pentru cercetare-
  P151  N(15)  P151>=0
  dezvoltare
60.  Total deduceri
  P16  N(15)  P16=( P11+P12+P13+P14+ P15)  ERR calcul
  (rd.11+rd.12+rd.13+rd.14+rd.15)
61.  Venituri neimpozabile din dividende, din
  P17  N(15)  P17>=(P171+ P172+ P173)  ERR
  care :
62.  Venituri din dividende primite de la o
  P171  N(15)  P171>=0
  persoană juridică română
63.  Venituri din dividende primite de la o
  P172  persoană juridică străină, situată într-un  N(15)  P172>=0
  stat terţ, în condiţiile prevăzute de lege
64.  Venituri din dividende primite de la o filială
  P173  situată într-un stat membru U.E., în  N(15)  P173>=0
  condiţiile prevăzute de lege
65.  Venituri din evaluarea/ reevaluarea/
  P18  vânzarea/ cesiunea titlurilor de participare,  N(15)  P18>=0
  în condițiile prevăzute de lege
66.  Venituri din lichidarea unei alte persoane
  juridice române sau unei persoane juridice
  străine situate într-un stat cu care
  P19  N(15)  P19>=0
  România are încheiată o convenție de
  evitare a dublei impuneri, în condițiile
  prevăzute de lege
67.  P20  Alte venituri neimpozabile  N(15)  P20>=0
68.  P21  Total venituri neimpozabile  N(15)  P21=P17+P18+P19+P20  ERR calcul

  8

  (rd.17+rd.18+rd.19+rd.20)
69.  P22  Profit/pierdere (rd.10-rd.16-rd.21)  N(15)  P22=P10-P16-P21  ERR calcul
70.  Cheltuieli cu impozitul pe profit / impozitul
  pe profit la nivelul impozitului minim pe
  P23  N(15)
  cifra de afaceri si impozitul pe profit
  amânat
71.  Cheltuieli cu impozitul pe profitul/venitul
  P24  N(15)
  realizat în străinătate
72.  Dobânzi/majorări de întârziere, amenzile,
  P25  confiscările şi penalităţile datorate către  N(15)
  autorităţile române/străine
73.  P26  Cheltuieli de protocol care depăşesc limita
  N(15)
  prevăzută de lege
74.  P27  Cheltuieli de sponsorizare şi/sau mecenat,
  N(15)
  burse private, efectuate potrivit legii
75.  P28  Cheltuieli cu amortizarea contabilă  N(15)
76.  P29  Cheltuieli cu provizioanele/ajustările
  pentru depreciere şi a rezervelor peste
  N(15)
  limitele sau în alte condiții decât cele
  prevăzute de lege
77.  P30  Cheltuieli nedeductibile potrivit art.25
  N(15)
  alin.(10) din Codul Fiscal
78.  Cheltuieli cu dobânzile şi alte costuri
  echivalente dobanzii din punct de vedere
  P31  N(15)
  economic reportate pentru perioada
  următoare
79.  P32  Cheltuieli aferente veniturilor
  N(15)
  neimpozabile
80.  P33  Alte cheltuieli nedeductibile  N(15)
81.
82.  P34  Total cheltuieli nedeductibile  P34= P23+P24+P25+P26+P27+P28+P29 +
  (rd.23 la rd.33)  N(15)  P30+ P31+P32+P33  ERR calcul

83.  P35  Total profit impozabil /pierdere fiscală
  pentru anul de raportare, înainte de
  N(15)  P35=P22+P34  ERR calcul
  ajustarea cu pierderile curente
  (rd. 22 + rd. 34) (+/ -)
84.  P36  Pierdere fiscală în perioada curentă, de
  N(15)  P36>=0  ERR P36<0
  reportat pentru perioada următoare
85.  P37  Pierdere fiscală în perioada curentă
  N(15)  P37>=0  ERR P37<0
  transferată potrivit art.31 alin.(2)
86.  P38  Pierdere fiscală în perioada curentă,  N(15)  P38>=0  ERR P38<0

  9

  primită de la persoana juridică cedentă,
  potrivit art.31 alin.(2)
86a  Profit impozabil/ pierdere fiscală, înainte
  P38a=P35+P36+P37-P38
  P38a  de reportarea pierderii din anii precedenti  N(15)
  (rd.35 + rd.36 + rd.37 - rd.38) (+/ -)
  87.  Pierdere fiscală de recuperat din anii
  P39  N(15)  P39>=0  ERR P39<0
  precedenţi
87a  Pierdere fiscală de recuperat in anul  P39a>=0  ERR P39a<0
  P39a  N(15)
  curent  (V1).rd.39^1<=rd.39  ERR (V1)
  88.  Profit impozabil aferent anului de  Daca (P38a>=0 si P39a>=0 si P38a-P39a>0)
  raportare  Atunci P40=P38a-P39a
  P40  rd.40=rd.38^1 (profit) –  N(15)  Altfel P40=0  ERR calcul
  rd.39^1(pierdere) >=0

88a  Pierdere fiscală aferenta anului de  Daca (P38a<0) Atunci P40a= -P38a
  P40a  raportare rd.40^1=rd.38^1(pierdere)>=0  N(15)  Altfel P40a=0

  89.  Total impozit pe profit  ERR calcul
  P41=(P411+P412)
  (rd.41.1+rd.41.2)
  P41  N(15)
  ATT
  P41>0 daca P40>0
  P41<=0 si P40>0
  90.  Impozit aferent profitului ce se impune cu
  P411  cota de 16%  N(15)  P411>=0  ERR P411<0

  91.  Impozit de 5% aplicat veniturilor din
  P412>=0
  activităţi de natura barurilor de noapte,  ERR P412<0
  P412  N(15)  Daca d_grup=1 atunci P412=0/null
  cluburilor de noapte, discotecilor sau  ERR grup
  cazinourilor
  92.  Total credit fiscal
  P42  N(15)  P42=(P421+P422+P423)  ERR calcul
  (rd.42.1+rd.42.2+rd.42.3)
  93.  Credit fiscal extern
  P421>=0  ERR P421<0
  P421  N(15)
  (V2.)rd.42.1<=rd.41  ERR (V21)

  94.  P422  Impozit pe profit scutit, din care:  N(15)  P422>=P4221+ P4222  ERR
  95.  Impozit pe profitul scutit, potrivit art.22 din
  P4221  N(15)  P4221>=0  ERR P4221<0
  Codul fiscal
  96.  Impozit pe profitul scutit, potrivit art.22^1  P4222>=0  ERR P4222<0
  P4222  din Codul fiscal  N(15)
  (V3).rd.42.2<=rd.41-rd.42.1  ERR (V3)
  97.  Scutiri şi reduceri de impozit pe profit
  P423>=P4231  ERR
  P423  calculate potrivit legislaţiei în vigoare,  N(15)
  (V4).rd.42.3<=rd.41-rd.42.1-rd.42.2  ERR (V4)
  din care:
  98.  P4231  Impozit pe profit scutit potrivit Legii  N(15)  P4231>=0  ERR P4231<0

  10

  cooperatiei agricole nr.566/2004
  99.  Sume reprezentând sponsorizare şi/sau
  P43>=P431+P432  ERR
  P43  mecenat, burse private, în limita  N(15)
  (V5).rd.43<=20% * (rd.41-rd.42)  ERR (V5)
  prevăzută de lege, din care :
 100.  P431  - din anul curent  N(15)
 101.  P432  - reportate din perioada precedentă  N(15)
101a  Valoarea rezultata prin aplicarea cotei de
  16% asupra deducerii suplimentare pentru
  P43a  N(15)  P43a>=0
  cercetare-dezvoltare, potrivit OUG nr115/
  2024
 102.  Alte sume care se scad din impozitul pe
  P44  N(15)  (V6).rd.44<=rd.41-(rd.42+rd.43)  ERR
  profit, potrivit legislatiei in vigoare
 103.  Reducerea impozitului pe profit conform
  P45  N(15)  (V7).rd.45<=rd.41-(rd.42+rd.43+rd.44)  ERR
  OUG nr. 153/ 2020
 104.  Impozit pe profit determinat pentru
  efectuarea comparatiei cu impozitul minim  P46>=0
  P46  N(15)  ERR P46<0
  pe cifra de afaceri, potrivit art.18^1 alin.(5)
  din Codul fiscal
104a  Impozit pe profit la nivelul impozitului
  P47>=0
  P47  minim pe cifra de afaceri, potrivit  N(15)  ERR P47<0
  art.18^1 alin.(5) din Codul fiscal
 105.  Impozit pe profit anual datorat/ impozit  Daca (P46>P47) atunci P48=P481
  pe profit la nivelul impozitului minim pe  Altfel P48=P482
  cifra de afaceri anual  P48=P481+P482
  ERR calcul
  (rd.48=rd.48.1 + rd.48.2)
  P48  N(15)  ERR (V8)
  (0 pt.grup fiscal)
  ERR grup
  (V8).rd.48=rd.48.1 sau rd.48=rd.48.2

  Daca d_grup=1 atunci P48=0/null
 106.  Impozit pe profit anual datorat  Var v1= P41-P42-P43-P44-P45>=0
  (rd.41-rd.42-rd.43-rd.44-rd.45)>=0,
  daca rd.46>=rd.47  Daca ((P46=0 sau P46=null) si (P47=0 sau
  (0 pt.grup fiscal)  P47=null)) Atunci P481=v1
  ERR calcul
  P481  N(15)  Altfel
  ERR grup
  Daca (P46>=P47) Atunci P481=v1

  Daca P481<0 atunci P481=0
  Daca d_grup=1 atunci P481=0/null
106a  Impozit pe profit la nivelul impozitului  Var v1= P47-P421-P431-P43a>=0
  minim pe cifra de afaceri, anual datorat  ERR calcul
  P482  N(15)
  potrivit art.18^1 din Codul fiscal  Daca ((P46=0 sau P46=null) si (P47=0 sau  ERR grup
  (rd.47-rd.42.1-rd.43.1-rd.43^1)>=0,  P47=null)) Atunci P482=v1

  11

  daca rd.47>=rd.46  Altfel
  (0 pt.grup fiscal)  Daca (P47>P46) Atunci P482=v1

  Daca P482<0 atunci P482=0
  Daca d_grup=1 atunci P482=0/null
  107.  Impozit pe profit/ impozit pe profit la
  nivelul impozitului minim pe cifra de
  P49  afaceri, stabilit în urma inspecţiei fiscale  N(15)  P49>=0  ERR P49<0
  pentru anul fiscal de raportare si care se
  regăseste in indicatorii din formular
  108.  Impozit pe profit/ impozit pe profit la
  nivelul impozitului minim pe cifra de
  afaceri, declarat pentru anul de raportare
  P50  N(15)  Daca d_grup=1 atunci P50=0/null  ERR grup
  prin formularul 100 / impozit reţinut la
  sursă în anul de raportare
  (0 pt.grup fiscal)
  109.  Diferenţa de impozit pe profit datorat
  Daca d_grup=1 atunci P51=0/null
  P51  urmare restituirii sponsorizarii/ bursei  N(15)
  private/ mecenatului
  110.  Diferenţa de impozit pe profit datorat  Daca (P48+P51)–(P49+P50)>=0 atunci
  (rd.48 + rd.51) - (rd.49 + rd.50) >=0  P52=(P48+P51)–(P49+P50)
  ERR calcul
  P52  (0 pt.grup fiscal)  N(15)
  ERR grup
  Daca d_grup=1 atunci P52=0/null

  111.  Diferenţa de impozit pe profit de
  recuperat  Daca (P49+P50)–(P48+P51)>=0 atunci
  (rd.49 + rd.50) - (rd.48 + rd.51) >=0  P53=(P49+P50)–(P48+P51)
  (0 pt.grup fiscal)  ERR calcul
  P53  N(15)  Daca d_grup=1 atunci P53=0/null
  ERR grup
  (P52 si P53 se exclud reciproc)

  112.  </declaratie101
  >

Validari suplimentare :V1-V8
Coduri CAEN – lista de valori 01.01.2025

Nomenclator cod_obligatie:

  12

Nr  Cod  Denumire creanţă fiscală  Temei legal
crt  Impozit
1  102  Plăţi anticipate, în contul impozitului pe profit anual, datorate de  art.13 şi art.34 din Legea nr.571/2003 privind Codul
  societăţi comerciale bancare, persoane juridice române şi de  fiscal, cu modificările şi completările ulterioare
  sucursalele din România ale băncilor, persoane juridice străine
2  103  Impozit pe profit datorat de persoane juridice române, altele decât  art.13 şi art.34 din Legea nr.571/2003 privind Codul
  cele de la pct.1  fiscal, cu modificările şi completările ulterioare
3  104  Impozit pe profit anual (agric., ONG-uri)  art.13 şi art.34 alin. 5 lit. b) si c) din Legea
  nr.571/2003 privind Codul fiscal, cu modificările şi
  completările ulterioare
4  105  Impozit pe profit datorat de persoane juridice străine, altele decât  art.13 lit.b), c) şi d) şi art.34 din Legea nr.571/2003
  cele de la pct.1  privind Codul fiscal, cu modificările şi completările
  ulterioare

  N1 – Nomenclator state UE
Cod  Descriere
AT  AT-AUSTRIA
BE  BE-BELGIA
BG  BG-BULGARIA
CZ  CZ-CEHIA
CY  CY-CIPRU
HR  HR-CROATIA
DK  DK-DANEMARCA
EE  EE-ESTONIA
FI  FI-FINLANDA
FR  FR-FRANTA
DE  DE-GERMANIA
EL  EL-GRECIA
IE  IE-IRLANDA
IS  IS-ISLANDA
IT  IT-ITALIA
LV  LV-LETONIA
LU  LU-LUXEMBURG
LT  LT-LITUANIA
MT  MT-MALTA
NL  NL-OLANDA

  13

PL  PL-POLONIA
PT  PT-PORTUGALIA
GB  GB- REGATUL UNIT AL
  MARII BRITANII SI AL
  IRLANDEI DE NORD
SI  SI-SLOVENIA
SK  SK-SLOVACIA
ES  ES-SPANIA
SE  SE-SUEDIA
HU  HU-UNGARIA

 Obs.
 - Bifa 'PJ trece de la micro la profit' foloseste la corelatia dintre declaratiile D101 anuala si D100 trimestriale.
 - Pentru tip imp.=104 nu se depune D100.

  14

---
kind: "structura"
title: "D301: structura fișierului XML și validările (Decont special de taxă pe valoarea adăugată)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/301.html"
version: "301 - versiunea 5 - Decont special de taxa pe valoarea adăugată, conform OPANAF 592/2016 - pentru perioada de raportare începând cu ianuarie 2013 - publicat în data de 15.02.2016 soft A actualizat în data de 04.12.2026 soft J* actualizat în data de 22.10.2020 Anexa validări Schema XSD actualizat în data de 30.01.2020"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D301_2026_041226.pdf"
file: "anaf/files/structura_D301_2026_041226.pdf"
file_sha256: "5728bd61e4547fb86989fc11375c7610984d6c693219d87250efc63b74d743ce"
last_modified: "2026-12-04"
observed_at: "2026-12-19"
---

# D301: structura fișierului XML și validările (Decont special de taxă pe valoarea adăugată)

  Structura fişier XML pentru declaratia 301

  UniversalCode= D301_A2.0.0 (din 01/01/2016)
  UniversalCode= D301_A1.0.0 (din 28/01/2013)

  Data  Nr. crt.  Elemente/ atribute  Denumire câmp  Tip şi lungime  Câmp  Câmp
modificării  câmp  obligatoriu  calculat  Formule şi restricţii  Erori

  1.  <declaratie301>
  2.  Perioada de raportare -  ERR- luna raportare
  luna  N(2)  DA  luna=(1,12 )
  luna  necompletata
  3.  ERR- an raportare
  an  Perioada de raportare - an  N(4)  DA  an >= 2013
  necompletat
  4.  d_rec =(0,1,2)
  ERR- camp rectificativa
  0-initiala,
  necompletat
 04.12.26  d_rec  Declaratie rectificativa  N(1)  DA  1-rectificativa
  ERR- camp rectificativa
  2-rectificativa cu notificare
  valoare invalida
  d_rec =2 daca d_recN=1
  4a  Declaratie rectificativã ca
 04.12.26  d_recN  urmare a unei notificari de  N(1)  d_recN =1,null
  conformare
  5.  mijl_trans=(0,1)
  Declaratie pt achizitii
  0-NU  ERR- camp necompletat
  mijl_trans  intracomunitare de mijloace  N(1)  DA  DA
  1-DA (caz in care se  ERR- valoare invalida
  de transport noi
  completeaza sectiunea 2)
  5b  temei  Temeiul legal  N(1)  DA  DA
  1- articolul 105 alin. (6)
  litera a) din Legea
  nr.207/2015 privind Codul
  de procedura fiscala , cu
  temei=(0,1,2)
  modificarile si completarile
  temei=0 daca nu s-a bifat
 01.01.16  ulterioare
  daca d_rec=0 atunci temei#1
  2 - articolul 105 alin. (6)
  litera b) din Legea
  nr.207/2015 privind Codul
  de procedura fiscala , cu
  modificarile si completarile
  ulterioare
  6.  I.DATE DE IDENTIFICARE
  A PERSOANEI
  IMPOZABILE

  1

7.  Formula de validare CNP sau  ERR- cui necompletat
  cif  Cod de identificare fiscală  C(13)  DA
  CF  ERR- cui nu este valid
8.  denumire  Denumire  C(200)  DA  ERR-camp necompletat
9.  adresa  Domiciliu fiscal  C(1000)
10.  telefon  Telefon  N(15)
11.  fax  Fax  N(15)
12.  email  E-mail  C(200)
13.  ERR – banca necompletată
  banca  Banca  C(50)  DA  ERR – banca contine
  caracterele , #
14.  ERR – cont necompletat
  cont  Cont  C(50)  DA  ERR – contul contine
  caracterele , #
15.  Persoane care nu sunt
  pers_inreg:=(1,2)
  înregistrare în scopuri de
  1- Persoane care nu sunt
  TVA/
  înregistrare în scopuri de TVA
  Persoane care sunt
  pers_inreg  N(1)  DA  DA  2- Persoane care sunt
  înregistrate conform
  înregistrate conform art.1531
  art.1531 din Codul Fiscal
  din Codul Fiscal numai pentru
  numai pentru achiziţii
  achiziţii intracomunitare
  intracomunitare
16.  Ex.- nr.evid.a platii :
  10301010912251012000029
  Verificare componenta si
  suma de control pentru
  nr_evid :
  Poz.1-2 :10
  Poz.3-5 : 301 (nomenclator)
  Poz.6-7 :01
  Poz.8-11 : LLAA (per.de
  raportare)
  nr_evid  Numarul de evidenta a platii  C(23)  DA  DA  ERR- valoare invalida
  Poz.12-17 : ZZLLAA
  (scadenta platii)
  Poz.18:
  0 daca mij_transp=0
  1 daca mij_transp=1
  Poz.19-21: 000
  Poz.22-23 : suma primelor 21
  pozitii (se completeaza cu 0 in
  fata sau se iau ultimele 2 cifre
  ale sumei)
17.  Rezumat - totaluri
18.  baza1  Total baza de impozitare S1  N(15.2)  DA  DA  baza1=sum(baza) pt.  ERR- calcul eronat

  2

  tip_operatie=1
19.  DA  tva1=sum(tva) pt.
  tva1  Total TVA datorat S1  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=1
20.  DA  baza2=sum(baza) pt.
  baza2  Total baza de impozitare S2  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=2
21.  DA  tva2=sum(tva) pt.
  tva2  Total TVA datorat S2  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=2
22.  DA  baza3=sum(baza) pt.
  baza3  Total baza de impozitare S3  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=3
23.  DA  tva3=sum(tva) pt.
  tva3  Total TVA datorat S3  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=3
24.  Total baza de impozitare S4  DA  baza4=sum(baza) pt.
  baza4  N(15.2)  DA  ERR- calcul eronat
  (S4=S4.1+S4.2)  tip_operatie=4
25.  Total TVA datorat S4  DA  tva4=sum(tva) pt.
  tva4  N(15.2)  DA  ERR- calcul eronat
  (S4=S4.1+S4.2)  tip_operatie=4
26.  Total baza de impozitare  DA  baza5=sum(baza) pt.
  baza5  N(15.2)  DA  ERR- calcul eronat
  S4.1  tip_operatie=5
27.  DA  tva5=sum(tva) pt.
  tva5  Total TVA datorat S4.1  N(15.2)  DA  ERR- calcul eronat
  tip_operatie=5
28.  totalPlata_A = INT(baza1
  +baza2+ baza3+baza4+
  totalPlata_A  Suma de control  N(15)  DA  DA  ERR-calcul suma de control
  baza5+ tva1+tva2+tva3+tva4
  +tva5)
29.  nume_declarant  Nume Declarant  C(75)  DA  ERR- camp necompletat
30.  prenume_declarant  Prenume Declarant  C(75)  DA  ERR- camp necompletat
31.  functia_declarant  Functia declarantului  C(50)  DA  ERR- camp necompletat
32.  DATE PRIVIND
  <sectiune>  1-n aparitii
  OBLIGATIA DE PLATA
33.  DA  tip_operatie =(1,2,3,4,5)  ERR- camp necompletat
  tip_operatie  N(1)
  Lista de valori
34.  nr_doc  Numar document  C(20)  DA  ERR- camp necompletat
35.  data_doc  Data document  C(10)  DA  Format ZZ.LL.AAAA  ERR- camp necompletat
36.  val_valuta  Valoare in valuta  N(15.2)  DA  ERR- camp necompletat
37.  tip_valuta  Tip valuta  C(3)  DA  Lista de valori  ERR- camp necompletat
38.  curs_valutar  Curs de schimb  N(15.4)  DA  ERR- camp necompletat
39.  DA  baza=round(val_valuta*  ERR- camp necompletat
  baza  Baza de impozitare  N(15.2)
  curs_valutar,0)  ERR- calcul eronat
40.  tva  TVA datorat  N(15.2)  DA  ERR- camp necompletat
41.  </sectiune>
42. 3.
  </ declaratie301>

  3

  Lista de valori pt. tip_operatie
tip_opera
  Explicatie
  tie
  Sectiunea1. Achizitii intracomunitare de bunuri taxabile- altele decat mijloace de transport noi si produse
  1
  accizabile
  2  Sectiunea2. Achizitii intracomunitare de mijloace de transport noi
  3  Sectiunea3. Achizitii intracomunitare de produse accizabile
  4  Secţiunea 4. Operaţiuni prevăzute la art.150 alin.(2), (3), (5) si (6) din Codul fiscal
  5  Sectiunea4.1. Achizitii de servicii intracomunitare pentru care beneficiarul este obligat la plata TVA cf. art.150

  Lista de valori pt. tip_valuta
  . tip_valuta
  EUR
  USD
  AUD
  CAD
  CHF
  CZK
  DKK
  EGP
  GBP
  HUF
  JPY
  MDL
  NOK
  PLN
  RON
  SEK
  TRY
  XDR
  BGN

  4

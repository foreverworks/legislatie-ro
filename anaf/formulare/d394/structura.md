---
kind: "structura"
title: "D394: structura fișierului XML și validările (Declarație informativă privind livrările, prestările și achizițiile efectuate pe teritoriul național)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/394.html"
version: "394 Declaraţie informativă privind livrările/prestările şi achiziţiile efectuate pe teritoriul naţional - utilizat începând cu declararea obligaţiilor fiscale aferente lunii august 2025 - publicat în 15.09.2025 soft A soft J* Anexa validări Schema XSD"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structD394_15092025.pdf"
file: "anaf/files/structD394_15092025.pdf"
file_sha256: "82b49cb5a2ed3ba42a8f436537b38ee25f930c4a4a4b98f854aab285cedc237f"
last_modified: "2025-09-16"
observed_at: "2026-12-19"
---

# D394: structura fișierului XML și validările (Declarație informativă privind livrările, prestările și achizițiile efectuate pe teritoriul național)

Data  Nr. crt.  Elemente/ atribute  Denumire câmp  Tip şi  Câmp  Câmp
modifică  lungime  obligatoriu  calcul
  Formule şi restricţii  Erori
rii  câmp  at

  1.  <declaratie394>
  2.  luna  Perioada de raportare - Luna  N(2)  DA  1>=luna <=12  ERR - luna raportare
  3.
  an >= 2016
  an  Perioada de raportare - An  N(4)  DA  ERR - an raportare

  4.  tip_D394 in (L,T,S,A)  ERR –
  tip_D394=T si luna #
  (02,03,05,06,08,09,11,12) tip_decont =
  Atentie pentru  S si luna # (06,12)
  platitorii de TVA  tip_decont = A si luna #12
  TRIMESTRIAL si
  achizitii
  intracomunitare!
  Daca in lunile 02,05,08
  sau 11 se opereaza
  achizitii intracomunitare,
  pentru aceste luni se va
  incarca decont
  TRIMESTRIAL, cu
  valoarea cumulata din
  Tip D394
  tip_D394  C(1)  DA  lunile 01+02, 04+05,
  ( lunar/ trimestrial/ semestrial/ anual)
  07+08, respectiv 10+11
  Decontul urmator va
  trebui sa fie LUNAR
  (pentru lunile
  03,06,09,12).

  tip_D394 = T daca
  luna_r in
  (02,03,05,06,08,09,11,1
  2)
  tip_D394 = S daca
  luna_r in (06,12)
  tip_D394 = A daca
  luna_r =12
  5.  =0 sistem normal de  ERR- valoare eronata
  TVA  ERR- camp obligatoriu
  sistemTVA  Sistemul de TVA utilizat de societate  N(1)  DA
  =1 sistem de TVA la
  incasare

  6.  =0 NU  ERR valoare eronata
  =1 DA  ERR camp obligatoriu
  Daca op_efectuate = 1
  Daca au fost efectuate operatiuni in  si nu s-au introdus
  op_efectuate  N(1)  DA
  perioada de raportare  date
  Daca op_efectuate = 0
  si s-au introdus date

  6.a  Au fost efectuate operatiuni cu
01.09.202  =0 NU
0
  prsAfiliat  persoane afiliate in perioada de  N(1)  DA
  =1 Da
  raportare
  7.  nume_declar  Nume declarant  C(75)  DA  ERR - nume declarant necompletat
  8.  prenume_declar  Prenume declarant  C(75)  DA  ERR - prenume declarant necompletat
  9.  functie_declar  Functie declarant  C(50)  DA  ERR – functie declarant necompletată
  10.  <identificare>  1 aparitie
  11.  cui  Cod de înregistrare în scopuri de tva  N(10)  DA  Verificare cui  ERR - cui invalid sau inexistent
08.06.16  11.a  caen  Cod caen al activitatii desfasurate  C(4)  DA  ERR
  12.  den  Denumire sau Nume şi Prenume  C(200)  DA  ERR - denumire necompletată
  13.  adresa  Adresă domiciliu fiscal  C(1000)  DA  ERR – adresă necompletată
18.11.16  14.  telefon  Telefon domiciliu fiscal  C(15)  DA
  15.  fax  Fax domiciliu fiscal  C(15)
  16.  mail  E-mail domiciliu fiscal  C(200)
  17.  totalPlata_A =
  nrCui1+nrCui2+nrCui3+
  nrCui4 +  ERR – suma de control – mod de calcul
13.05.16  totalPlata_A  Suma de control  N(15)  DA  DA
  rezumat2(bazaL+  eronat
  bazaA+bazaAI)

  18.  </identificare>
  19.
  <idReprezentant>  0-1 aparitii

  20.  cifR  Cod de identificare fiscală reprezentant  N(13)  Verificare cif  ERR - cui invalid
  21.  Denumire sau Nume şi Prenume
  denR  reprezentant
  C(200)  DA
21.04.16  22.  functie_reprez  Calitatea reprezentantului  C(100)  DA
  23.  adresaR  Adresă reprezentant  C(1000)  DA
  24.  telefonR  Telefon reprezentant  C(15)
  25.  faxR  Fax reprezentant  C(15)
  26.  mailR  E-mail reprezentant  C(200)
  27.  =0 persoana juridica  ERR- camp necompletat
  tip_intocmit  Tipul persoanei care a intocmit declaratia  N(1)  DA  ERR- valoare eronata
  =1 persoana fizica

  28.  Denumire/nume si prenume persoana care
  den_intocmit
  intocmeste declaratia
  C(75)  DA  ERR- camp necompletat
  29.  Validare CIF  ERR- camp necompletat
  Daca tip_intocmit = 1  ERR- valoare eronata
  cif_intocmit  CIF intocmit  N(13)  DA
  atunci cif_intocmit este  ERR- Daca tip intocmit este persoana fizica
  CNP sau NIF  atunci cif_intocmit trebuie sa fie CNP
  30.  Daca tip_intocmit= 0
  atunci
  calitate_intocmit<>null  ERR Calitatea intocmitului este obligatorie
  pentru tip_intocmit persoana juridica
  calitate_intocmit  Calitatea intocmitului  C(75)  ERR calitatea intocmitului este obligatorie
  Daca tip_intocmit= 1 si  daca tip intocmit este persoana fizica si nu s-
  functie_intocmit=null  a completat functia intocmitului
  atunci
  calitate_intocmit<>null
  31.  Daca tip_intocmit= 0
  atunci
  functie_intocmit=null  ERR Functia intocmitului nu se completeaza
  pentru tip_intocmit persoana juridica
  functie_intocmit  Functia in cadrul persoanei impozabile  C(75)  ERR functia intocmitului este obligatorie daca
  Daca tip_intocmit= 1 si  tip intocmit este persoana fizica si nu s-a
  calitate_intocmit=null  completat calitatea intocmitului
  atunci
  functie_intocmit<>null
  32.  Optiune referitoare la consultarea de catre  =0- NU
  persoana impozabila a tranzactiilor derulate  =1- DA
  optiune
  cu aceasta prin intermediul aplicatiilor puse
  N(1)  DA  ERR valoare eronata
  la dispozitie de ANAF
  33.  Schimbarea optiunii referitoare la
  consultarea de catre persoana impozabila a  =1 sau null
24.06.16  schimb_optiune  tranzactiilor derulate cu aceasta prin  N(1)  Dacă schimb_optiune=1  ERR- valoarea eronata
  intermediul aplicatiilor puse la dispozitie de  atunci optiune = 1
  ANAF in sensul ca este de acord
  34.  </idReprezentant>
  35.  (tip_partener, cota) unic
  Rezumat pe fiecare tip partener operatiuni si  pe rezumat
  (tip_partener,cota, tip_N,  ERR sectiune rezumat1 nedeclarata pt
21.04.16  <rezumat1>  fiecare cota
  document_N) unic pt  (tip_partener, cota)
  0-n aparitii
  tip_partener=2

  36.  =1 persoane impozabile
  inregistrate in scopuri
  de TVA in Romania
  ERR valoare eronata
  tip_partener  Tipul partenerului implicat in operatiune  N(1)  DA
  =2 persoane
  neinregistrate in scopuri
  de TVA

  = 3 persoane nestabilite
  in Romania care sunt
  stabilite in alt stat
  membru, neinregistrate
  si care nu sunt obligate
  sa se inregistreze in
  scopuri de TVA in
  Romania

  =4 persoane nestabilite
  in Romania,
  neinregistrate si care nu
  sunt obligate sa se
  inregistreze in scopuri
  de TVA in Romania,
  nestabilite pe teritoriul
  UE
  37.  cota in (0, 5, 9, 20, 24,
01.07.16  cota  Cota TVA-ului aplicata  N(2)  DA  19, 21, 11 )  ERR

  38.
  Σ
  facturiL= op1(nrFact)
  Nr facturi aferente livrarilor de bunuri/prestari  pentru op1(tip)=L si
  servicii efectuata de catre persoana  op1(cota)=cota si
  facturiL  impozabila cu exceptia celor pt care au fost
  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  emise facturi simplificate  ner
  null pt cota =0
  <>null pt cota<>0
  39.
  Σ
  bazaL= op1(baza)
  Valoarea totala a bazei impozabile aferenta  pentru op1(tip)=L si
  livrarilor de bunuri/prestari servicii efectuata  op1(cota)=cota si
  bazaL  de catre persoana impozabila cu exceptia
  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  celor pt care au fost emise facturi simplificate  ner
  null pt cota =0
  <>null pt cota<>0
  40.
  Σ
  tvaL= op1(tva)
  Valoarea totala a TVA aferenta livrarilor de  pentru op1(tip)=L si
  bunuri/prestari servicii efectuata de catre  op1(cota)=cota si
  tvaL  persoana impozabila cu exceptia celor pt
  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  care au fost emise facturi simplificate  ner
  null pt cota =0
  <>null pt cota<>0
  41.  Nr facturi aferente livrarilor de bunuri/prestari
21.04.16  servicii pt operatiunile derulate în regim  Σ
  facturiLS= op1(nrFact)
31.05.16  facturiLS  special pt agentiile de turism, pt bunurile  N(15)  DA  pentru op1(tip)=LS si  ERR – mod calcul eronat
08.07.16  second-hand, opere de artă, obiecte de  op1(cota)=cota si
  colecție și antichitati  op1(tip_partener)=tip_parte

  ner
  <>null pt cota =0 și
  document_N=1 și
  tip_partener=2
  <>null pt cota =0 și
  tip_partener<>2
  null altfel;
  42.
  Σ
  bazaLS= op1(baza)
  pentru op1(tip)=LS si
  Valoarea totala a bazei impozabile aferenta  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  livrarilor de bunuri/prestari serviciipt
21.04.16  operatiunile derulate în regim special pt  ner
  bazaLS  agentiile de turism, pt bunurile second-hand,
  N(15)  DA  <>null pt cota =0 și  ERR – mod calcul eronat
31.05.16
  opere de artă, obiecte de colecție și  document_N=1 și
  antichitati  tip_partener=2
  <>null pt cota =0 și
  tip_partener<>2
  null altfel
  43.
  Σ
  facturiA= op1(nrFact)
  pentru op1(tip)=A si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  Nr facturi aferente achizitiilor de bunuri si
  ner
  servicii de la persoane impozabile care
  facturiA  aplica sistemul normal de TVA, cu excepția
  N(15)  DA  ERR – mod calcul eronat
  celor pt care s-au primit facturi simplificate  <>null pt tip_partener=1
  și cota<>0;
  altfel =null

  44.
  Σ
  bazaA= op1(baza)
  pentru op1(baza)=A si
  op1(cota)=cota si
  Valoarea totala a bazei impozabile aferenta  op1(tip_partener)=tip_parte
  achizitiilor de bunuri si servicii de la  ner
  bazaA  persoane impozabile care aplica sistemul  N(15)  DA  ERR – mod calcul eronat
  normal de TVA, cu excepția celor pt care s-
  au primit facturi simplificate  <>null pt tip_partener=1
  și cota<>0;
  altfel =null

  45.
  Valoarea totala a TVA aferenta achizitiilor de  Σ
  tvaA= op1(tva)
  bunuri si servicii de la persoane impozabile  pentru op1(tip)=A si
  tvaA  care aplica sistemul normal de TVA, cu  N(15)  DA  op1(cota)=cota si  ERR – mod calcul eronat
  excepția celor pt care s-au primit facturi  op1(tip_partener)=tip_parte
  simplificate  ner

  <>null pt tip_partener=1
  și cota<>0;
  altfel =null
  46.
  Σ
  facturiAI= op1(nrFact)
  Nr facturi aferente achizitiilor de bunuri si  pentru op1(tip)=AI si
  servicii de la persoane impozabile care  op1(cota)=cota si
  facturiAI  aplica sistemul de TVA la incasare, cu  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  excepția celor pt care s-au primit facturi  ner
  simplificate  <>null pt tip_partener=1
  și cota<>0;
  altfel =null
  47.
  Σ
  bazaAI= op1(baza)
  Valoarea totala a bazei impozabile aferenta  pentru op1(tip)=AI si
  achizitiilor de bunuri si servicii de la  op1(cota)=cota si
  bazaAI  persoane impozabile care aplica sistemul de  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  TVA la incasare, cu excepția celor pt care s-  ner
  au primit facturi simplificate  <>null pt tip_partener=1
  și cota<>0;
  altfel =null
  48.
  Σ
  tvaAI= op1(tva)
  Valoarea totala a TVA aferenta achizitiilor de  pentru op1(tip)=AI si
  bunuri si servicii de la persoane impozabile  op1(cota)=cota si
  tvaAI  care aplica sistemul de TVA la incasare, cu  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  excepția celor pt care s-au primit facturi  ner
  simplificate  <>null pt tip_partener=1
  și cota<>0;
  altfel =null
  49.
  Σ
  facturiAS= op1(nrFact)
  Nr facturi aferente achizitiilor de bunuri și  pentru op1(tip)=AS si
  serviciiefectuate de la persoane impozabile  op1(cota)=cota si
  care aplica regimul special pt agentiile de  op1(tip_partener)=tip_parte
21.04.16  facturiAS  turism, pt bunurile second-hand, opere de
  N(15)  DA  ERR – mod calcul eronat
  ner
  artă, obiecte de colecție și antichitati și care  <>null pt tip_partener=1
  aplica sistemul normal de TVA  și cota=0
  altfel =null
  50.
  Valoarea totala a bazei impozabile aferenta
  Σ
  bazaAS= op1(baza)
  achizitiilor de bunuri și serviciiefectuate de la  pentru op1(tip)=AS si
  persoane impozabile care aplica regimul  op1(cota)=cota si
21.04.16  bazaAS  special pt agentiile de turism, pt bunurile  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  second-hand, opere de artă, obiecte de  ner
  colecție și antichitati și care aplica sistemul  <>null pt tip_partener=1
  normal de TVA  și cota=0
  altfel =null
  51.  Nr facturi aferente achizitiilor de bunuri și
21.04.16  facturiASI  serviciiefectuate de la persoane impozabile
  N(15)  DA  facturiASI=Σ  ERR – mod calcul eronat

  care aplica regimul special pt agentiile de  op1(nrFact)
  turism, pt bunurile second-hand, opere de  pentru op1(tip)=ASI si
  artă, obiecte de colecție și antichitati și care  op1(cota)=cota si
  aplica sistemul de TVA la incasare  op1(tip_partener)=tip_parte
  ner
  <>null pt tip_partener=1
  și cota=0;
  altfel =null
  52.
  Valoarea totala a bazei impozabile aferenta
  bazaASI=Σ op1(baza)
  achizitiilor de bunuri și serviciiefectuate de la  pentru op1(tip)=ASI si
  persoane impozabile care aplica regimul  op1(cota)=cota si
21.04.16  bazaASI  special pt agentiile de turism, pt bunurile  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  second-hand, opere de artă, obiecte de  ner
  colecție și antichitati și care aplica sistemul  <>null pt tip_partener=1
  de TVA la incasare  și cota=0;
  altfel =null
  53.
  Σ
  facturiV= op1(nrFact)
  pentru op1(tip)=V si
  op1(cota)=cota si
  Nr facturi aferente livrarilor de bunuri/prestari  op1(tip_partener)=tip_parte
22.07.16  facturiV  de servicii efectuate pentru care se aplica  N(15)  DA  ner  ERR – mod calcul eronat
  taxarea inversa
  <>null pt tip_partener=1
  și cota=0;
  altfel =null
  54.
  bazaV=  Σ op1(baza)
  pentru op1(tip)=V si
  Valoarea totala a bazei impozabile aferenta  op1(cota)=cota si
  livrarilor de bunuri/prestari de servicii  op1(tip_partener)=tip_parte
22.07.16  bazaV  efectuate pentru care se aplica taxarea
  N(15)  DA  ERR – mod calcul eronat
  ner
  inversa  <>null pt tip_partener=1
  și cota=0;
  altfel =null
  55.
  tvaV=  Σ  op1(tva)
  pentru op1(tip)=V si
  Valoarea totala a TVA aferenta livrarilor de  op1(cota)=cota si
22.07.16  tvaV  bunuri/prestari de servicii efectuate pentru  N(15)  DA  op1(tip_partener)=tip_parte  ERR – mod calcul eronat
  care se aplica taxarea inversa  ner
  <>null pt tip_partener=1
  și cota<>0;
  altfel =null
  56.
  Σ
  facturiC= op1(nrFact)
  Nr facturi aferente achizitiilor de bunuri si  pentru op1(tip)=C si
  facturiC  servicii pentru care se aplica taxarea inversa
  N(15)  DA  op1(cota)=cota si  ERR – mod calcul eronat
  op1(tip_partener)=tip_parte
  ner

  <>null pt
  tip_partener=1,3,4 și
  cota<>0;
  altfel =null
  57.
  bazaC=  Σ op1(baza)
  pentru op1(tip)=C si
  op1(cota)=cota si
  Valoarea totala a bazei impozabile aferenta  op1(tip_partener)=tip_parte
  bazaC  achizitiilor de bunuri si servicii pentru care  N(15)  DA  ner  ERR – mod calcul eronat
  se aplica taxarea inversa  <>null pt
  tip_partener=1,3,4 și
  cota<>0;
  altfel =null
  58.
  tvaC=  Σ  op1(tva)
  pentru op1(tip)=C si
  op1(cota)=cota si
  Valoarea totala a TVA aferenta achizitiilor de  op1(tip_partener)=tip_parte
  tvaC  bunuri si servicii pentru care se aplica  N(15)  DA  ner  ERR – mod calcul eronat
  taxarea inversa  <>null pt
  tip_partener=1,3,4 și
  cota<>0;
  altfel =null
  59.
  Σ
  facturiN= op1(nrFact)
  pentru op1(tip)=N si
  op1(cota)=cota și
  și
  Nr documente pt achizitiilor de bunuri si  op1(tip_document)=docum
21.04.16
  facturiN  servicii , cu excepția celor pt care s-au primit  N(15)  ent_N si  ERR – mod calcul eronat
  facturi simplificate pt tip_partener=2  op1(tip_partener)=tip_parte
  ner (=2)
  <>null pt tip_partener=2
  și cota=0
  altfel =null
  60.  1= facturi
  2= borderouri
  3= file carnet
  comercializare
21.04.16  4=contracte
21.06.16  document_N  Tip document N  N(1)  5= alte documente  ERR – mod calcul eronat
27.10.16  document_N=op1(tip_d
  ocument)
  <>null pt tip_partener=2
  și cota=0

  altfel =null

  61.  1= bunuri
  2= servicii
21.04.16  tip_N=op1(tip_N)
  tip_N  Tipul achizitiei  N(1)  ERR
22.04.16  <>0 pt tip în (V,C,N) și
  tip_partener in(1,2)
  altfel =null
  62.
  Σ
  bazaN= op1(nrFact)
  pentru op1(tip)=N si
  op1(cota)=cota și
  Valoarea totala a bazei impozabile aferenta  și
  achizitiilor de bunuri si servicii , cu excepția  op1(tip_document)=docum
21.04.16  bazaN  celor pt care s-au primit facturi simplificate pt
  N(15)  DA  ent_N si  ERR – mod calcul eronat
  tip_partener=2  op1(tip_partener)=tip_parte
  ner (=2)
  <>null pt tip_partener=2
  și cota=0;
  altfel =null
21.04.16  63.
  <detaliu>  Aparitii :0-n
25.04.16
  64.  Nomenclator N1
  Daca tip_partener= 1
  atunci 21<=bun<=31
  Tipul bunurilor achizitionate/livrate prin
  sau bun =36
10.05.22  bun  operatiuni cu taxare inversa / Tipul bunului  N(2)  DA  ERR
  achizitionat pt tip_partener =1 sau 2
  Daca tip_partener=2
  atunci 21<=bun<=23
  sau 32<=bun<=35
  65.  <>null pt tip_partener =
  1
  =null pt tip_partener = 2

  Nr facturi aferente livrarilor de bunuri/prestari
  Σ
  nrLiv= op11(nrFactPR)
22.07.16  nrLiv  de servicii efectuate, defalcate pe tip bun
  N(15)  DA  pentru op1(tip)=L si  ERR
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner și op11(codPR) = bun
  daca op11(codPR) în
  (29,30,31)
  66.
  bazaLiv=  ΣΣ
  op11(bazaPR)
  pentru op1(tip)=L si
  Valoarea totala a bazei impozabile aferenta  op1(cota)=cota si
22.07.16  bazaLiv  livrarilor de bunuri/prestari de servicii  N(15)  DA  op1(tip_partener)=tip_parte  ERR
  efectuate, defalcate pe tip bun  ner și op11(codPR) = bun
  daca op11(codPR) în
  (29,30,31)

  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  67.
  tvaLiv=  ΣΣ  op11(tvaPR)
  pentru op1(tip)=L si
  op1(cota)=cota si
  Valoarea totala a TVA aferenta livrarilor de  op1(tip_partener)=tip_parte
22.07.16  tvaLiv  bunuri/prestari de servicii efectuate,  N(15)  DA  ner și op11(codPR) = bun  ERR
  defalcate pe tip bun  daca op11(codPR) în
  (29,30,31)
  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  68.  <>null pt tip_partener =
  1 și cota=0
  =null altfel
  nrLivV=Σ
  Nr facturi aferente livrarilor de bunuri/prestari  op11(nrFactPR)
25.07.16  nrLivV  de servicii efectuate, defalcate pe tip bun, pt  N(15)  DA  pentru op1(tip)=V si  ERR
  taxare inversa  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner și op11(codPR) = bun
  pt bun<>21 sau
  lung(op11(codPR))>2
  pt bun=21
  69.
  bazaLivV=  ΣΣ
  op11(bazaPR)
  pentru op1(tip)=V si
  op1(cota)=cota si
  Valoarea totala a bazei impozabile aferenta  op1(tip_partener)=tip_parte
  livrarilor de bunuri/prestari de servicii  ner și op11(codPR) = bun
25.07.16  bazaLivV  efectuate, defalcate pe tip bun pt taxare
  N(15)  DA  pt bun<>21 sau  ERR
  inversa  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  1 și cota=0
  =null altfel
  70.
  tvaLivV=  ΣΣ
  op11(tvaPR)
  pentru op1(tip)=V si
  Valoarea totala a TVA aferenta livrarilor de  op1(cota)=cota si
22.07.16  tvaLivV  bunuri/prestari de servicii efectuate,  N(15)  DA  op1(tip_partener)=tip_parte  ERR
  defalcate pe tip bun pt taxare inversa  ner și op11(codPR) = bun
  pt bun<>21 sau
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  71.
  nrAchiz=Σ
  op11(nrFactPR)
  pentru op1(tip)=A si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =1 și și op11(codPR) =
25.04.16  Nr facturi aferente achizitiilor de bunuri si
  nrAchiz  servicii, defalcate pe tip bun
  N(15  DA  bun  ERR
22.07.16
  daca op11(codPR) în
  (29,30,31)
  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  72.
  bazaAchiz=  ΣΣ
  op11(bazaPR)
  pentru op1(tip)=A pt
  tip_partener=1si și
  Valoarea totala a bazei impozabile aferenta  op11(codPR) = bun
25.04.16
22.07.16
  bazaAchiz  achizitiilor de bunuri si servicii, defalcate pe  N(15)  DA  ERR
  tip bun  daca op11(codPR) în
  (29,30,31)

  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  73.
  tvaAchiz=  ΣΣ
  op11(tvaPR)
  pentru op1(tip)=A și
  op11(codPR) = bun
25.04.16  Valoarea totala a TVA aferenta achizitiilor de
  tvaAchiz  bunuri si servicii , defalcate pe tip bun
  N(15)  DA  ERR
22.07.16  daca op11(codPR) în
  (29,30,31)
  <>null pt tip_partener =
  1
  =null pt tip_partener = 2
  74.
  nrAchiz=Σ
  op11(nrFactPR)
  pentru op1(tip)=AI si
25.04.16  op1(cota)=cota si
  Nr facturi aferente achizitiilor de bunuri si
09.05.16  nrAchizAI  servicii, defalcate pe tip bun  N(15  DA  op1(tip_partener)=tip_par  ERR
22.07.16  tener =1 și și
  op11(codPR) = bun

  daca op11(codPR) în

  (29,30,31)
  <>null pt tip_partener
  =1
  =null pt tip_partener =
  2
  75.
  bazaAchiz=  ΣΣ
  op11(bazaPR)
  pentru op1(tip)=AI pt
  tip_partener=1si și
  op11(codPR) = bun
25.04.16  Valoarea totala a bazei impozabile
09.05.16  bazaAchizAI  aferenta achizitiilor de bunuri si servicii,  N(15)  DA  daca op11(codPR) în  ERR
22.07.16  defalcate pe tip bun  (29,30,31)

  <>null pt tip_partener
  =1
  =null pt tip_partener =
  2
  76.
  tvaAchiz=  ΣΣ
  op11(tvaPR)
  pentru op1(tip)=AI și
  op11(codPR) = bun
25.04.16
  Valoarea totala a TVA aferenta achizitiilor
09.05.16  tvaAchizAI  de bunuri si servicii , defalcate pe tip bun  N(15)  DA  daca op11(codPR) în  ERR
22.07.16  (29,30,31)
  <>null pt tip_partener
  =1
  =null pt tip_partener =
  2
  77.
  nrAchizC=Σ
  op11(nrFactPR)
  pentru op1(tip)=C si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =1 și op11(codPR) =
  Nr facturi aferente achizitiilor de bunuri si  bun
25.07.16  nrAchizC  servicii, defalcate pe tip bun pt taxare  N(15  DA  ERR
  inversa  daca op11(codPR) = bun
  pt bun<>21 sau daca
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  1 și cota<>0
  =null altfel
  78.
25.07.16  bazaAchizC
  Valoarea totala a bazei impozabile aferenta
  N(15)  DA  bazaAchizC=Σ  ERR
  achizitiilor de bunuri si servicii, defalcate pe  op11(bazaPR)

  tip bun/ Valoare totala achizitii pt taxare  pentru op1(tip)=C si
  inversa  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =1 și op11(codPR) =
  bun

  daca op11(codPR) = bun
  pt bun<>21 sau daca
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  1 și cota<>0
  =null altfel
  79.
  nrAchizC=Σ
  op11(tvaPR)
  pentru op1(tip)=C si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =1 și op11(codPR) =
  Valoarea totala a TVA aferenta achizitiilor de  bun
25.07.16  tvaAchizC  bunuri si servicii , defalcate pe tip bun pt  N(15)  DA  ERR
  taxare inversa  daca op11(codPR) = bun
  pt bun<>21 sau daca
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  1 și cota<>0
  =null altfel
  80.
  Σ
  nrN= op11(nrFactPR)
  pentru op1(tip)=N si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =2 și
  op1(tip_document)=docum
  ent_N și op11(codPR) =
  bun
  Numar documente( facturi/borderouri/file
  nrN  carnet/contracte) achiziție bunuri
  N(15)  DA  ERR
  daca op11(codPR) = bun
  pt bun<>21 sau daca
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  2 și cota =0;
  altfel = null

  81.
  Σ
  valN= op11(bazaPR)
  pentru op1(tip)=N si
  op1(cota)=cota si
  op1(tip_partener)=tip_parte
  ner =2 și
  op1(tip_document)=docum
  ent_N și op11(codPR) =
  Valoare achiziție pe tip bunuri și tip  bun
  valN  document
  N(15)  ERR
  daca op11(codPR) = bun
  pt bun<>21 sau daca
  lung(op11(codPR))>2
  pt bun=21

  <>null pt tip_partener =
  2 și cota =0;
  altfel = null
  82.  </detaliu>
  83.  </rezumat1>
  84.  <rezumat2> nu se
  completeaza pt
  op_efectuate=0;
28.07.16  <rezumat2>  0-4 aparitii  <rezumat2> se
  completeaza pt
  op_efectuate= 1;

  85.  În (5,9,20,24, 19, 21,
01.07.16  cota  Cota TVA-ului  N(2)
  11)
  86.  Valoarea bazei impozabile aferente livrarilor
  de bunuri/prestarilor de servicii pt care s-au
  bazaFSLcod  emis facturi simplificate care au inscris codul  N(15)  DA  ERR
  de inregistrare in scopuri de TVA al
  beneficiarului
  87.  Valoarea TVA-ului aferent livrarilor de
  bunuri/prestarilor de servicii pt care s-au
  TVAFSLcod  emis facturi simplificate care au inscris codul  N(15)  DA  ERR
  de inregistrare in scopuri de TVA al
  beneficiarului
  88.  Valoarea bazei impozabile aferente livrarilor
  de bunuri/prestarilor de servicii pt care s-au
  emis facturi simplificate care nu au inscris
  bazaFSL  codul de inregistrare in scopuri de TVA al
  N(15)  DA  ERR
  beneficiarului si pt care nu s-au emis bonuri
  fiscale
  89.  Valoarea TVA-ului aferent livrarilor de
  TVAFSL  bunuri/prestarilor de servicii pt care s-au  N(15)  DA  ERR
  emis facturi simplificate care nu au inscris

  codul de inregistrare in scopuri de TVA al
  beneficiarului si pt care nu s-au emis bonuri
  fiscale
  90.  Valoarea bazei impozabile aferente
  achizitiilor de bunuri/ servicii pt care s-au
  emis facturi simplificate de la persoane
  bazaFSA  impozabile care aplica sistemul normal de  N(15)  DA  ERR
  TVA si care au inscris codul de inregistrare
  in scopuri de TVA al beneficiarului si pt care
  nu s-au emis bonuri fiscale
  91.  Valoarea TVA-ului aferent achizitiilor de
  bunuri/ servicii pt care s-au emis facturi
  simplificate de la persoane impozabile care
  TVAFSA  aplica sistemul normal de TVA si care au  N(15)  DA  ERR
  inscris codul de inregistrare in scopuri de
  TVA al beneficiarului si pt care nu s-au emis
  bonuri fiscale
  92.  Valoarea bazei impozabile aferente
  achizitiilor de bunuri/ servicii pt care s-au
  emis facturi simplificate de la persoane
  impozabile care aplica sistemul de TVA la
  bazaFSAI  incasare si care au inscris codul de
  N(15)  DA  ERR
  inregistrare in scopuri de TVA al
  beneficiarului si pt care nu s-au emis bonuri
  fiscale
  93.  Valoarea TVA-ului aferent achizitiilor de
  bunuri/ servicii pt care s-au emis facturi
  simplificate de la persoane impozabile care
  TVAFSAI  aplica sistemul de TVA la incasare si care  N(15)  DA  ERR
  au inscris codul de inregistrare in scopuri de
  TVA al beneficiarului si pt care nu s-au emis
  bonuri fiscale
  94.  Valoarea bazei impozabile aferente
  achizitiilor de bunuri/ servicii pt care s-au
  primit bonuri fiscale care indeplinesc
  bazaBFAI  conditiile unei facturi simplificate si care au
  N(15)  DA  ERR
  inscris codul de inregistrare in scopuri de
  TVA al beneficiarului
  95.  Valoarea TVA-ului aferent achizitiilor de
  bunuri/ servicii pt care s-au primit bonuri
  fiscale care indeplinesc conditiile unei facturi
  TVABFAI  simplificate si care au inscris codul de
  N(15)  DA  ERR
  inregistrare in scopuri de TVA al
  beneficiarului
  96.
  =Σ  op1(nrFact)
  Numar de facturi livrari bunuri/prestari de  pentru op1(tip)=L sau V și
25.07.16  nrFacturiL  servicii
  N(15)  DA  DA  ERR
  cota=op1(cota)

  97.  VALOARE TOTALĂ A BAZEI IMPOZABILE
25.07.16  bazaL  AFERENTĂ LIVRĂRILOR DE BUNURI/  N(15)  DA  DA  Σ
  bazaL= op1(baza)  ERR
  PRESTĂRILOR DE SERVICII EFECTUATE  pentru op1(tip)=L sau V

  cota=op1(cota)

  98.
  VALOARE TOTALĂ A TVA AFERENTA  Σ
  tvaL= op1(tva)
25.07.16  tvaL  LIVRĂRILOR DE BUNURI/ PRESTĂRILOR  N(15)  DA  DA  pentru op1(tip)=L sau V și  ERR
  DE SERVICII EFECTUATE  cota=op1(cota)

  99.
  =Σ  op1(nrFact)
  Numar de facturi achizitii bunuri/prestari de  pentru op1(tip)=A sau C și
  nrFacturiA  N(15)  DA  DA  ERR
  servicii (A+C)  cota=op1(cota)

  100.
  VALOARE TOTALĂ A BAZEI IMPOZABILE  Σ
  bazaA= op1(baza)
  bazaA  AFERENTĂ ACHIZIŢIILOR DE BUNURI ŞI  N(15)  DA  DA  pentru op1(tip)=A sau Csi  ERR
  SERVICII EFECTUATE(A+C)  cota=op1(cota)

  101.
  VALOARE TOTALĂ A TVA AFERENTA  tvaA= Σ  op1(tva)
  tvaA  ACHIZIŢIILOR DE BUNURI ŞI SERVICII  N(15)  DA  DA  pentru op1(tip)=A sau Csi  ERR
  EFECTUATE(A+C)  cota=op1(cota)

  102.
  =Σ  op1(nrFact)
  nrFacturiAI  Numar de facturi achizitii bunuri/ servicii (AI)  N(15)  DA  DA  pentru op1(tip)=AI si  ERR
  cota=op1(cota)

  103.
  VALOARE TOTALĂ A BAZEI IMPOZABILE  Σ
  bazaAI= op1(baza)
  bazaAI  AFERENTĂACHIZITIILOR DE BUNURI/  N(15)  DA  DA  pentru op1(tip)=AI si  ERR
  SERVICII (AI)  cota=op1(cota)

  104.
  VALOARE TOTALĂ A TVA  Σ
  tvaAI= op1(tva)
  tvaAI  AFERENTĂACHIZITIILOR DE BUNURI/  N(15)  DA  DA  pentru op1(tip)=AI si  ERR
  SERVICII (AI)  cota=op1(cota)

  105.
  baza_incasari_i1=Σ
  op2(baza20)
  pentru op2(tip_op2)=i1 și
  cota=20
  Total baza impozabila incasari in perioada de
07.07.16  raportare prin intermediul AMEF inclusiv
  DA, pt  baza_incasari_i1=Σ
  baza_incasari_i1  incasarile prin intermediul bonurilor fiscale  N(15)  op2(baza9)  ERR
22.07.16  care indeplinesc conditiile unei facturi  cota<>19,24
  pentru op2(tip_op2)=i1 și
  simplificate  cota=9

  baza_incasari_i1=Σ
  op2(baza5)
  pentru op2(tip_op2)=i1 și

  cota=5
  106.
  tva_incasari_i1=Σ
  op2(tva20)
  pentru op2(tip_op2)=i1 și
  cota=20

21.04.16  Total TVA incasari in perioada de raportare  DA, pt  tva_incasari_i1=Σ
  prin intermediul AMEF inclusiv incasarile prin  op2(tva9)
07.07.16  tva_incasari_i1  intermediul bonurilor fiscale care indeplinesc
  N(15)  cota<>.19,2  ERR
22.07.16  4  pentru op2(tip_op2)=i1 și
  conditiile unei facturi simplificate  cota=9

  tva_incasari_i1=Σ
  op2(tva5)
  pentru op2(tip_op2)=i1 și
  cota=5
  107.
  baza_incasari_i2=Σ
  op2(baza20)
  pentru op2(tip_op2)=i2 și
  cota=20

21.04.16  Total baza impozabila incasari in perioada  baza_incasari_i2=Σ
  DA, pt  op2(baza9)
07.07.16  baza_incasari_i2  de raportare efectuate din activitati exceptate  N(15)  ERR
22.07.16  de la obligatia utilizarii AMEF  cota<>19,24  pentru op2(tip_op2)=i2 și
  cota=9

  baza_incasari_i2=Σ
  op2(baza5)
  pentru op2(tip_op2)=i2 și
  cota=5
  108.
  tva_incasari_i2=Σ
  op2(tva20)
  pentru op2(tip_op2)=i2 și
  cota=20

21.04.16  Total TVA incasari in perioada de raportare  tva_incasari_i2=Σ
  DA, pt  op2(tva9)
07.07.16  tva_incasari_i2  efectuate din activitati exceptate de la  N(15)  ERR
22.07.16  obligatia utilizarii AMEF  cota<>19,24  pentru op2(tip_op2)=i2 și
  cota=9

  tva_incasari_i2=Σ
  op2(tva5)
  pentru op2(tip_op2)=i2 și
  cota=5

  109.  Valoare baza impozabila facturi emise tip L
21.04.16  către persoane fizice, cu valoare  Obligatoriu 0 începând
31.01.17
  bazaL_PF  individuala/persoana mai mica sau egala cu
  N(15)  DA
  cu 01.01.2017
  10000 lei
  110.  Valoare tva facturi emise tip L către persoane
21.04.16  Obligatoriu 0 începând
  tvaL_PF  fizice, cu valoare individuala/persoana mai  N(15)  DA
31.01.17  mica sau egala cu 10000 lei  cu 01.01.2017
  111.  </rezumat2>
  112.  Cel puțin 1 sectiune
  cu tip = 1 și o
  sectiune cu tip=2 dacă
  op_efectuate = 1 și luna
  raportare>9
  dacă (luna>9 și
  an=2016 ) sau an
  >2016 atunci :
  Dacă ( exista op1 cu Tip în
  (L ,LS)) sau dacă
  nrFacturiL_PF >0 sau
  nrFacturiLS_PF>0)
  atunci exista cel puțin o
  sectiune serieFacturi cu tip
  =1 și cel puțin o sectiune
  cu tip=2
25.07.16
18.11.16  Dacă ( exista op1 cu Tip în
23.11.16
  <serieFacturi>  0-n  (L ,LS, V)) sau dacă
07.12.16  nrFacturiL_PF >0 sau
  nrFacturiLS_PF>0)
  atunci (nrFacturi>0 sau
  nrFacturi_benef>0 sau
  nrFacturi_terti>0)

  Dacă exista cel puțin o
  sectiune cu tip=2 atunci
  trebuie sa existe cel puțin o
  sectiune cu tip=1

  nrFacturi>0 dacă și numai
  dacă exista cel puțin o
  sectiune serie_facturi cu
  tip=2

  nrFacturi_terti>0 dacă și
  numai dacă exista cel puțin
  o sectiune serie_facturi cu

  tip=4

  nrFacturi_benef>0 dacă și
  numai dacă exista cel puțin
  o sectiune serie_facturi cu
  tip=3

  113.  1 = alocate
21.04.16
  tip  Tip facturi  N(1)  DA  2 = emise  ERR
08.06.16  3= emise de beneficiari
  4= emise de terti
22.04.16  114.  C(10
  serieI  Seria initiala din plaja de facturi  DA  ERR
08.05.17  20)
  115.  N(10)
22.07.16  C(10)
  nrI  Nr initial din plaja de facturi  DA  ERR
28.07.16  C(20)

22.04.16  116.
21.06.16
  serieF  Seria finala din plaja de facturi  C(10)  DA  ERR
21.06.16  117.  N(10)
22.07.16  nrF  Nr final din plaja de facturi  C(10)  DA  ERR
28.07.16  C(20)
  118.  <>null pt tip în (3,4)
21.04.16  den  Denumire beneficiar/tert  C(100)  ERR
  =null pt tip în (1,2)
  119.  <>null pt tip în (3,4)
21.04.16  cui  CUI beneficiar/tert  N(10)  ERR
  =null pt tip în (1,2)
  120.  </serieFacturi>
  121.  Atenție ! Tag-ul <informatii> va fi pozitionat în interiorul <declaratie394> înainte de <rezumat1> !
10.06.16  <informatii>  1 aparitie  Consultati fișierul xsd !

  122.  =Count (distinct
21.04.16  nrCui1  Nr persoane tip partener = 1  N(15)  DA  op1(cuiP)) pt  ERR
  tip_partener=1
  123.  =Nr inregistrari op1 pt
21.04.16  nrCui2  Nr persoane tip partener = 2  N(15)  DA  Atentionare dacă nu se respecta formula
  tip_partener=2
  124.  =Count (distinct
21.04.16  nrCui3  Nr persoane tip partener = 3  N(15)  DA  op1(cuiP)) pt  ERR
  tip_partener=3
  125.  =Count (distinct
21.04.16  nrCui4  Nr persoane tip partener = 4  N(15)  DA  op1(cuiP)) pt  ERR
  tip_partener=4
  126.  Total nr bonuri fiscale – incasari in perioada
  de raportare prin intermediul AMEF inclusiv
21.04.16  nr_BF_i1  incasarile prin intermediul bonurilor fiscale  N(15)  DA  nr_BF_i1=Σ op2(nrBF)  ERR
  care indeplinesc conditiile unei facturi  pentru op2(tip_op2)=i1
  simplificate

  127.  Total incasari in perioada de raportare prin
  intermediul AMEF inclusiv incasarile prin  incasari_i1=Σ
21.04.16  incasari_i1  intermediul bonurilor fiscale care indeplinesc
  N(15)  DA  op2(incasari)  ERR
  conditiile unei facturi simplificate  pentru op2(tip_op2)=i1
  128.  Total incasari in perioada de raportare  incasari_i2=Σ
21.04.16  incasari_i2  efectuate din activitati exceptate de la  N(15)  DA  op2(incasari)  ERR
  obligatia utilizarii AMEF  pentru op2(tip_op2)=i2
  129.  nrFacturi_terti>0 dacă și
  Nr total facturi emise in perioada de
21.04.16  numai dacă exista cel puțin
  nrFacturi_terti  raportare, de terti în numele persoanei  N(15)  DA  o sectiune serie_facturi cu
  ERR
18.11.16  impozabile
  tip=4
  130.  nrFacturi_benef>0 dacă și
  Nr total facturi emise in perioada de
21.04.16  numai dacă exista cel puțin
  nrFacturi_benef  raportare, de beneficiari în numele persoanei  N(15)  DA  o sectiune serie_facturi cu
  ERR
18.11.16  impozabile
  tip=3
  131.  nrFacturi>0 dacă și numai
  Nr total facturi emise in perioada de  dacă exista cel puțin o
18.11.16  nrFacturi  raportare
  N(15)  DA  sectiune serie_facturi cu
  ERR
  tip=2
  132.  Numar facturi emise tip L către persoane
21.04.16  Obligatoriu 0 începând
  nrFacturiL_PF  fizice, cu valoare individuala/persoana mai  N(15)  DA  ERR
31.01.17  mica sau egala cu 10000 lei  cu 01.01.2017
  133.  Numar facturi emise tip LS către persoane
21.04.16  Obligatoriu 0 începând
  nrFacturiLS_PF  fizice, cu valoare individuala/persoana mai  N(15)  DA  ERR
31.01.17  mica sau egala cu 10000 lei  cu 01.01.2017
  134.  Valoare livrari tip LS către persoane fizice, cu
21.04.16  Obligatoriu 0 începând
  val_LS_PF  valoare individuala/persoana mai mica sau  N(15)  DA  ERR
31.01.17  egala cu 10000 lei  cu 01.01.2017
  135.  Tva deductibila aferenta facturilor achitate in
21.04.16  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
  tvaDed24  care acestea au fost primite de la persoane  N(15)  <>null pt  ERR
25.04.16  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=24
  135A  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
01.07.16  tvaDed19  care acestea au fost primite de la persoane  N(15)  <>null pt
  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=19
  153B  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
01.09.25  tvaDed21  care acestea au fost primite de la persoane  N(15)  <>null pt
  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=21
  153C  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
01.09.25  tvaDed11  care acestea au fost primite de la persoane  N(15)  <>null pt
  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=11
  136.  Tva deductibila aferenta facturilor achitate in  =null pt sistem_TVA=0
25.04.16  tvaDed20  perioada de raportare indiferent de data in
  N(15)  ERR
  <>null pt

  care acestea au fost primite de la persoane  sistem_TVA=1
  impozabile care aplica sistemul normal de
  TVA pt cota TVA=20
  137.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
25.04.16  tvaDed9  care acestea au fost primite de la persoane  N(15)  <>null pt  ERR
  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=9
  138.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in  =null pt sistem_TVA=0
25.04.16  tvaDed5  care acestea au fost primite de la persoane  N(15)  <>null pt  ERR
  impozabile care aplica sistemul normal de  sistem_TVA=1
  TVA pt cota TVA=5
  139.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in
21.04.16  =null pt sistem_TVA=0
  tvaDedAI24  care acestea au fost primite de la persoane  N(15)  DA  ERR
25.04.16  impozabile care aplica sistemul de TVA la  <>null pt sistem_TVA=1
  incasare pt cota TVA = 24
  Tva deductibila aferenta facturilor achitate in
  139A  perioada de raportare indiferent de data in
01.07.16  tvaDedAI19  care acestea au fost primite de la persoane  N(15)  DA  ERR
  impozabile care aplica sistemul de TVA la
  incasare pt cota TVA = 19
  Tva deductibila aferenta facturilor achitate in
  139B  perioada de raportare indiferent de data in
01.09.25  tvaDedAI21  care acestea au fost primite de la persoane  N(15)  DA
  impozabile care aplica sistemul de TVA la
  incasare pt cota TVA = 21
  Tva deductibila aferenta facturilor achitate in
  139C  perioada de raportare indiferent de data in
01.09.25  tvaDedAI11  care acestea au fost primite de la persoane  N(15)  DA
  impozabile care aplica sistemul de TVA la
  incasare pt cota TVA = 11
  140.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in
  =null pt sistem_TVA=0
25.04.16  tvaDedAI20  care acestea au fost primite de la persoane  N(15)  DA  ERR
  impozabile care aplica sistemul de TVA la  <>null pt sistem_TVA=1
  incasare pt cota TVA = 20
  141.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in
  =null pt sistem_TVA=0
25.04.16  tvaDedAI9  care acestea au fost primite de la persoane  N(15)  DA  ERR
  impozabile care aplica sistemul de TVA la  <>null pt sistem_TVA=1
  incasare pt cota TVA = 9
  142.  Tva deductibila aferenta facturilor achitate in
  perioada de raportare indiferent de data in
  =null pt sistem_TVA=0
25.04.16  tvaDedAI5  care acestea au fost primite de la persoane  N(15)  DA  ERR
  impozabile care aplica sistemul de TVA la  <>null pt sistem_TVA=1
  incasare pt cota TVA = 5
  143.  Tva colectata aferenta facturilor incasate in
  =null pt sistem_TVA=0
21.04.16  tvaCol24  perioada de raportare indiferent de data la  N(15)  ERR
  care acestea au fost emise de catre  <>null pt sistem_TVA=1

  persoana impozabila care aplica sistemul de
  TVA la incasare pt cota de TVA =24
  143°  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
01.07.16  tvaCol19  care acestea au fost emise de catre  N(15)
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =19
  143B  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
01.09.25  tvaCol21  care acestea au fost emise de catre  N(15)
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =21
  143C  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
01.09.25  tvaCol11  care acestea au fost emise de catre  N(15)
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =11
  144.  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
  tvaCol20  care acestea au fost emise de catre  N(15)  ERR
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =20
  145.  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
  tvaCol9  care acestea au fost emise de catre  N(15)  ERR
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =9
  146.  Tva colectata aferenta facturilor incasate in
  perioada de raportare indiferent de data la
  =null pt sistem_TVA=0
  tvaCol5  care acestea au fost emise de catre  N(15)  ERR
  persoana impozabila care aplica sistemul de  <>null pt sistem_TVA=1
  TVA la incasare pt cota de TVA =5
  147.  Valoarea incasarilor agentiei persoanelor
21.04.16  incasari_ag  care aplica regimul special pt agentiile de  N(15)
  turism
  148.  Valoarea costurilor agentiei persoanelor care
21.04.16  costuri_ag  aplica regimul special pt agentiile de turism
  N(15)
  149.  Marja de profit persoanelor care aplica
21.04.16  marja_ag  regimul special pt agentiile de turism
  N(15)
  150.  TVA persoanelor care aplica regimul special
21.04.16  tva_ag  pt agentiile de turism
  N(15)
  151.  Valoarea pretului de vanzare pt pers
  impozabile care aplica regimul special pt
21.04.16  pret_vanzare  bunurile second-hand, opere de artă, obiecte
  N(15)
  de colecție și antichitati
  152.  Valoarea pretului decumparare pt pers
  impozabile care aplica regimul special pt
21.04.16  pret_cumparare  bunurile second-hand, opere de artă, obiecte
  N(15)
  de colecție și antichitati
  153.  Marja de profit persoanelor care aplica
21.04.16  marja_antic  regimul special pt bunurile second-hand,
  N(15)

  opere de artă, obiecte de colecție și
  antichitati
  154.  TVA persoanelor care aplica regimul special
21.04.16  tva_antic  pt bunurile second-hand, opere de artă,  N(15)
  obiecte de colecție și antichitati
  155.  Se solicita rambursarea sumei negative
  =0 NU
  solicit  inregistrate in decontul de TVA aferent  N(1)  DA  ERR
  perioadei de raportare  =1 DA
  156.  =null pt solicit=0
  Achizitii de bunuri si servicii legate direct de
  achizitiiPE  bunurile imobile : parcuri eoliene
  N(1)  =0 NU  ERR
  =1 DA
  157.  =null pt solicit=0
  Achizitii de bunuri si servicii legate direct de
  achizitiiCR  bunurile imobile : constructii rezidentiale
  N(1)  =0 NU  ERR
  =1 DA
  158.  =null pt solicit=0
  Achizitii de bunuri si servicii legate direct de
  achizitiiCB  bunurile imobile : cladiri de birouri
  N(1)  =0 NU  ERR
  =1 DA
  159.  =null pt solicit=0
  Achizitii de bunuri si servicii legate direct de
  achizitiiCI  bunurile imobile : constructii industriale
  N(1)  =0 NU  ERR
  =1 DA
  160.  =null pt solicit=0
  Achizitii de bunuri si servicii legate direct de
  achizitiiA  bunurile imobile : altele
  N(1)  =0 NU  ERR
  =1 DA
  161.  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
21.04.16  achizitiiB24  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  24%  =1 DA
  162A  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
01.09.25  achizitiiB21  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  21%  =1 DA
  162B  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
01.09.25  achizitiiB11  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  11%  =1 DA
  162.  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
  achizitiiB20  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  20%  =1 DA
  163.  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
21.04.16  achizitiiB19  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  19%  =1 DA
  164.  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
  achizitiiB9  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  9%  =1 DA
  165.  Achizitii de bunuri, cu exceptia celor legate  =null pt solicit=0
  achizitiiB5  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  5%  =1 DA
  1  Achizitii de servicii, cu exceptia celor legate
  =null pt solicit=0
01.09.25  6 achizitiiS11  direct de bunuri imobile cu cota de TVA de  N(1)
  =0 NU
  11%

  6  =1 DA
  B
  1
  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
  6
01.09.25  achizitiiS21  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU
  6  21%  =1 DA
  A
  166.  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
21.04.16  achizitiiS24  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  24%  =1 DA
  167.  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
  achizitiiS20  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  20%  =1 DA
  168.  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
21.04.16  achizitiiS19  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  19%  =1 DA
  169.  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
  achizitiiS9  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  9%  =1 DA
  170.  Achizitii de servicii, cu exceptia celor legate  =null pt solicit=0
  achizitiiS5  direct de bunuri imobile cu cota de TVA de  N(1)  =0 NU  ERR
  5%  =1 DA
  171.  =null pt solicit=0
  importB  Importuri de bunuri  N(1)  =0 NU  ERR
  =1 DA
  172.  =null pt solicit=0
21.04.16  acINecorp  Achizitii imobilizari necorporale  N(1)  =0 NU  ERR
  =1 DA
  173.  =null pt solicit=0
  livrariBI  Livrari bunuri imobile  N(1)  =0 NU  ERR
  =1 DA
  174.  =null pt solicit=0
  livrari de bunuri, cu exceptia bunurilor
21.04.16  BUN24  imobile avand cota de tva de 24%
  N(1)  =0 NU  ERR
  =1 DA
  1
  =null pt solicit=0
  7  livrari de bunuri, cu exceptia bunurilor
01.09.25  BUN21  imobile avand cota de tva de 21%
  N(1)  =0 NU
  4
  =1 DA
  A
  1
  =null pt solicit=0
  7  livrari de bunuri, cu exceptia bunurilor
01.09.25  BUN11  imobile avand cota de tva de 11%
  N(1)  =0 NU
  4
  =1 DA
  B
  175.  =null pt solicit=0
  livrari de bunuri, cu exceptia bunurilor
  BUN20  imobile avand cota de tva de 20%
  N(1)  =0 NU  ERR
  =1 DA
  176.  livrari de bunuri, cu exceptia bunurilor
21.04.16  BUN19  imobile avand cota de tva de 19%
  N(1)  =null pt solicit=0  ERR

  =0 NU
  =1 DA
  177.  =null pt solicit=0
  livrari de bunuri, cu exceptia bunurilor
  BUN9  imobile avand cota de tva de 9%
  N(1)  =0 NU  ERR
  =1 DA
  178.  =null pt solicit=0
  livrari de bunuri, cu exceptia bunurilor
  BUN5  imobile avand cota de tva de 5%
  N(1)  =0 NU  ERR
  =1 DA
  179.  =null pt solicit=0
  valoareScutit  livrari de bunuri scutite de TVA  N(1)  =0 NU  ERR
  =1 DA
  180.  =null pt solicit=0
  livrari de bunuri/ prestari de servicii pt care
  BunTI  se aplica taxarea inversa
  N(1)  =0 NU  ERR
  =1 DA
  181.  =null pt solicit=0
21.04.16  Prest24  prestari de servicii pt cota de TVA=24%  N(1)  =0 NU  ERR
  =1 DA
  1
  =null pt solicit=0
  8
01.09.25  Prest21  prestari de servicii pt cota de TVA=21%  N(1)  =0 NU  ERR
  1
  =1 DA
  A
  1
  =null pt solicit=0
  8
01.09.25  Prest11  prestari de servicii pt cota de TVA=11%  N(1)  =0 NU  ERR
  1
  =1 DA
  B
  182.  =null pt solicit=0
  Prest20  prestarir de servicii pt cota de TVA=20%  N(1)  =0 NU  ERR
  =1 DA
  183.  =null pt solicit=0
21.04.16  Prest19  prestarir de servicii pt cota de TVA=19%  N(1)  =0 NU  ERR
  =1 DA
  184.  =null pt solicit=0
  Prest9  prestari de servicii pt cota de TVA=9%  N(1)  =0 NU  ERR
  =1 DA
  185.  =null pt solicit=0
  Prest5  prestari de servicii pt cota de TVA=5%  N(1)  =0 NU  ERR
  =1 DA
  186.  =null pt solicit=0
  PrestScutit  prestari de servicii scutite de TVA  N(1)  =0 NU  ERR
  =1 DA
  187.  =null pt solicit=0
  LIntra  livrari intracomunitare de bunuri  N(1)  =0 NU  ERR
  =1 DA
  188.  =null pt solicit=0
  PrestIntra  prestari intracomunitare de servicii  N(1)  ERR
  =0 NU

  =1 DA
  189.  =null pt solicit=0
  Export  exporturi de bunuri  N(1)  =0 NU  ERR
  =1 DA
  190.  =null pt solicit=0
21.04.16  livINecorp  Livrari imobilizari necorporale  N(1)  =0 NU  ERR
  =1 DA
  191.  =null pt solicit=0
  Persoana impozabila nu a efectuat livrari de  = 0 nu a efectuat
  efectuat  bunuri/prestari de servicii in perioada de  N(1)  =1 a efectuat  ERR
  raportare

  192.  </informatii>
21.04.16  193.  <lista>  0-n aparitii  (caen, cota, operat) unic  ERR
  194.  1071= Cofetarie si
  produse de patiserie
  4520 = Spalatorie auto
  4730= Comert cu
  amanuntul al
  carburantilor pentru
  autovehicule in
  magazine specializate
  47761= Comert cu
  amanuntul al florilor,
  plantelor si semintelor
  47762 = Comert cu
  amanuntul al animalelor
  de companie si a hranei
  pentru acestea,in
  magazine specializate
  caen  Activitate  N(6)  DA  ERR
  4932 =Transporturi cu
  taxiuri
  55101 = Hoteluri
  55102 = Pensiuni
  turistice
  56103 = Restaurante
  5630 = Baruri si
  activitati de servire a
  bauturilor
  812 = Activitati de
  curățenie
  9313 = Activitati ale
  centrelor de fitness
  9602 =Activitati de
  coafura si de
  infrumusetare

  9603 =Servicii de
  pompe funebre

  195.  În (5,9,20,24, 19, 21,
01.07.16  cota  Cota de TVA  N(2)  DA  ERR
  11)
  196.  1= livrari bunuri
21.04.16  operat  Tipul operatiunii  N(1)  DA  ERR
  2= prestari servicii
  197.  valoare  Valoarea livrarilor/prestarilor de servicii  N(15)  DA  ERR
  198.  tva  Valoare TVA  N(15)  DA  ERR
  199.  </lista>
  200.  <facturi>  0-n aparitii
  201.  =1 factura stornata
  =2 factura anulata
  =3 autofacturar
09.05.16  tip_factura  Tipul facturii  N(1)  DA  ERR
  =4 în calitate de
  beneficiar în numele
  furnizorilor
22.04.16  202.  C(10
  serie  Seria facturii  DA  ERR
08.05.17  20)
  203.  N(10)
22.07.16
  nr  Numarul facturii  C(10)  DA  ERR
28.07.16
  C(20)
  204.  <>null pt tip_factura=3
21.04.16  Baza impozabila aferenta facturii- cota  =null pt tip_factura in
  baza24  N(15)  ERR
09.05.16  24 %  (1,2,4)

  2  <>null pt tip_factura=3
  0  Baza impozabila aferenta facturii- cota  =null pt tip_factura in
01.09.25  baza21  N(15)  ERR
  4  21 %  (1,2,4)
  A
  2  <>null pt tip_factura=3
  0  Baza impozabila aferenta facturii- cota  =null pt tip_factura in
01.09.25  Baza11  N(15)  ERR
  4  11 %  (1,2,4)
  B
  205.  <>null pt tip_factura=3
21.04.16
  baza20  Baza impozabila aferenta facturii- cota 20%  N(15)  =null pt tip_factura in  ERR
09.05.16
  (1,2,4)
  205A  <>null pt tip_factura=3
01.07.16  baza19  Baza impozabila aferenta facturii- cota 19%  N(15)  =null pt tip_factura in
  (1,2,4)
  206.  <>null pt tip_factura=3
21.04.16
  baza9  Baza impozabila aferenta facturii- cota 9%  N(15)  =null pt tip_factura in  ERR
09.05.16
  (1,2)
21.04.16  207.  <>null pt tip_factura=3
  baza5  Baza impozabila aferenta facturii- cota 5%  N(15)  ERR
09.05.16  =null pt tip_factura in

  (1,2,4)
  208.  <>null pt tip_factura=3
  =null pt tip_factura in
21.04.16
  tva5  Tva –ul aferent facturii daca se aplica tva 5%  N(15)  (1,2,4)  ERR
09.05.16

  209.  <>null pt tip_factura=3
  =null pt tip_factura in
21.04.16
09.05.16  tva9  Tva –ul aferent facturii daca se aplica tva 9%  N(15)  (1,2,4)  ERR

  <>null pt tip_factura=3
  209A  Tva –ul aferent facturii daca se aplica tva  =null pt tip_factura in
01.07.16  tva19  19%
  N(15)
  (1,2,4)

  210.  <>null pt tip_factura=3
  =null pt tip_factura in
21.04.16  Tva –ul aferent facturii daca se aplica tva
  tva20  20%
  N(15)  (1,2,4)  ERR
09.05.16

  211.  <>null pt tip_factura=3
21.04.16  Tva –ul aferent facturii daca se aplica tva
  tva24  24%
  N(15)  =null pt tip_factura in  ERR
09.05.16
  (1,2,4)
  2
  <>null pt tip_factura=3
  1  Tva –ul aferent facturii daca se aplica tva
01.09.25  tva21  21%
  N(15)  =null pt tip_factura in  ERR
  1
  (1,2,4)
  A
  2
  <>null pt tip_factura=3
  1  Tva –ul aferent facturii daca se aplica tva
01.09.25  tva11  11%
  N(15)  =null pt tip_factura in  ERR
  1
  (1,2,4)
  A
  212. </facturi>
  213.
  214. <op1>  0-n aparitii
  215.  Listă de valori
  (A,L,C,V,AI,LS,AS,ASI,N)
  A = achiziţii
  L = livrări
  C = achiziţii cu taxare
21.04.16  inversă
  ERR – tip operaţiune diferit de A,L,C,V,
10.06.16  tip  Tip operaţiune  C(3)  DA  V = livrări cu taxare inversă
  AI,LS,AS,ASI,N
24.06.16  C(2)  AI = achizitii cu tva la
  incasare
  LS = livrari regim special
  AS = achizitii regim
  special către pers care
  aplica sistemul normal de

  TVA
  ASI = achizitii regim
  special către pers care
  aplica sistemul de TVA la
  incasare
  N- achizitii de la
  tip_partener=2

  dacă tip_partener= 1 atunci
  tip<>N

  dacă tip_partener=2 atunci
  tip în (L, LS, N)

  dacă tip_partener în (3,4)
  atunci tip în (L,LS,C)

  216.  =1 persoane impozabile
  inregistrate in scopuri
  de TVA in Romania
  =2 persoane
  neinregistrate in scopuri
  de TVA
  = 3 persoane nestabilite
  in Romania care sunt
  stabilite in alt stat
  membru, neinregistrate
  si care nu sunt obligate
  sa se inregistreze in
  scopuri de TVA in
22.07.16  tip_partener  Tipul partenerului operatiunii  N(1)  DA  Romania
  =4 persoane nestabilite
  in Romania,
  neinregistrate si care nu
  sunt obligate sa se
  inregistreze in scopuri
  de TVA in
  Romania,nestabilite pe
  teritoriul UE

  în perioada de raportare
  (iulie-septembrie) se
  accepta numai tip_partener
  =1

01.07.16  217.  cota  Cota TVA-ului  N(2)  DA  In (0, 5, 9, 20, 19,24,

22.07.16  21, 11)
09.08.16  valoarea 0 este permisa
  dacă și numai dacă tip în
  (LS,AS,ASI,N, V)

  218.  - Verificare validitate cuiP
  pt tip_partener în (1,2)
  - Verificare unicitate
  Cod de înregistrare în scopuri de TVA  ERR - cuiP invalid sau inexistent
  cuiP  beneficiar/ furnizor/ prestator
  C(50)  apariţie pentru (cuiP,
  ERR- combinatia (cuiP,tip,cota_TVA) are
  tip,cota)
  apariţii multiple
  Obligatoriu pt
  tip_partener<>2
  219.  denP  Denumire beneficiar/ furnizor/ prestator  C(200)  DA  ERR - denumire necompletată
  220.  Nomenclator
21.04.16  null pt tip_partener <>2
20.05.16  taraP  Țara beneficiar/ furnizor/ prestator  C(2)  sau cuiP<>null
10.06.16  Obligatoriu pt
  tip_partener=2 și cuiP=null
21.04.16  221.  null pt tip_partener
  locP  Localitate beneficiar/ furnizor/ prestator  C(75)
10.06.16  <>2sau cuiP<>null
  222.  Nomenclator
21.04.16  null pt tip_partener <>2
20.05.16  sau cuiP<>null
10.06.16  judP  Judet beneficiar/ furnizor/ prestator  C(2)  Obligatoriu pt
21.06.16  tip_partener=2 și cuiP=null
18.11.16  și taraP=RO
  =null pt taraT<>RO
21.04.16  223.  null pt tip_partener <>2
  strP  Strada beneficiar/ furnizor/ prestator  C(75)
10.06.16  sau cuiP<>null
21.04.16  224.  null pt tip_partener <>2
  nrP  Numar beneficiar/ furnizor/ prestator  C(50)
10.06.16  sau cuiP<>null
21.04.16  225.  null pt tip_partener <>2
  blP  Bloc beneficiar/ furnizor/ prestator  C(50)
10.06.16  sau cuiP<>null
21.04.16  226.  null pt tip_partener <>2
  apP  Apartament beneficiar/ furnizor/ prestator  C(50)
10.06.16  sau cuiP<>null
21.04.16  227.  Alte detalii adresa beneficiar/ furnizor/  null pt tip_partener <>2
  detP  prestator
  C(100)
10.06.16  sau cuiP<>null
  228.  1= facturi
  2= borderouri
  3= file carnet
  comercializare
21.04.16
27.10.16  tip_document  Tipul documentului  N(1)  4=contracte
  5= alte documente
  Obligatoriu pt
  tip_partener=2 și
  tip=N ;

  altfel null
  229.  1= bunuri
  2 = servicii
21.04.16  Obligatoriu pt tip în
  tip_N  Tip bun/servicii  N(1)
22.04.16  (V,C,N) și tip_partener
  în (1,2) ;
  altfel null
  230.  nrFact  Numar facturi  N(15)  DA  ERR – nr.facturi necompletat
  231.  baza  Bază impozabilă  N(15)  DA  ERR - bază impozabilă necompletată
  232.  Obligatoriu pt tip în
21.04.16
  tva  TVA  N(15)  (L,V,C,A,AI);  ERR – tva necompletată
22.07.16
  altfel null
  233.  Aparitie numai pentru tip in
  (L,A,V,C,AI) pt tip_partener
  = 1 și tip=N pt
25.04.16  (tip_partener=2 și cota = 0
08.07.16  )
22.07.16
  <op11>  0-n aparitii
  Pt ( ( tip în (V,C ) și
27.10.16  tip_partener=1) sau( tip=N
  și (lung(cuiP)=13 sau
  cuiP=null)) sectiunea este
  obligatorie
  234.  În situația în care în
  cuprinsul unei facturi emise
  pentru operațiuni pentru
  care se aplică taxarea
  inversă (tip operațiune V)
  sunt cuprinse mai multe
  bunuri/servicii prevăzute la
  lit.C, la rubrica "număr de
  facturi" se vor înscrie:
  valoarea 1 în dreptul
  operațiunii cu valoarea cea
  mai mare a bazei
  impozabile și valoarea 0
  pentru restul operațiunilor.
  nrFactPR  Nr facturi  N(15)  DA
  În situația în care în
  cuprinsul unei facturi
  primite pentru operațiuni
  pentru care se aplică
  taxarea inversă (tip
  operațiune C) sunt
  cuprinse mai multe
  bunuri/servicii prevăzute la
  lit.C, la rubrica "număr de
  facturi" se vor înscrie:
  valoarea 1 în dreptul
  operațiunii cu valoarea cea
  mai mare a TVA și

  valoarea 0 pentru restul
  operațiunilor.

  235.  - Verificare cu nomenclator
  produse
  codPR  Cod produs  C(8)  DA  - Verificare unicitate
  ERR - Cod produs necompletat
  apariţie codPR
  236.  bazaPR  Bază impozabilă  N(15)  DA  ERR - bază impozabilă necompletată
  237.  DA, cu
  Null pt tip_partener = 2
  excepția
  sau ( tip_partener = 1 și
22.07.16  tvaPR  TVA  N(15)  tip_partener  ERR – tva necompletată
  tip=V ) ;
  =2 unde
  altfel <> null
  tvaPR=null
  238.  </op11>
  239.  </op1>
  240.  În perioada de raportare
22.07.16  <op2>  0-24 aparitii  iulie- septembrie 2016
  count (op2)=0
  241.  =I1
  tip_op2  Tip operatiune  C(2)  DA  Perechea (tip_op2,luna) trebuie să fie unica
  =I2
21.04.16  242.  luna  Luna  N(2)  DA
  243.  =null pt tip=I2
  <>null și >0 pt tip=I1

  nrBF/nrAMEF >15000
18.11.16  N(15)
  nrAMEF  Nr de AMEF  atentionare
29.08.17  N(4)

  nrBF/nrAMEF <=1
  atentionare

  244.  =null pt tip=I2
18.11.16  nrBF  Nr de bonuri fiscale  N(15)  <>null șii >0 pt tip=I1

  245.  total>=
  baza20+baza19+baza9
  +baza5
18.11.16  total  Total incasari  N(15)  DA
  total>0

  baza20+baza19+baza9
  +baza5 > 0
  246.  >=0
21.04.16
  baza20>=TVA20
18.11.16  baza20  Valoare baza impozabila pt cota 20%  N(15)  DA
29.08.17

  total <>
  baza20+baza19+baza9
  +baza5 atentionare

21.04.16  247.  >=0
  baza9  Valoare baza impozabila pt cota 9 %  N(15)  DA
18.11.16  baza9>=TVA9
21.04.16  248.  >=0
  baza5  Valoare baza impozabila pt cota 5%  N(15)  DA
18.11.16  baza5>=TVA5
21.04.16  249.  >=0
  TVA20  Valoarea TVA-ului pt cota 20%  N(15)  DA
18.11.16
21.04.16  250.  >=0
  TVA9  Valoarea TVA-ului pt cota 9%  N(15)  DA
18.11.16
21.04.16  251.  >=0
  TVA5  Valoarea TVA-uluipt cota 5 %  N(15)  DA
18.11.16
22.07.16  252.  >=0
  baza19  Valoare baza impozabila pt cota 19 %  N(15)  DA
18.11.16  baza19>=TVA19
22.07.16  253.  >=0
  TVA19  Valoarea TVA-uluipt cota 19 %  N(15)  DA
18.11.16
  254.  >=0
01.09.25  baza21  Valoare baza impozabila pt cota 21%  N(15)  DA
  baza21>=TVA21
  255.  >=0
01.09.25  Baza11  Valoare baza impozabila pt cota 11%  N(15)  DA
  Baza11>=TVA11
  256.  >=0
01.09.25  TVA21  Valoare tva pt cota 21%  N(15)  DA
  257.  >=0
01.09.25  TVA11  Valoare tva pt cota 11%  N(15)  DA
  258.  </op2>
  259.  </declaratie394>

  Nomenclator 1- Judete
01  Alba  22  Iasi
02  Arad  23  Ilfov
03  Arges  24  Maramures
04  Bacau  25  Mehedinti
05  Bihor  26  Mures
06  Bistrita-Nasaud  27  Neamt
07  Botosani  28  Olt
08  Brasov  29  Prahova
09  Braila  30  Satu Mare
10  Buzau  31  Salaj
11  Caras-Severin  32  Sibiu
51  Calarasi  33  Suceava
12  Cluj  34  Teleorman

13  Constanta  35  Timis
14  Covasna  36  Tulcea
15  Dambovita  37  Vaslui
16  Dolj  38  Valcea
17  Galati  39  Vrancea
52  Giurgiu  40  Municipiul Bucuresti
18  Gorj
19  Harghita
20  Hunedoara
21  Ialomita

  Nomenclator 2 - tari

  Denumire  Cod (ISO)
  AF--Afganistan  004
  AX--Insulele Aland  248
  AL--Albania  008
  DZ--Algeria  012
  AS--Samoa americana  016
  AD--Andorra  020
  AO--Angola  024
  AI--Anguilla  660
  AQ--Antarctica  010
  AG--Antigua si Barbuda  028
  AR--Argentina  032
  AM--Armenia  051
  AW--Aruba  533
  AU--Australia  036
  AT--Austria  040
  AZ--Azerbaijan  031
  BS--Bahamas  044
  BH--Bahrain  048
  BD--Bangladesh  050
  BB--Barbados  052
  BY--Belarus  112

BE--Belgia  056
BZ--Belize  084
BJ--Benin  204
BM--Bermuda  060
BT--Bhutan  064
BO--Bolivia, Statul plurinational  068
BQ--Bonaire, Sint Eustatius si Saba  535
BA--Bosnia si Herzegovina  070
BW--Botswana  072
BV--Insula Bouvet  074
BR--Brazilia  076
IO--Teritoriul Britanic din Oceanul Indian  086
BN--Brunei Darussalam  096
BG--Bulgaria  100
BF--Burkina Faso  854
BI--Burundi  108
KH--Cambodia  116
CM--Camerun  120
CA--Canada  124
CV--Republica Capului Verde  132
KY--Insulele Cayman  136
CF--Republica Centrafricana  140
TD--Ciad  148
CL--Chile  152
CN--China  156
CX--Insula Craciunului  162
CC--Insulele Cocos (Keeling)  166
CO--Columbia  170
KM--Comore  174
CG--Congo  178
CD--Congo, Republica democrata  180
CK--Insulele Cook  184
CR--Costa Rica  188
CI--Coasta de Fildes  384

HR--Croatia  191
CU--Cuba  192
CW--Curaçao  531
CY--Cipru  196
CZ--Cehia, Republica  203
DK--Danemarca  208
DJ--Djibouti  262
DM--Dominica  212
DO--Republica Dominicana  214
EC--Ecuador  218
EG--Egipt  818
SV--El Salvador  222
GQ--Guineea Ecuatoriala  226
ER--Eritrea  232
EE--Estonia  233
ET--Etiopia  231
FK--Insulele Falkland (Malvine)  238
FO--Insulele Feroe  234
FJ--Fiji  242
FI--Finlanda  246
FR--Franta  250
GF--Guiana Franceza  254
PF--Polinezia franceza  258
TF--Teritoriile australe si antarctice franceze  260
GA--Gabon  266
GM--Gambia  270
GE--Georgia  268
DE--Germania  276
GH--Ghana  288
GI--Gibraltar  292
GR--Grecia  300
GL--Groenlanda  304
GD--Grenada  308
GP--Guadelupa  312

GU--Guam  316
GT--Guatemala  320
GG--Guernsey  831
GN--Guineea  324
GW--Guineea-Bissau  624
GY--Guyana  328
HT--Haiti  332
HM--Insula Heard si Insulele McDonald  334
VA-- Vatican(Statul Cetatii Vaticanului)  336
HN--Honduras  340
HK--Hong Kong  344
HU--Ungaria  348
IS--Islanda  352
IN--India  356
ID--Indonezia  360
IR--Iran, Republica islamica  364
IQ--Irak  368
IE--Irlanda, Republica  372
IM--Insula Man  833
IL--Israel  376
IT--Italia  380
JM--Jamaica  388
JP--Japonia  392
JE--Jersey, Insula  832
JO--Iordania  400
KZ--Kazahstan  398
KE--Kenya  404
KI--Kiribati  296
KP--Coreea, Republica populara democrata (Coreea de Nord)  408
KR--Coreea, Republica (Coreea de Sud)  410
KW--Kuweit  414
KG--Kargazstan, Republica (Kirghizstan)  417
LA--Laos, Republica populara democrata  418
LV--Letonia  428

LB--Liban  422
LS--Lesotho  426
LR--Liberia  430
LY--Libia  434
LI--Liechtenstein  438
LT--Lituania  440
LU--Luxemburg  442
MO--Macao  446
MK--Macedonia, fosta Republica iugoslava  807
MG--Madagascar  450
MW--Malawi  454
MY--Malaysia  458
MV--Maldive  462
ML--Mali  466
MT--Malta  470
MH--Insulele Marshall  584
MQ--Martinica  474
MR--Mauritania  478
MU--Mauritius  480
YT--Mayotte  175
MX--Mexic  484
FM--Micronesia, Statele federale  583
MD--Moldova, Republica  498
MC--Monaco  492
MN--Mongolia  496
ME--Muntenegru  499
MS--Montserrat  500
MA--Maroc  504
MZ--Mozambic  508
MM--Myanmar  104
NA--Namibia  516
NR--Nauru  520
NP--Nepal  524
NL--Tarile de Jos (Olanda)  528

NC--Noua Caledonie  540
NZ--Noua Zeelanda  554
NI--Nicaragua  558
NE--Niger  562
NG--Nigeria  566
NU--Niue  570
NF--Insula Norfolk  574
MP--Insulele Mariane de Nord  580
NO--Norvegia  578
OM--Oman  512
PK--Pakistan  586
PW--Palau  585
PS--Teritoriile Palestiniene, Ocupate  275
PA--Panama  591
PG--Papua Noua Guinee  598
PY--Paraguay  600
PE--Peru  604
PH--Filipine  608
PN--Pitcairn  612
PL--Polonia  616
PT--Portugalia  620
PR--Puerto Rico  630
QA--Qatar  634
RE--Reunion  638
RO--Romania  642
RU--Rusia, Federatia  643
RW--Rwanda  646
BL--Saint Barthélemy  652
SH--Sfanta Elena, Ascension si Tristan da Cunha  654
KN--Sfantul Kitts si Nevis  659
LC--Sfanta Lucia  662
MF--Sfantul Martin (Regiunea de peste mari franceza)  663
PM--Saint Pierre si Miquelon  666
VC--Sfantul Vincentiu si Grenadinele  670

WS--Samoa  882
SM--San Marino  674
ST--Sao Tome si Principe  678
SA--Arabia Saudita  682
SN--Senegal  686
RS--Serbia  688
SC--Seychelles  690
SL--Sierra Leone  694
SG--Singapore  702
SX--Sint Maarten (Teritoriul olandez)  534
SK--Slovacia  703
SI--Slovenia  705
SB--Insulele Solomon  090
SO--Somalia  706
ZA--Africa de Sud  710
GS--Georgia de Sud si Insulele Sandwich de Sud  239
SS--Sudanul de Sud,Republica  728
ES--Spania  724
LK--Sri Lanka  144
SD--Sudan  729
SR--Suriname  740
SJ--Svalbard si Jan Mayen  744
SZ--Swaziland  748
SE--Suedia  752
CH--Elvetia  756
SY--Siria, Republica araba  760
TW--Taiwan, Provincia chineza  158
TJ--Tajikistan  762
TZ--Tanzania, Republica unita  834
TH--Thailanda  764
TL--Timorul de Est  626
TG--Togo  768
TK--Tokelau  772
TO--Tonga  776

  TT--Trinidad si Tobago  780
  TN--Tunisia  788
  TR--Turcia  792
  TM--Turkmenistan  795
  TC--Insulele Turks si Caicos  796
  TV--Tuvalu  798
  UG--Uganda  800
  UA--Ucraina  804
  AE--Emiratele Arabe Unite  784
  GB--Regatul Unit  826
  US--Statele Unite, ale Americii  840
  UM--United States Minor Outlying Islands  581
  UY--Uruguay  858
  UZ--Uzbekistan  860
  VU--Vanuatu  548
  VE--Venezuela, Republica Bolivariana  862
  VN--Vietnam  704
  VG--Insulele Virgine Britanice  092
  VI--Insulele Virgine Americane  850
  WF--Wallis si Futuna  876
  EH--Sahara Occidentala  732
  YE--Yemen  887
  ZM--Zambia  894
  ZW--Zimbabwe  716

  Nomenclator cod produse pt tip_partener = 1

Cod
1001  1001 Grâu și meslin
1002  1002 Secara
1003  1003 Orz
1004  1004 Ovaz
1005  1005 Porumb
1201  1201 Boabe de soia, chiar sfaramate

1205  1205 Seminte de rapita sau de rapita salbatica, chiar sfaramate
120600  120600 Seminte de floarea-soarelui, chiar sfaramate
121291  121291 Sfecla de zahar
10086000  10086000 Triticale
120400  120400 Semințe de in, chiar sfărâmate
21  Cereale si plante tehnice
22  Deseuri feroase si neferoase
23  Masa lemnoasa
24  Certificate de emisii de gaze cu efect de sera
25  Energie electrica
26  Certificate verzi
27  Construcții terenuri
28  Aur de investitii
29  Telefoane mobile
30  Microprocesoare
31  Console de jocuri, tablete PC si laptopuri
36  Gaze naturale

  Nomenclator cod produse pt tip_partener = 2

Cod  Denumire produs
1001  1001 Grâu și meslin
1002  1002 Secara
1003  1003 Orz
1004  1004 Ovaz
1005  1005 Porumb
1201  1201 Boabe de soia, chiar sfaramate
1205  1205 Seminte de rapita sau de rapita salbatica, chiar sfaramate
120600  120600 Seminte de floarea-soarelui, chiar sfaramate
121291  121291 Sfecla de zahar

10086000  10086000 Triticale
120400  120400 Semințe de in, chiar sfărâmate
21  Cereale si plante tehnice ( se folosește doar pt <rezumat1> )
22  Deseuri feroase si neferoase
23  Masa lemnoasa
32  Terenuri
33  Constructii
34  Alte bunuri
35  servicii

  Vers. A6.0.0 din 10.05.2022 :adaugare cod produs 36 pt tip_partener=1 și tip în (V,C)

  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="mfp:anaf:dgti:d394:declaratie:v5 D394.xsd"
  xmlns="mfp:anaf:dgti:d394:declaratie:v4"

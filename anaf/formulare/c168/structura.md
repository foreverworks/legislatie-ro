---
kind: "structura"
title: "C168: structura fișierului XML și validările (Cerere de înregistrare a contractelor de locațiune)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/168.html"
version: "C168 - Cerere de înregistrare a contractelor de locaţiune conform cu prevederile OPANAF 161/03.02.2025 - publicat în data de 17.02.2025 soft A actualizat în data de 26.03.2026 Formular web soft J* actualizat în data de 13.11.2026 Anexa validări actualizat în data de 26.03.2026 Schema XSD actualizat în data de 17.02.2025"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_C168_2026_260326.pdf"
file: "anaf/files/structura_C168_2026_260326.pdf"
file_sha256: "ea2dfed0eb153e81b1f88e6b201aea8b9a31aa21d5f8fbe158d36830be00a4ae"
last_modified: "2026-03-26"
observed_at: "2026-12-19"
---

# C168: structura fișierului XML și validările (Cerere de înregistrare a contractelor de locațiune)

  Structura fişier XML pentru C168

  Modif.26.03.2026 – adaugare ufisc_L=407801 in Nomenclator organ fiscal competent
  407801-- Serviciul Reprezentante Straine si Ambasade

  Modif.18.02.2025 – corectii poz.60,63.

  Modificari conform cu prevederile OPANAF nr.161 din 03/02/2022
  Modificari conform cu prevederile OPANAF nr.2031 din 17/11/2022
  Conform cu prevederile OPANAF 114/21.01.2019

  C168 - CERERE DE ÎNREGISTRARE A CONTRACTELOR DE LOCAŢIUNE

  (universalCode=C168_A1.0.0, declaratie:v3)
  Atasament arhiva .zip (scanare contract locatiune) obligatoriu.

Nr. crt.  Elemente/ atribute  Denumire câmp  Tip şi  Câmp
  lung.  oblig.  Formule şi restricţii  Erori
  câmp
  1.  <c168>
  2.  ERR - camp an raportare
  an  Anul raportarii  N(4)  DA
  an >= 2024  necompletat sau eronat
  3.  ERR - camp luna raportare
  luna  Luna raportarii  N(2)  DA  luna =12
  necompletat sau eronat
3a  nume_decl  Nume declarant  C(75)  DA
3b  pren_decl  Prenume declarant  C(75)  DA
3c  func_decl  Functie declarant  C(50)  DA
  4.  d_rec=(0,1)
  d_rec  Cerere rectificativa  N(1)  DA  d_rec=1 pentru cerere
  rectificativa
  5.  DATE DE IDENTIFICARE A
  LOCATORULUI (desemnat pentru
  inregistrarea contractelor)
  6.  ERR – camp 'Denumire'
  den_L  Denumire  C(200)  DA
  necompletat
  7.  ERR – camp 'CIF' necompletat
  cif  CNP/CIF /CIF  N(13)  DA  verificare cui(10),cif(13),nif(13)
  sau eronat
7a  1-proprietar
  Tip locator (proprietar/ uzufructuar/ alt
  tip_locator  N(1)  DA  2-uzufructuar
  detinator legal)
  3-alt detinator legal)

  1

  8.  RS_L  Adresa in Romania/ Strainatate  N(1)  DA  1-Romania, 2-Strainatate  ERR
8a  judet_L in nomenclator judete
  judet_L
  Judet (cod)  N(2)  daca RS_L=1  ERR – camp 'Judet ' necompletat
  Altfel judet_L=null
8b  cod_localit_L in nomenclator
  ERR – camp 'Localitate'
  cod_localit_L  Localitate (cod)  N(6)  localitati pentru RS_L=1
  necompletat
8c  cod_strada_L in nomenclator  ERR – camp 'Strada'
  cod_strada_L  Strada (cod)  N(5)
  strazi pentru RS_L=1  necompletat
8b1  C(100)  ERR – camp 'Localitate'
  localit_L  Localitate  DA
  necompletat
8c1  C(100)  ERR – camp 'Strada'
  strada_L  Strada  DA
  necompletat
8d  ERR – camp 'Nr.strada'
  nr_L  Nr.  C(10)  DA
  necompletat
8e  tara_L in nomenclator tari
  tara_L  Tara  C(2)  pentru RS_L=2
  altfel tara_L=null
8f  adresa_L  Adresa (rest)  C(200)
8g  codp_L  Cod postal  C(6)
8h  tel_L  Telefon  N(10)
8i  email_L  E-mail  C(200)
  9.  Nomenclator organe fiscale
  competente
  ERR – camp ' Organ fiscal
  daca substr(cui,1)=9
  competent ' necompletat pentru
  ufisc_L  Organ fiscal competent  C(6)  si length(cui)=13
  NIF locator sau completat eronat
  atunci ufisc_L#null
  in functie de judet
  altfel ufisc_L=null

  10.  CONTRACTELE DE LOCATIUNE
  <contract>
  1-n aparitii
  11.  (fractie_n1, fractie_n2) si
  SUMA COTA PARTE DETINUTA DE  proc_n3 se exclud reciproc
  LOCATORI DIN CONTRACT  Se insumeaza cotele parti de la
  locatorii din contract
  12.
  13.
  14.  proc_n4=Suma(proc_n4P)
  proc_n4  Procent calculat  N(3.1)  proc_n4=100
  in marja de +/- 0.1

  2

  15.  Date despre contractul de locatiune
  16.  a.Contractul de locatiune initial
  17.  ID_contract  ID contract  N(4)  DA
  18.  bifa_modif=(0,1)  ERR – camp 'Modificare '
  bifa_modif  Modificare  DA
  1-modificare  necompletat
  19.  ERR – camp 'Incetare '
  bifa_incet=(0,1)
  necompletat
  1-incetare
  bifa_incet  Incetare  N(1)  DA
  ERR - daca bifa_modif=1 si
  bifa_incet=1
  20.  nr_cerere
  21.  ERR – camp 'Nr.contract '
  nr_I  Nr.contract  C(20)  DA
  necompletat
  22.  ERR – camp 'Data contract '
  data_I  Data contract  D(10)  DA
  necompletat
  23.  Perioada contractului
  24.  per1_C  -de la  D(10)  DA  ERR – camp ' de la ' necompletat
  25.  per2_C>= per1_C sau  ERR – camp 'pana la ' < '20.de
  per2_C  -pana la  D(10)
  per2_C=null  la '
26a  bifa_bun=(1,2)
  1-imobil
  2-mobil

  bifa_bun=1 daca
  (judet_C#null si
  localit_C#null si
  bifa_bun  Bifa mobil/ imobil  ERR
  nr_C#null si
  adresa_C#null si
  codp_C#null)

  bifa_bun=2 daca
  mobil#null

26b  judet_C
  Judet (cod)  N(2)  judet_C in nomenclator judete  ERR
  sector_C
26c  cod_localit_C in nomenclator
  cod_localit_C  Localitate (cod)  N(6)  ERR
  localitati
26d  cod_strada_C in nomenclator
  cod_strada_C  Strada (cod)  N(5)  ERR
  strazi
26c1  localit_C  Localitate  C(100)
26d1  strada_C  Strada  C(100)
26e  nr_C  Nr.  C(10)

  3

  26.  adresa_C  Adresa (rest)  C(200)
  27.  codp_C  Cod postal  C(6)
  28.  chirie1  Cuantumul chiriei lunare  N(15)  DA  chirie1>=0
  29.  Nomenclator monede
  moneda1  Moneda  C(3)  DA
  moneda1#null daca chirie1>0
  30.  Date de identificare ale bunului mobil care
  mobil  face obiectul contractului (nr.inmatriculare,  C(200)
  serie, sasiu, serie certificat, etc.)
  31.  b.Modificari ale contractului de locatiune
  32.  Daca bifa_modif=1 atunci
  nr_M  Nr.contract conex  C(20)  nr_M#null  ERR completare
  Altfel nr_M=null
  33.  Daca bifa_modif=1 atunci
  data_M  Data contract conex  D(10)  data_M#null  ERR completare
  Altfel data_M=null
  34.  Perioada contractului conex
  35.  Daca bifa_modif=1 atunci
  per1_M  -de la  D(10)  per1_M#null  ERR completare
  Altfel per1_M=null
  36.  Daca bifa_modif=0 atunci
  per2_M=null
  per2_M  -pana la  D(10)  ERR completare
  per2_M>= per1_M sau
  per2_M=null
37a  chirie2  Cuantumul chiriei lunare  N(15)  DA  chirie2>=0 daca bifa_modif=1
37b  Nomenclator monede
  moneda2  Moneda  C(3)  DA
  moneda2#null daca chirie2>=0
  37.  c.Incetarea contractului de locatiune
  38.  Daca bifa_incet=1 atunci
  nr_S  Nr.contract conex  C(20)  nr_S#null  ERR completare
  Altfel nr_S=null
  39.  Daca bifa_incet=1 atunci
  data_S  Data contract conex  D(10)  data_S#null  ERR completare
  Altfel data_S=null
39a  Daca bifa_modif=1 atunci
  per1_S  -de la  D(10)  per1_S#null  ERR completare
  Altfel per1_S=null
39b  Daca bifa_modif=0 atunci
  per2_S=null
  per2_S  -pana la  D(10)  ERR completare
  per2_S>= per1_S sau
  per2_S=null

  4

40.  Daca bifa_incet=1 atunci
  motiv_S  Motivul incetarii  C(200)  motiv_S#null  ERR completare
  Altfel motiv_S=null
41.  DATE DESPRE LOCATAR
  <locatar>  (chirias)
  Locatari (1-n aparitii)
42.  Index locatar in cadrul C168, din toate
  ID_locatar  N(8)  DA
  contractele
43.  ERR – camp 'Denumire'
  den_Ch  Denumire  C(200)  DA
  necompletat
44.  N(13)  verificare cui(10),cif(13),nif(13)  ERR – camp 'CIF' necompletat
  cif_Ch  CNP/CIF /CIF  NU
  C(20)  daca RS_Ch=1  sau eronat
45.  RS_Ch  Adresa in Romania/ Strainatate  N(1)  DA  1-Romania, 2-Strainatate  ERR
46.  judet_Ch in nomenclator judete
  judet_ Ch  daca RS_Ch =1
  Judet (cod)  N(2)  ERR – camp 'Judet ' necompletat
  Altfel judet_Ch =null

47.  cod_localit_Ch in nomenclator
  ERR – camp 'Localitate'
  cod_localit_ Ch  Localitate (cod)  N(6)  NU  localitati pentru RS_Ch =1
  necompletat
48.  cod_strada_ Ch in nomenclator  ERR – camp 'Strada'
  cod_strada_ Ch  Strada (cod)  N(5)  NU
  strazi pentru RS_Ch =1  necompletat
49.  ERR – camp 'Localitate'
  localit_ Ch  Localitate  C(100)  DA
  necompletat
50.  ERR – camp 'Strada'
  strada_ Ch  Strada  C(100)  DA
  necompletat
51.  ERR – camp 'Nr.strada'
  nr_ Ch  Nr.  C(10)  NU
  necompletat
52.  tara_ Ch in nomenclator tari
  tara_ Ch  Tara  C(2)  pentru RS_Ch =2
  altfel tara_Ch =null
53.  adresa_ Ch  Adresa (rest)  C(200)
54.  codp_ Ch  Cod postal  C(6)
55.  tel_ Ch  Telefon  N(10)
56.  email_ Ch  E-mail  C(200)
57.  </locatar>
58.  <locator>  Locatori (1-n aparitii)
59.  Index locator in cadrul C168, din toate
  ID_locator  N(8)  DA
  contractele
60.  d_decl=0,1
  d_decl  Bifa locator desemnat  N(1)  d_decl=0 daca cif_P#cif
  d_decl=1 daca cif_P=cif

  5

61.  ERR – camp 'Denumire'
  den_P  Denumire  C(200)  DA
  necompletat
62.  ERR – camp 'CIF' necompletat
  cif_P  CNP/CIF /CIF  N(13)  DA  verificare cui(10),cif(13),nif(13)  sau eronat

63.  calit_locator_P =0,1
  0-altul
  1-desemnat
  calit_locator_P  Calitate locator (desemnat/ altul)  N(1)
  calit_locator_P =0 daca cif_P#cif
  calit_locator_P =1 daca cif_P=cif

64.  1-proprietar
  Tip locator (proprietar/ uzufructuar/ alt  2-uzufructuar
  tip_locator_P  N(1)
  detinator legal)  3-alt detinator legal)

65.  RS_P  Adresa in Romania/ Strainatate  N(1)  1-Romania, 2-Strainatate  ERR
66.  judet_P in nomenclator judete
  judet_P  daca RS_P=1
  Judet (cod)  N(2)  ERR – camp 'Judet ' necompletat
  Altfel judet_P=null

67.  cod_localit_P in nomenclator
  ERR – camp 'Localitate'
  cod_localit_P  Localitate (cod)  N(6)  localitati pentru RS_P=1
  necompletat
68.  cod_strada_P in nomenclator  ERR – camp 'Strada'
  cod_strada_P  Strada (cod)  N(5)
  strazi pentru RS_P=1  necompletat
69.  C(100)  ERR – camp 'Localitate'
  localit_P  Localitate  DA
  necompletat
70.  C(100)  ERR – camp 'Strada'
  strada_P  Strada  DA
  necompletat
71.  nr_P  Nr.  C(10)  t
72.  tara_P in nomenclator tari
  tara_P  Tara  C(2)  pentru RS_P=2
  altfel tara_P=null
73.  adresa_P  Adresa (rest)  C(200)
74.  codp_P  Cod postal  C(6)
75.  tel_P  Telefon  N(10)
76.  email_P  E-mail  C(200)
77.  Nomenclator organe fiscale  ERR – camp ' Organ fiscal
  ufisc_P  Organ fiscal competent  C(6)  competente  competent ' necompletat pentru
  NIF locator sau completat eronat

  6

  daca substr(cui,1)=9  in functie de judet
  si length(cui)=13
  atunci ufisc_P#null
  altfel ufisc_P=null

 78.  (fractie_n1P, fractie_n2P) si
  b.COTA PARTE DETINUTA DE LOCATOR
  proc_n3P se exclud reciproc
  DIN BUNUL INCHIRIAT
 79.  fractie_n1P  Fractie - numarator  N(3)  fractie_n1P< fractie_n2P
 80.  fractie_n2P  Fractie - numitor  N(3)
 81.  proc_n3P  Procent dat  N(3.2)  proc_n3P<=100
 82.
  daca fractie_n2P>0 atunci
  proc_n4P=
  fractie_n1P/ fractie_n2P

  proc_n4P  Procent calculat  N(3.2)  daca fractie_n3P>0 atunci
  proc_n4P= fractie_n3P

  proc_n4P <=100

 83.  </locator>
 84.  </contract>
 85.  </c168>

Validari suplimentare :
 -verificare unicitate locatari pe contract ID_contract + den_Ch
 -verificare unicitate LOCATORI pe contract ID_contract + cif_P
 -verificare o singura aparitie (d_decl=1 si cif_P=cif) , adica LOCATOR desemnat sa apara obligatoriu o singura data printre LOCATORI
 -verificare (d_decl=0 si cif_P#cif) pentru toti LOCATORII, mai putin pentru LOCATORUL care are (d_decl=1)

Erori in PDF :
EROARE contracte- Ati incarcat acelasi contract (nr.,data) de mai multe ori la : (i.j)
EROARE locatari - Ati incarcat acelasi locatar (Denumire) de mai multe ori la : (i.j)
EROARE LOCATORI - Ati incarcat acelasi CIF LOCATOR la mai multi locatori la : (i.j)
EROARE LOCATORI - bifa 'Locator desemnat'=1 cu " +" n_bifa" + " aparitii ! (vezi ultimul ID locator =n)
EROARE LOCATORI - s-a gasit 'bifa LOCATOR desemnat'=1 si 'CIF LOCATOR' # 'CIF LOCATOR desemnat' ! (vezi primul ID locator =n)
EROARE LOCATORI - s-a gasit 'bifa LOCATOR desemnat'=0 si 'CIF LOCATOR' = 'CIF LOCATOR desemnat' ! (vezi primul ID locator =n)
EROARE LOCATORI - nu s-a gasit 'bifa LOCATOR desemnat'=1 la niciun LOCATOR !
EROARE LOCATORI - Ati bifat 'Locator desemnat' la mai multi LOCATORI la ID_locator : (i.j)

  7

Nomenclator monede
  AED  BND  COP  GBP  IRR  LRD  MZN  RSD  SZL  UZS  XPT
  AFN  BOB  COU  GEL  ISK  LSL  NAD  RUB  THB  VES  XSU
  ALL  BOV  CRC  GHS  JMD  LYD  NGN  RWF  TJS  VND  XUA
  AMD  BRL  CUC  GIP  JOD  MAD  NIO  SAR  TMT  VUV  XXX
  ANG  BSD  CUP  GMD  JPY  MDL  NOK  SBD  TND  WST  YER
  AOA  BTN  CVE  GNF  KES  MGA  NPR  SCR  TOP  XAF  ZAR
  ARS  BWP  CZK  GTQ  KGS  MKD  NZD  SDG  TRY  XAG  ZMW
  AUD  BYN  DJF  GYD  KHR  MMK  OMR  SEK  TTD  XAU  ZWL
  AWG  BZD  DKK  HKD  KMF  MNT  PAB  SGD  TWD  XBA
  AZN  CAD  DOP  HNL  KPW  MOP  PEN  SHP  TZS  XBB
  BAM  CDF  DZD  HRK  KRW  MRU  PGK  SLL  UAH  XBC
  BBD  CHE  EGP  HTG  KWD  MUR  PHP  SOS  UGX  XBD
  BDT  CHF  ERN  HUF  KYD  MVR  PKR  SRD  USD  XCD
  BGN  CHW  ETB  IDR  KZT  MWK  PLN  SSP  USN  XDR
  BHD  CLF  EUR  ILS  LAK  MXN  PYG  STN  UYI  XOF
  BIF  CLP  FJD  INR  LBP  MXV  QAR  SVC  UYU  XPD
  BMD  CNY  FKP  IQD  LKR  MYR  RON  SYP  UYW  XPF

Nomenclator judete organ fiscal competent
 Judet  Cod
 Alba  01
 Arad  02
 Arges  03
 Bacau  04
 Bihor  05
 Bistrita-Nasaud  06
 Botosani  07
 Braila  09

  8

Brasov  08
Buzau  10
Calarasi  51
Caras-Severin  11
Cluj  12
Constanta  13
Covasna  14
Dambovita  15
Dolj  16
Galati  17
Giurgiu  52
Gorj  18
Harghita  19
Hunedoara  20
Ialomita  21
Iasi  22
Ilfov  23
Maramures  24
Mehedinti  25
Municipiul Bucuresti  40
Mures  26
Neamt  27
Olt  28
Prahova  29
Salaj  31
Satu Mare  30
Sibiu  32
Suceava  33
Teleorman  34
Timis  35
Tulcea  36
Valcea  38
Vaslui  37
Vrancea  39

  9

Nomenclatoare Judete/localitati/strazi la adresa https://webnom.anaf.ro/Nomenclatoare/api/judete/
[{"denumire":"ALBA","cod":"1"},{"denumire":"ARAD","cod":"2"},{"denumire":"ARGEŞ","cod":"3"},
{"denumire":"BACĂU","cod":"4"},{"denumire":"BIHOR","cod":"5"},{"denumire":"BISTRIŢA-NĂSĂUD","cod":"6"},
{"denumire":"BOTOŞANI","cod":"7"},{"denumire":"BRAŞOV","cod":"8"},{"denumire":"BRĂILA","cod":"9"},
{"denumire":"BUZĂU","cod":"10"},{"denumire":"CARAŞ-SEVERIN","cod":"11"},{"denumire":"CLUJ","cod":"12"},
{"denumire":"CONSTANŢA","cod":"13"},{"denumire":"COVASNA","cod":"14"},{"denumire":"CĂLĂRAŞI","cod":"51"},
{"denumire":"DOLJ","cod":"16"},{"denumire":"DÂMBOVIŢA","cod":"15"},{"denumire":"GALAŢI","cod":"17"},
{"denumire":"GIURGIU","cod":"52"},{"denumire":"GORJ","cod":"18"},{"denumire":"HARGHITA","cod":"19"},
{"denumire":"HUNEDOARA","cod":"20"},{"denumire":"IALOMIŢA","cod":"21"},{"denumire":"IAŞI","cod":"22"},
{"denumire":"ILFOV","cod":"23"},{"denumire":"MARAMUREŞ","cod":"24"},{"denumire":"MEHEDINŢI","cod":"25"},
{"denumire":"MUNICIPIUL BUCUREŞTI","cod":"40"},{"denumire":"MUREŞ","cod":"26"},{"denumire":"NEAMŢ","cod":"27"},
{"denumire":"OLT","cod":"28"},{"denumire":"PRAHOVA","cod":"29"},{"denumire":"SATU MARE","cod":"30"},
{"denumire":"SIBIU","cod":"32"},{"denumire":"SUCEAVA","cod":"33"},{"denumire":"SĂLAJ","cod":"31"},
{"denumire":"TELEORMAN","cod":"34"},{"denumire":"TIMIŞ","cod":"35"},{"denumire":"TULCEA","cod":"36"},
{"denumire":"VASLUI","cod":"37"},{"denumire":"VRANCEA","cod":"39"},{"denumire":"VÂLCEA","cod":"38"}]

Nomenclator organ fiscal competent
013001--Administratia Judeteana a Finantelor Publice Alba
013002--Serviciul Fiscal Municipal Aiud
013003--Serviciul Fiscal Municipal Blaj
014003--Serviciul Fiscal Orasenesc Campeni
014004--Serviciul Fiscal Orasenesc Cugir
014006--Serviciul Fiscal Municipal Sebes
014007--Serviciul Fiscal Orasenesc Zlatna
023001--Administratia Judeteana a Finantelor Publice Arad
024001--Serviciul Fiscal Orasenesc Chisineu Cris
024003--Serviciul Fiscal Orasenesc Ineu
024004--Serviciul Fiscal Orasenesc Lipova
024007--Serviciul Fiscal Orasenesc Sebis
025004--Biroul Fiscal Comunal Savarsin
033001--Administratia Judeteana a Finantelor Publice Arges
033002--Serviciul Fiscal Municipal Campulung
033003--Serviciul Fiscal Municipal Curtea De Arges
034002--Serviciul Fiscal Orasenesc Costesti
034003--Serviciul Fiscal Orasenesc Topoloveni
034005--Serviciul Fiscal Orasenesc Mioveni
043001--Administratia Judeteana a Finantelor Publice Bacau
043002--Serviciul Fiscal Municipal Onesti
044001--Serviciul Fiscal Orasenesc Buhusi
044004--Serviciul Fiscal Orasenesc Moinesti
045009--Biroul Fiscal Comunal Podu Turcului

  10

053001--Administratia Judeteana a Finantelor Publice Bihor
054001--Serviciul Fiscal Orasenesc Alesd
054002--Serviciul Fiscal Orasenesc Beius
054004--Serviciul Fiscal Orasenesc Marghita
054006--Serviciul Fiscal Orasenesc Salonta
063001--Administratia Judeteana a Finantelor Publice Bistrita-Nasaud
064001--Serviciul Fiscal Orasenesc Beclean
064002--Serviciul Fiscal Orasenesc Nasaud
064003--Serviciul Fiscal Orasenesc Sangeorz-Bai
073001--Administratia Judeteana a Finantelor Publice Botosani
073002--Serviciul Fiscal Municipal Dorohoi
074001--Serviciul Fiscal Orasenesc Darabani
074002--Serviciul Fiscal Orasenesc Saveni
083001--Administratia Judeteana a Finantelor Publice Brasov
083002--Serviciul Fiscal Municipal Fagaras
083003--Serviciul Fiscal Municipal Sacele
083004--Serviciul Fiscal Municipal Codlea
084002--Serviciul Fiscal Orasenesc Rupea
084005--Serviciul Fiscal Orasenesc Victoria
084006--Serviciul Fiscal Orasenesc Rasnov
084008--Serviciul Fiscal Orasenesc Zarnesti
093001--Administratia Judeteana a Finantelor Publice Braila
094001--Serviciul Fiscal Orasenesc Ianca
094002--Serviciul Fiscal Orasenesc ansuratei
094003--Serviciul Fiscal Orasenesc Faurei
103001--Administratia Judeteana a Finantelor Publice Buzau
103002--Serviciul Fiscal Municipal R. Sarat
104002--Serviciul Fiscal Orasenesc Pogoanele
104003--Serviciul Fiscal Orasenesc Patarlagele
113001--Administratia Judeteana a Finantelor Publice Caras-Severin
113002--Serviciul Fiscal Municipal Caransebes
114001--Serviciul Fiscal Orasenesc Moldova Noua
114004--Serviciul Fiscal Orasenesc Baile Herculane
114006--Serviciul Fiscal Orasenesc Oravita
114007--Serviciul Fiscal Orasenesc Otelu Rosu
115001--Biroul Fiscal Comunal Bozovici
123001--Administratia Judeteana a Finantelor Publice Cluj
123002--Serviciul Fiscal Municipal Dej
123003--Serviciul Fiscal Municipal Turda
123005--Serviciul Fiscal Municipal Gherla
124002--Serviciul Fiscal Orasenesc Huedin
133001--Administratia Judeteana a Finantelor Publice Constanta
133002--Serviciul Fiscal Municipal Mangalia

  11

133003--Serviciul Fiscal Municipal Medgidia
134003--Serviciul Fiscal Orasenesc Eforie
134004--Serviciul Fiscal Orasenesc Harsova
134009--Serviciul Fiscal Orasenesc Baneasa
143001--Administratia Judeteana a Finantelor Publice Covasna
143002--Serviciul Fiscal Municipal Targu Secuiesc
144003--Serviciul Fiscal Orasenesc Baraolt
153001--Administratia Judeteana a Finantelor Publice Dambovita
154002--Serviciul Fiscal Orasenesc Gaesti
154003--Serviciul Fiscal Orasenesc Moreni
154004--Serviciul Fiscal Orasenesc Pucioasa
154005--Serviciul Fiscal Orasenesc Titu
163001--Administratia Judeteana a Finantelor Publice Dolj
164001--Serviciul Fiscal Orasenesc Calafat
164002--Serviciul Fiscal Orasenesc Bailesti
164003--Serviciul Fiscal Orasenesc Filiasi
164004--Serviciul Fiscal Orasenesc Segarcea
165009--Serviciul Fiscal Orasenesc Bechet
173001--Administratia Judeteana a Finantelor Publice Galati
173002--Serviciul Fiscal Municipal Tecuci
174001--Serviciul Fiscal Orasenesc Targu Bujor
183001--Administratia Judeteana a Finantelor Publice Gorj
184001--Serviciul Fiscal Orasenesc Motru
184003--Serviciul Fiscal Orasenesc Novaci
184004--Serviciul Fiscal Orasenesc Targu Carbunesti
184005--Serviciul Fiscal Orasenesc Rovinari
193001--Administratia Judeteana a Finantelor Publice Harghita
193002--Serviciul Fiscal Municipal Odorheiu Secuiesc
193003--Serviciul Fiscal Municipal Toplita
194001--Serviciul Fiscal Orasenesc Gheorgheni
203001--Serviciul Fiscal Municipal Brad
203002--Administratia Judeteana a Finantelor Publice Hunedoara
203003--Serviciul Fiscal Municipal Hunedoara
203004--Serviciul Fiscal Municipal Orastie
203005--Serviciul Fiscal Municipal Petrosani
204003--Serviciul Fiscal Orasenesc Hateg
213001--Administratia Judeteana a Finantelor Publice Ialomita
213002--Serviciul Fiscal Municipal Fetesti
213003--Serviciul Fiscal Municipal Urziceni
223001--Administratia Judeteana a Finantelor Publice Iasi
223002--Serviciul Fiscal Municipal Pascani
224001--Serviciul Fiscal Orasenesc Harlau
224002--Serviciul Fiscal Orasenesc Targu Frumos

  12

225001--Biroul Fiscal Comunal Raducaneni
234001--Serviciul Fiscal Orasenesc Buftea
234002--Administratia Judeteana a Finantelor Publice Ilfov
234003--Serviciul Fiscal Orasenesc Bragadiru
237001--Directia Generala a Finantelor Publice a Judetului Ilfov
243001--Administratia Judeteana a Finantelor Publice Maramures
243002--Serviciul Fiscal Municipal Sighetu Marmatiei
244005--Serviciul Fiscal Orasenesc Targu Lapus
244006--Serviciul Fiscal Orasenesc Viseu De Sus
253001--Administratia Judeteana a Finantelor Publice Mehedinti
254001--Serviciul Fiscal Orasenesc Baia De Arama
254002--Serviciul Fiscal Orasenesc Orsova
254003--Serviciul Fiscal Orasenesc Strehaia
254004--Serviciul Fiscal Orasenesc Vanju Mare
263001--Administratia Judeteana a Finantelor Publice Mures
263002--Serviciul Fiscal Municipal Sighisoara
263003--Serviciul Fiscal Municipal Reghin
263004--Serviciul Fiscal Municipal Tarnaveni
264002--Serviciul Fiscal Orasenesc Ludus
264003--Serviciul Fiscal Orasenesc Sovata
273001--Administratia Judeteana a Finantelor Publice Neamt
273002--Serviciul Fiscal Municipal ROMAN
274001--Serviciul Fiscal Orasenesc TaRGU NEAMt
274002--Serviciul Fiscal Orasenesc BICAZ
283001--Administratia Judeteana a Finantelor Publice Olt
283002--Serviciul Fiscal Municipal Caracal
284001--Serviciul Fiscal Orasenesc Bals
284002--Serviciul Fiscal Orasenesc Corabia
293001--Administratia Judeteana a Finantelor Publice Prahova
293002--Serviciul Fiscal Municipal Campina
294004--Serviciul Fiscal Orasenesc Baicoi
294005--Serviciul Fiscal Orasenesc Busteni
294007--Serviciul Fiscal Orasenesc Mizil
294010--Serviciul Fiscal Orasenesc Slanic
294012--Serviciul Fiscal Orasenesc Valeni
295013--Serviciul Fiscal Orasenesc Boldesti Scaeni
303001--Administratia Judeteana a Finantelor Publice Satu Mare
303002--Serviciul Fiscal Municipal Carei
304001--Serviciul Fiscal Orasenesc Negresti Oas
304002--Serviciul Fiscal Orasenesc Tasnad
313001--Administratia Judeteana a Finantelor Publice Salaj
314001--Serviciul Fiscal Orasenesc ªimleu-Silvaniei
314002--Serviciul Fiscal Orasenesc Jibou

  13

314003--Serviciul Fiscal Orasenesc Cehu-Silvaniei
323001--Administratia Judeteana a Finantelor Publice Sibiu
323002--Serviciul Fiscal Municipal Medias
324001--Serviciul Fiscal Orasenesc Agnita
324002--Serviciul Fiscal Orasenesc Avrig
324008--Serviciul Fiscal Orasenesc Saliste
333001--Administratia Judeteana a Finantelor Publice Suceava
333002--Serviciul Fiscal Municipal Campulung Moldovenesc
333003--Serviciul Fiscal Municipal Falticeni
333004--Serviciul Fiscal Municipal Radauti
333005--Serviciul Fiscal Municipal Vatra Dornei
334001--Serviciul Fiscal Orasenesc Gura Humorului
334003--Serviciul Fiscal Orasenesc Siret
343001--Administratia Judeteana a Finantelor Publice Teleorman
343002--Serviciul Fiscal Municipal Turnu Magurele
343003--Serviciul Fiscal Municipal Rosiori De Vede
344001--Serviciul Fiscal Orasenesc Zimnicea
344002--Serviciul Fiscal Orasenesc Videle
353001--Administratia Judeteana a Finantelor Publice Timis
353002--Serviciul Fiscal Municipal Lugoj
354001--Serviciul Fiscal Orasenesc Jimbolia
354002--Serviciul Fiscal Orasenesc Buzias
354003--Serviciul Fiscal Orasenesc Faget
354004--Serviciul Fiscal Orasenesc Sannicolau Mare
354005--Serviciul Fiscal Orasenesc Deta
363001--Administratia Judeteana a Finantelor Publice Tulcea
364001--Serviciul Fiscal Orasenesc Babadag
364003--Serviciul Fiscal Orasenesc Macin
364004--Serviciul Fiscal Orasenesc Sulina
365001--Biroul Fiscal Comunal Baia
373001--Administratia Judeteana a Finantelor Publice Vaslui
373002--Serviciul Fiscal Municipal Barlad
373003--Serviciul Fiscal Municipal Husi
374001--Serviciul Fiscal Orasenesc Negresti
383001--Administratia Judeteana a Finantelor Publice Valcea
383002--Serviciul Fiscal Municipal Dragasani
384004--Serviciul Fiscal Orasenesc Gura Lotrului
384005--Serviciul Fiscal Orasenesc Horezu
384007--Serviciul Fiscal Orasenesc Babeni
384008--Serviciul Fiscal Orasenesc Balcesti
393001--Administratia Judeteana a Finantelor Publice Vrancea
393002--Serviciul Fiscal Municipal Adjud
394004--Serviciul Fiscal Orasenesc Panciu

  14

408001--Administratia Sector 1 a Finantelor Publice
408002--Administratia Sector 2 a Finantelor Publice
408003--Administratia Sector 3 a Finantelor Publice
408004--Administratia Sector 4 a Finantelor Publice
408005--Administratia Sector 5 a Finantelor Publice
408006--Administratia Sector 6 a Finantelor Publice
407801-- Serviciul Reprezentante Straine si Ambasade
513001--Administratia Judeteana a Finantelor Publice Calarasi
513002--Serviciul Fiscal Municipal Oltenita
514002--Serviciul Fiscal Orasenesc Lehliu-Gara
514003--Serviciul Fiscal Orasenesc Budesti
523001--Administratia Judeteana a Finantelor Publice Giurgiu
524001--Serviciul Fiscal Orasenesc Mihailesti
524002--Serviciul Fiscal Orasenesc Bolintin Vale

  15

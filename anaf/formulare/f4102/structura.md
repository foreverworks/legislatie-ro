---
kind: "structura"
title: "F4102: structura fișierului XML și validările (Formular pentru înregistrarea aparatelor de marcat electronice fiscale instalate)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/4102.html"
version: "F4102 - Formular pentru înregistrarea aparatelor de marcat electronice fiscale (AMEF) instalate. Anexa 2C la Metodologia şi procedura de înregistrare a aparatelor de marcat electronice fiscale în etapa pre-operaţionalizare a Registrului - publicat în data de 11.06.2018 Soft A actualizat în data de 26.06.2024 Soft J actualizat în data de 26.06.2024 Schema XSD - F4102 actualizat în data de 26.06.2024 Structura XML - F4102 actualizat în data de 26.06.2024"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_F4102_17052024.pdf"
file: "anaf/files/structura_F4102_17052024.pdf"
file_sha256: "d99a5a2af2d87b812b71d0744ccdc307669dc99c3f2f5a3e89246eca0c80113b"
last_modified: "2024-06-26"
observed_at: "2026-12-19"
---

# F4102: structura fișierului XML și validările (Formular pentru înregistrarea aparatelor de marcat electronice fiscale instalate)

  Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

  universalCode = f4102_A1.0.7 din 05.2024

  Data  Nr.  Element/  Formula/ precizari  Mesaj
  Modifi- care  Denumirea  Tip si  Elem.
  crt.  atribut  eroare\
  campului  lung.  oblig.
  observatii
  <f4102>
V1.0.7  1  Perioada de  luna  N(2) DA  luna =1,..,12  ERR
  raportare Luna  IF an = 2024 THEN luna >=5
V1.0.7  2  Perioada de  an  N(4) DA  an >=2018 2024  ERR
  raportare An
  3  Suma de control  totalPlata_A  N(15) DA  totalPlata_A = cuiDS + count(utl)
  formular
  I. Distribuitorul autorizat / unitatea de service care a facut instalarea
  4  Cod de identificare  cif  N(13) DA  Verificare format CIF  ERR
  fiscala

  5  Denumire  denDS  C(250) DA
  6  Calitatea  cltD  N(1)  DA  cltD = 0,1
  Distribuitor autorizat  0= nu
  1= da

  7  Calitatea  cltS  N(1)  DA  cltS = 1
  Unitatea acreditata  0= nu
  pentru service  1= da

  I.B. date de contact
  8  Telefon  telDS  C(10)

  Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

  universalCode = f4102_A1.0.7 din 05.2024

  9  E-mail  emailDS  C(250)  verifica format adresa de email ERR
  II. Persoana desemnata sa transmita informatii si/sau sa efectueze inregistrari privind AMEF
  10  Numele si  denPI  C(250) DA
  Prenumele
  11  Cod de identificare  cuiPI  N(13) DA  verifica format CNP/ NIF
  fiscala

  12  Telefon  telPI  C(10) DA

  13  E-mail  emailPI  C(250) DA  verifica format adresa de email  ERR
  14  Calitatea  cltPI  N(1) DA  clpPI = 1,2
  1 = tehnician de service
  2 = alta
  15  Alta calitate  altPI  C(250)  Daca cltPI == 2 atunci altPI <>
  null
  Daca cltPI == 1 atunci altPI =
  null
  III. Utilizatorul  <utl>  DA  count (utl) = 1- 100 aparitii  ERR
  AMEF
  16  Cod de identificare  cuiU  N(13) DA  Verifica format CIF  ERR
  fiscala  Valoare unica/ formular

  17  Denumire  denU  C(250) DA  ERR
V1.0.7  18  Numar si data  cntU  C(250)  Numar/zz.ll.aaaa  ERR
  contract de service  Verificare ultimele 10 caractere

  Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

  universalCode = f4102_A1.0.7 din 05.2024
  sa fie data în format zz.ll.aaaa
V1.0.7  19  Data inceput  dataCI  D(10)  dataCI = zz.ll.aaaa  ERR
  contract  dataCI < dataCS
V1.0.7  20  Data sfarsit contract  dataCS  D(10)  dataCS = zz.ll.aaaa
  dataCS > dataCI

  cntU, dataCI, dataCS sunt ori
  toate prezente ori toate lipsa
  IV. AMEF  <amef>  DA  count (amef) = 1- 100 aparitii  ERR
Eliminat  21  Numar de  nrTS  N(13) DA  CNP/NIF  ERR
constrangere  identificare a
A1.0.5  tehnicianului de
  service care a
  efectuat instalararea
  22  Numar unic de  nrAmef  N(10) DA  nrAmef trebuie sa fie unic la
  identificare AMEF  nivelul formularului
  23  Data instalarii  dataIA  D(10) DA  dataIA = zz.ll.aaaa
  dataCI<dataIA<dataCS
V1.0.7  24  Judetul locului de  judet  N(2)  Nomenclator judete (codNum)
  instalare  Judet <> null dacă și numai
  daca (nrAuto = null și actAmb =
  null și nesupravegheat = null)
  25  Localitatea locului de  localitate  C(250)  judet <> null dacă și numai daca
  instalare  localitate <> null
  26  Strada locului de  strada  C(250)  Optional
  instalare

  Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

  universalCode = f4102_A1.0.7 din 05.2024
  strada <> null numai dacă judet
  <> null
  27  Rest adresa loc de  adrI  C(250)  Nestructurat, optional
  instalare
  adrI <> null numai dacă judet <>
  null
V1.0.7  28  Numarul de  nrAuto  C(10)  (nrAuto <> null sau actAmb <>  ERR
  inmatriculare al  null) dacă și numai daca judet =
  autoturismului utilizat  null
  in activitatea de
  trasnport in regim de  nrAuto <> null dacă și numai
  taxi  daca (actAmb = null și judet =
  null și nesupravegheat = null)

  validare format nrAuto =
  A[A]nn[n]AAA
V1.0.7  29  Utilizat in activitati de  actAmb  N(1)  actAmb = 0,1
  comert/servicii  0 = Nu
  prestate in regim  1 = Da
  ambulant, in
  mijloace de transport  actAmb <> null dacă și numai
  si altele asemenea  daca (nrAuto = null și judet = null
  și nesupravegheat = null)
V1.0.7  30  Aparat de marcat  nesupravegheat  N(1)  nesupravegheat = 0,1
  electronic fiscal  0 = Nu
  integrat în  1 = Da

 Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

 universalCode = f4102_A1.0.7 din 05.2024
  echipamente
  nesupravegheate  nesupravegheat <> null dacă și
  numai daca (nrAuto = null și
  judet = null și actAmb = null)
  </amef>
  </utl>
  </ f4102>

 Nomenclator Judete

codNum codAlfa denumire  codNum codAlfa denumire
1  AB  Alba  22  IS  Iasi
2  AR  Arad  23  IF  Ilfov
3  AG  Arges  24  MM  Maramures
4  BC  Bacau  25  MH  Mehedinti
5  BH  Bihor  26  MS  Mures
6  BN  Bistrita-Nasaud  27  NT  Neamt

 Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

 universalCode = f4102_A1.0.7 din 05.2024
7  BT  Botosani  28  OT  Olt
8  BV  Brasov  29  PH  Prahova
9  BR  Braila  30  SM  Satu Mare
10  BZ  Buzau  31  SJ  Salaj
11  CS  Caras-Severin  32  SB  Sibiu
51  CL  Calarasi  33  SV  Suceava
12  CJ  Cluj  34  TR  Teleorman
13  CT  Constanta  35  TM  Timis
14  CV  Covasna  36  TL  Tulcea
15  DB  Dambovita  37  VS  Vaslui
16  DJ  Dolj  38  VL  Valcea
17  GL  Galati  39  VN  Vrancea
52  GR  Giurgiu  40  B  Municipiul Bucuresti
18  GJ  Gorj
19  HR  Harghita
20  HD  Hunedoara
21  IL  Ialomita

 Codificare auto judete:
 B- București
 AB- Alba
 AG- Argeș
 AR- Arad
 BC- Bacău
 BH- Bihor
 BN- Bistrița-Năsăud

Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

universalCode = f4102_A1.0.7 din 05.2024
BR- Brăila
BT- Botoșani
BV- Brașov
BZ- Buzău
CJ- Cluj
CL- Călărași
CS- Caraș-Severin
CT- Constanța
CV- Covasna
DB- Dâmbovița
DJ- Dolj
GJ- Gorj
GL- Galați
GR- Giurgiu
HD- Hunedoara
HR- Harghita
IF- Ilfov
IL- Ialomița
IS- Iași
MH- Mehedinți
MM- Maramureș
MS- Mureș
NT- Neamț
OT- Olt
PH- Prahova
SB- Sibiu

Structura fişier XML pentru f4102 – Formular pentru inregistrarea aparatelor de marcat electronice fiscale instalate  „

universalCode = f4102_A1.0.7 din 05.2024
SJ- Sălaj
SM- Satu Mare
SV- Suceava
TL- Tulcea
TM- Timiș
TR- Teleorman
VL- Vâlcea
VN- Vrancea
VS- Vaslui

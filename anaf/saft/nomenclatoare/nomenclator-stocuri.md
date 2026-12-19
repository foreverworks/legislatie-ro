---
kind: "nomenclator"
title: "SAF-T (D406): Nomenclator stocuri"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/saf_t.htm"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file: "anaf/files/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file_sha256: "050508bf6eadbd6bb4684a0016296253c629d4e9b54a1118dd9b9bfd0c1d0f2d"
last_modified: "2026-02-16"
observed_at: "2026-12-19"
---

# SAF-T (D406): Nomenclator stocuri

 | NOMENCLATOR CODIFICARE MIȘCĂRI DE PRODUSE ÎN STOCURI
Coduri pentru mișcări de produse în stocuri, utilizate în Declarația D406 Declarație informativă Fișierul Standard de Audit (SAF-T) Nomenclator mișcări de produse în stocuri. Codurile utilizate pentru completarea câmpului MovementType și StockMovementType
Cod_miscari_stoc | Denumire categorie RO | Denumire categorie ENG
Codurile utilizate pentru completarea câmpului MovementType și StockMovementType din D406 | Etichetă informativă - nu se raportează eticheta ci codul
10 | Achiziție | Purchase
20 | Producție | Production
30 | Vânzare | Sale of stock
40 | Retur produse vândute | Return of sales
50 | Retur produse achiziționate | Return of purchase
60 | Reduceri comerciale primite | Discounts received
70 | Consum | Consumption
80 | Transfer intern | Internal Transfer
90 | Cheltuieli ulterioare incluse în valoarea de intrare | Subsequent costs capitalized in the value of the goods
100 | Diferențe de preț pozitive | Positive price difference
101 | Diferențe de preț negative | Negative price difference
110 | Plus de inventar | Inventory count positive adjustment
120 | Minus de inventar | Inventory count negative adjustment
130 | Ajustări pentru deprecierea stocurilor | Impairment adjustments for goods
140 | Reluări de ajustări pentru deprecierea stocurilor | Reversal of impairment adjustments for goods
150 | Bunuri acordate cu titlu gratuit | Goods granted free of charge
160 | Bunuri degradate | Damaged goods
170 | Bunuri expirate | Expired goods
180 | Alte tranzacții | Other transactions
Note:
1. Aceste codificări sunt utilizate în completarea câmpurilor "MovementType" din secțiunea "Masterfiles" la sub-secțiunea "2.8 MovementTypeTable", unde este acest câmp trebuie raportat OBLIGATORIU.
2. Aceste codificări sunt utilizate în completarea câmpurilor "StockMovementline" din secțiunea „SourceDocuments” din sunsecțiunea „StockMovement” unde avem elementul "Movement subtype", unde acest câmp este OBLIGATORIU.
3. Toate referințele sunt făcute la schema SAF-T 2.0 OECD.
4. Aceste coduri sunt definite într-un câmp cu maxim 9 (nouă) caractere alfanumerice. Codurile se completează în bazele de date aliniat la DREAPTA, cu umplerea cu spații la partea STÂNGĂ. În fișierul XML se comunică doar caracterele diferite de „spațiu”.
5. Completarea acestui câmp cu valori diferite de cele din lista de mai sus - conduce la semnalarea unei erori fatale, cu rejectarea declarației informative D406
6. Șirurile de caractere din coloanele Denumire categorie (RO și ENGL) sunt utilizate drept etichete în rapoartele și situațiile ANAF, utilizate la verificări fiscale.

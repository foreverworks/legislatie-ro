---
kind: "nomenclator"
title: "SAF-T (D406): Nomenclator imobilizari"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/saf_t.htm"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file: "anaf/files/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file_sha256: "050508bf6eadbd6bb4684a0016296253c629d4e9b54a1118dd9b9bfd0c1d0f2d"
last_modified: "2026-02-16"
observed_at: "2026-12-19"
---

# SAF-T (D406): Nomenclator imobilizari

 | NOMENCLATOR CODIFICĂRI MIȘCĂRI DE ACTIVE
Coduri pentru mișcări de active, toate tranzacțiile cu active, utilizate în Declarația D406 Declarație informativă Fișierul Standard de Audit (SAF-T) Nomeclator mișcări de active, toate tranzacțiile cu active. Codurile utilizate pentru completarea câmpului AssetTransactionType
Cod-miscari-active | Denumire categorie RO | Denumire categorie ENG
Codurile utilizate pentru completarea câmpul AssetTransactionType din D406 | Etichetă informativă - nu se raportează eticheta ci codul
10 | Achiziție | Purchase
20 | Vânzare | Sale of assets
30 | Amortizare | Depreciation
40 | Transfer intern | Internal Transfer
50 | Casare mijloace fixe | Fixed assets scraped
60 | Reevaluare negativă | Negative revaluation
70 | Reevaluare pozitivă | Pozitive revaluation
80 | Plus de inventar | Inventory count positive adjustment
90 | Minus de inventar | Inventory count negative adjustment
100 | Ajustare de valoare negativă | Impairment adjustment for fixed assets
110 | Reversare ajustare de valoare | Reversal of impairment adjustments for fixed assets
120 | Bunuri acordate cu titlu gratuit | Goods granted free of charge
130 | Alte tranzacții | Other transactions
Note:
1. Aceste codificări sunt utilizate în completarea câmpurilor "AssetTransactionType" din secțiunea "Source documents" în subsecțiunea "Asset Transaction", unde este acest câmp trebuie raportat OBLIGATORIU.
2. Toate referințele sunt făcute la schema SAF-T 2.0 OECD.
3. Aceste coduri sunt definite într-un câmp cu maxim 9 (nouă) caractere alfanumerice. Codurile se completează în bazele de date aliniat la DREAPTA, cu umplerea cu spații la partea STÂNGĂ. În fișierul XML se comunică doar caracterele diferite de „spațiu”.
4. Completarea acestui câmp cu valori diferite de cele din lista de mai sus - conduce la semnalarea unei erori fatale, cu rejectarea declarației informative D406
5. Șirurile de caractere din coloanele Denumire categorie (RO și ENGL) sunt utilizate drept etichete în rapoartele și situațiile ANAF, utilizate la verificări fiscale.

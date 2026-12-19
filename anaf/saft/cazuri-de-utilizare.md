---
kind: "ghid"
title: "SAF-T (D406): cazuri de utilizare și recomandări"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/saf_t.htm"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/cazuri_de_utilizare_recomandari.xlsx"
file: "anaf/files/cazuri_de_utilizare_recomandari.xlsx"
file_sha256: "8da0c21fb7b9d9bfa2470238e590fa64a6d3230089461de7b7ea99d5567b6fdb"
last_modified: "2025-01-14"
observed_at: "2026-12-19"
---

# SAF-T (D406): cazuri de utilizare și recomandări

## cazurideutilizare

 | 1. Achizitii prorata 10% - contribuabilul stie de la momentul achizitiei ca pentru achizitia in cauza se deduce TVA pe baza de pro rata - coduri de taxa 36xxxx
 |  | % | 401 |  | 119
 |  | 6xx |  |  | 100
 |  | 4426 |  |  | 19
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12345 | 202410311 | 401 | 0/0.1 |  | 119 | 000/300 | 000000/361101 | 0
 | 12345 | 202410312 | 6xx | 0.1 | 100 |  | 300 | 361101 | 19
 | 12345 | 202410313 | 4426 | 0/0.1 | 19 |  | 000/300 | 000000/361101 | 0
 |  | Ajustare prorata
 |  | 635 | 4426 |  | 17.1
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12346 | 202410314 | 635 | 0/0.1 | 17.1 |  | 000/300 | 000000/361101 | 0
 | 12346 | 202410315 | 4426 | 0.1 |  | 17.1 | 300 | 361101 | 0
 | 2. Achizitii cu prorata 10% cu TVA deductibila 50% - coduri de taxa 32xxxx si 39xxxx
 |  | % | 401 |  | 119
 |  | 6xx (deductibila 50%) |  |  | 50
 |  | 6xx (nedeductibila) |  |  | 50
 |  | 4426 (deductibila 50%) |  |  | 9.5
 |  | 4426 (nedeductibila 50%) |  |  | 9.5
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12347 | 202410316 | 401 | 0 |  | 119 | 000 | 000000 | 0
 | 12347 | 202410317 | 6xx (deductibila 50%) | 0.1 | 50 |  | 300 | 321101 | 9.5
 | 12347 | 202410318 | 6xx (nedeductibila) | 0 | 50 |  | 300 | 391101 | 9.5
 | 12347 | 202410319 | 4426 (deductibila 50%) | 0/0.1 | 9.5 |  | 000/300 | 000000/321101 | 0
 | 12347 | 2024103110 | 4426 (nedeductibila 50%) | 0/0 | 9.5 |  | 000/300 | 000000/391101 | 0
 |  | 6xx | 4426 |  | 9.5
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12348 | 2024103111 | 6xx | 0/0 | 9.5 |  | 000/300 | 000000/391101 | 0
 | 12348 | 2024103112 | 4426 (nedeductibila 50%) | 0 |  | 9.5 | 300 | 391101 | 0
 |  | Ajustare prorata
 |  | 6xx | 4426 |  | 8.55
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12349 | 2024103113 | 6xx | 0/0.1 | 8.55 |  | 000/300 | 000000/321101 | 0
 | 12349 | 2024103114 | 4426 (deductibila 50%) | 0.1 |  | 8.55 | 300 | 321101 | 0
 | 3. Achizitii intracomunitare efectuate de catre un contribuabil care aplica o pro-rata de 10% - coduri de taxa 36xxxx
 |  | 6xx | 401 |  | 100
 |  | 4426 | 4427 |  | 19
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12350 | 2024103115 | 401 | 0/0.1 |  | 100 | 000/300 | 000000/360201 | 0
 | 12350 | 2024103116 | 6xx | 0.1 | 100 |  | 300 | 360201 | 19
 | 12350 | 2024103117 | 4426 | 0.1 | 19 |  | 300 | 360201 | 0
 | 12350 | 2024103118 | 4427 | 0.1 |  | 19 | 300 | 360201 | 0
 |  | Ajustare prorata
 |  | 6xx | 4426 |  | 17.1
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12351 | 2024103118 | 635 | 0/0.1 | 17.1 |  | 000/300 | 000000/360201 | 0
 | 12351 | 2024103119 | 4426 | 0.1 |  | 17.1 | 300 | 360201 | 0
 | 4. Achizitii pentru care nu se cunoaste la momentul primirii facturii daca deducerea taxei se face pe baza de pro rata - coduri de taxa 37xxxx
 |  | % | 401 |  | 119
 |  | 6xx |  |  | 100
 |  | 4426 |  |  | 19
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12352 | 2024103120 | 401 | 0/1 |  | 119 | 000/300 | 000000/371101 | 0
 | 12352 | 2024103121 | 6xx | 1 | 100 |  | 300 | 371101 | 19
 | 12352 | 2024103122 | 4426 | 0/1 | 19 |  | 000/300 | 000000/371101 | 0
 |  | Ajustare prorata
 |  | 635 | 4426 |  | 17.1
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12353 | 2024103123 | 635 | 0 | 17.1 |  | 000/300 | 000000/371101 | 0
 | 12353 | 2024103124 | 4426 | 1 |  | 17.1 | 300 | 371101 | 0
 | 5. Bunuri de capital - coduri de taxa 36xxxx
 |  | 5.1) Achizitie bun de capital - TVA deductibila pe baza de prorata
 |  | % | 404 |  | 119
 |  | 2xx |  |  | 100
 |  | 4426 |  |  | 19
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12354 | 2024103125 | 404 | 0/0.1 |  | 119 | 000/300 | 000000/361101 | 0
 | 12354 | 2024103126 | 2xx | 0.1 | 100 |  | 300 | 361101 | 19
 | 12354 | 2024103127 | 4426 | 0/0.1 | 19 |  | 000/300 | 000000/361101 | 0
 |  | 635 | 4426 |  | 17.1
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12355 | 2024103128 | 635 | 0/0.1 | 17.1 |  | 000/300 | 000000/361101 | 0
 | 12355 | 2024103129 | 4426 | 0.1 |  | 17.1 | 300 | 361101 | 0
 |  | 5.2) Ajustare 50% pentru bun de capital deductibil pe baza de prorata in momentul achizitiei
 |  | 635 | 4426 |  | 0.95
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12356 | 2024103130 | 635 | 0/0.1 | 0.95 |  | 000/300 | 000000/367321 | 0
 | 12356 | 2024103131 | 4426 | 0.1 |  | 0.95 | 300 | 367321 | 0
 | 6. Achizitii nedeductibile - coduri de taxa 35xxxx
 | Contribuabilul stie la momentul primirii facturii faptul ca TVA nu este deductibila
 |  | Caz 1) Inregistrare TVA deductibila si ajustare de TVA in aceeasi postare contabila pe cheltuiala
 |  | % | 401 |  | 119
 |  | 6xx |  |  | 100
 |  | 4426 |  |  | 19
 |  | 635 | 4426 |  | 19
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax Code | Tax Amount
 | 12357 | 2024103132 | 401 | 0/0 |  | 119 | 0/300 | 000000/351101 | 0
 | 12357 | 2024103133 | 6xx | 0 | 100 |  | 300 | 351101 | 16
 | 12357 | 2024103134 | 4426 | 0/0 | 19 |  | 0/300 | 000000/351101 | 0
 | 12357 | 2024103135 | 635 | 0 | 19 |  | 300 | 351101 | 3
 | 12357 | 2024103136 | 4426 | 0/0 |  | 19 | 0/300 | 000000/351101 | 0
 |  | Caz 2) Inregistrate TVA direct pe cheltuiala
 |  | 6xx | 401 |  | 119
 | Transcation ID | Record ID | AccountID | Base rate | Debit amount | Credit amount | Tax type | Tax code | Tax amount
 | 12358 | 2024103137 | 401 | 0/0 |  | 119 | 0/300 | 000000/351101 | 0
 | 12358 | 2024103138 | 6xx | 0 | 119 |  | 300 | 351101 | 19
 |  | Cazul 2 - contine o indreptare a notei de la pag 141 din Documentul de asistenta cu intrebari si raspunsuri

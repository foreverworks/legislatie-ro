---
kind: "reguli"
title: "RO e-Factura: versiunea artefactelor de validare"
source: "https://mfinante.gov.ro/ro/web/efactura/informatii-tehnice"
version: ""
file_url: "https://mfinante.gov.ro/static/10/eFactura/Informatii_ver.1.0.9.txt"
file: null
file_sha256: "3d898a8e936a595424fa554d5b403c5d1f712778c16a5b15b1121c8b829c0b6b"
last_modified: "2024-06-06"
observed_at: "2026-12-19"
---

# RO e-Factura: versiunea artefactelor de validare

Artefacte de validare ver. 1.0.9, 05.06.2024.
Au fost rezolvate urmatoarele probleme:
- in anumite situatii, regula BR-27 Pretul net al articolului (BT-146) trebuie sa NU fie negativ. nu era evaluata, ceea ce a permis inregistrare in sistem de documente xml cu valori negative ale elementului cbc:PriceAmount
- in anumite situatii, elementele de tip 'Data' nu erau evaluate dupa regula 'YYYY-MM-DD', ceea ce a permis inregistrarea in sistem de valori cu lungimi mai mari de 10 digit.

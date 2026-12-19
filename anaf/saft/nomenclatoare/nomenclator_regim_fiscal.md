---
kind: "nomenclator"
title: "SAF-T (D406): Nomenclator_Regim_fiscal"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/saf_t.htm"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file: "anaf/files/RO_SAFT_SchemaDefCod_16.02.2026.xlsx"
file_sha256: "050508bf6eadbd6bb4684a0016296253c629d4e9b54a1118dd9b9bfd0c1d0f2d"
last_modified: "2026-02-16"
observed_at: "2026-12-19"
---

# SAF-T (D406): Nomenclator_Regim_fiscal

 |  |  |  | SAF-T Field Name | TaxType (TaxIDStructure.TaxType)
 |  | NOMENCLATOR REGIMURI FISCALE |  | SAF-T Field Description | [EN] For use where information reported in the SAF-T covers more than one type of tax regime: to identify the type of the tax regime to which this entry relates. [RO] Pentru utilizare, în cazul în care informațiile raportate în SAF-T acoperă mai multe tipuri de regimuri fiscale: identificarea tipului de regim fiscal la care se referă această rubrică.
 |  |  |  | SAF-T Field data type | SAFcodeType
 | Codificările de mai jos vor fi utilizate pentru completarea câmpului TaxType din TaxIDStructure. Nomenclator pentru definirea regimurilor fiscale din punct de vedere TVA. |  |  | SAF-T Filed max length | maxLength = 9
 | Cod TaxType utilizat în raportarea SAF-T | Descriere cod (RO) | Code description (EN)
 | 100010 | Persoană impozabilă înregistrată în scopuri de TVA | Taxable person registered for VAT purposes
 | 100020 | Persoană impozabilă ce aplică regimul special de scutire pentru întreprinderile mici | Taxable person applying the special exemption scheme for small enterprises
 | 100030 | Persoană impozabilă ce are codul de TVA anulat ex-oficio, în baza art. 316 alin. (11) din Legea 227/2015 privind Codul Fiscal | Taxable person who has the VAT code canceled ex officio, based on Law 227/2015 on the Fiscal Code, art. 316 para. (11)
 | 100040 | Persoană impozabilă înregistrată în scopuri de TVA, ce aplică sistemul de TVA la încasare | Taxable person registered for VAT purposes, who applies the VAT system on collection
 | 100050 | Persoană neimpozabilă | Non-taxable person

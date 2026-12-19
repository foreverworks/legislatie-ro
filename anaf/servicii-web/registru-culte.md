---
kind: "api"
title: "Serviciu web ANAF: registrul entităților și unităților de cult"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/Servicii_web/servicii_sincron.html"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/index_cult_v2.html"
file: null
file_sha256: "7794e7ad101644c3355d9a89e841f010704175dcef8c5be5a6c0c005ba9e3f33"
last_modified: "2021-01-08"
observed_at: "2026-12-19"
---

# Serviciu web ANAF: registrul entităților și unităților de cult

Serviciu web pentru verificarea contribuabililor care sunt inregistrați in Registrul entităților/unităților de cult

Trimiteti request-ul continand datele de procesat la urmatoarea adresa:

Web Service URL (POST):
https://webservicesp.anaf.ro/RegCult/api/v2/ws/cult

Request-ul trebuie sa fie trimis prin POST iar formatul este similar cu exemplul de mai jos:

Post Body: [ { "cui": _Numar_, "data":"_Data interogarii_" }, { "cui": _Numar_, "data":"_Data interogarii_" } ]
exemplu:
Content-Type: application/json

[

{

"cui": 1234,

"data": "2015-02-14"

},

{

"cui": 5678,

"data": "2015-02-14"

}

]

Datele din exemplu sunt fictive.

Raspunsul va avea urmatoarea structura: { "cod":200, "message":"SUCCESS", "found":[ { "cui": "-- codul fiscal --", "data": "-- data pentru care se efectueaza cautarea --", "denumire": "-denumire-", "adresa": "---adresa---", "nrRegCom": "--- numar de inmatriculare la Registrul Comertului ---", "telefon": "-- Telefon --", "fax": "-- Fax --", "codPostal": "-- Codul Postal --", "act": "-- Act autorizare --", "stare_inregistrare": "-- Stare Societate --", "dataInceputRegCult": " ", -- data inscrierii in regsitru "dataAnulareRegCult": " ", -- data radierii din registru "statusRegCult": true -daca data cautata se afla in intervalul dataInceputRegCult - dataAnulareRegCult / false -daca data cautata nu se afla in intervalul dataInceputRegCult - dataAnulareRegCult * daca data cautata este ulterioara datei curente, atunci informatiile de raspuns vor fi cele corespunzatoare datei curente } ] }

Folosirea serviciului este supusa urmatoarelor reguli:

a) Un request poate contine maxim 500 de CUI-uri. Un client poate executa maxim 1 request pe secunda.

b) Orice tentativa de suprasolicitare a serverului va fi pedepsita conform reglementarilor in vigoare.

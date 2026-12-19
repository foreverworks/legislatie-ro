---
kind: "api"
title: "Serviciu web ANAF: Spațiul Privat Virtual (SPV)"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/Servicii_web/servicii_sincron.html"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/Prezentare_WS_SPV.txt"
file: null
file_sha256: "8f422b72ae372716e9215f7b06c713bb89bb28149b0c1927bcf93fd6477a9725"
last_modified: "2022-06-03"
observed_at: "2026-12-19"
---

# Serviciu web ANAF: Spațiul Privat Virtual (SPV)

Incepand cu data de 21.02.2018 s-au publicat servicii WEB pentru accesarea functionalitatiilor oferite de SPV.
Prin intermediul serviciilor web puse la dispozitia utilizatorilor, se vor putea dezvolta aplicatii independente (sau parte a celor de contabilitate/ERP), aplicatii ce vor accesa serviciile oferite de SPV.
Venim astfel in intampinarea societatilor mari si a persoanelor care au drepturi pentru foarte multe firme sau pentru mai multi împuterniciti, oferindu-le o interfata mai facila si utila pentru lucrul cu mai multe CUI-uri,
inlesnindu-le facilitatile oferite de SPV. Pentru a utiliza acest serviciu web s-a dezvoltat un model de client pentru apelul serviciului, client disponibil la https://github.com/MfpAnaf/ClientSPV

Prezentare servicii web Spatiul Privat Virtual
1. Obtinere lista mesaje disponibile
parametru: numarul de zile de cand sunt disponibile mesajele
exemplu apel: https://webserviced.anaf.ro/SPVWS2/rest/listaMesaje?zile=50
(mesajele intrate in ultimele 50 zile, pentru toate persoanele fizice sau juridice pentru care are drepturi posesorul certificatului digital calificat cu care se face autentificarea)
exemplu raspuns cu mesaje:
{"titlu":"Lista Mesaje disponibile din ultimele 50 zile","mesaje":[{"id":"100000000","detalii":"recipisa pentru CIF 8000000000, tip D112, numar_inregistrare INTERNT-130000000-2017\/20-12-2017,
perioada raportare 11.2017","cif":"8000000000","data_creare":"20.12.2017 12:00:00","id_solicitare":null,"tip":"RECIPISA"}],"cnp":"1111111111118","cui":"8000000000,8000000001,8000000002","serial":"xxxxxxxxxxxxxxxxxxx"}
unde:
titlu= ce reprezinta raspunsul
cnp = posesorul certificatului cu care se face autentificarea
cui= lista de cui-uri sau cnp-uri pentru care posesorul certificatului are drepturi
serial= SN-ul certificatului cu care s-a facut autentificatea
mesaje= lista de mesaje disponibile
	pentru fiecare mesaj:
	id= indexul de descarcare al mesajului
	detalii = descrierea mesajului
	cif = cui-ul sau cnp-ul pentru care este mesajului
	data_creare= data la care mesajul a ajuns in SPVWS2/rest/listaMesaje
	id_solicitare=indexul solicitarii la care s-a raspuns (daca este cazul)
	tip = tipul mesajului

exemplu raspuns cu eroare:
{"titlu":"Lista Mesaje","eroare":"Nu exista mesaje in ultimele 5 zile"}
unde:
eroare = eroarea aparuta sau motivul pentru care nu se intorc mesaje

2. Descarcare mesaj
parametru: index de descarcare (id mesaj de la metoda anterioara)
exemplu apel: https://webserviced.anaf.ro/SPVWS2/rest/descarcare?id=100000000
intoarce un pdf = mesajul din SPV sau o eroare de genul:
{"titlu":"Descarcare mesaj 100000000","eroare":"Nu aveti dreptul sa descarcati acest mesaj"}

---
kind: "api"
title: "Servicii web ANAF: adresele serviciilor RO e-Transport"
source: "https://static.anaf.ro/static/10/Anaf/Informatii_R/Servicii_web/servicii_sincron.html"
version: ""
file_url: "https://static.anaf.ro/static/10/Anaf/Informatii_R/Servicii_web/url_eTransport.html"
file: null
file_sha256: "0f3bd688be769c7240604d1d15547266e430a2401db7de7bf0e57712af3392e4"
last_modified: "2023-01-20"
observed_at: "2026-12-19"
---

# Servicii web ANAF: adresele serviciilor RO e-Transport

* Upload
- apel producţie: https://webserviceapl.anaf.ro/prod/ETRANSPORT/ws/v1/upload/{val1}/{val2}
- apel test: https://webserviceapl.anaf.ro/test/ETRANSPORT/ws/v1/upload/{val1}/{val2}
unde:
- val1 - valoare de tip String- "ETRANSPORT"
- val2 - CIF

* Stare Mesaj - stadiul în care se găseşte o factură transmisă
- apel producţie: https://webserviceapl.anaf.ro/prod/ETRANSPORT/ws/v1/stareMesaj/{val1}
- apel test: https://webserviceapl.anaf.ro/test/ETRANSPORT/ws/v1/stareMesaj/{val1}
unde:
- val1 - id_incarcare (cod unic de identificare de tip numeric. Se obţine din lista de răspunsuri furnizată de api Upload)

* Lista Mesaje - lista de răspunsuri disponibile pentru descărcare
- apel producţie: https://webserviceapl.anaf.ro/prod/ETRANSPORT/ws/v1/lista/{val1}/{val2}
- apel test: https://webserviceapl.anaf.ro/test/ETRANSPORT/ws/v1/lista/{val1}/{val2}
unde:
- val1 - zile (valorile acceptate sunt intre 1 si 60)
- val2 - CIF

* Descărcare - descărcarea unui răspuns
- apel producţie: https://webserviceapl.anaf.ro/prod/ETRANSPORT/ws/v1/descarcare/{val1}
- apel test: https://webserviceapl.anaf.ro/test/ETRANSPORT/ws/v1/descarcare/{val1}
unde:
- val1 - id (cod unic de identificare de tip numeric. Se obţine din lista de răspunsuri furnizată de api Lista)

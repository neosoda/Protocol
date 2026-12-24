# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: observatory.spec.ts >> Packet X-Ray uses the actual byte offsets and is keyboard-accessible
- Location: tests/e2e/observatory.spec.ts:105:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.hex b.on')
Expected: 20
Received: 2
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('.hex b.on') with timeout 5000ms
  - waiting for locator('.hex b.on')
    14 × locator resolved to 2 elements
       - unexpected value "2"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Aller au contenu" [ref=e3] [cursor=pointer]:
    - /url: "#stage"
  - banner [ref=e4]:
    - button "Toutes les leçons" [ref=e5] [cursor=pointer]
    - generic [ref=e21]:
      - strong [ref=e22]: Protocol
      - generic [ref=e23]: .techsentinel.fr
    - generic [ref=e24]:
      - group "Langue" [ref=e25]:
        - button "FR" [pressed] [ref=e26] [cursor=pointer]
        - button "EN" [ref=e27] [cursor=pointer]
      - button "Changer de thème" [ref=e28] [cursor=pointer]
  - generic [ref=e31]:
    - navigation [ref=e32]:
      - generic [ref=e33]:
        - heading "Leçons" [level=2] [ref=e34]
        - button "Fermer" [ref=e35] [cursor=pointer]
      - searchbox "Rechercher un protocole" [ref=e39]
      - generic [ref=e40]:
        - heading "Fondations" [level=3] [ref=e41]
        - list [ref=e42]:
          - listitem [ref=e43]:
            - link "IP Comment un paquet trouve son chemin ●○○" [ref=e44] [cursor=pointer]:
              - /url: "#/ip"
              - generic [ref=e46]:
                - strong [ref=e47]: IP
                - generic [ref=e48]: Comment un paquet trouve son chemin
              - generic "Débutant" [ref=e49]: ●○○
          - listitem [ref=e50]:
            - link "ICMP Ping et traceroute, les outils de diagnostic ●○○" [ref=e51] [cursor=pointer]:
              - /url: "#/icmp"
              - generic [ref=e53]:
                - strong [ref=e54]: ICMP
                - generic [ref=e55]: Ping et traceroute, les outils de diagnostic
              - generic "Débutant" [ref=e56]: ●○○
          - listitem [ref=e57]:
            - link "UDP Envoyer sans connexion ni garantie ●○○" [ref=e58] [cursor=pointer]:
              - /url: "#/udp"
              - generic [ref=e60]:
                - strong [ref=e61]: UDP
                - generic [ref=e62]: Envoyer sans connexion ni garantie
              - generic "Débutant" [ref=e63]: ●○○
          - listitem [ref=e64]:
            - link "TCP Une conversation fiable et ordonnée ●●○" [ref=e65] [cursor=pointer]:
              - /url: "#/tcp"
              - generic [ref=e67]:
                - strong [ref=e68]: TCP
                - generic [ref=e69]: Une conversation fiable et ordonnée
              - generic "Intermédiaire" [ref=e70]: ●●○
      - generic [ref=e71]:
        - heading "Routage dynamique" [level=3] [ref=e72]
        - list [ref=e73]:
          - listitem [ref=e74]:
            - link "OSPFv2 Voisins, états de liens et calcul SPF ●●○" [ref=e75] [cursor=pointer]:
              - /url: "#/ospf"
              - generic [ref=e77]:
                - strong [ref=e78]: OSPFv2
                - generic [ref=e79]: Voisins, états de liens et calcul SPF
              - generic "Intermédiaire" [ref=e80]: ●●○
          - listitem [ref=e81]:
            - link "RIPv2 Le routage à vecteur de distance et ses limites ●○○" [ref=e82] [cursor=pointer]:
              - /url: "#/rip"
              - generic [ref=e84]:
                - strong [ref=e85]: RIPv2
                - generic [ref=e86]: Le routage à vecteur de distance et ses limites
              - generic "Débutant" [ref=e87]: ●○○
          - listitem [ref=e88]:
            - link "BGP-4 Échanger des routes entre systèmes autonomes ●●●" [ref=e89] [cursor=pointer]:
              - /url: "#/bgp"
              - generic [ref=e91]:
                - strong [ref=e92]: BGP-4
                - generic [ref=e93]: Échanger des routes entre systèmes autonomes
              - generic "Avancé" [ref=e94]: ●●●
      - generic [ref=e95]:
        - heading "Services réseau" [level=3] [ref=e96]
        - list [ref=e97]:
          - listitem [ref=e98]:
            - link "DHCP Obtenir une adresse en arrivant sur un réseau ●○○" [ref=e99] [cursor=pointer]:
              - /url: "#/dhcp"
              - generic [ref=e101]:
                - strong [ref=e102]: DHCP
                - generic [ref=e103]: Obtenir une adresse en arrivant sur un réseau
              - generic "Débutant" [ref=e104]: ●○○
          - listitem [ref=e105]:
            - link "DNS Traduire un nom en adresse ●●○" [ref=e106] [cursor=pointer]:
              - /url: "#/dns"
              - generic [ref=e108]:
                - strong [ref=e109]: DNS
                - generic [ref=e110]: Traduire un nom en adresse
              - generic "Intermédiaire" [ref=e111]: ●●○
      - generic [ref=e112]:
        - heading "Web et sécurité" [level=3] [ref=e113]
        - list [ref=e114]:
          - listitem [ref=e115]:
            - link "HTTP Demander une page web ●○○" [ref=e116] [cursor=pointer]:
              - /url: "#/http"
              - generic [ref=e118]:
                - strong [ref=e119]: HTTP
                - generic [ref=e120]: Demander une page web
              - generic "Débutant" [ref=e121]: ●○○
          - listitem [ref=e122]:
            - link "TLS 1.3 La poignée de main qui protège le Web ●●●" [ref=e123] [cursor=pointer]:
              - /url: "#/tls"
              - generic [ref=e125]:
                - strong [ref=e126]: TLS 1.3
                - generic [ref=e127]: La poignée de main qui protège le Web
              - generic "Avancé" [ref=e128]: ●●●
          - listitem [ref=e129]:
            - link "HTTPS Une page web, de bout en bout chiffrée ●●○" [ref=e130] [cursor=pointer]:
              - /url: "#/https"
              - generic [ref=e132]:
                - strong [ref=e133]: HTTPS
                - generic [ref=e134]: Une page web, de bout en bout chiffrée
              - generic "Intermédiaire" [ref=e135]: ●●○
      - generic [ref=e136]:
        - heading "Messagerie" [level=3] [ref=e137]
        - list [ref=e138]:
          - listitem [ref=e139]:
            - link "SMTP Envoyer un courriel ●●○" [ref=e140] [cursor=pointer]:
              - /url: "#/smtp"
              - generic [ref=e142]:
                - strong [ref=e143]: SMTP
                - generic [ref=e144]: Envoyer un courriel
              - generic "Intermédiaire" [ref=e145]: ●●○
          - listitem [ref=e146]:
            - link "POP3 Relever son courrier ●●○" [ref=e147] [cursor=pointer]:
              - /url: "#/pop3"
              - generic [ref=e149]:
                - strong [ref=e150]: POP3
                - generic [ref=e151]: Relever son courrier
              - generic "Intermédiaire" [ref=e152]: ●●○
          - listitem [ref=e153]:
            - link "IMAP Un courrier synchronisé sur tous vos appareils ●●○" [ref=e154] [cursor=pointer]:
              - /url: "#/imap"
              - generic [ref=e156]:
                - strong [ref=e157]: IMAP
                - generic [ref=e158]: Un courrier synchronisé sur tous vos appareils
              - generic "Intermédiaire" [ref=e159]: ●●○
      - generic [ref=e160]:
        - heading "Accès distant et fichiers" [level=3] [ref=e161]
        - list [ref=e162]:
          - listitem [ref=e163]:
            - link "SSH Piloter une machine à distance en sécurité ●●●" [ref=e164] [cursor=pointer]:
              - /url: "#/ssh"
              - generic [ref=e166]:
                - strong [ref=e167]: SSH
                - generic [ref=e168]: Piloter une machine à distance en sécurité
              - generic "Avancé" [ref=e169]: ●●●
          - listitem [ref=e170]:
            - link "FTP Deux connexions pour un fichier ●●○" [ref=e171] [cursor=pointer]:
              - /url: "#/ftp"
              - generic [ref=e173]:
                - strong [ref=e174]: FTP
                - generic [ref=e175]: Deux connexions pour un fichier
              - generic "Intermédiaire" [ref=e176]: ●●○
    - main [ref=e177]:
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]: Fondations
          - generic [ref=e181]: ·
          - generic [ref=e182]: Intermédiaire
          - generic [ref=e183]: ·
          - generic [ref=e184]: 11 étapes
        - heading "TCP Une conversation fiable et ordonnée" [level=1] [ref=e185]
        - paragraph [ref=e186]: "TCP transforme le service « au mieux » d’IP en un flux fiable : il ouvre une connexion, numérote chaque octet, attend des accusés de réception et retransmet ce qui se perd. Suivez les numéros de séquence et d’acquittement de bout en bout."
        - button "Lire la suite" [ref=e187] [cursor=pointer]
      - generic [ref=e188]:
        - group "Vue" [ref=e190]:
          - button "Réseau" [pressed] [ref=e191] [cursor=pointer]
          - button "Séquence" [ref=e192] [cursor=pointer]
          - button "Les deux" [ref=e193] [cursor=pointer]
        - img "Ordinateur, Box Internet, Internet, Serveur" [ref=e196]:
          - generic [ref=e208]:
            - generic [ref=e209]: Ordinateur
            - generic [ref=e261]: Box Internet
            - generic [ref=e283]: Internet
            - generic [ref=e296]: Serveur
          - generic [ref=e328]:
            - generic [ref=e332]: TCP
            - generic [ref=e333]: ACK
            - generic [ref=e334]: 51514 → 7
      - generic [ref=e338]:
        - generic [ref=e339]:
          - button "Recommencer" [ref=e340] [cursor=pointer]
          - button "Étape précédente" [ref=e343] [cursor=pointer]
          - button "Lecture" [ref=e346] [cursor=pointer]
          - button "Étape suivante" [ref=e349] [cursor=pointer]
        - generic [ref=e352]:
          - generic [ref=e353]:
            - 'button "Étape 1 : SYN : « on se connecte ? »" [ref=e354] [cursor=pointer]'
            - 'button "Étape 2 : SYN-ACK : « d’accord, et toi ? »" [ref=e355] [cursor=pointer]'
            - 'button "Étape 3 : ACK : connexion établie" [ref=e356] [cursor=pointer]'
            - 'button "Étape 4 : Premier envoi de données" [ref=e357] [cursor=pointer]'
            - 'button "Étape 5 : Accusé de réception" [ref=e358] [cursor=pointer]'
            - 'button "Étape 6 : Un segment se perd" [ref=e359] [cursor=pointer]'
            - 'button "Étape 7 : Retransmission" [ref=e360] [cursor=pointer]'
            - 'button "Étape 8 : Les données sont arrivées" [ref=e361] [cursor=pointer]'
            - 'button "Étape 9 : FIN : le client a terminé" [ref=e362] [cursor=pointer]'
            - 'button "Étape 10 : Le serveur ferme aussi" [ref=e363] [cursor=pointer]'
            - 'button "Étape 11 : Dernier acquittement" [ref=e364] [cursor=pointer]'
          - slider "Chronologie" [ref=e365] [cursor=pointer]
        - generic [ref=e367]: Étape 3 sur 11
        - group "Vitesse" [ref=e368]:
          - button "0.5×" [ref=e369] [cursor=pointer]
          - button "1×" [pressed] [ref=e370] [cursor=pointer]
          - button "2×" [ref=e371] [cursor=pointer]
      - generic [ref=e372]:
        - text: Étape 3 Ordinateur → Serveur
        - 'heading "ACK : connexion établie" [level=2] [ref=e373]'
        - paragraph [ref=e374]: "Le client acquitte à son tour. Trois messages ont suffi : chaque côté connaît le numéro de départ de l’autre, la connexion est ouverte."
      - generic [ref=e375]:
        - generic [ref=e376]:
          - heading "Journal des paquets" [level=3] [ref=e377]
          - generic [ref=e378]: 3 / 11
        - table [ref=e380]:
          - rowgroup [ref=e381]:
            - row [ref=e382] [cursor=pointer]:
              - columnheader "No." [ref=e383]
              - columnheader "Protocole" [ref=e384]
              - columnheader "Info" [ref=e385]
          - rowgroup [ref=e386]:
            - row [ref=e387] [cursor=pointer]:
              - cell "1" [ref=e388]
              - cell "TCP" [ref=e390]
              - cell "51514 → 7 [SYN] Seq=0 Len=0" [ref=e391]
            - row [ref=e392] [cursor=pointer]:
              - cell "2" [ref=e393]
              - cell "TCP" [ref=e395]
              - cell "7 → 51514 [SYN, ACK] Seq=0 Ack=1 Len=0" [ref=e396]
            - row [ref=e397] [cursor=pointer]:
              - cell "3" [ref=e398]
              - cell "TCP" [ref=e400]
              - cell "51514 → 7 [ACK] Seq=1 Ack=1 Len=0" [ref=e401]
    - complementary [ref=e402]:
      - generic [ref=e403]:
        - generic [ref=e404]:
          - heading "Inspecteur de paquet" [level=3] [ref=e405]
          - generic [ref=e406]: 40 octets
        - generic [ref=e407]:
          - heading "Rayons X du paquet" [level=3] [ref=e408]
          - generic [ref=e409]: Sélectionnez une couche pour repérer ses octets.
        - group "Rayons X du paquet" [ref=e410]:
          - button "IPv4 — 20 octets" [active] [pressed] [ref=e411] [cursor=pointer]:
            - generic [ref=e412]: IPv4
            - generic [ref=e413]: 20 B
          - button "TCP — 20 octets" [ref=e414] [cursor=pointer]:
            - generic [ref=e415]: TCP
            - generic [ref=e416]: 20 B
        - generic "Couches" [ref=e417]:
          - generic [ref=e418]:
            - generic [ref=e419]:
              - strong [ref=e421]: IPv4
              - generic [ref=e422]: 20 B
            - list [ref=e423]:
              - listitem [ref=e424]:
                - button "Version 4" [ref=e425] [cursor=pointer]:
                  - generic [ref=e426]: Version
                  - generic [ref=e427]: "4"
              - listitem [ref=e428]:
                - button "IHL 5 × 4 = 20 octets" [ref=e429] [cursor=pointer]:
                  - generic [ref=e430]: IHL
                  - generic [ref=e431]: 5 × 4 = 20 octets
              - listitem [ref=e432]:
                - button "DSCP / ECN 0" [ref=e433] [cursor=pointer]:
                  - generic [ref=e434]: DSCP / ECN
                  - generic [ref=e435]: "0"
              - listitem [ref=e436]:
                - button "Total Length 40 octets" [ref=e437] [cursor=pointer]:
                  - generic [ref=e438]: Total Length
                  - generic [ref=e439]: 40 octets
              - listitem [ref=e440]:
                - button "Identification 0x3a11" [ref=e441] [cursor=pointer]:
                  - generic [ref=e442]: Identification
                  - generic [ref=e443]: "0x3a11"
              - listitem [ref=e444]:
                - button "Flags / Fragment DF, offset 0" [ref=e445] [cursor=pointer]:
                  - generic [ref=e446]: Flags / Fragment
                  - generic [ref=e447]: DF, offset 0
              - listitem [ref=e448]:
                - button "TTL 64" [ref=e449] [cursor=pointer]:
                  - generic [ref=e450]: TTL
                  - generic [ref=e451]: "64"
              - listitem [ref=e452]:
                - button "Protocol 6 (TCP)" [ref=e453] [cursor=pointer]:
                  - generic [ref=e454]: Protocol
                  - generic [ref=e455]: 6 (TCP)
              - listitem [ref=e456]:
                - button "Header Checksum 0x02f5" [pressed] [ref=e457] [cursor=pointer]:
                  - generic [ref=e458]: Header Checksum
                  - generic [ref=e459]: "0x02f5"
              - listitem [ref=e460]:
                - button "Source 192.168.1.23" [ref=e461] [cursor=pointer]:
                  - generic [ref=e462]: Source
                  - generic [ref=e463]: 192.168.1.23
              - listitem [ref=e464]:
                - button "Destination 203.0.113.10" [ref=e465] [cursor=pointer]:
                  - generic [ref=e466]: Destination
                  - generic [ref=e467]: 203.0.113.10
          - generic [ref=e468]:
            - generic [ref=e469]:
              - strong [ref=e471]: TCP
              - generic [ref=e472]: 20 B
            - list [ref=e473]:
              - listitem [ref=e474]:
                - button "Source Port 51514" [ref=e475] [cursor=pointer]:
                  - generic [ref=e476]: Source Port
                  - generic [ref=e477]: "51514"
              - listitem [ref=e478]:
                - button "Destination Port 7" [ref=e479] [cursor=pointer]:
                  - generic [ref=e480]: Destination Port
                  - generic [ref=e481]: "7"
              - listitem [ref=e482]:
                - button "Sequence Number 2431870002" [ref=e483] [cursor=pointer]:
                  - generic [ref=e484]: Sequence Number
                  - generic [ref=e485]: "2431870002"
              - listitem [ref=e486]:
                - button "Acknowledgment 3806221451" [ref=e487] [cursor=pointer]:
                  - generic [ref=e488]: Acknowledgment
                  - generic [ref=e489]: "3806221451"
              - listitem [ref=e490]:
                - button "Data Offset 5 × 4 = 20 octets" [ref=e491] [cursor=pointer]:
                  - generic [ref=e492]: Data Offset
                  - generic [ref=e493]: 5 × 4 = 20 octets
              - listitem [ref=e494]:
                - button "Flags ACK" [ref=e495] [cursor=pointer]:
                  - generic [ref=e496]: Flags
                  - generic [ref=e497]: ACK
              - listitem [ref=e498]:
                - button "Window 502" [ref=e499] [cursor=pointer]:
                  - generic [ref=e500]: Window
                  - generic [ref=e501]: "502"
              - listitem [ref=e502]:
                - button "Checksum 0xba42" [ref=e503] [cursor=pointer]:
                  - generic [ref=e504]: Checksum
                  - generic [ref=e505]: "0xba42"
              - listitem [ref=e506]:
                - button "Urgent Pointer 0" [ref=e507] [cursor=pointer]:
                  - generic [ref=e508]: Urgent Pointer
                  - generic [ref=e509]: "0"
        - generic [ref=e510]:
          - generic [ref=e511]:
            - strong [ref=e512]: Header Checksum
            - code [ref=e513]: "0x02f5"
          - paragraph [ref=e514]: Somme de contrôle du seul en-tête, recalculée à chaque saut puisque le TTL change.
          - text: Position 10 · Taille 2 B
        - generic [ref=e515]:
          - heading "Octets" [level=3] [ref=e516]
          - generic [ref=e517]: Survolez ou sélectionnez une couche, un champ ou un octet.
        - generic [ref=e518]:
          - generic [ref=e519]:
            - generic [ref=e520]: "0000"
            - generic [ref=e521]:
              - generic [ref=e522]: "45"
              - generic [ref=e523]: "00"
              - generic [ref=e524]: "00"
              - generic [ref=e525]: "28"
              - generic [ref=e526]: 3a
              - generic [ref=e527]: "11"
              - generic [ref=e528]: "40"
              - generic [ref=e529]: "00"
            - generic [ref=e530]:
              - generic [ref=e531]: E
              - generic [ref=e532]: ·
              - generic [ref=e533]: ·
              - generic [ref=e534]: (
              - generic [ref=e535]: ":"
              - generic [ref=e536]: ·
              - generic [ref=e537]: "@"
              - generic [ref=e538]: ·
          - generic [ref=e539]:
            - generic [ref=e540]: "0008"
            - generic [ref=e541]:
              - generic [ref=e542]: "40"
              - generic [ref=e543]: "06"
              - generic [ref=e544]: "02"
              - generic [ref=e545]: f5
              - generic [ref=e546]: c0
              - generic [ref=e547]: a8
              - generic [ref=e548]: "01"
              - generic [ref=e549]: "17"
            - generic [ref=e550]:
              - generic [ref=e551]: "@"
              - generic [ref=e552]: ·
              - generic [ref=e553]: ·
              - generic [ref=e554]: ·
              - generic [ref=e555]: ·
              - generic [ref=e556]: ·
              - generic [ref=e557]: ·
              - generic [ref=e558]: ·
          - generic [ref=e559]:
            - generic [ref=e560]: "0010"
            - generic [ref=e561]:
              - generic [ref=e562]: cb
              - generic [ref=e563]: "00"
              - generic [ref=e564]: "71"
              - generic [ref=e565]: 0a
              - generic [ref=e566]: c9
              - generic [ref=e567]: 3a
              - generic [ref=e568]: "00"
              - generic [ref=e569]: "07"
            - generic [ref=e570]:
              - generic [ref=e571]: ·
              - generic [ref=e572]: ·
              - generic [ref=e573]: q
              - generic [ref=e574]: ·
              - generic [ref=e575]: ·
              - generic [ref=e576]: ":"
              - generic [ref=e577]: ·
              - generic [ref=e578]: ·
          - generic [ref=e579]:
            - generic [ref=e580]: "0018"
            - generic [ref=e581]:
              - generic [ref=e582]: "90"
              - generic [ref=e583]: f3
              - generic [ref=e584]: "64"
              - generic [ref=e585]: "32"
              - generic [ref=e586]: e2
              - generic [ref=e587]: de
              - generic [ref=e588]: "54"
              - generic [ref=e589]: 8b
            - generic [ref=e590]:
              - generic [ref=e591]: ·
              - generic [ref=e592]: ·
              - generic [ref=e593]: d
              - generic [ref=e594]: "2"
              - generic [ref=e595]: ·
              - generic [ref=e596]: ·
              - generic [ref=e597]: T
              - generic [ref=e598]: ·
          - generic [ref=e599]:
            - generic [ref=e600]: "0020"
            - generic [ref=e601]:
              - generic [ref=e602]: "50"
              - generic [ref=e603]: "10"
              - generic [ref=e604]: "01"
              - generic [ref=e605]: f6
              - generic [ref=e606]: ba
              - generic [ref=e607]: "42"
              - generic [ref=e608]: "00"
              - generic [ref=e609]: "00"
            - generic [ref=e610]:
              - generic [ref=e611]: P
              - generic [ref=e612]: ·
              - generic [ref=e613]: ·
              - generic [ref=e614]: ·
              - generic [ref=e615]: ·
              - generic [ref=e616]: B
              - generic [ref=e617]: ·
              - generic [ref=e618]: ·
        - paragraph [ref=e619]: Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.
```

# Test source

```ts
  14  | 
  15  | test('opens a lesson and steps through it in sync', async ({ page }) => {
  16  |   const failures = errors(page);
  17  |   await page.goto('/#/tcp');
  18  |   await expect(page.getByRole('heading', { level: 1 })).toContainText('TCP');
  19  |   await expect(page.locator('.counter')).toHaveText('Étape 1 sur 11');
  20  |   await page.getByRole('button', { name: 'Étape suivante' }).click();
  21  |   await page.getByRole('button', { name: 'Étape suivante' }).click();
  22  |   await expect(page.locator('.counter')).toHaveText('Étape 2 sur 11');
  23  |   await expect(page.locator('.step-card h2')).toHaveText('SYN-ACK : « d’accord, et toi ? »');
  24  |   await expect(page.locator('.row[data-state=current]')).toHaveAttribute('data-index', '1');
  25  |   await expect(page.locator('.layer-tcp .field', { hasText: 'Flags' })).toContainText('SYN, ACK');
  26  |   expect(failures).toEqual([]);
  27  | });
  28  | 
  29  | test('hovering a field lights its bytes', async ({ page }) => {
  30  |   await page.goto('/#/http');
  31  |   await page.locator('.tick').nth(3).click();
  32  |   await page.locator('.field', { hasText: 'Host' }).hover();
  33  |   await expect(page.locator('.hex b.on')).toHaveCount(23);
  34  |   await expect(page.locator('.field-detail code')).toHaveText('Host: www.example.com');
  35  | });
  36  | 
  37  | test('switches language and theme, and remembers progress', async ({ page }) => {
  38  |   await page.goto('/#/udp');
  39  |   await page.getByRole('button', { name: 'EN', exact: true }).click();
  40  |   await expect(page.locator('.lesson h1')).toContainText('Sending without connection');
  41  |   const before = await page.locator('html').getAttribute('data-theme');
  42  |   await page.getByRole('button', { name: 'Switch theme' }).click();
  43  |   await expect(page.locator('html')).not.toHaveAttribute('data-theme', before ?? '');
  44  |   for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  45  |   await expect(page.locator('.counter')).toHaveText('Step 5 of 5');
  46  |   await page.reload();
  47  |   await expect(page.locator('.tp-value')).not.toHaveText('0 %');
  48  | });
  49  | 
  50  | test('every lesson renders without errors or horizontal scroll', async ({ page }) => {
  51  |   const failures = errors(page);
  52  |   await page.goto('/');
  53  |   const ids = await page.locator('.lesson-link').evaluateAll(links => links.map(l => (l as HTMLElement).dataset.id!));
  54  |   expect(ids).toHaveLength(17);
  55  |   for (const id of ids) {
  56  |     await page.goto(`/#/${id}`);
  57  |     await page.locator('.tick').last().click();
  58  |     // The step text sits in the inspector on wide screens, under the scene on phones.
  59  |     await expect(page.locator('.step-card h2, .story h2').filter({ visible: true })).toHaveCount(1);
  60  |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  61  |   }
  62  |   expect(failures).toEqual([]);
  63  | });
  64  | 
  65  | test('routing lessons show enterprise routers, protocol headers and no fake core', async ({ page }) => {
  66  |   const failures = errors(page);
  67  |   for (const [id, step, layerName] of [['ospf', 5, 'ospf'], ['rip', 1, 'rip'], ['bgp', 7, 'bgp']] as const) {
  68  |     await page.goto('/#/' + id);
  69  |     await expect(page.locator('.node-network-router')).toHaveCount(3);
  70  |     await expect(page.locator('[data-node="core"]')).toHaveCount(0);
  71  |     await page.locator('.tick').nth(step).click();
  72  |     await expect(page.locator('.layer-' + layerName)).toHaveCount(1);
  73  |     await expect(page.locator('.hex b').first()).toBeVisible();
  74  |     await expect(page.locator('.counter')).toContainText('Étape ' + (step + 1));
  75  |   }
  76  |   expect(failures).toEqual([]);
  77  | });
  78  | 
  79  | test('OSPF packet really moves along the SVG link with normal motion', async ({ page }) => {
  80  |   await page.emulateMedia({ reducedMotion: 'no-preference' });
  81  |   const failures = errors(page);
  82  |   await page.goto('/#/ospf');
  83  |   await page.getByRole('button', { name: 'Recommencer' }).click();
  84  |   const packet = page.locator('.topology .packet').first();
  85  |   await expect(packet).toHaveCount(1);
  86  |   const atStart = await packet.getAttribute('transform');
  87  |   await expect.poll(() => packet.getAttribute('transform'), { timeout: 5000 }).not.toBe(atStart);
  88  |   await expect(page.locator('.topology [data-node="r2"]')).toHaveCount(1);
  89  |   await expect(page.locator('.topology [data-node="r3"]')).toHaveCount(1);
  90  |   expect(failures).toEqual([]);
  91  | });
  92  | 
  93  | test('Protocol identity appears in page title, header, favicon and both themes', async ({ page }) => {
  94  |   await page.goto('/#/ospf');
  95  |   await expect(page).toHaveTitle(/Protocol[.]techsentinel[.]fr/);
  96  |   await expect(page.locator('.brand-name')).toContainText('Protocol.techsentinel.fr');
  97  |   await expect(page.locator('.brand .mark')).toHaveCount(1);
  98  |   await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/favicon.svg');
  99  |   const themeBefore = await page.locator('html').getAttribute('data-theme');
  100 |   await page.getByRole('button', { name: 'Changer de thème' }).click();
  101 |   await expect(page.locator('html')).not.toHaveAttribute('data-theme', themeBefore ?? '');
  102 |   await expect(page.locator('.lesson h1')).toContainText('OSPF');
  103 | });
  104 | 
  105 | test('Packet X-Ray uses the actual byte offsets and is keyboard-accessible', async ({ page }) => {
  106 |   await page.goto('/#/tcp');
  107 |   await page.locator('.tick').nth(2).click();
  108 |   const segment = page.locator('.xray-segment').first();
  109 |   const size = Number(await segment.getAttribute('data-size'));
  110 |   expect(size).toBeGreaterThan(0);
  111 |   await segment.focus();
  112 |   await page.keyboard.press('Enter');
  113 |   await expect(segment).toHaveAttribute('aria-pressed', 'true');
> 114 |   await expect(page.locator('.hex b.on')).toHaveCount(size);
      |                                           ^ Error: expect(locator).toHaveCount(expected) failed
  115 |   await expect(page.locator('.field-detail .field-head strong')).toHaveText(await segment.locator('span').innerText());
  116 |   await page.locator('.field').first().click();
  117 |   await expect(segment).toHaveAttribute('aria-pressed', 'false');
  118 |   expect(await page.locator('.hex b.on').count()).toBeGreaterThan(0);
  119 | });
  120 | 
  121 | test('saved progress is bounded even when storage contains malformed values', async ({ page }) => {
  122 |   await page.goto('/#/tcp');
  123 |   for (const saved of ['null', '{"tcp":999999,"udp":-999,"ssh":"not-a-step"}']) {
  124 |     await page.evaluate(value => localStorage.setItem('observatory:progress', value), saved);
  125 |     await page.reload();
  126 |     await expect(page.locator('.counter')).toContainText('Étape 1');
  127 |     const percentage = Number((await page.locator('.tp-value').innerText()).replace(/[^0-9]/g, ''));
  128 |     expect(percentage).toBeGreaterThanOrEqual(0);
  129 |     expect(percentage).toBeLessThanOrEqual(100);
  130 |   }
  131 | });
  132 | 
  133 | test('the timeline slider is operable from the keyboard without double stepping', async ({ page }) => {
  134 |   await page.goto('/#/tcp');
  135 |   const slider = page.getByRole('slider', { name: 'Chronologie' });
  136 |   await slider.focus();
  137 |   await page.keyboard.press('End');
  138 |   await expect(slider).toHaveAttribute('aria-valuenow', '11');
  139 |   await expect(page.locator('.counter')).toHaveText('Étape 11 sur 11');
  140 |   await page.keyboard.press('Home');
  141 |   await expect(slider).toHaveAttribute('aria-valuenow', '1');
  142 |   await page.keyboard.press('ArrowRight');
  143 |   await expect(page.locator('.counter')).toHaveText('Étape 2 sur 11');
  144 |   await page.keyboard.press('PageDown');
  145 |   await expect(slider).toHaveAttribute('aria-valuenow', '7');
  146 |   await page.keyboard.press('ArrowLeft');
  147 |   await expect(slider).toHaveAttribute('aria-valuenow', '6');
  148 | });
  149 | 
  150 | test('filters bilingual lesson links without disturbing the current simulation', async ({ page, isMobile }) => {
  151 |   await page.goto('/#/tcp');
  152 |   if (isMobile) await page.getByRole('button', { name: 'Toutes les leçons' }).click();
  153 |   const search = page.getByRole('searchbox', { name: 'Rechercher un protocole' });
  154 |   await search.fill('dns');
  155 |   await expect(page.locator('.lesson-link:visible')).toHaveCount(1);
  156 |   await expect(page.locator('.lesson-link:visible')).toContainText('DNS');
  157 |   await expect(page.getByRole('heading', { level: 1 })).toContainText('TCP');
  158 |   await search.fill('pas-de-protocole');
  159 |   await expect(page.locator('.rail-empty')).toBeVisible();
  160 |   await search.fill('');
  161 |   await expect(page.locator('.lesson-link:visible')).toHaveCount(17);
  162 | });
  163 | 
  164 | test('TCP loss and retransmission preserve SVG scene semantics', async ({ page }) => {
  165 |   await page.goto('/#/tcp');
  166 |   const scene = page.locator('.topology');
  167 |   expect(await scene.locator('.node').count()).toBeGreaterThanOrEqual(2);
  168 |   await page.locator('.tick').nth(5).click();
  169 |   await expect(page.locator('.counter')).toHaveText('Étape 6 sur 11');
  170 |   await expect(page.locator('.step-lost')).toHaveCount(1); // carte masquée sous 900 px
  171 |   await expect(scene.locator('.flights .is-lost')).toHaveCount(1);
  172 |   await page.locator('.tick').nth(6).click();
  173 |   await expect(page.locator('.counter')).toHaveText('Étape 7 sur 11');
  174 |   await expect(scene.locator('.flights .is-lost')).toHaveCount(0);
  175 | });
  176 | 
  177 | test('keyboard focus links bytes and unpinning clears the visual selection', async ({ page }) => {
  178 |   await page.goto('/#/http');
  179 |   await page.locator('.tick').nth(3).click();
  180 |   const host = page.locator('.field', { hasText: 'Host' });
  181 |   await host.focus();
  182 |   await expect(page.locator('.hex b.on')).toHaveCount(23);
  183 |   await host.click();
  184 |   await expect(host).toHaveAttribute('aria-pressed', 'true');
  185 |   await host.click();
  186 |   await expect(host).toHaveAttribute('aria-pressed', 'false');
  187 |   await expect(page.locator('.hex b.on')).toHaveCount(0);
  188 | });
  189 | 
```
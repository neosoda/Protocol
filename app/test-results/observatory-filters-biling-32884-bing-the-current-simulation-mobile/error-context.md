# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: observatory.spec.ts >> filters bilingual lesson links without disturbing the current simulation
- Location: tests/e2e/observatory.spec.ts:150:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.lesson-link:visible')
Expected: 14
Received: 17
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('.lesson-link:visible') with timeout 5000ms
  - waiting for locator('.lesson-link:visible')
    14 × locator resolved to 17 elements
       - unexpected value "17"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Aller au contenu" [ref=e3] [cursor=pointer]:
    - /url: "#stage"
  - banner [ref=e4]:
    - button "Toutes les leçons" [expanded] [ref=e5] [cursor=pointer]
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
      - searchbox "Rechercher un protocole" [active] [ref=e39]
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
    - main [ref=e178]:
      - generic [ref=e179]:
        - generic [ref=e180]:
          - generic [ref=e181]: Fondations
          - generic [ref=e182]: ·
          - generic [ref=e183]: Intermédiaire
          - generic [ref=e184]: ·
          - generic [ref=e185]: 11 étapes
        - heading "TCP Une conversation fiable et ordonnée" [level=1] [ref=e186]
        - paragraph [ref=e187]: "TCP transforme le service « au mieux » d’IP en un flux fiable : il ouvre une connexion, numérote chaque octet, attend des accusés de réception et retransmet ce qui se perd. Suivez les numéros de séquence et d’acquittement de bout en bout."
        - button "Lire la suite" [ref=e188] [cursor=pointer]
      - generic [ref=e189]:
        - group "Vue" [ref=e191]:
          - button "Réseau" [pressed] [ref=e192] [cursor=pointer]
          - button "Séquence" [ref=e193] [cursor=pointer]
          - button "Les deux" [ref=e194] [cursor=pointer]
        - img "Ordinateur, Box Internet, Internet, Serveur" [ref=e197]:
          - generic [ref=e209]:
            - generic [ref=e210]: Ordinateur
            - generic: Box Internet
            - generic: Internet
            - generic: Serveur
          - generic [ref=e264]:
            - generic [ref=e268]: TCP
            - generic [ref=e269]: SYN
            - generic [ref=e270]: 51514 → 7
      - generic [ref=e274]:
        - generic [ref=e275]:
          - button "Recommencer" [ref=e276] [cursor=pointer]
          - button "Étape précédente" [ref=e279] [cursor=pointer]
          - button "Lecture" [ref=e282] [cursor=pointer]
          - button "Étape suivante" [ref=e285] [cursor=pointer]
        - generic [ref=e288]:
          - generic [ref=e289]:
            - 'button "Étape 1 : SYN : « on se connecte ? »" [ref=e290] [cursor=pointer]'
            - 'button "Étape 2 : SYN-ACK : « d’accord, et toi ? »" [ref=e291] [cursor=pointer]'
            - 'button "Étape 3 : ACK : connexion établie" [ref=e292] [cursor=pointer]'
            - 'button "Étape 4 : Premier envoi de données" [ref=e293] [cursor=pointer]'
            - 'button "Étape 5 : Accusé de réception" [ref=e294] [cursor=pointer]'
            - 'button "Étape 6 : Un segment se perd" [ref=e295] [cursor=pointer]'
            - 'button "Étape 7 : Retransmission" [ref=e296] [cursor=pointer]'
            - 'button "Étape 8 : Les données sont arrivées" [ref=e297] [cursor=pointer]'
            - 'button "Étape 9 : FIN : le client a terminé" [ref=e298] [cursor=pointer]'
            - 'button "Étape 10 : Le serveur ferme aussi" [ref=e299] [cursor=pointer]'
            - 'button "Étape 11 : Dernier acquittement" [ref=e300] [cursor=pointer]'
          - slider "Chronologie" [ref=e301] [cursor=pointer]
        - generic [ref=e302]: Étape 1 sur 11
        - group "Vitesse" [ref=e303]:
          - button "0.5×" [ref=e304] [cursor=pointer]
          - button "1×" [pressed] [ref=e305] [cursor=pointer]
          - button "2×" [ref=e306] [cursor=pointer]
      - generic [ref=e307]:
        - text: Étape 1 Ordinateur → Serveur
        - 'heading "SYN : « on se connecte ? »" [level=2] [ref=e308]'
        - paragraph [ref=e309]: "Le client choisit un numéro de séquence initial au hasard et lève le drapeau SYN. Il annonce aussi ses options : taille maximale de segment, acquittements sélectifs, facteur d’échelle de fenêtre."
      - generic [ref=e310]:
        - heading "Journal des paquets" [level=3] [ref=e312]
        - table [ref=e314]:
          - rowgroup [ref=e315]:
            - row [ref=e316] [cursor=pointer]:
              - columnheader "No." [ref=e317]
              - columnheader "Protocole" [ref=e318]
              - columnheader "Info" [ref=e319]
          - rowgroup
    - complementary [ref=e320]:
      - generic [ref=e321]:
        - generic [ref=e322]:
          - heading "Inspecteur de paquet" [level=3] [ref=e323]
          - generic [ref=e324]: 52 octets
        - generic [ref=e325]:
          - heading "Rayons X du paquet" [level=3] [ref=e326]
          - generic [ref=e327]: Sélectionnez une couche pour repérer ses octets.
        - group "Rayons X du paquet" [ref=e328]:
          - button "IPv4 — 20 octets" [ref=e329] [cursor=pointer]:
            - generic [ref=e330]: IPv4
            - generic [ref=e331]: 20 B
          - button "TCP — 32 octets" [ref=e332] [cursor=pointer]:
            - generic [ref=e333]: TCP
            - generic [ref=e334]: 32 B
        - generic "Couches" [ref=e335]:
          - generic [ref=e336]:
            - generic [ref=e337]:
              - strong [ref=e339]: IPv4
              - generic [ref=e340]: 20 B
            - list [ref=e341]:
              - listitem [ref=e342]:
                - button "Version 4" [ref=e343] [cursor=pointer]:
                  - generic [ref=e344]: Version
                  - generic [ref=e345]: "4"
              - listitem [ref=e346]:
                - button "IHL 5 × 4 = 20 octets" [ref=e347] [cursor=pointer]:
                  - generic [ref=e348]: IHL
                  - generic [ref=e349]: 5 × 4 = 20 octets
              - listitem [ref=e350]:
                - button "DSCP / ECN 0" [ref=e351] [cursor=pointer]:
                  - generic [ref=e352]: DSCP / ECN
                  - generic [ref=e353]: "0"
              - listitem [ref=e354]:
                - button "Total Length 52 octets" [ref=e355] [cursor=pointer]:
                  - generic [ref=e356]: Total Length
                  - generic [ref=e357]: 52 octets
              - listitem [ref=e358]:
                - button "Identification 0x3a10" [ref=e359] [cursor=pointer]:
                  - generic [ref=e360]: Identification
                  - generic [ref=e361]: "0x3a10"
              - listitem [ref=e362]:
                - button "Flags / Fragment DF, offset 0" [ref=e363] [cursor=pointer]:
                  - generic [ref=e364]: Flags / Fragment
                  - generic [ref=e365]: DF, offset 0
              - listitem [ref=e366]:
                - button "TTL 64" [ref=e367] [cursor=pointer]:
                  - generic [ref=e368]: TTL
                  - generic [ref=e369]: "64"
              - listitem [ref=e370]:
                - button "Protocol 6 (TCP)" [ref=e371] [cursor=pointer]:
                  - generic [ref=e372]: Protocol
                  - generic [ref=e373]: 6 (TCP)
              - listitem [ref=e374]:
                - button "Header Checksum 0x02ea" [ref=e375] [cursor=pointer]:
                  - generic [ref=e376]: Header Checksum
                  - generic [ref=e377]: "0x02ea"
              - listitem [ref=e378]:
                - button "Source 192.168.1.23" [ref=e379] [cursor=pointer]:
                  - generic [ref=e380]: Source
                  - generic [ref=e381]: 192.168.1.23
              - listitem [ref=e382]:
                - button "Destination 203.0.113.10" [ref=e383] [cursor=pointer]:
                  - generic [ref=e384]: Destination
                  - generic [ref=e385]: 203.0.113.10
          - generic [ref=e386]:
            - generic [ref=e387]:
              - strong [ref=e389]: TCP
              - generic [ref=e390]: 32 B
            - list [ref=e391]:
              - listitem [ref=e392]:
                - button "Source Port 51514" [ref=e393] [cursor=pointer]:
                  - generic [ref=e394]: Source Port
                  - generic [ref=e395]: "51514"
              - listitem [ref=e396]:
                - button "Destination Port 7" [ref=e397] [cursor=pointer]:
                  - generic [ref=e398]: Destination Port
                  - generic [ref=e399]: "7"
              - listitem [ref=e400]:
                - button "Sequence Number 2431870001" [ref=e401] [cursor=pointer]:
                  - generic [ref=e402]: Sequence Number
                  - generic [ref=e403]: "2431870001"
              - listitem [ref=e404]:
                - button "Acknowledgment 0" [ref=e405] [cursor=pointer]:
                  - generic [ref=e406]: Acknowledgment
                  - generic [ref=e407]: "0"
              - listitem [ref=e408]:
                - button "Data Offset 8 × 4 = 32 octets" [ref=e409] [cursor=pointer]:
                  - generic [ref=e410]: Data Offset
                  - generic [ref=e411]: 8 × 4 = 32 octets
              - listitem [ref=e412]:
                - button "Flags SYN" [ref=e413] [cursor=pointer]:
                  - generic [ref=e414]: Flags
                  - generic [ref=e415]: SYN
              - listitem [ref=e416]:
                - button "Window 64240" [ref=e417] [cursor=pointer]:
                  - generic [ref=e418]: Window
                  - generic [ref=e419]: "64240"
              - listitem [ref=e420]:
                - button "Checksum 0xb7ef" [ref=e421] [cursor=pointer]:
                  - generic [ref=e422]: Checksum
                  - generic [ref=e423]: "0xb7ef"
              - listitem [ref=e424]:
                - button "Urgent Pointer 0" [ref=e425] [cursor=pointer]:
                  - generic [ref=e426]: Urgent Pointer
                  - generic [ref=e427]: "0"
              - listitem [ref=e428]:
                - button "Option MSS 1460 octets" [ref=e429] [cursor=pointer]:
                  - generic [ref=e430]: Option MSS
                  - generic [ref=e431]: 1460 octets
              - listitem [ref=e432]:
                - button "Option SACK permis" [ref=e433] [cursor=pointer]:
                  - generic [ref=e434]: Option SACK
                  - generic [ref=e435]: permis
              - listitem [ref=e436]:
                - button "Option Window Scale × 128" [ref=e437] [cursor=pointer]:
                  - generic [ref=e438]: Option Window Scale
                  - generic [ref=e439]: × 128
        - paragraph [ref=e441]: Survolez ou sélectionnez une couche, un champ ou un octet.
        - generic [ref=e442]:
          - heading "Octets" [level=3] [ref=e443]
          - generic [ref=e444]: Survolez ou sélectionnez une couche, un champ ou un octet.
        - generic [ref=e445]:
          - generic [ref=e446]:
            - generic [ref=e447]: "0000"
            - generic [ref=e448]:
              - generic [ref=e449]: "45"
              - generic [ref=e450]: "00"
              - generic [ref=e451]: "00"
              - generic [ref=e452]: "34"
              - generic [ref=e453]: 3a
              - generic [ref=e454]: "10"
              - generic [ref=e455]: "40"
              - generic [ref=e456]: "00"
            - generic [ref=e457]:
              - generic [ref=e458]: E
              - generic [ref=e459]: ·
              - generic [ref=e460]: ·
              - generic [ref=e461]: "4"
              - generic [ref=e462]: ":"
              - generic [ref=e463]: ·
              - generic [ref=e464]: "@"
              - generic [ref=e465]: ·
          - generic [ref=e466]:
            - generic [ref=e467]: "0008"
            - generic [ref=e468]:
              - generic [ref=e469]: "40"
              - generic [ref=e470]: "06"
              - generic [ref=e471]: "02"
              - generic [ref=e472]: ea
              - generic [ref=e473]: c0
              - generic [ref=e474]: a8
              - generic [ref=e475]: "01"
              - generic [ref=e476]: "17"
            - generic [ref=e477]:
              - generic [ref=e478]: "@"
              - generic [ref=e479]: ·
              - generic [ref=e480]: ·
              - generic [ref=e481]: ·
              - generic [ref=e482]: ·
              - generic [ref=e483]: ·
              - generic [ref=e484]: ·
              - generic [ref=e485]: ·
          - generic [ref=e486]:
            - generic [ref=e487]: "0010"
            - generic [ref=e488]:
              - generic [ref=e489]: cb
              - generic [ref=e490]: "00"
              - generic [ref=e491]: "71"
              - generic [ref=e492]: 0a
              - generic [ref=e493]: c9
              - generic [ref=e494]: 3a
              - generic [ref=e495]: "00"
              - generic [ref=e496]: "07"
            - generic [ref=e497]:
              - generic [ref=e498]: ·
              - generic [ref=e499]: ·
              - generic [ref=e500]: q
              - generic [ref=e501]: ·
              - generic [ref=e502]: ·
              - generic [ref=e503]: ":"
              - generic [ref=e504]: ·
              - generic [ref=e505]: ·
          - generic [ref=e506]:
            - generic [ref=e507]: "0018"
            - generic [ref=e508]:
              - generic [ref=e509]: "90"
              - generic [ref=e510]: f3
              - generic [ref=e511]: "64"
              - generic [ref=e512]: "31"
              - generic [ref=e513]: "00"
              - generic [ref=e514]: "00"
              - generic [ref=e515]: "00"
              - generic [ref=e516]: "00"
            - generic [ref=e517]:
              - generic [ref=e518]: ·
              - generic [ref=e519]: ·
              - generic [ref=e520]: d
              - generic [ref=e521]: "1"
              - generic [ref=e522]: ·
              - generic [ref=e523]: ·
              - generic [ref=e524]: ·
              - generic [ref=e525]: ·
          - generic [ref=e526]:
            - generic [ref=e527]: "0020"
            - generic [ref=e528]:
              - generic [ref=e529]: "80"
              - generic [ref=e530]: "02"
              - generic [ref=e531]: fa
              - generic [ref=e532]: f0
              - generic [ref=e533]: b7
              - generic [ref=e534]: ef
              - generic [ref=e535]: "00"
              - generic [ref=e536]: "00"
            - generic [ref=e537]:
              - generic [ref=e538]: ·
              - generic [ref=e539]: ·
              - generic [ref=e540]: ·
              - generic [ref=e541]: ·
              - generic [ref=e542]: ·
              - generic [ref=e543]: ·
              - generic [ref=e544]: ·
              - generic [ref=e545]: ·
          - generic [ref=e546]:
            - generic [ref=e547]: "0028"
            - generic [ref=e548]:
              - generic [ref=e549]: "02"
              - generic [ref=e550]: "04"
              - generic [ref=e551]: "05"
              - generic [ref=e552]: b4
              - generic [ref=e553]: "01"
              - generic [ref=e554]: "01"
              - generic [ref=e555]: "04"
              - generic [ref=e556]: "02"
            - generic [ref=e557]:
              - generic [ref=e558]: ·
              - generic [ref=e559]: ·
              - generic [ref=e560]: ·
              - generic [ref=e561]: ·
              - generic [ref=e562]: ·
              - generic [ref=e563]: ·
              - generic [ref=e564]: ·
              - generic [ref=e565]: ·
          - generic [ref=e566]:
            - generic [ref=e567]: "0030"
            - generic [ref=e568]:
              - generic [ref=e569]: "01"
              - generic [ref=e570]: "03"
              - generic [ref=e571]: "03"
              - generic [ref=e572]: "07"
            - generic [ref=e573]:
              - generic [ref=e574]: ·
              - generic [ref=e575]: ·
              - generic [ref=e576]: ·
              - generic [ref=e577]: ·
        - paragraph [ref=e578]: Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.
```

# Test source

```ts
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
  114 |   await expect(page.locator('.hex b.on')).toHaveCount(size);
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
> 161 |   await expect(page.locator('.lesson-link:visible')).toHaveCount(14);
      |                                                      ^ Error: expect(locator).toHaveCount(expected) failed
  162 | });
  163 | 
  164 | test('TCP loss and retransmission preserve SVG scene semantics', async ({ page }) => {
  165 |   await page.goto('/#/tcp');
  166 |   const scene = page.locator('.topology');
  167 |   expect(await scene.locator('.node').count()).toBeGreaterThanOrEqual(2);
  168 |   await page.locator('.tick').nth(5).click();
  169 |   await expect(page.locator('.counter')).toHaveText('Étape 6 sur 11');
  170 |   await expect(page.locator('.step-lost')).toBeVisible();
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
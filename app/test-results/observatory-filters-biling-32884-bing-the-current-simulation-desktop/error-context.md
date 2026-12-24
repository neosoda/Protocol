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
    - generic [ref=e17]:
      - generic [ref=e18]:
        - strong [ref=e19]: Protocol
        - generic [ref=e20]: .techsentinel.fr
      - generic [ref=e21]: Les protocoles, paquet par paquet
    - img "Progression 0 %" [ref=e22]:
      - generic [ref=e23]: Progression
      - generic [ref=e25]: 0 %
    - generic [ref=e26]:
      - group "Langue" [ref=e27]:
        - button "FR" [pressed] [ref=e28] [cursor=pointer]
        - button "EN" [ref=e29] [cursor=pointer]
      - button "Changer de thème" [ref=e30] [cursor=pointer]
  - generic [ref=e33]:
    - navigation [ref=e34]:
      - heading "Leçons" [level=2] [ref=e36]
      - searchbox "Rechercher un protocole" [active] [ref=e38]
      - generic [ref=e39]:
        - heading "Fondations" [level=3] [ref=e40]
        - list [ref=e41]:
          - listitem [ref=e42]:
            - link "IP Comment un paquet trouve son chemin ●○○" [ref=e43] [cursor=pointer]:
              - /url: "#/ip"
              - generic [ref=e45]:
                - strong [ref=e46]: IP
                - generic [ref=e47]: Comment un paquet trouve son chemin
              - generic "Débutant" [ref=e48]: ●○○
          - listitem [ref=e49]:
            - link "ICMP Ping et traceroute, les outils de diagnostic ●○○" [ref=e50] [cursor=pointer]:
              - /url: "#/icmp"
              - generic [ref=e52]:
                - strong [ref=e53]: ICMP
                - generic [ref=e54]: Ping et traceroute, les outils de diagnostic
              - generic "Débutant" [ref=e55]: ●○○
          - listitem [ref=e56]:
            - link "UDP Envoyer sans connexion ni garantie ●○○" [ref=e57] [cursor=pointer]:
              - /url: "#/udp"
              - generic [ref=e59]:
                - strong [ref=e60]: UDP
                - generic [ref=e61]: Envoyer sans connexion ni garantie
              - generic "Débutant" [ref=e62]: ●○○
          - listitem [ref=e63]:
            - link "TCP Une conversation fiable et ordonnée ●●○" [ref=e64] [cursor=pointer]:
              - /url: "#/tcp"
              - generic [ref=e66]:
                - strong [ref=e67]: TCP
                - generic [ref=e68]: Une conversation fiable et ordonnée
              - generic "Intermédiaire" [ref=e69]: ●●○
      - generic [ref=e70]:
        - heading "Routage dynamique" [level=3] [ref=e71]
        - list [ref=e72]:
          - listitem [ref=e73]:
            - link "OSPFv2 Voisins, états de liens et calcul SPF ●●○" [ref=e74] [cursor=pointer]:
              - /url: "#/ospf"
              - generic [ref=e76]:
                - strong [ref=e77]: OSPFv2
                - generic [ref=e78]: Voisins, états de liens et calcul SPF
              - generic "Intermédiaire" [ref=e79]: ●●○
          - listitem [ref=e80]:
            - link "RIPv2 Le routage à vecteur de distance et ses limites ●○○" [ref=e81] [cursor=pointer]:
              - /url: "#/rip"
              - generic [ref=e83]:
                - strong [ref=e84]: RIPv2
                - generic [ref=e85]: Le routage à vecteur de distance et ses limites
              - generic "Débutant" [ref=e86]: ●○○
          - listitem [ref=e87]:
            - link "BGP-4 Échanger des routes entre systèmes autonomes ●●●" [ref=e88] [cursor=pointer]:
              - /url: "#/bgp"
              - generic [ref=e90]:
                - strong [ref=e91]: BGP-4
                - generic [ref=e92]: Échanger des routes entre systèmes autonomes
              - generic "Avancé" [ref=e93]: ●●●
      - generic [ref=e94]:
        - heading "Services réseau" [level=3] [ref=e95]
        - list [ref=e96]:
          - listitem [ref=e97]:
            - link "DHCP Obtenir une adresse en arrivant sur un réseau ●○○" [ref=e98] [cursor=pointer]:
              - /url: "#/dhcp"
              - generic [ref=e100]:
                - strong [ref=e101]: DHCP
                - generic [ref=e102]: Obtenir une adresse en arrivant sur un réseau
              - generic "Débutant" [ref=e103]: ●○○
          - listitem [ref=e104]:
            - link "DNS Traduire un nom en adresse ●●○" [ref=e105] [cursor=pointer]:
              - /url: "#/dns"
              - generic [ref=e107]:
                - strong [ref=e108]: DNS
                - generic [ref=e109]: Traduire un nom en adresse
              - generic "Intermédiaire" [ref=e110]: ●●○
      - generic [ref=e111]:
        - heading "Web et sécurité" [level=3] [ref=e112]
        - list [ref=e113]:
          - listitem [ref=e114]:
            - link "HTTP Demander une page web ●○○" [ref=e115] [cursor=pointer]:
              - /url: "#/http"
              - generic [ref=e117]:
                - strong [ref=e118]: HTTP
                - generic [ref=e119]: Demander une page web
              - generic "Débutant" [ref=e120]: ●○○
          - listitem [ref=e121]:
            - link "TLS 1.3 La poignée de main qui protège le Web ●●●" [ref=e122] [cursor=pointer]:
              - /url: "#/tls"
              - generic [ref=e124]:
                - strong [ref=e125]: TLS 1.3
                - generic [ref=e126]: La poignée de main qui protège le Web
              - generic "Avancé" [ref=e127]: ●●●
          - listitem [ref=e128]:
            - link "HTTPS Une page web, de bout en bout chiffrée ●●○" [ref=e129] [cursor=pointer]:
              - /url: "#/https"
              - generic [ref=e131]:
                - strong [ref=e132]: HTTPS
                - generic [ref=e133]: Une page web, de bout en bout chiffrée
              - generic "Intermédiaire" [ref=e134]: ●●○
      - generic [ref=e135]:
        - heading "Messagerie" [level=3] [ref=e136]
        - list [ref=e137]:
          - listitem [ref=e138]:
            - link "SMTP Envoyer un courriel ●●○" [ref=e139] [cursor=pointer]:
              - /url: "#/smtp"
              - generic [ref=e141]:
                - strong [ref=e142]: SMTP
                - generic [ref=e143]: Envoyer un courriel
              - generic "Intermédiaire" [ref=e144]: ●●○
          - listitem [ref=e145]:
            - link "POP3 Relever son courrier ●●○" [ref=e146] [cursor=pointer]:
              - /url: "#/pop3"
              - generic [ref=e148]:
                - strong [ref=e149]: POP3
                - generic [ref=e150]: Relever son courrier
              - generic "Intermédiaire" [ref=e151]: ●●○
          - listitem [ref=e152]:
            - link "IMAP Un courrier synchronisé sur tous vos appareils ●●○" [ref=e153] [cursor=pointer]:
              - /url: "#/imap"
              - generic [ref=e155]:
                - strong [ref=e156]: IMAP
                - generic [ref=e157]: Un courrier synchronisé sur tous vos appareils
              - generic "Intermédiaire" [ref=e158]: ●●○
      - generic [ref=e159]:
        - heading "Accès distant et fichiers" [level=3] [ref=e160]
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link "SSH Piloter une machine à distance en sécurité ●●●" [ref=e163] [cursor=pointer]:
              - /url: "#/ssh"
              - generic [ref=e165]:
                - strong [ref=e166]: SSH
                - generic [ref=e167]: Piloter une machine à distance en sécurité
              - generic "Avancé" [ref=e168]: ●●●
          - listitem [ref=e169]:
            - link "FTP Deux connexions pour un fichier ●●○" [ref=e170] [cursor=pointer]:
              - /url: "#/ftp"
              - generic [ref=e172]:
                - strong [ref=e173]: FTP
                - generic [ref=e174]: Deux connexions pour un fichier
              - generic "Intermédiaire" [ref=e175]: ●●○
    - main [ref=e176]:
      - generic [ref=e177]:
        - generic [ref=e178]:
          - generic [ref=e179]: Fondations
          - generic [ref=e180]: ·
          - generic [ref=e181]: Intermédiaire
          - generic [ref=e182]: ·
          - generic [ref=e183]: 11 étapes
        - heading "TCP Une conversation fiable et ordonnée" [level=1] [ref=e184]
        - paragraph [ref=e185]: "TCP transforme le service « au mieux » d’IP en un flux fiable : il ouvre une connexion, numérote chaque octet, attend des accusés de réception et retransmet ce qui se perd. Suivez les numéros de séquence et d’acquittement de bout en bout."
        - button "Lire la suite" [ref=e186] [cursor=pointer]
      - generic [ref=e187]:
        - generic [ref=e188]:
          - group "Vue" [ref=e189]:
            - button "Réseau" [pressed] [ref=e190] [cursor=pointer]
            - button "Séquence" [ref=e191] [cursor=pointer]
            - button "Les deux" [ref=e192] [cursor=pointer]
          - generic [ref=e193]: "SYN : « on se connecte ? »"
        - img "Ordinateur, Box Internet, Internet, Serveur" [ref=e196]:
          - generic [ref=e208]:
            - generic [ref=e258]:
              - generic [ref=e260]: Ordinateur
              - generic [ref=e261]: 192.168.1.23
            - generic:
              - generic:
                - generic:
                  - generic: Box Internet
                  - generic: 192.168.1.1
            - generic: Internet
            - generic:
              - generic:
                - generic:
                  - generic: Serveur
                  - generic: 203.0.113.10
          - generic [ref=e264]:
            - generic [ref=e268]: TCP
            - generic [ref=e269]: SYN
            - generic [ref=e270]: 51514 → 7
      - generic [ref=e274]:
        - generic [ref=e275]:
          - button "Recommencer" [ref=e276] [cursor=pointer]
          - button "Étape précédente" [ref=e279] [cursor=pointer]
          - button "Lecture" [ref=e282] [cursor=pointer]
          - button "Étape suivante" [ref=e286] [cursor=pointer]
        - generic [ref=e289]:
          - generic [ref=e290]:
            - 'button "Étape 1 : SYN : « on se connecte ? »" [ref=e291] [cursor=pointer]'
            - 'button "Étape 2 : SYN-ACK : « d’accord, et toi ? »" [ref=e292] [cursor=pointer]'
            - 'button "Étape 3 : ACK : connexion établie" [ref=e293] [cursor=pointer]'
            - 'button "Étape 4 : Premier envoi de données" [ref=e294] [cursor=pointer]'
            - 'button "Étape 5 : Accusé de réception" [ref=e295] [cursor=pointer]'
            - 'button "Étape 6 : Un segment se perd" [ref=e296] [cursor=pointer]'
            - 'button "Étape 7 : Retransmission" [ref=e297] [cursor=pointer]'
            - 'button "Étape 8 : Les données sont arrivées" [ref=e298] [cursor=pointer]'
            - 'button "Étape 9 : FIN : le client a terminé" [ref=e299] [cursor=pointer]'
            - 'button "Étape 10 : Le serveur ferme aussi" [ref=e300] [cursor=pointer]'
            - 'button "Étape 11 : Dernier acquittement" [ref=e301] [cursor=pointer]'
          - slider "Chronologie" [ref=e302] [cursor=pointer]
        - generic [ref=e303]: Étape 1 sur 11
        - group "Vitesse" [ref=e304]:
          - button "0.5×" [ref=e305] [cursor=pointer]
          - button "1×" [pressed] [ref=e306] [cursor=pointer]
          - button "2×" [ref=e307] [cursor=pointer]
      - generic [ref=e308]:
        - heading "Journal des paquets" [level=3] [ref=e310]
        - table [ref=e312]:
          - rowgroup [ref=e313]:
            - row [ref=e314] [cursor=pointer]:
              - columnheader "No." [ref=e315]
              - columnheader "Temps (s)" [ref=e316]
              - columnheader "Source" [ref=e317]
              - columnheader "Destination" [ref=e318]
              - columnheader "Protocole" [ref=e319]
              - columnheader "Info" [ref=e320]
              - columnheader "Taille" [ref=e321]
          - rowgroup
    - complementary [ref=e322]:
      - generic [ref=e323]:
        - generic [ref=e324]:
          - generic [ref=e325]: Étape 1
          - generic [ref=e326]:
            - text: Ordinateur →
            - generic [ref=e327]: à
            - text: Serveur
        - 'heading "SYN : « on se connecte ? »" [level=2] [ref=e328]'
        - paragraph [ref=e329]: "Le client choisit un numéro de séquence initial au hasard et lève le drapeau SYN. Il annonce aussi ses options : taille maximale de segment, acquittements sélectifs, facteur d’échelle de fenêtre."
      - generic [ref=e330]:
        - generic [ref=e331]:
          - heading "Inspecteur de paquet" [level=3] [ref=e332]
          - generic [ref=e333]: 52 octets
        - generic [ref=e334]:
          - heading "Rayons X du paquet" [level=3] [ref=e335]
          - generic [ref=e336]: Sélectionnez une couche pour repérer ses octets.
        - group "Rayons X du paquet" [ref=e337]:
          - button "IPv4 — 20 octets" [ref=e338] [cursor=pointer]:
            - generic [ref=e339]: IPv4
            - generic [ref=e340]: 20 B
          - button "TCP — 32 octets" [ref=e341] [cursor=pointer]:
            - generic [ref=e342]: TCP
            - generic [ref=e343]: 32 B
        - generic "Couches" [ref=e344]:
          - generic [ref=e345]:
            - generic [ref=e346]:
              - strong [ref=e348]: IPv4
              - generic [ref=e349]: 20 B
            - list [ref=e350]:
              - listitem [ref=e351]:
                - button "Version 4" [ref=e352] [cursor=pointer]:
                  - generic [ref=e353]: Version
                  - generic [ref=e354]: "4"
              - listitem [ref=e355]:
                - button "IHL 5 × 4 = 20 octets" [ref=e356] [cursor=pointer]:
                  - generic [ref=e357]: IHL
                  - generic [ref=e358]: 5 × 4 = 20 octets
              - listitem [ref=e359]:
                - button "DSCP / ECN 0" [ref=e360] [cursor=pointer]:
                  - generic [ref=e361]: DSCP / ECN
                  - generic [ref=e362]: "0"
              - listitem [ref=e363]:
                - button "Total Length 52 octets" [ref=e364] [cursor=pointer]:
                  - generic [ref=e365]: Total Length
                  - generic [ref=e366]: 52 octets
              - listitem [ref=e367]:
                - button "Identification 0x3a10" [ref=e368] [cursor=pointer]:
                  - generic [ref=e369]: Identification
                  - generic [ref=e370]: "0x3a10"
              - listitem [ref=e371]:
                - button "Flags / Fragment DF, offset 0" [ref=e372] [cursor=pointer]:
                  - generic [ref=e373]: Flags / Fragment
                  - generic [ref=e374]: DF, offset 0
              - listitem [ref=e375]:
                - button "TTL 64" [ref=e376] [cursor=pointer]:
                  - generic [ref=e377]: TTL
                  - generic [ref=e378]: "64"
              - listitem [ref=e379]:
                - button "Protocol 6 (TCP)" [ref=e380] [cursor=pointer]:
                  - generic [ref=e381]: Protocol
                  - generic [ref=e382]: 6 (TCP)
              - listitem [ref=e383]:
                - button "Header Checksum 0x02ea" [ref=e384] [cursor=pointer]:
                  - generic [ref=e385]: Header Checksum
                  - generic [ref=e386]: "0x02ea"
              - listitem [ref=e387]:
                - button "Source 192.168.1.23" [ref=e388] [cursor=pointer]:
                  - generic [ref=e389]: Source
                  - generic [ref=e390]: 192.168.1.23
              - listitem [ref=e391]:
                - button "Destination 203.0.113.10" [ref=e392] [cursor=pointer]:
                  - generic [ref=e393]: Destination
                  - generic [ref=e394]: 203.0.113.10
          - generic [ref=e395]:
            - generic [ref=e396]:
              - strong [ref=e398]: TCP
              - generic [ref=e399]: 32 B
            - list [ref=e400]:
              - listitem [ref=e401]:
                - button "Source Port 51514" [ref=e402] [cursor=pointer]:
                  - generic [ref=e403]: Source Port
                  - generic [ref=e404]: "51514"
              - listitem [ref=e405]:
                - button "Destination Port 7" [ref=e406] [cursor=pointer]:
                  - generic [ref=e407]: Destination Port
                  - generic [ref=e408]: "7"
              - listitem [ref=e409]:
                - button "Sequence Number 2431870001" [ref=e410] [cursor=pointer]:
                  - generic [ref=e411]: Sequence Number
                  - generic [ref=e412]: "2431870001"
              - listitem [ref=e413]:
                - button "Acknowledgment 0" [ref=e414] [cursor=pointer]:
                  - generic [ref=e415]: Acknowledgment
                  - generic [ref=e416]: "0"
              - listitem [ref=e417]:
                - button "Data Offset 8 × 4 = 32 octets" [ref=e418] [cursor=pointer]:
                  - generic [ref=e419]: Data Offset
                  - generic [ref=e420]: 8 × 4 = 32 octets
              - listitem [ref=e421]:
                - button "Flags SYN" [ref=e422] [cursor=pointer]:
                  - generic [ref=e423]: Flags
                  - generic [ref=e424]: SYN
              - listitem [ref=e425]:
                - button "Window 64240" [ref=e426] [cursor=pointer]:
                  - generic [ref=e427]: Window
                  - generic [ref=e428]: "64240"
              - listitem [ref=e429]:
                - button "Checksum 0xb7ef" [ref=e430] [cursor=pointer]:
                  - generic [ref=e431]: Checksum
                  - generic [ref=e432]: "0xb7ef"
              - listitem [ref=e433]:
                - button "Urgent Pointer 0" [ref=e434] [cursor=pointer]:
                  - generic [ref=e435]: Urgent Pointer
                  - generic [ref=e436]: "0"
              - listitem [ref=e437]:
                - button "Option MSS 1460 octets" [ref=e438] [cursor=pointer]:
                  - generic [ref=e439]: Option MSS
                  - generic [ref=e440]: 1460 octets
              - listitem [ref=e441]:
                - button "Option SACK permis" [ref=e442] [cursor=pointer]:
                  - generic [ref=e443]: Option SACK
                  - generic [ref=e444]: permis
              - listitem [ref=e445]:
                - button "Option Window Scale × 128" [ref=e446] [cursor=pointer]:
                  - generic [ref=e447]: Option Window Scale
                  - generic [ref=e448]: × 128
        - paragraph [ref=e450]: Survolez ou sélectionnez une couche, un champ ou un octet.
        - generic [ref=e451]:
          - heading "Octets" [level=3] [ref=e452]
          - generic [ref=e453]: Survolez ou sélectionnez une couche, un champ ou un octet.
        - generic [ref=e454]:
          - generic [ref=e455]:
            - generic [ref=e456]: "0000"
            - generic [ref=e457]:
              - generic [ref=e458]: "45"
              - generic [ref=e459]: "00"
              - generic [ref=e460]: "00"
              - generic [ref=e461]: "34"
              - generic [ref=e462]: 3a
              - generic [ref=e463]: "10"
              - generic [ref=e464]: "40"
              - generic [ref=e465]: "00"
            - generic [ref=e466]:
              - generic [ref=e467]: E
              - generic [ref=e468]: ·
              - generic [ref=e469]: ·
              - generic [ref=e470]: "4"
              - generic [ref=e471]: ":"
              - generic [ref=e472]: ·
              - generic [ref=e473]: "@"
              - generic [ref=e474]: ·
          - generic [ref=e475]:
            - generic [ref=e476]: "0008"
            - generic [ref=e477]:
              - generic [ref=e478]: "40"
              - generic [ref=e479]: "06"
              - generic [ref=e480]: "02"
              - generic [ref=e481]: ea
              - generic [ref=e482]: c0
              - generic [ref=e483]: a8
              - generic [ref=e484]: "01"
              - generic [ref=e485]: "17"
            - generic [ref=e486]:
              - generic [ref=e487]: "@"
              - generic [ref=e488]: ·
              - generic [ref=e489]: ·
              - generic [ref=e490]: ·
              - generic [ref=e491]: ·
              - generic [ref=e492]: ·
              - generic [ref=e493]: ·
              - generic [ref=e494]: ·
          - generic [ref=e495]:
            - generic [ref=e496]: "0010"
            - generic [ref=e497]:
              - generic [ref=e498]: cb
              - generic [ref=e499]: "00"
              - generic [ref=e500]: "71"
              - generic [ref=e501]: 0a
              - generic [ref=e502]: c9
              - generic [ref=e503]: 3a
              - generic [ref=e504]: "00"
              - generic [ref=e505]: "07"
            - generic [ref=e506]:
              - generic [ref=e507]: ·
              - generic [ref=e508]: ·
              - generic [ref=e509]: q
              - generic [ref=e510]: ·
              - generic [ref=e511]: ·
              - generic [ref=e512]: ":"
              - generic [ref=e513]: ·
              - generic [ref=e514]: ·
          - generic [ref=e515]:
            - generic [ref=e516]: "0018"
            - generic [ref=e517]:
              - generic [ref=e518]: "90"
              - generic [ref=e519]: f3
              - generic [ref=e520]: "64"
              - generic [ref=e521]: "31"
              - generic [ref=e522]: "00"
              - generic [ref=e523]: "00"
              - generic [ref=e524]: "00"
              - generic [ref=e525]: "00"
            - generic [ref=e526]:
              - generic [ref=e527]: ·
              - generic [ref=e528]: ·
              - generic [ref=e529]: d
              - generic [ref=e530]: "1"
              - generic [ref=e531]: ·
              - generic [ref=e532]: ·
              - generic [ref=e533]: ·
              - generic [ref=e534]: ·
          - generic [ref=e535]:
            - generic [ref=e536]: "0020"
            - generic [ref=e537]:
              - generic [ref=e538]: "80"
              - generic [ref=e539]: "02"
              - generic [ref=e540]: fa
              - generic [ref=e541]: f0
              - generic [ref=e542]: b7
              - generic [ref=e543]: ef
              - generic [ref=e544]: "00"
              - generic [ref=e545]: "00"
            - generic [ref=e546]:
              - generic [ref=e547]: ·
              - generic [ref=e548]: ·
              - generic [ref=e549]: ·
              - generic [ref=e550]: ·
              - generic [ref=e551]: ·
              - generic [ref=e552]: ·
              - generic [ref=e553]: ·
              - generic [ref=e554]: ·
          - generic [ref=e555]:
            - generic [ref=e556]: "0028"
            - generic [ref=e557]:
              - generic [ref=e558]: "02"
              - generic [ref=e559]: "04"
              - generic [ref=e560]: "05"
              - generic [ref=e561]: b4
              - generic [ref=e562]: "01"
              - generic [ref=e563]: "01"
              - generic [ref=e564]: "04"
              - generic [ref=e565]: "02"
            - generic [ref=e566]:
              - generic [ref=e567]: ·
              - generic [ref=e568]: ·
              - generic [ref=e569]: ·
              - generic [ref=e570]: ·
              - generic [ref=e571]: ·
              - generic [ref=e572]: ·
              - generic [ref=e573]: ·
              - generic [ref=e574]: ·
          - generic [ref=e575]:
            - generic [ref=e576]: "0030"
            - generic [ref=e577]:
              - generic [ref=e578]: "01"
              - generic [ref=e579]: "03"
              - generic [ref=e580]: "03"
              - generic [ref=e581]: "07"
            - generic [ref=e582]:
              - generic [ref=e583]: ·
              - generic [ref=e584]: ·
              - generic [ref=e585]: ·
              - generic [ref=e586]: ·
        - paragraph [ref=e587]: Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.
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
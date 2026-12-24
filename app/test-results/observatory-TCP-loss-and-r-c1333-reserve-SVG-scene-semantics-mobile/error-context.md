# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: observatory.spec.ts >> TCP loss and retransmission preserve SVG scene semantics
- Location: tests/e2e/observatory.spec.ts:164:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('.step-lost')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" locator('.step-lost') with timeout 5000ms
  - waiting for locator('.step-lost')
    13 × locator resolved to <span class="step-lost">…</span>
       - unexpected value "hidden"

```

```yaml
- link "Aller au contenu":
  - /url: "#stage"
- banner:
  - button "Toutes les leçons"
  - strong: Protocol
  - text: .techsentinel.fr
  - group "Langue":
    - button "FR" [pressed]
    - button "EN"
  - button "Changer de thème"
- navigation:
  - heading "Leçons" [level=2]
  - button "Fermer"
  - searchbox "Rechercher un protocole"
  - heading "Fondations" [level=3]
  - list:
    - listitem:
      - link "IP Comment un paquet trouve son chemin ●○○":
        - /url: "#/ip"
        - strong: IP
        - text: Comment un paquet trouve son chemin ●○○
    - listitem:
      - link "ICMP Ping et traceroute, les outils de diagnostic ●○○":
        - /url: "#/icmp"
        - strong: ICMP
        - text: Ping et traceroute, les outils de diagnostic ●○○
    - listitem:
      - link "UDP Envoyer sans connexion ni garantie ●○○":
        - /url: "#/udp"
        - strong: UDP
        - text: Envoyer sans connexion ni garantie ●○○
    - listitem:
      - link "TCP Une conversation fiable et ordonnée ●●○":
        - /url: "#/tcp"
        - strong: TCP
        - text: Une conversation fiable et ordonnée ●●○
  - heading "Routage dynamique" [level=3]
  - list:
    - listitem:
      - link "OSPFv2 Voisins, états de liens et calcul SPF ●●○":
        - /url: "#/ospf"
        - strong: OSPFv2
        - text: Voisins, états de liens et calcul SPF ●●○
    - listitem:
      - link "RIPv2 Le routage à vecteur de distance et ses limites ●○○":
        - /url: "#/rip"
        - strong: RIPv2
        - text: Le routage à vecteur de distance et ses limites ●○○
    - listitem:
      - link "BGP-4 Échanger des routes entre systèmes autonomes ●●●":
        - /url: "#/bgp"
        - strong: BGP-4
        - text: Échanger des routes entre systèmes autonomes ●●●
  - heading "Services réseau" [level=3]
  - list:
    - listitem:
      - link "DHCP Obtenir une adresse en arrivant sur un réseau ●○○":
        - /url: "#/dhcp"
        - strong: DHCP
        - text: Obtenir une adresse en arrivant sur un réseau ●○○
    - listitem:
      - link "DNS Traduire un nom en adresse ●●○":
        - /url: "#/dns"
        - strong: DNS
        - text: Traduire un nom en adresse ●●○
  - heading "Web et sécurité" [level=3]
  - list:
    - listitem:
      - link "HTTP Demander une page web ●○○":
        - /url: "#/http"
        - strong: HTTP
        - text: Demander une page web ●○○
    - listitem:
      - link "TLS 1.3 La poignée de main qui protège le Web ●●●":
        - /url: "#/tls"
        - strong: TLS 1.3
        - text: La poignée de main qui protège le Web ●●●
    - listitem:
      - link "HTTPS Une page web, de bout en bout chiffrée ●●○":
        - /url: "#/https"
        - strong: HTTPS
        - text: Une page web, de bout en bout chiffrée ●●○
  - heading "Messagerie" [level=3]
  - list:
    - listitem:
      - link "SMTP Envoyer un courriel ●●○":
        - /url: "#/smtp"
        - strong: SMTP
        - text: Envoyer un courriel ●●○
    - listitem:
      - link "POP3 Relever son courrier ●●○":
        - /url: "#/pop3"
        - strong: POP3
        - text: Relever son courrier ●●○
    - listitem:
      - link "IMAP Un courrier synchronisé sur tous vos appareils ●●○":
        - /url: "#/imap"
        - strong: IMAP
        - text: Un courrier synchronisé sur tous vos appareils ●●○
  - heading "Accès distant et fichiers" [level=3]
  - list:
    - listitem:
      - link "SSH Piloter une machine à distance en sécurité ●●●":
        - /url: "#/ssh"
        - strong: SSH
        - text: Piloter une machine à distance en sécurité ●●●
    - listitem:
      - link "FTP Deux connexions pour un fichier ●●○":
        - /url: "#/ftp"
        - strong: FTP
        - text: Deux connexions pour un fichier ●●○
- main:
  - text: Fondations · Intermédiaire · 11 étapes
  - heading "TCP Une conversation fiable et ordonnée" [level=1]
  - paragraph: "TCP transforme le service « au mieux » d’IP en un flux fiable : il ouvre une connexion, numérote chaque octet, attend des accusés de réception et retransmet ce qui se perd. Suivez les numéros de séquence et d’acquittement de bout en bout."
  - button "Lire la suite"
  - group "Vue":
    - button "Réseau" [pressed]
    - button "Séquence"
    - button "Les deux"
  - img "Ordinateur, Box Internet, Internet, Serveur": Ordinateur Box Internet Internet Serveur
  - button "Recommencer"
  - button "Étape précédente"
  - button "Lecture"
  - button "Étape suivante"
  - 'button "Étape 1 : SYN : « on se connecte ? »"'
  - 'button "Étape 2 : SYN-ACK : « d’accord, et toi ? »"'
  - 'button "Étape 3 : ACK : connexion établie"'
  - 'button "Étape 4 : Premier envoi de données"'
  - 'button "Étape 5 : Accusé de réception"'
  - 'button "Étape 6 : Un segment se perd"'
  - 'button "Étape 7 : Retransmission"'
  - 'button "Étape 8 : Les données sont arrivées"'
  - 'button "Étape 9 : FIN : le client a terminé"'
  - 'button "Étape 10 : Le serveur ferme aussi"'
  - 'button "Étape 11 : Dernier acquittement"'
  - slider "Chronologie"
  - text: Étape 6 sur 11
  - group "Vitesse":
    - button "0.5×"
    - button "1×" [pressed]
    - button "2×"
  - text: Étape 6 Ordinateur → Serveur
  - heading "Un segment se perd" [level=2]
  - paragraph: Le segment suivant disparaît en route. Le client a lancé un minuteur de retransmission au moment de l’envoi.
  - heading "Journal des paquets" [level=3]
  - text: 6 / 11
  - table:
    - rowgroup:
      - row "No. Protocole Info":
        - columnheader "No."
        - columnheader "Protocole"
        - columnheader "Info"
    - rowgroup:
      - row "1 TCP 51514 → 7 [SYN] Seq=0 Len=0":
        - cell "1"
        - cell "TCP"
        - cell "51514 → 7 [SYN] Seq=0 Len=0"
      - row "2 TCP 7 → 51514 [SYN, ACK] Seq=0 Ack=1 Len=0":
        - cell "2"
        - cell "TCP"
        - cell "7 → 51514 [SYN, ACK] Seq=0 Ack=1 Len=0"
      - row "3 TCP 51514 → 7 [ACK] Seq=1 Ack=1 Len=0":
        - cell "3"
        - cell "TCP"
        - cell "51514 → 7 [ACK] Seq=1 Ack=1 Len=0"
      - row "4 TCP 51514 → 7 [ACK, PSH] Seq=1 Ack=1 Len=12":
        - cell "4"
        - cell "TCP"
        - cell "51514 → 7 [ACK, PSH] Seq=1 Ack=1 Len=12"
      - row "5 TCP 7 → 51514 [ACK] Seq=1 Ack=13 Len=0":
        - cell "5"
        - cell "TCP"
        - cell "7 → 51514 [ACK] Seq=1 Ack=13 Len=0"
      - row "6 TCP 51514 → 7 [ACK, PSH] Seq=13 Ack=1 Len=8 Perdu en route":
        - cell "6"
        - cell "TCP"
        - cell "51514 → 7 [ACK, PSH] Seq=13 Ack=1 Len=8 Perdu en route":
          - text: 51514 → 7 [ACK, PSH] Seq=13 Ack=1 Len=8
          - emphasis: Perdu en route
- complementary:
  - heading "Inspecteur de paquet" [level=3]
  - text: 48 octets
  - heading "Rayons X du paquet" [level=3]
  - text: Sélectionnez une couche pour repérer ses octets.
  - group "Rayons X du paquet":
    - button "IPv4 — 20 octets": IPv4 20 B
    - button "TCP — 20 octets": TCP 20 B
    - button "Data — 8 octets": Data 8 B
  - strong: IPv4
  - text: 20 B
  - list:
    - listitem:
      - button "Version 4"
    - listitem:
      - button "IHL 5 × 4 = 20 octets"
    - listitem:
      - button "DSCP / ECN 0"
    - listitem:
      - button "Total Length 48 octets"
    - listitem:
      - button "Identification 0x3a13"
    - listitem:
      - button "Flags / Fragment DF, offset 0"
    - listitem:
      - button "TTL 64"
    - listitem:
      - button "Protocol 6 (TCP)"
    - listitem:
      - button "Header Checksum 0x02eb"
    - listitem:
      - button "Source 192.168.1.23"
    - listitem:
      - button "Destination 203.0.113.10"
  - strong: TCP
  - text: 20 B
  - list:
    - listitem:
      - button "Source Port 51514"
    - listitem:
      - button "Destination Port 7"
    - listitem:
      - button "Sequence Number 2431870014"
    - listitem:
      - button "Acknowledgment 3806221451"
    - listitem:
      - button "Data Offset 5 × 4 = 20 octets"
    - listitem:
      - button "Flags PSH, ACK"
    - listitem:
      - button "Window 502"
    - listitem:
      - button "Checksum 0x1bcf"
    - listitem:
      - button "Urgent Pointer 0"
  - strong: Data
  - text: 8 B
  - list:
    - listitem:
      - button "Payload \"goodbye\\n\""
  - paragraph: Survolez ou sélectionnez une couche, un champ ou un octet.
  - heading "Octets" [level=3]
  - text: "Survolez ou sélectionnez une couche, un champ ou un octet. 0000 45 00 00 30 3a 13 40 00 E · · 0 : · @ · 0008 40 06 02 eb c0 a8 01 17 @ · · · · · · · 0010 cb 00 71 0a c9 3a 00 07 · · q · · : · · 0018 90 f3 64 3e e2 de 54 8b · · d > · · T · 0020 50 18 01 f6 1b cf 00 00 P · · · · · · · 0028 67 6f 6f 64 62 79 65 0a g o o d b y e ·"
  - paragraph: Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.
```

# Test source

```ts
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
  161 |   await expect(page.locator('.lesson-link:visible')).toHaveCount(14);
  162 | });
  163 | 
  164 | test('TCP loss and retransmission preserve SVG scene semantics', async ({ page }) => {
  165 |   await page.goto('/#/tcp');
  166 |   const scene = page.locator('.topology');
  167 |   expect(await scene.locator('.node').count()).toBeGreaterThanOrEqual(2);
  168 |   await page.locator('.tick').nth(5).click();
  169 |   await expect(page.locator('.counter')).toHaveText('Étape 6 sur 11');
> 170 |   await expect(page.locator('.step-lost')).toBeVisible();
      |                                            ^ Error: expect(locator).toBeVisible() failed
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
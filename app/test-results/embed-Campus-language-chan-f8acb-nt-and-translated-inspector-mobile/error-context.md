# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: embed.spec.ts >> Campus language changes preserve the playhead, visit count and translated inspector
- Location: tests/e2e/embed.spec.ts:45:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('iframe[data-test="locale-embed"]').contentFrame().locator('.tick').nth(3)
    - locator resolved to <button type="button" data-index="3" class="tick tone-data" title="4. La requête GET" aria-label="Étape 4 : La requête GET"></button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <button type="button" class="field" data-field="1:8" aria-pressed="false">…</button> from <div id="app">…</div> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
  13 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <button type="button" class="field" data-field="1:8" aria-pressed="false">…</button> from <div id="app">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <aside aria-live="off" class="inspector is-waiting">…</aside> from <div id="app">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <button type="button" class="field" data-field="1:8" aria-pressed="false">…</button> from <div id="app">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#stage"
    - banner [ref=e4]:
      - button "All lessons" [ref=e5] [cursor=pointer]
      - generic [ref=e21]:
        - strong [ref=e22]: Protocol
        - generic [ref=e23]: .techsentinel.fr
      - generic [ref=e24]:
        - group "Language" [ref=e25]:
          - button "FR" [ref=e26] [cursor=pointer]
          - button "EN" [pressed] [ref=e27] [cursor=pointer]
        - button "Switch theme" [ref=e28] [cursor=pointer]
    - generic [ref=e31]:
      - navigation [ref=e32]:
        - generic [ref=e33]:
          - heading "Lessons" [level=2] [ref=e34]
          - button "Close" [ref=e35] [cursor=pointer]
        - searchbox "Search protocols" [ref=e39]
        - generic [ref=e40]:
          - heading "Foundations" [level=3] [ref=e41]
          - list [ref=e42]:
            - listitem [ref=e43]:
              - link "IP How a packet finds its way ●○○" [ref=e44] [cursor=pointer]:
                - /url: "#/ip"
                - generic [ref=e46]:
                  - strong [ref=e47]: IP
                  - generic [ref=e48]: How a packet finds its way
                - generic "Beginner" [ref=e49]: ●○○
            - listitem [ref=e50]:
              - link "ICMP Ping and traceroute, the diagnostic tools ●○○" [ref=e51] [cursor=pointer]:
                - /url: "#/icmp"
                - generic [ref=e53]:
                  - strong [ref=e54]: ICMP
                  - generic [ref=e55]: Ping and traceroute, the diagnostic tools
                - generic "Beginner" [ref=e56]: ●○○
            - listitem [ref=e57]:
              - link "UDP Sending without connection or guarantee ●○○" [ref=e58] [cursor=pointer]:
                - /url: "#/udp"
                - generic [ref=e60]:
                  - strong [ref=e61]: UDP
                  - generic [ref=e62]: Sending without connection or guarantee
                - generic "Beginner" [ref=e63]: ●○○
            - listitem [ref=e64]:
              - link "TCP A reliable, ordered conversation ●●○" [ref=e65] [cursor=pointer]:
                - /url: "#/tcp"
                - generic [ref=e67]:
                  - strong [ref=e68]: TCP
                  - generic [ref=e69]: A reliable, ordered conversation
                - generic "Intermediate" [ref=e70]: ●●○
        - generic [ref=e71]:
          - heading "Dynamic routing" [level=3] [ref=e72]
          - list [ref=e73]:
            - listitem [ref=e74]:
              - link "OSPFv2 Neighbors, link-state flooding and SPF ●●○" [ref=e75] [cursor=pointer]:
                - /url: "#/ospf"
                - generic [ref=e77]:
                  - strong [ref=e78]: OSPFv2
                  - generic [ref=e79]: Neighbors, link-state flooding and SPF
                - generic "Intermediate" [ref=e80]: ●●○
            - listitem [ref=e81]:
              - link "RIPv2 Distance-vector routing and its limits ●○○" [ref=e82] [cursor=pointer]:
                - /url: "#/rip"
                - generic [ref=e84]:
                  - strong [ref=e85]: RIPv2
                  - generic [ref=e86]: Distance-vector routing and its limits
                - generic "Beginner" [ref=e87]: ●○○
            - listitem [ref=e88]:
              - link "BGP-4 Exchanging routes between autonomous systems ●●●" [ref=e89] [cursor=pointer]:
                - /url: "#/bgp"
                - generic [ref=e91]:
                  - strong [ref=e92]: BGP-4
                  - generic [ref=e93]: Exchanging routes between autonomous systems
                - generic "Advanced" [ref=e94]: ●●●
        - generic [ref=e95]:
          - heading "Network services" [level=3] [ref=e96]
          - list [ref=e97]:
            - listitem [ref=e98]:
              - link "DHCP Getting an address when joining a network ●○○" [ref=e99] [cursor=pointer]:
                - /url: "#/dhcp"
                - generic [ref=e101]:
                  - strong [ref=e102]: DHCP
                  - generic [ref=e103]: Getting an address when joining a network
                - generic "Beginner" [ref=e104]: ●○○
            - listitem [ref=e105]:
              - link "DNS Turning a name into an address ●●○" [ref=e106] [cursor=pointer]:
                - /url: "#/dns"
                - generic [ref=e108]:
                  - strong [ref=e109]: DNS
                  - generic [ref=e110]: Turning a name into an address
                - generic "Intermediate" [ref=e111]: ●●○
        - generic [ref=e112]:
          - heading "Web and security" [level=3] [ref=e113]
          - list [ref=e114]:
            - listitem [ref=e115]:
              - link "HTTP Asking for a web page ●○○" [ref=e116] [cursor=pointer]:
                - /url: "#/http"
                - generic [ref=e118]:
                  - strong [ref=e119]: HTTP
                  - generic [ref=e120]: Asking for a web page
                - generic "Beginner" [ref=e121]: ●○○
            - listitem [ref=e122]:
              - link "TLS 1.3 The handshake that protects the Web ●●●" [ref=e123] [cursor=pointer]:
                - /url: "#/tls"
                - generic [ref=e125]:
                  - strong [ref=e126]: TLS 1.3
                  - generic [ref=e127]: The handshake that protects the Web
                - generic "Advanced" [ref=e128]: ●●●
            - listitem [ref=e129]:
              - link "HTTPS A web page, encrypted end to end ●●○" [ref=e130] [cursor=pointer]:
                - /url: "#/https"
                - generic [ref=e132]:
                  - strong [ref=e133]: HTTPS
                  - generic [ref=e134]: A web page, encrypted end to end
                - generic "Intermediate" [ref=e135]: ●●○
        - generic [ref=e136]:
          - heading "Email" [level=3] [ref=e137]
          - list [ref=e138]:
            - listitem [ref=e139]:
              - link "SMTP Sending an email ●●○" [ref=e140] [cursor=pointer]:
                - /url: "#/smtp"
                - generic [ref=e142]:
                  - strong [ref=e143]: SMTP
                  - generic [ref=e144]: Sending an email
                - generic "Intermediate" [ref=e145]: ●●○
            - listitem [ref=e146]:
              - link "POP3 Collecting your mail ●●○" [ref=e147] [cursor=pointer]:
                - /url: "#/pop3"
                - generic [ref=e149]:
                  - strong [ref=e150]: POP3
                  - generic [ref=e151]: Collecting your mail
                - generic "Intermediate" [ref=e152]: ●●○
            - listitem [ref=e153]:
              - link "IMAP Mail kept in sync across your devices ●●○" [ref=e154] [cursor=pointer]:
                - /url: "#/imap"
                - generic [ref=e156]:
                  - strong [ref=e157]: IMAP
                  - generic [ref=e158]: Mail kept in sync across your devices
                - generic "Intermediate" [ref=e159]: ●●○
        - generic [ref=e160]:
          - heading "Remote access and files" [level=3] [ref=e161]
          - list [ref=e162]:
            - listitem [ref=e163]:
              - link "SSH Driving a remote machine securely ●●●" [ref=e164] [cursor=pointer]:
                - /url: "#/ssh"
                - generic [ref=e166]:
                  - strong [ref=e167]: SSH
                  - generic [ref=e168]: Driving a remote machine securely
                - generic "Advanced" [ref=e169]: ●●●
            - listitem [ref=e170]:
              - link "FTP Two connections for one file ●●○" [ref=e171] [cursor=pointer]:
                - /url: "#/ftp"
                - generic [ref=e173]:
                  - strong [ref=e174]: FTP
                  - generic [ref=e175]: Two connections for one file
                - generic "Intermediate" [ref=e176]: ●●○
      - main [ref=e177]:
        - generic [ref=e178]:
          - generic [ref=e179]:
            - generic [ref=e180]: Foundations
            - generic [ref=e181]: ·
            - generic [ref=e182]: Intermediate
            - generic [ref=e183]: ·
            - generic [ref=e184]: 11 steps
          - heading "TCP A reliable, ordered conversation" [level=1] [ref=e185]
          - paragraph [ref=e186]: "TCP turns IP’s best-effort service into a reliable stream: it opens a connection, numbers every byte, waits for acknowledgments and resends what gets lost. Follow the sequence and acknowledgment numbers end to end."
          - button "Read more" [ref=e187] [cursor=pointer]
        - generic [ref=e188]:
          - group "View" [ref=e190]:
            - button "Network" [pressed] [ref=e191] [cursor=pointer]
            - button "Sequence" [ref=e192] [cursor=pointer]
            - button "Both" [ref=e193] [cursor=pointer]
          - img "Laptop, Home router, Internet, Server" [ref=e196]:
            - generic [ref=e208]:
              - generic [ref=e209]: Laptop
              - generic: Home router
              - generic: Internet
              - generic: Server
            - generic [ref=e263]:
              - generic [ref=e267]: TCP
              - generic [ref=e268]: SYN
              - generic [ref=e269]: 51514 → 7
        - generic [ref=e273]:
          - generic [ref=e274]:
            - button "Start over" [ref=e275] [cursor=pointer]
            - button "Previous step" [ref=e278] [cursor=pointer]
            - button "Play" [ref=e281] [cursor=pointer]
            - button "Next step" [ref=e284] [cursor=pointer]
          - generic [ref=e287]:
            - generic [ref=e288]:
              - 'button "Step 1 : SYN: “shall we connect?”" [ref=e289] [cursor=pointer]'
              - 'button "Step 2 : SYN-ACK: “sure, and you?”" [ref=e290] [cursor=pointer]'
              - 'button "Step 3 : ACK: connection established" [ref=e291] [cursor=pointer]'
              - 'button "Step 4 : First data sent" [ref=e292] [cursor=pointer]'
              - 'button "Step 5 : Acknowledgment" [ref=e293] [cursor=pointer]'
              - 'button "Step 6 : A segment is lost" [ref=e294] [cursor=pointer]'
              - 'button "Step 7 : Retransmission" [ref=e295] [cursor=pointer]'
              - 'button "Step 8 : The data has arrived" [ref=e296] [cursor=pointer]'
              - 'button "Step 9 : FIN: the client is done" [ref=e297] [cursor=pointer]'
              - 'button "Step 10 : The server closes too" [ref=e298] [cursor=pointer]'
              - 'button "Step 11 : Final acknowledgment" [ref=e299] [cursor=pointer]'
            - slider "Timeline" [ref=e300] [cursor=pointer]
          - generic [ref=e301]: Step 1 of 11
          - group "Speed" [ref=e302]:
            - button "0.5×" [ref=e303] [cursor=pointer]
            - button "1×" [pressed] [ref=e304] [cursor=pointer]
            - button "2×" [ref=e305] [cursor=pointer]
        - generic [ref=e306]:
          - text: Step 1 Laptop → Server
          - 'heading "SYN: “shall we connect?”" [level=2] [ref=e307]'
          - paragraph [ref=e308]: "The client picks a random initial sequence number and sets the SYN flag. It also states its options: maximum segment size, selective acknowledgments, window scale."
        - generic [ref=e309]:
          - heading "Packet log" [level=3] [ref=e311]
          - table [ref=e313]:
            - rowgroup [ref=e314]:
              - row [ref=e315] [cursor=pointer]:
                - columnheader "No." [ref=e316]
                - columnheader "Protocol" [ref=e317]
                - columnheader "Info" [ref=e318]
            - rowgroup
      - complementary [ref=e319]:
        - generic [ref=e320]:
          - generic [ref=e321]:
            - heading "Packet inspector" [level=3] [ref=e322]
            - generic [ref=e323]: 52 bytes
          - generic [ref=e324]:
            - heading "Packet X-Ray" [level=3] [ref=e325]
            - generic [ref=e326]: Select a layer to highlight its bytes.
          - group "Packet X-Ray" [ref=e327]:
            - button "IPv4 — 20 bytes" [ref=e328] [cursor=pointer]:
              - generic [ref=e329]: IPv4
              - generic [ref=e330]: 20 B
            - button "TCP — 32 bytes" [ref=e331] [cursor=pointer]:
              - generic [ref=e332]: TCP
              - generic [ref=e333]: 32 B
          - generic "Layers" [ref=e334]:
            - generic [ref=e335]:
              - generic [ref=e336]:
                - strong [ref=e338]: IPv4
                - generic [ref=e339]: 20 B
              - list [ref=e340]:
                - listitem [ref=e341]:
                  - button "Version 4" [ref=e342] [cursor=pointer]:
                    - generic [ref=e343]: Version
                    - generic [ref=e344]: "4"
                - listitem [ref=e345]:
                  - button "IHL 5 × 4 = 20 bytes" [ref=e346] [cursor=pointer]:
                    - generic [ref=e347]: IHL
                    - generic [ref=e348]: 5 × 4 = 20 bytes
                - listitem [ref=e349]:
                  - button "DSCP / ECN 0" [ref=e350] [cursor=pointer]:
                    - generic [ref=e351]: DSCP / ECN
                    - generic [ref=e352]: "0"
                - listitem [ref=e353]:
                  - button "Total Length 52 bytes" [ref=e354] [cursor=pointer]:
                    - generic [ref=e355]: Total Length
                    - generic [ref=e356]: 52 bytes
                - listitem [ref=e357]:
                  - button "Identification 0x3a10" [ref=e358] [cursor=pointer]:
                    - generic [ref=e359]: Identification
                    - generic [ref=e360]: "0x3a10"
                - listitem [ref=e361]:
                  - button "Flags / Fragment DF, offset 0" [ref=e362] [cursor=pointer]:
                    - generic [ref=e363]: Flags / Fragment
                    - generic [ref=e364]: DF, offset 0
                - listitem [ref=e365]:
                  - button "TTL 64" [ref=e366] [cursor=pointer]:
                    - generic [ref=e367]: TTL
                    - generic [ref=e368]: "64"
                - listitem [ref=e369]:
                  - button "Protocol 6 (TCP)" [ref=e370] [cursor=pointer]:
                    - generic [ref=e371]: Protocol
                    - generic [ref=e372]: 6 (TCP)
                - listitem [ref=e373]:
                  - button "Header Checksum 0x02ea" [ref=e374] [cursor=pointer]:
                    - generic [ref=e375]: Header Checksum
                    - generic [ref=e376]: "0x02ea"
                - listitem [ref=e377]:
                  - button "Source 192.168.1.23" [ref=e378] [cursor=pointer]:
                    - generic [ref=e379]: Source
                    - generic [ref=e380]: 192.168.1.23
                - listitem [ref=e381]:
                  - button "Destination 203.0.113.10" [ref=e382] [cursor=pointer]:
                    - generic [ref=e383]: Destination
                    - generic [ref=e384]: 203.0.113.10
            - generic [ref=e385]:
              - generic [ref=e386]:
                - strong [ref=e388]: TCP
                - generic [ref=e389]: 32 B
              - list [ref=e390]:
                - listitem [ref=e391]:
                  - button "Source Port 51514" [ref=e392] [cursor=pointer]:
                    - generic [ref=e393]: Source Port
                    - generic [ref=e394]: "51514"
                - listitem [ref=e395]:
                  - button "Destination Port 7" [ref=e396] [cursor=pointer]:
                    - generic [ref=e397]: Destination Port
                    - generic [ref=e398]: "7"
                - listitem [ref=e399]:
                  - button "Sequence Number 2431870001" [ref=e400] [cursor=pointer]:
                    - generic [ref=e401]: Sequence Number
                    - generic [ref=e402]: "2431870001"
                - listitem [ref=e403]:
                  - button "Acknowledgment 0" [ref=e404] [cursor=pointer]:
                    - generic [ref=e405]: Acknowledgment
                    - generic [ref=e406]: "0"
                - listitem [ref=e407]:
                  - button "Data Offset 8 × 4 = 32 bytes" [ref=e408] [cursor=pointer]:
                    - generic [ref=e409]: Data Offset
                    - generic [ref=e410]: 8 × 4 = 32 bytes
                - listitem [ref=e411]:
                  - button "Flags SYN" [ref=e412] [cursor=pointer]:
                    - generic [ref=e413]: Flags
                    - generic [ref=e414]: SYN
                - listitem [ref=e415]:
                  - button "Window 64240" [ref=e416] [cursor=pointer]:
                    - generic [ref=e417]: Window
                    - generic [ref=e418]: "64240"
                - listitem [ref=e419]:
                  - button "Checksum 0xb7ef" [ref=e420] [cursor=pointer]:
                    - generic [ref=e421]: Checksum
                    - generic [ref=e422]: "0xb7ef"
                - listitem [ref=e423]:
                  - button "Urgent Pointer 0" [ref=e424] [cursor=pointer]:
                    - generic [ref=e425]: Urgent Pointer
                    - generic [ref=e426]: "0"
                - listitem [ref=e427]:
                  - button "Option MSS 1460 bytes" [ref=e428] [cursor=pointer]:
                    - generic [ref=e429]: Option MSS
                    - generic [ref=e430]: 1460 bytes
                - listitem [ref=e431]:
                  - button "Option SACK permitted" [ref=e432] [cursor=pointer]:
                    - generic [ref=e433]: Option SACK
                    - generic [ref=e434]: permitted
                - listitem [ref=e435]:
                  - button "Option Window Scale × 128" [ref=e436] [cursor=pointer]:
                    - generic [ref=e437]: Option Window Scale
                    - generic [ref=e438]: × 128
          - paragraph [ref=e440]: Hover or select a layer, field or byte to connect them.
          - generic [ref=e441]:
            - heading "Bytes" [level=3] [ref=e442]
            - generic [ref=e443]: Hover or select a layer, field or byte to connect them.
          - generic [ref=e444]:
            - generic [ref=e445]:
              - generic [ref=e446]: "0000"
              - generic [ref=e447]:
                - generic [ref=e448]: "45"
                - generic [ref=e449]: "00"
                - generic [ref=e450]: "00"
                - generic [ref=e451]: "34"
                - generic [ref=e452]: 3a
                - generic [ref=e453]: "10"
                - generic [ref=e454]: "40"
                - generic [ref=e455]: "00"
              - generic [ref=e456]:
                - generic [ref=e457]: E
                - generic [ref=e458]: ·
                - generic [ref=e459]: ·
                - generic [ref=e460]: "4"
                - generic [ref=e461]: ":"
                - generic [ref=e462]: ·
                - generic [ref=e463]: "@"
                - generic [ref=e464]: ·
            - generic [ref=e465]:
              - generic [ref=e466]: "0008"
              - generic [ref=e467]:
                - generic [ref=e468]: "40"
                - generic [ref=e469]: "06"
                - generic [ref=e470]: "02"
                - generic [ref=e471]: ea
                - generic [ref=e472]: c0
                - generic [ref=e473]: a8
                - generic [ref=e474]: "01"
                - generic [ref=e475]: "17"
              - generic [ref=e476]:
                - generic [ref=e477]: "@"
                - generic [ref=e478]: ·
                - generic [ref=e479]: ·
                - generic [ref=e480]: ·
                - generic [ref=e481]: ·
                - generic [ref=e482]: ·
                - generic [ref=e483]: ·
                - generic [ref=e484]: ·
            - generic [ref=e485]:
              - generic [ref=e486]: "0010"
              - generic [ref=e487]:
                - generic [ref=e488]: cb
                - generic [ref=e489]: "00"
                - generic [ref=e490]: "71"
                - generic [ref=e491]: 0a
                - generic [ref=e492]: c9
                - generic [ref=e493]: 3a
                - generic [ref=e494]: "00"
                - generic [ref=e495]: "07"
              - generic [ref=e496]:
                - generic [ref=e497]: ·
                - generic [ref=e498]: ·
                - generic [ref=e499]: q
                - generic [ref=e500]: ·
                - generic [ref=e501]: ·
                - generic [ref=e502]: ":"
                - generic [ref=e503]: ·
                - generic [ref=e504]: ·
            - generic [ref=e505]:
              - generic [ref=e506]: "0018"
              - generic [ref=e507]:
                - generic [ref=e508]: "90"
                - generic [ref=e509]: f3
                - generic [ref=e510]: "64"
                - generic [ref=e511]: "31"
                - generic [ref=e512]: "00"
                - generic [ref=e513]: "00"
                - generic [ref=e514]: "00"
                - generic [ref=e515]: "00"
              - generic [ref=e516]:
                - generic [ref=e517]: ·
                - generic [ref=e518]: ·
                - generic [ref=e519]: d
                - generic [ref=e520]: "1"
                - generic [ref=e521]: ·
                - generic [ref=e522]: ·
                - generic [ref=e523]: ·
                - generic [ref=e524]: ·
            - generic [ref=e525]:
              - generic [ref=e526]: "0020"
              - generic [ref=e527]:
                - generic [ref=e528]: "80"
                - generic [ref=e529]: "02"
                - generic [ref=e530]: fa
                - generic [ref=e531]: f0
                - generic [ref=e532]: b7
                - generic [ref=e533]: ef
                - generic [ref=e534]: "00"
                - generic [ref=e535]: "00"
              - generic [ref=e536]:
                - generic [ref=e537]: ·
                - generic [ref=e538]: ·
                - generic [ref=e539]: ·
                - generic [ref=e540]: ·
                - generic [ref=e541]: ·
                - generic [ref=e542]: ·
                - generic [ref=e543]: ·
                - generic [ref=e544]: ·
            - generic [ref=e545]:
              - generic [ref=e546]: "0028"
              - generic [ref=e547]:
                - generic [ref=e548]: "02"
                - generic [ref=e549]: "04"
                - generic [ref=e550]: "05"
                - generic [ref=e551]: b4
                - generic [ref=e552]: "01"
                - generic [ref=e553]: "01"
                - generic [ref=e554]: "04"
                - generic [ref=e555]: "02"
              - generic [ref=e556]:
                - generic [ref=e557]: ·
                - generic [ref=e558]: ·
                - generic [ref=e559]: ·
                - generic [ref=e560]: ·
                - generic [ref=e561]: ·
                - generic [ref=e562]: ·
                - generic [ref=e563]: ·
                - generic [ref=e564]: ·
            - generic [ref=e565]:
              - generic [ref=e566]: "0030"
              - generic [ref=e567]:
                - generic [ref=e568]: "01"
                - generic [ref=e569]: "03"
                - generic [ref=e570]: "03"
                - generic [ref=e571]: "07"
              - generic [ref=e572]:
                - generic [ref=e573]: ·
                - generic [ref=e574]: ·
                - generic [ref=e575]: ·
                - generic [ref=e576]: ·
          - paragraph [ref=e577]: The packet as it travels on the first link it takes. Documentation addresses, values rebuilt byte by byte.
  - iframe [ref=e578]:
    - generic [ref=f1e2]:
      - link "Aller au contenu" [ref=f1e3] [cursor=pointer]:
        - /url: "#stage"
      - generic [ref=f1e4]:
        - main [ref=f1e5]:
          - generic [ref=f1e6]:
            - generic [ref=f1e7]:
              - group "Vue" [ref=f1e8]:
                - button "Réseau" [pressed] [ref=f1e9] [cursor=pointer]
                - button "Séquence" [ref=f1e10] [cursor=pointer]
                - button "Les deux" [ref=f1e11] [cursor=pointer]
              - generic [ref=f1e12]: Ouvrir une connexion TCP
            - img "Ordinateur, Box Internet, Internet, Serveur web" [ref=f1e15]:
              - generic [ref=f1e27]:
                - generic [ref=f1e77]:
                  - generic [ref=f1e79]: Ordinateur
                  - generic [ref=f1e80]: 192.168.1.23
                - generic:
                  - generic:
                    - generic:
                      - generic: Box Internet
                      - generic: 192.168.1.1
                - generic: Internet
                - generic:
                  - generic:
                    - generic:
                      - generic: Serveur web
                      - generic: 203.0.113.10
              - generic [ref=f1e83]:
                - generic [ref=f1e87]: TCP
                - generic [ref=f1e88]: SYN
                - generic [ref=f1e89]: 52344 → 80
          - generic [ref=f1e93]:
            - generic [ref=f1e94]:
              - button "Recommencer" [ref=f1e95] [cursor=pointer]
              - button "Étape précédente" [ref=f1e98] [cursor=pointer]
              - button "Lecture" [ref=f1e101] [cursor=pointer]
              - button "Étape suivante" [ref=f1e105] [cursor=pointer]
            - generic [ref=f1e108]:
              - generic [ref=f1e109]:
                - 'button "Étape 1 : Ouvrir une connexion TCP" [ref=f1e110] [cursor=pointer]'
                - 'button "Étape 2 : Le serveur accepte" [ref=f1e111] [cursor=pointer]'
                - 'button "Étape 3 : Connexion prête" [ref=f1e112] [cursor=pointer]'
                - 'button "Étape 4 : La requête GET" [ref=f1e113] [cursor=pointer]'
                - 'button "Étape 5 : La réponse 200 OK" [ref=f1e114] [cursor=pointer]'
                - 'button "Étape 6 : Réception confirmée" [ref=f1e115] [cursor=pointer]'
              - slider "Chronologie" [ref=f1e116] [cursor=pointer]
            - generic [ref=f1e117]: Étape 1 sur 6
            - group "Vitesse" [ref=f1e118]:
              - button "0.5×" [ref=f1e119] [cursor=pointer]
              - button "1×" [pressed] [ref=f1e120] [cursor=pointer]
              - button "2×" [ref=f1e121] [cursor=pointer]
          - generic [ref=f1e122]:
            - heading "Journal des paquets" [level=3] [ref=f1e124]
            - table [ref=f1e126]:
              - rowgroup [ref=f1e127]:
                - row [ref=f1e128] [cursor=pointer]:
                  - columnheader "No." [ref=f1e129]
                  - columnheader "Temps (s)" [ref=f1e130]
                  - columnheader "Source" [ref=f1e131]
                  - columnheader "Destination" [ref=f1e132]
                  - columnheader "Protocole" [ref=f1e133]
                  - columnheader "Info" [ref=f1e134]
                  - columnheader "Taille" [ref=f1e135]
              - rowgroup
        - complementary [ref=f1e136]:
          - generic [ref=f1e137]:
            - generic [ref=f1e138]:
              - generic [ref=f1e139]: Étape 1
              - generic [ref=f1e140]:
                - text: Ordinateur →
                - generic [ref=f1e141]: à
                - text: Serveur web
            - heading "Ouvrir une connexion TCP" [level=2] [ref=f1e142]
            - paragraph [ref=f1e143]: Le navigateur connaît déjà l’adresse du serveur grâce au DNS. Il ouvre une connexion TCP vers le port 80, celui de HTTP.
          - generic [ref=f1e144]:
            - generic [ref=f1e145]:
              - heading "Inspecteur de paquet" [level=3] [ref=f1e146]
              - generic [ref=f1e147]: 52 octets
            - generic [ref=f1e148]:
              - heading "Rayons X du paquet" [level=3] [ref=f1e149]
              - generic [ref=f1e150]: Sélectionnez une couche pour repérer ses octets.
            - group "Rayons X du paquet" [ref=f1e151]:
              - button "IPv4 — 20 octets" [ref=f1e152] [cursor=pointer]:
                - generic [ref=f1e153]: IPv4
                - generic [ref=f1e154]: 20 B
              - button "TCP — 32 octets" [ref=f1e155] [cursor=pointer]:
                - generic [ref=f1e156]: TCP
                - generic [ref=f1e157]: 32 B
            - generic "Couches" [ref=f1e158]:
              - generic [ref=f1e159]:
                - generic [ref=f1e160]:
                  - strong [ref=f1e162]: IPv4
                  - generic [ref=f1e163]: 20 B
                - list [ref=f1e164]:
                  - listitem [ref=f1e165]:
                    - button "Version 4" [ref=f1e166] [cursor=pointer]:
                      - generic [ref=f1e167]: Version
                      - generic [ref=f1e168]: "4"
                  - listitem [ref=f1e169]:
                    - button "IHL 5 × 4 = 20 octets" [ref=f1e170] [cursor=pointer]:
                      - generic [ref=f1e171]: IHL
                      - generic [ref=f1e172]: 5 × 4 = 20 octets
                  - listitem [ref=f1e173]:
                    - button "DSCP / ECN 0" [ref=f1e174] [cursor=pointer]:
                      - generic [ref=f1e175]: DSCP / ECN
                      - generic [ref=f1e176]: "0"
                  - listitem [ref=f1e177]:
                    - button "Total Length 52 octets" [ref=f1e178] [cursor=pointer]:
                      - generic [ref=f1e179]: Total Length
                      - generic [ref=f1e180]: 52 octets
                  - listitem [ref=f1e181]:
                    - button "Identification 0x3a10" [ref=f1e182] [cursor=pointer]:
                      - generic [ref=f1e183]: Identification
                      - generic [ref=f1e184]: "0x3a10"
                  - listitem [ref=f1e185]:
                    - button "Flags / Fragment DF, offset 0" [ref=f1e186] [cursor=pointer]:
                      - generic [ref=f1e187]: Flags / Fragment
                      - generic [ref=f1e188]: DF, offset 0
                  - listitem [ref=f1e189]:
                    - button "TTL 64" [ref=f1e190] [cursor=pointer]:
                      - generic [ref=f1e191]: TTL
                      - generic [ref=f1e192]: "64"
                  - listitem [ref=f1e193]:
                    - button "Protocol 6 (TCP)" [ref=f1e194] [cursor=pointer]:
                      - generic [ref=f1e195]: Protocol
                      - generic [ref=f1e196]: 6 (TCP)
                  - listitem [ref=f1e197]:
                    - button "Header Checksum 0x02ea" [ref=f1e198] [cursor=pointer]:
                      - generic [ref=f1e199]: Header Checksum
                      - generic [ref=f1e200]: "0x02ea"
                  - listitem [ref=f1e201]:
                    - button "Source 192.168.1.23" [ref=f1e202] [cursor=pointer]:
                      - generic [ref=f1e203]: Source
                      - generic [ref=f1e204]: 192.168.1.23
                  - listitem [ref=f1e205]:
                    - button "Destination 203.0.113.10" [ref=f1e206] [cursor=pointer]:
                      - generic [ref=f1e207]: Destination
                      - generic [ref=f1e208]: 203.0.113.10
              - generic [ref=f1e209]:
                - generic [ref=f1e210]:
                  - strong [ref=f1e212]: TCP
                  - generic [ref=f1e213]: 32 B
                - list [ref=f1e214]:
                  - listitem [ref=f1e215]:
                    - button "Source Port 52344" [ref=f1e216] [cursor=pointer]:
                      - generic [ref=f1e217]: Source Port
                      - generic [ref=f1e218]: "52344"
                  - listitem [ref=f1e219]:
                    - button "Destination Port 80" [ref=f1e220] [cursor=pointer]:
                      - generic [ref=f1e221]: Destination Port
                      - generic [ref=f1e222]: "80"
                  - listitem [ref=f1e223]:
                    - button "Sequence Number 1904552310" [ref=f1e224] [cursor=pointer]:
                      - generic [ref=f1e225]: Sequence Number
                      - generic [ref=f1e226]: "1904552310"
                  - listitem [ref=f1e227]:
                    - button "Acknowledgment 0" [ref=f1e228] [cursor=pointer]:
                      - generic [ref=f1e229]: Acknowledgment
                      - generic [ref=f1e230]: "0"
                  - listitem [ref=f1e231]:
                    - button "Data Offset 8 × 4 = 32 octets" [ref=f1e232] [cursor=pointer]:
                      - generic [ref=f1e233]: Data Offset
                      - generic [ref=f1e234]: 8 × 4 = 32 octets
                  - listitem [ref=f1e235]:
                    - button "Flags SYN" [ref=f1e236] [cursor=pointer]:
                      - generic [ref=f1e237]: Flags
                      - generic [ref=f1e238]: SYN
                  - listitem [ref=f1e239]:
                    - button "Window 64240" [ref=f1e240] [cursor=pointer]:
                      - generic [ref=f1e241]: Window
                      - generic [ref=f1e242]: "64240"
                  - listitem [ref=f1e243]:
                    - button "Checksum 0x0e92" [ref=f1e244] [cursor=pointer]:
                      - generic [ref=f1e245]: Checksum
                      - generic [ref=f1e246]: "0x0e92"
                  - listitem [ref=f1e247]:
                    - button "Urgent Pointer 0" [ref=f1e248] [cursor=pointer]:
                      - generic [ref=f1e249]: Urgent Pointer
                      - generic [ref=f1e250]: "0"
                  - listitem [ref=f1e251]:
                    - button "Option MSS 1460 octets" [ref=f1e252] [cursor=pointer]:
                      - generic [ref=f1e253]: Option MSS
                      - generic [ref=f1e254]: 1460 octets
                  - listitem [ref=f1e255]:
                    - button "Option SACK permis" [ref=f1e256] [cursor=pointer]:
                      - generic [ref=f1e257]: Option SACK
                      - generic [ref=f1e258]: permis
                  - listitem [ref=f1e259]:
                    - button "Option Window Scale × 128" [ref=f1e260] [cursor=pointer]:
                      - generic [ref=f1e261]: Option Window Scale
                      - generic [ref=f1e262]: × 128
            - paragraph [ref=f1e264]: Survolez ou sélectionnez une couche, un champ ou un octet.
            - generic [ref=f1e265]:
              - heading "Octets" [level=3] [ref=f1e266]
              - generic [ref=f1e267]: Survolez ou sélectionnez une couche, un champ ou un octet.
            - generic [ref=f1e268]:
              - generic [ref=f1e269]:
                - generic [ref=f1e270]: "0000"
                - generic [ref=f1e271]:
                  - generic [ref=f1e272]: "45"
                  - generic [ref=f1e273]: "00"
                  - generic [ref=f1e274]: "00"
                  - generic [ref=f1e275]: "34"
                  - generic [ref=f1e276]: 3a
                  - generic [ref=f1e277]: "10"
                  - generic [ref=f1e278]: "40"
                  - generic [ref=f1e279]: "00"
                - generic [ref=f1e280]:
                  - generic [ref=f1e281]: E
                  - generic [ref=f1e282]: ·
                  - generic [ref=f1e283]: ·
                  - generic [ref=f1e284]: "4"
                  - generic [ref=f1e285]: ":"
                  - generic [ref=f1e286]: ·
                  - generic [ref=f1e287]: "@"
                  - generic [ref=f1e288]: ·
              - generic [ref=f1e289]:
                - generic [ref=f1e290]: "0008"
                - generic [ref=f1e291]:
                  - generic [ref=f1e292]: "40"
                  - generic [ref=f1e293]: "06"
                  - generic [ref=f1e294]: "02"
                  - generic [ref=f1e295]: ea
                  - generic [ref=f1e296]: c0
                  - generic [ref=f1e297]: a8
                  - generic [ref=f1e298]: "01"
                  - generic [ref=f1e299]: "17"
                - generic [ref=f1e300]:
                  - generic [ref=f1e301]: "@"
                  - generic [ref=f1e302]: ·
                  - generic [ref=f1e303]: ·
                  - generic [ref=f1e304]: ·
                  - generic [ref=f1e305]: ·
                  - generic [ref=f1e306]: ·
                  - generic [ref=f1e307]: ·
                  - generic [ref=f1e308]: ·
              - generic [ref=f1e309]:
                - generic [ref=f1e310]: "0010"
                - generic [ref=f1e311]:
                  - generic [ref=f1e312]: cb
                  - generic [ref=f1e313]: "00"
                  - generic [ref=f1e314]: "71"
                  - generic [ref=f1e315]: 0a
                  - generic [ref=f1e316]: cc
                  - generic [ref=f1e317]: "78"
                  - generic [ref=f1e318]: "00"
                  - generic [ref=f1e319]: "50"
                - generic [ref=f1e320]:
                  - generic [ref=f1e321]: ·
                  - generic [ref=f1e322]: ·
                  - generic [ref=f1e323]: q
                  - generic [ref=f1e324]: ·
                  - generic [ref=f1e325]: ·
                  - generic [ref=f1e326]: x
                  - generic [ref=f1e327]: ·
                  - generic [ref=f1e328]: P
              - generic [ref=f1e329]:
                - generic [ref=f1e330]: "0018"
                - generic [ref=f1e331]:
                  - generic [ref=f1e332]: "71"
                  - generic [ref=f1e333]: "85"
                  - generic [ref=f1e334]: "29"
                  - generic [ref=f1e335]: "76"
                  - generic [ref=f1e336]: "00"
                  - generic [ref=f1e337]: "00"
                  - generic [ref=f1e338]: "00"
                  - generic [ref=f1e339]: "00"
                - generic [ref=f1e340]:
                  - generic [ref=f1e341]: q
                  - generic [ref=f1e342]: ·
                  - generic [ref=f1e343]: )
                  - generic [ref=f1e344]: v
                  - generic [ref=f1e345]: ·
                  - generic [ref=f1e346]: ·
                  - generic [ref=f1e347]: ·
                  - generic [ref=f1e348]: ·
              - generic [ref=f1e349]:
                - generic [ref=f1e350]: "0020"
                - generic [ref=f1e351]:
                  - generic [ref=f1e352]: "80"
                  - generic [ref=f1e353]: "02"
                  - generic [ref=f1e354]: fa
                  - generic [ref=f1e355]: f0
                  - generic [ref=f1e356]: 0e
                  - generic [ref=f1e357]: "92"
                  - generic [ref=f1e358]: "00"
                  - generic [ref=f1e359]: "00"
                - generic [ref=f1e360]:
                  - generic [ref=f1e361]: ·
                  - generic [ref=f1e362]: ·
                  - generic [ref=f1e363]: ·
                  - generic [ref=f1e364]: ·
                  - generic [ref=f1e365]: ·
                  - generic [ref=f1e366]: ·
                  - generic [ref=f1e367]: ·
                  - generic [ref=f1e368]: ·
              - generic [ref=f1e369]:
                - generic [ref=f1e370]: "0028"
                - generic [ref=f1e371]:
                  - generic [ref=f1e372]: "02"
                  - generic [ref=f1e373]: "04"
                  - generic [ref=f1e374]: "05"
                  - generic [ref=f1e375]: b4
                  - generic [ref=f1e376]: "01"
                  - generic [ref=f1e377]: "01"
                  - generic [ref=f1e378]: "04"
                  - generic [ref=f1e379]: "02"
                - generic [ref=f1e380]:
                  - generic [ref=f1e381]: ·
                  - generic [ref=f1e382]: ·
                  - generic [ref=f1e383]: ·
                  - generic [ref=f1e384]: ·
                  - generic [ref=f1e385]: ·
                  - generic [ref=f1e386]: ·
                  - generic [ref=f1e387]: ·
                  - generic [ref=f1e388]: ·
              - generic [ref=f1e389]:
                - generic [ref=f1e390]: "0030"
                - generic [ref=f1e391]:
                  - generic [ref=f1e392]: "01"
                  - generic [ref=f1e393]: "03"
                  - generic [ref=f1e394]: "03"
                  - generic [ref=f1e395]: "07"
                - generic [ref=f1e396]:
                  - generic [ref=f1e397]: ·
                  - generic [ref=f1e398]: ·
                  - generic [ref=f1e399]: ·
                  - generic [ref=f1e400]: ·
            - paragraph [ref=f1e401]: Paquet tel qu’il circule sur le premier lien emprunté. Adresses de documentation, valeurs reconstituées octet par octet.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('embedded HTTP keeps its engine and reports distinct visited steps', async ({ page }) => {
  4  |   await page.goto('/');
  5  |   await page.evaluate(() => {
  6  |     const events: unknown[] = [];
  7  |     Object.assign(window, { __embedEvents: events });
  8  |     window.addEventListener('message', event => {
  9  |       if (event.origin === location.origin && event.data?.source === 'network-observatory') events.push(event.data);
  10 |     });
  11 |     const iframe = document.createElement('iframe');
  12 |     iframe.title = 'HTTP lab';
  13 |     iframe.style.width = 'min(100%, 960px)';
  14 |     iframe.style.height = '900px';
  15 |     iframe.dataset.test = 'campus-embed';
  16 |     const url = new URL('/', location.origin);
  17 |     url.searchParams.set('embed', '1');
  18 |     url.searchParams.set('scenario', 'http');
  19 |     url.searchParams.set('theme', 'dark');
  20 |     url.searchParams.set('lang', 'fr');
  21 |     url.searchParams.set('parentOrigin', location.origin);
  22 |     iframe.src = url.href;
  23 |     document.body.appendChild(iframe);
  24 |   });
  25 |   const frame = page.frameLocator('iframe[data-test="campus-embed"]');
  26 |   await expect(frame.locator('html')).toHaveAttribute('data-embed', 'true');
  27 |   await expect(frame.locator('.top')).toBeHidden();
  28 |   await expect(frame.locator('.topology')).toBeVisible();
  29 |   await expect(frame.locator('.inspector')).toBeVisible();
  30 |   await expect.poll(() => page.evaluate(() => (window as any).__embedEvents.some((e: any) => e.type === 'ready' && e.scenarioId === 'http'))).toBe(true);
  31 |   await frame.locator('[data-action="next"]').click();
  32 |   await expect.poll(() => page.evaluate(() => (window as any).__embedEvents.find((e: any) => e.type === 'progress')?.step)).toBe(1);
  33 |   await frame.locator('.tick').last().click();
  34 |   await expect.poll(() => page.evaluate(() => (window as any).__embedEvents.filter((e: any) => e.type === 'progress').length)).toBeGreaterThan(1);
  35 |   const status = await page.evaluate(() => (window as any).__embedEvents.filter((e: any) => e.type === 'progress'));
  36 |   expect(status.every((e: any) => e.complete === false)).toBe(true);
  37 | });
  38 | 
  39 | test('regular standalone navigation still resolves hash scenarios', async ({ page }) => {
  40 |   await page.goto('/#/dns');
  41 |   await expect(page.locator('h1')).toContainText('DNS');
  42 |   await expect(page.locator('.rail')).toBeVisible();
  43 | });
  44 | 
  45 | test('Campus language changes preserve the playhead, visit count and translated inspector', async ({ page }) => {
  46 |   await page.emulateMedia({ reducedMotion: 'reduce' });
  47 |   await page.goto('/');
  48 |   await page.evaluate(() => {
  49 |     const messages: unknown[] = [];
  50 |     Object.assign(window, { __localeEmbedMessages: messages });
  51 |     addEventListener('message', event => {
  52 |       if (event.origin === location.origin && event.data?.source === 'network-observatory') messages.push(event.data);
  53 |     });
  54 |     const iframe = document.createElement('iframe');
  55 |     iframe.dataset.test = 'locale-embed';
  56 |     iframe.title = 'Campus HTTP';
  57 |     iframe.style.width = '960px';
  58 |     iframe.style.height = '900px';
  59 |     const url = new URL('/', location.origin);
  60 |     for (const [key, value] of Object.entries({ embed: '1', scenario: 'http', lang: 'fr', theme: 'dark', parentOrigin: location.origin })) {
  61 |       url.searchParams.set(key, value);
  62 |     }
  63 |     iframe.src = url.href;
  64 |     document.body.appendChild(iframe);
  65 |   });
  66 |   const frame = page.frameLocator('iframe[data-test="locale-embed"]');
  67 |   await expect(frame.locator('.counter')).toContainText('Étape 1');
> 68 |   await frame.locator('.tick').nth(3).click();
     |                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  69 |   await expect(frame.locator('.counter')).toContainText('Étape 4');
  70 |   const before = await page.evaluate(() => (window as any).__localeEmbedMessages.filter((e: any) => e.type === 'progress').length);
  71 |   expect(before).toBe(1);
  72 |   await page.evaluate(() => {
  73 |     const iframe = document.querySelector<HTMLIFrameElement>('iframe[data-test="locale-embed"]')!;
  74 |     iframe.contentWindow!.postMessage({ source: 'sentinel-campus', version: 1, type: 'lang', scenarioId: 'http', value: 'en' }, location.origin);
  75 |   });
  76 |   await expect(frame.locator('.counter')).toContainText('Step 4');
  77 |   await expect(frame.locator('.xray-caption h3')).toHaveText('Packet X-Ray');
  78 |   expect(await page.evaluate(() => (window as any).__localeEmbedMessages.filter((e: any) => e.type === 'progress').length)).toBe(before);
  79 |   await frame.locator('.tick').nth(4).click();
  80 |   await expect.poll(() => page.evaluate(() => (window as any).__localeEmbedMessages.filter((e: any) => e.type === 'progress').length)).toBe(2);
  81 | });
  82 | 
```
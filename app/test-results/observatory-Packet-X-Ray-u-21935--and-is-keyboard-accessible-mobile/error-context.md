# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: observatory.spec.ts >> Packet X-Ray uses the actual byte offsets and is keyboard-accessible
- Location: tests/e2e/observatory.spec.ts:105:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('.field-detail .field-head strong')
Expected: "IPv4"
Received: "Header Checksum"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('.field-detail .field-head strong') with timeout 5000ms
  - waiting for locator('.field-detail .field-head strong')
    14 × locator resolved to <strong>Header Checksum</strong>
       - unexpected value "Header Checksum"

```

```yaml
- strong: Header Checksum
```

# Test source

```ts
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
  114 |   await expect(page.locator('.hex b.on')).toHaveCount(size);
> 115 |   await expect(page.locator('.field-detail .field-head strong')).toHaveText(await segment.locator('span').innerText());
      |                                                                  ^ Error: expect(locator).toHaveText(expected) failed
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
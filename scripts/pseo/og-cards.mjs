// node scripts/pseo/og-cards.mjs <repo> [id…] — writes public/images/og/pseo-<id>.png with Chrome (CHROME=path to use
// another); with ids, only those cards.
// Renders the per-set share cards (1200 x 630) for the programmatic pages.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const root = process.argv[2];
const font = (f) => `data:font/woff2;base64,${readFileSync(`${root}/public/fonts/${f}`).toString('base64')}`;
const logo = `data:image/svg+xml;base64,${readFileSync(`${root}/public/images/logo/fineguide_lg.svg`).toString('base64')}`;
const cards = [
  ['integrations', 'Integrations', 'Every channel, phone system, CRM and tool Fineguide connects to, and how to set each one up.'],
  ['alternatives', 'Alternatives', 'What else to look at, what each tool does well and who it suits. Every fact sourced and dated.'],
  ['vs', 'X vs Y', 'Two tools side by side, from their own pages, then a third option.'],
  ['industries', 'Industries', 'AI receptionist, website chat, call scoring, WhatsApp and CRM for your kind of business.'],
  ['templates', 'Templates', 'Call scorecards, assistant FAQs and personas, workflows and call scripts to copy.'],
  ['guides', 'How-to guides', 'One job at a time, step by step in the Fineguide app, with its own screens.'],
  ['mcp-tools', 'MCP tools', 'Every action an AI app can run in Fineguide, with its inputs and how often it is called.'],
  ['changelog', 'What’s new', 'The changes Fineguide customers can see in the app, one sentence each.'],
  ['changes', 'What changed', 'Changes on the official pages our comparisons cite, read again every week.'],
];
const only = process.argv.slice(3);
const exe = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const [id, h, sub] of cards.filter(([id]) => !only.length || only.includes(id))) {
  await p.setContent(`<!doctype html><html><head><style>
@font-face{font-family:SG;src:url(${font('space-grotesk-latin.woff2')})}
@font-face{font-family:IN;src:url(${font('inter-latin.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fafafc;font-family:IN;color:#12132a;position:relative;overflow:hidden}
.band{position:absolute;inset:0 0 auto auto;width:520px;height:630px;background:linear-gradient(160deg,#f2effc,#e4ddfb);clip-path:polygon(28% 0,100% 0,100% 100%,0 100%)}
.ring{position:absolute;right:-120px;top:120px;width:520px;height:520px;border-radius:50%;border:56px solid rgba(124,58,237,.12)}
.wrap{position:absolute;left:84px;top:84px;right:84px;bottom:84px;display:flex;flex-direction:column}
img{height:48px;width:auto;align-self:flex-start}
.eb{margin-top:auto;font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:#7c3aed;font-weight:600}
h1{font-family:SG;font-size:104px;line-height:1;letter-spacing:-.03em;margin-top:18px;color:#30226f}
p{margin-top:26px;font-size:30px;line-height:1.35;max-width:820px;color:#666b8d}
</style></head><body><div class="band"></div><div class="ring"></div><div class="wrap"><img src="${logo}"><div class="eb">fineguide.ai</div><h1>${h}</h1><p>${sub}</p></div></body></html>`);
  await p.waitForTimeout(150);
  await p.screenshot({ path: `${root}/public/images/og/pseo-${id}.png` });
}
await b.close();

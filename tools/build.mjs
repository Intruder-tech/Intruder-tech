// Generates the bento tiles, README.md and preview.html.
// Usage: npm install && node build.mjs [output folder, default ..]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';
import { marked } from 'marked';

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] ?? path.join(here, '..'));
const ASSETS = path.join(OUT, 'assets');
fs.mkdirSync(ASSETS, { recursive: true });

/* ---------- content: edit here ---------- */

const LINKS = [
  { id: 'portfolio', icon: 'vercel', label: 'Portfolio', href: 'https://jlaj.tech' },
  { id: 'linkedin', icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jlajjain' },
  { id: 'instagram', icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/jlajjain/' },
  { id: 'discord', icon: 'discord', label: '.intruder' },
];

const ROLES = ['Full-Stack Engineer', 'Backend Engineer', 'Cloud Infrastructure Engineer', 'AI Systems Architect', 'Network Analyst'];

const ABOUT = [
  "I'm Jlaj Jain, better known online as Intruder.",
  'A Full-Stack Engineer, Cloud Infrastructure Architect, Backend Developer, CCIO (Cyber Crime Intervention Officer) and AI Automation Engineer focused on building scalable systems that power modern platforms.',
  "Over the years I've worked across cloud infrastructure, backend engineering, automation, networking, AI integrations and secure deployments.",
  'My current focus revolves around building developer-first infrastructure and cloud-native platforms.',
];

// Grouped the way the work is: what it runs on, what runs on it, how it is defended, and AI.
const EXPERTISE_TREE = [
  ['infrastructure', ['Cloud Architecture', 'Infrastructure Automation', 'Distributed Systems']],
  ['software', ['Backend Engineering', 'System Design', 'SaaS Engineering', 'Developer Platforms']],
  ['security', ['Security Engineering', 'Network Analysis']],
  ['ai', ['AI Infrastructure & Automation']],
];
const EXPERTISE = EXPERTISE_TREE.flatMap(([, leaves]) => leaves);
// The About tile shows the paragraphs above as fields.
const ABOUT_FIELDS = [
  ['roles', 'Full-Stack Engineer, Cloud Infrastructure Architect, Backend Developer, AI Automation Engineer'],
  ['also', 'CCIO, Cyber Crime Intervention Officer'],
  ['builds', 'Scalable systems that power modern platforms'],
  ['worked on', 'Cloud infrastructure, backend engineering, automation, networking, AI integrations and secure deployments'],
  ['focus', 'Developer-first infrastructure and cloud-native platforms'],
];

const PROJECTS = {
  PebbleSpace: 'A modern self-hosted Git platform focused on collaboration, automation, organizations, scalable infrastructure and developer experience.',
  Lumo: 'A distributed version control system built from scratch with modern workflows, custom CLI tooling and optimized repository storage. Formerly PebbleNest.',
  Auralis: 'Cloud-native distributed audio infrastructure built with modern backend architecture, control planes, node orchestration and scalable networking.',
  'Quantum Host': 'Cloud hosting infrastructure, based in India.',
  Rackyard: 'A new host for VPS, VDS, Minecraft servers and Discord bots, running on KVM in India, Germany and the USA. Every plan says what it runs on.',
  'AI Infrastructure': 'Building AI-powered systems.',
  Minecraft: 'Developing plugins for Minecraft servers, in Java on the Paper API.',
};
const HOSTING = ['VPS', 'Dedicated Servers', 'Shared Hosting', 'Domains', 'Infrastructure Automation', 'Billing Integrations', 'Control Panels'];
// Rackyard, from rackyard.cloud.
const RACKYARD_URL = 'https://rackyard.cloud/';
const RACKYARD_PRODUCTS = ['VPS', 'VDS', 'Minecraft', 'Discord bots', 'Lavalink'];
const RACKYARD_REGIONS = [['Delhi, India', 'Intel Xeon Gold 6138'], ['Mumbai, India', 'AMD EPYC 7B13'], ['Miami, USA', 'Intel Xeon Gold 6248R, Platinum 8268'], ['Germany', 'AMD EPYC 7702P'], ['Singapore', 'Coming soon']];
const RACKYARD_FACTS = [['Virtualisation', 'KVM'], ['Availability target', '99.9% monthly']];
const RACKYARD_TEXT = 'VPS, VDS, Minecraft servers, Discord bot hosting and Lavalink hosting, in Delhi, Mumbai, Miami and Germany. Dedicated servers are on the roadmap.';

// Matrix Host, from matrixhost.in.
const MATRIX_URL = 'https://matrixhost.in/';
const MATRIX_DESC = 'An India-focused host for developers, communities and businesses: VPS, VDS, Minecraft and game servers, and Discord bots, with DDoS protection on every plan.';
const MATRIX_LOCATIONS = [['Mumbai', 'VDS, Minecraft'], ['Noida', 'VPS, VDS, RDP'], ['Frankfurt', 'VPS'], ['Singapore', 'VPS'], ['Dubai', 'Minecraft'], ['USA', 'VPS']];
const MATRIX_FACTS = [['Network', '1 Gbps unmetered'], ['Setup', 'Under 60 seconds']];

// doki Client, from dokiclient.com.
const DOKI_URL = 'https://dokiclient.com/';
const DOKI = 'The lightweight Minecraft launcher, built in Rust with Tauri 2. Modrinth is built in, and doki Core adds an in-game client with 84 mods. Runs on Windows and Linux.';
const DOKI_LOADERS = ['Vanilla', 'Fabric', 'Forge', 'NeoForge', 'Quilt'];
const DOKI_TAGLINE = 'The lightweight Minecraft launcher, built in Rust';
const DOKI_SHORT = 'Built with Tauri 2. All of Modrinth lives inside the launcher, and doki Core brings 84 mods into the game. Runs on Windows and Linux.';
const DOKI_THEMES = [['Plasma', '#B8A1FF'], ['Soul Torch', '#47D3DD'], ['Jade', '#46D98D'], ['Volt', '#C3F04A'], ['Ember', '#F07A34'], ['Ruby', '#FF4D6D']];
const AI_SYSTEMS = ['Automation Systems', 'Monitoring Dashboards', 'Developer Assistants', 'Workflow Engines', 'AI Integrations', 'Cloud Automation'];

const STACK = {
  Languages: { icons: [['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['python', 'Python'], ['openjdk', 'Java'], ['cplusplus', 'C++'], ['html5', 'HTML'], ['css3', 'CSS'], ['gnubash', 'Bash']], items: [] },
  Frontend: { icons: [['react', 'React'], ['nextdotjs', 'Next.js'], ['vite', 'Vite'], ['tailwindcss', 'Tailwind']], items: ['shadcn/ui', 'Headless UI', 'Radix UI', 'React Bits', 'Framer Motion'] },
  'Backend and APIs': { icons: [['nodedotjs', 'Node.js'], ['express', 'Express'], ['fastapi', 'FastAPI'], ['django', 'Django']], items: ['REST APIs', 'Paper API', 'API Gateway', 'OAuth', 'JWT Authentication', 'Session Authentication', 'RBAC', 'Webhooks', 'gRPC', 'WebSockets', 'Event Driven Architecture', 'Background Workers', 'Queues', 'SMTP Systems', 'Redis Caching', 'Rate Limiting', 'File Storage APIs'] },
  'AI and automation': { icons: [], items: ['OpenAI APIs', 'AI Agents', 'Claude', 'GitHub Copilot', 'Automation Pipelines', 'AI Workflows', 'Prompt Engineering', 'LLM Integrations', 'Workflow Automation'] },
  'Databases and storage': { icons: [['postgresql', 'PostgreSQL'], ['mysql', 'MySQL'], ['mongodb', 'MongoDB'], ['firebase', 'Firebase']], items: ['Redis', 'SQLite', 'Object Storage', 'Blob Storage', 'Database Replication', 'Database Backups', 'ORM Design', 'Query Optimization'] },
  'Cloud and DevOps': { icons: [['docker', 'Docker'], ['linux', 'Linux'], ['microsoftazure', 'Azure'], ['googlecloud', 'Google Cloud'], ['git', 'Git'], ['github', 'GitHub']], items: ['Ubuntu', 'Debian', 'AlmaLinux', 'Rocky Linux', 'Nginx', 'Caddy', 'Cloudflare', 'systemd', 'Reverse Proxies', 'SSL Management', 'DNS', 'CDN', 'VPS Management', 'Dedicated Servers', 'Virtualization', 'CI/CD', 'GitHub Actions', 'Containerized Deployments'] },
  'Networking and cyber analysis': { icons: [['linux', 'Linux'], ['raspberrypi', 'Raspberry Pi'], ['python', 'Python'], ['gnubash', 'Bash']], items: ['TCP/IP', 'UDP', 'DNS', 'HTTP/HTTPS', 'SSH', 'VPN', 'Reverse Proxies', 'Firewalls', 'Packet Analysis', 'Wireshark', 'Nmap', 'OSINT', 'Threat Analysis', 'Log Analysis', 'Network Monitoring', 'Port Analysis', 'Infrastructure Diagnostics', 'Incident Response', 'Cloud Networking'] },
  'Security engineering': { icons: [['linux', 'Linux'], ['gnubash', 'Bash']], items: ['Security Headers', 'CSP', 'Authentication', 'Authorization', 'Session Security', 'Secrets Management', 'Audit Logging', 'Rate Limiting', 'Abuse Detection', 'Network Hardening', 'Infrastructure Security', 'API Security', 'Secure Deployments', 'Secure Cookies', 'Reverse Proxy Security'] },
};

const GOALS_TITLE = 'Goals for 2027';
const GOALS = ['Ship PebbleSpace', 'Ship Rackyard Information Technologies', 'Contribute as an open source developer', 'Build a production-grade distributed system', 'Build Android, iOS, Rust and Electron applications', 'Expand cloud and engineering infrastructure to build autonomous AI systems', 'Build n8n automations, and more'];
const INTERESTS = ['Distributed Systems', 'Cloud Native Infrastructure', 'Backend Architecture', 'High Performance APIs', 'AI Powered SaaS', 'Infrastructure Automation', 'Cyber Defense', 'Network Monitoring', 'Developer Experience', 'DevOps Engineering', 'Secure Platforms', 'Modern Authentication Systems', 'Control Plane Engineering'];
const MOTTO = [['Consistency', 'Mastery'], ['Execution', 'Results']];
const SIGNATURE = 'Building platforms that developers love and infrastructure that businesses trust.';
const CREDIT = 'Crafted with controlled chaos by Intruder';

/* ---------- tokens ---------- */

// Obsidian black, ash, gray, white and a pink-to-purple orchid, plus a deep plum.
const C = { obsidian: '#14101A', gray: '#8E8996', white: '#FFFFFF', pink: '#F7B8D6', orchid: '#DDA4E6', violet: '#B98AF0', rose: '#FF7AC6' };

// Paint servers. svgDoc() writes out the ones a file uses.
const stops = (s) => s.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}"${a < 1 ? ` stop-opacity="${a}"` : ''}/>`).join('');
const DEFS = new Map();
const linear = (id, s, x2 = 1, y2 = 1) => DEFS.set(id, `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`);
const radial = (id, cx, cy, r, s) => DEFS.set(id, `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(s)}</radialGradient>`);
linear('bg-obsidian', [[0, '#1E1A25'], [0.55, '#0F0D13'], [1, '#08070B']]);
linear('bg-ash', [[0, '#5B5764'], [1, '#33303A']]);
linear('bg-orchid', [[0, C.pink], [0.5, C.orchid], [1, C.violet]]);
linear('bg-pearl', [[0, '#E9E5EE'], [1, '#CFCAD6']]);
linear('bg-plum', [[0, '#4D2262'], [1, '#1D0F27']]);
radial('glow-orchid', 0.95, 0, 0.85, [[0, '#B26BE0', 0.34], [0.5, '#B26BE0', 0.08], [1, '#B26BE0', 0]]);
radial('glow-white', 0.1, 0.05, 0.9, [[0, '#FFFFFF', 0.22], [1, '#FFFFFF', 0]]);
radial('glow-rose', 0.95, 1, 0.8, [[0, C.rose, 0.3], [1, C.rose, 0]]);
radial('orb', 0.38, 0.35, 0.7, [[0, '#FFF1F8'], [0.45, C.rose], [1, '#8F55EE']]);
radial('halo', 0.5, 0.5, 0.5, [[0, C.rose, 0.5], [0.55, C.violet, 0.16], [1, C.violet, 0]]);
linear('bar', [[0, C.pink], [1, C.violet]], 0, 1);
linear('bg-rackyard', [[0, '#1E1E1E'], [1, '#0E0E0E']]);
radial('glow-rackyard', 0.15, 0, 0.9, [[0, '#FFFFFF', 0.06], [1, '#FFFFFF', 0]]);
linear('bg-doki', [[0, '#6A4FE0'], [1, '#3F2AA8']]);
radial('glow-doki', 0.92, 0.05, 0.75, [[0, '#B8A1FF', 0.55], [1, '#B8A1FF', 0]]);
linear('bg-pebble', [[0, '#DDD6CB'], [1, '#B5AC9F']]);
linear('bg-lumo', [[0, '#1A1520'], [1, '#09070C']]);
radial('glow-lumo', 0.88, 0.5, 0.55, [[0, '#FFC857', 0.16], [1, '#FFC857', 0]]);
linear('bg-auralis', [[0, '#1A1A1A'], [1, '#0B0B0B']]);
linear('bg-voxel', [[0, '#163A27'], [1, '#08180F']]);
linear('bg-signal', [[0, '#FFA866'], [1, '#E8562E']]);
linear('bg-quantum', [[0, '#11292C'], [1, '#061314']]);
radial('glow-quantum', 0.95, 0, 0.8, [[0, '#5EEAD4', 0.16], [1, '#5EEAD4', 0]]);
linear('bg-badge', [[0, '#221D11'], [1, '#0E0C07']]);
radial('glow-badge', 0.9, 0.5, 0.6, [[0, '#E2C275', 0.14], [1, '#E2C275', 0]]);
linear('bg-matrix', [[0, '#131415'], [1, '#050505']]);
radial('glow-matrix', 0.92, 0, 0.8, [[0, '#A9BEFF', 0.1], [1, '#A9BEFF', 0]]);
linear('bg-sage', [[0, '#CDD6C9'], [1, '#AEBBA8']]);
for (const [id, a, b] of [['editor', '#25242D', '#17161C'], ['canvas', '#E3DCEA', '#CBC2D8'], ['forge', '#2E1D15', '#170E0A'], ['ledger', '#2C2611', '#16130A'], ['dawn', '#F2C4B0', '#D6A2BF'], ['fiber', '#1E2152', '#0E1031'], ['alert', '#3C0F19', '#1D070C']]) linear(`bg-st-${id}`, [[0, a], [1, b]]);
linear('bg-graphite', [[0, '#1D1C22'], [1, '#121116']]);

const THEMES = {
  obsidian: { bg: 'url(#bg-obsidian)', glow: 'url(#glow-orchid)', edge: 0.08, title: '#F3F0F6', text: '#B6B0C0', strong: '#F3F0F6' },
  ash: { bg: 'url(#bg-ash)', edge: 0.1, title: '#F3F0F6', text: '#E2DEE8', strong: '#F3F0F6' },
  orchid: { bg: 'url(#bg-orchid)', glow: 'url(#glow-white)', edge: 0.4, title: C.obsidian, text: '#2E1E3A', strong: C.obsidian },
  pearl: { bg: 'url(#bg-pearl)', edge: 0.1, edgeInk: true, title: C.obsidian, text: '#45404E', strong: C.obsidian },
  rackyard: { bg: 'url(#bg-rackyard)', glow: 'url(#glow-rackyard)', edge: 0.1, title: '#F4F4F2', text: '#A8A8A6', strong: '#F4F4F2' },
  doki: { bg: 'url(#bg-doki)', glow: 'url(#glow-doki)', edge: 0.22, title: '#FFFFFF', text: '#EDE8FF', strong: '#FFFFFF' },
  pebble: { bg: 'url(#bg-pebble)', glow: 'url(#glow-white)', edge: 0.12, edgeInk: true, title: '#22211E', text: '#3A3833', strong: '#22211E' },
  lumo: { bg: 'url(#bg-lumo)', glow: 'url(#glow-lumo)', edge: 0.08, title: '#FFF4DD', text: '#C9BFAE', strong: '#FFF4DD' },
  auralis: { bg: 'url(#bg-auralis)', edge: 0.08, title: '#F5F5F5', text: '#B5B5B5', strong: '#F5F5F5' },
  voxel: { bg: 'url(#bg-voxel)', edge: 0.1, title: '#E7FBEA', text: '#B5D3BC', strong: '#E7FBEA' },
  signal: { bg: 'url(#bg-signal)', edge: 0.3, title: '#1C0F08', text: '#3A1D0F', strong: '#1C0F08', base: '#F27D45' },
  quantum: { bg: 'url(#bg-quantum)', glow: 'url(#glow-quantum)', edge: 0.1, title: '#E8FFFB', text: '#A6C7C2', strong: '#E8FFFB' },
  badge: { bg: 'url(#bg-badge)', glow: 'url(#glow-badge)', edge: 0.12, title: '#E2C275', text: '#D4C8A6', strong: '#E2C275' },
  matrix: { bg: 'url(#bg-matrix)', glow: 'url(#glow-matrix)', edge: 0.1, title: '#EDEBE6', text: '#A09E99', strong: '#EDEBE6' },
  sage: { bg: 'url(#bg-sage)', edge: 0.12, edgeInk: true, title: '#1B2118', text: '#2E382A', strong: '#1B2118' },
  'st-editor': { bg: 'url(#bg-st-editor)', edge: 0.08, title: '#F2F0F5', text: '#B8B3C3', strong: '#F2F0F5', base: '#1E1D24' },
  'st-canvas': { bg: 'url(#bg-st-canvas)', edge: 0.12, edgeInk: true, title: '#1E1A26', text: '#4A4357', strong: '#1E1A26', base: '#D7CFE1' },
  'st-forge': { bg: 'url(#bg-st-forge)', edge: 0.08, title: '#FBEDE4', text: '#D7B9A6', strong: '#FBEDE4', base: '#22150F' },
  'st-ledger': { bg: 'url(#bg-st-ledger)', edge: 0.08, title: '#FBF3DA', text: '#D6C9A0', strong: '#FBF3DA', base: '#211C0E' },
  'st-dawn': { bg: 'url(#bg-st-dawn)', edge: 0.12, edgeInk: true, title: '#2A1420', text: '#4E2E3C', strong: '#2A1420', base: '#E4B3B8' },
  'st-fiber': { bg: 'url(#bg-st-fiber)', edge: 0.1, title: '#EEF0FF', text: '#B6BCEB', strong: '#EEF0FF', base: '#161941' },
  'st-alert': { bg: 'url(#bg-st-alert)', edge: 0.1, title: '#FFEDF0', text: '#E6B3BD', strong: '#FFEDF0', base: '#2C0B12' },
  graphite: { bg: 'url(#bg-graphite)', edge: 0.08, title: '#F3F0F6', text: '#B6B0C0', strong: '#E8E4EE' },
  plum: { bg: 'url(#bg-plum)', glow: 'url(#glow-rose)', edge: 0.09, title: '#F3F0F6', text: '#DECBE8', strong: '#F3F0F6' },
};
/** A hairline just inside a tile's edge, so dark tiles read as cut glass. */
const edge = (t, x, y, w, h, r) => `<rect x="${n(x + 0.5)}" y="${n(y + 0.5)}" width="${n(w - 1)}" height="${n(h - 1)}" rx="${n(r - 0.5)}" fill="none" stroke="${t.edgeInk ? C.obsidian : '#FFFFFF'}" stroke-opacity="${t.edge}"/>`;
const GAP = 12, PAD = 24, R = 22, DESKTOP = 880, PHONE = 380;

/* ---------- type ---------- */

const font = (f, w) => fontkit.openSync(require.resolve(`@fontsource/${f}/files/${f}-latin-${w}-normal.woff`));
const F = {
  display: font('unbounded', 600), body: font('onest', 400), medium: font('onest', 500), bold: font('onest', 600), mono: font('jetbrains-mono', 400), monoBold: font('jetbrains-mono', 700),
  // PebbleSpace's face.
  pbDisplay: font('bricolage-grotesque', 800), pbSans: font('bricolage-grotesque', 400),
  // Rackyard's faces: Outfit, with Michroma standing in for its Dune Rise wordmark.
  rkDisplay: font('michroma', 400), rkSans: font('outfit', 400), rkMedium: font('outfit', 500), rkBold: font('outfit', 600),
  // doki's faces: Geist and Geist Pixel, with Fredoka standing in for PP Pangram Sans Rounded.
  // One face per project, chosen for what it is.
  auDisplay: font('syne', 700), mcDisplay: font('pixelify-sans', 600), aiDisplay: font('sora', 700), aiMedium: font('sora', 500),
  qhDisplay: font('space-grotesk', 700), qhMedium: font('space-grotesk', 500), sign: font('caveat', 600),
  mxBold: font('archivo', 800), mxMedium: font('archivo', 500), mxSans: font('archivo', 400), dkBold: font('fredoka', 700),
  dkDisplay: font('fredoka', 600), dkMedium: font('fredoka', 500), dkPixel: font('geist-pixel', 400), dkSans: font('geist-sans', 400),
};
const sum = (a) => a.reduce((x, y) => x + y, 0);
const n = (v) => String(+v.toFixed(2));

const measure = (s, f, size) => F[f].layout(s).advanceWidth * size / F[f].unitsPerEm;

// Each glyph outline is stored once per file and reused. svgDoc() writes out the ones a file needs.
let glyphs = new Map();
const CMD = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' };
function glyphId(f, size, g, k) {
  const key = `${f}${size}-${g.id}`;
  if (!glyphs.has(key)) {
    let d = '';
    for (const { command, args } of g.path.commands) d += CMD[command] + args.map((v, i) => n(i % 2 ? -v * k : v * k)).join(' ');
    glyphs.set(key, { id: `g${glyphs.size.toString(36)}`, d });
  }
  return glyphs.get(key).id;
}

function text(s, x, y, { f = 'body', size = 15, fill, anchor = 'start' }) {
  const fnt = F[f], k = size / fnt.unitsPerEm, run = fnt.layout(s);
  let cx = anchor === 'middle' ? x - run.advanceWidth * k / 2 : x, out = '';
  run.glyphs.forEach((g, i) => {
    if (g.id === 0) throw new Error(`Font has no glyph for a character in "${s}"`);
    const p = run.positions[i];
    if (g.path.commands.length) out += `<use href="#${glyphId(f, size, g, k)}" x="${n(cx + p.xOffset * k)}" y="${n(y - p.yOffset * k)}"/>`;
    cx += p.xAdvance * k;
  });
  return `<g fill="${fill}">${out}</g>`;
}

function wrap(s, f, size, width) {
  const lines = [''];
  for (const word of s.split(' ')) {
    const last = lines.at(-1), next = last ? `${last} ${word}` : word;
    if (last && measure(next, f, size) > width) lines.push(word); else lines[lines.length - 1] = next;
  }
  return lines;
}

/** Draws wrapped text with its first baseline at y; returns the svg and the last baseline. */
function para(s, x, y, width, o) {
  const lh = o.lh ?? o.size * 1.5, lines = wrap(s, o.f ?? 'body', o.size, width);
  return { svg: lines.map((l, i) => text(l, x, y + i * lh, o)).join(''), y: y + (lines.length - 1) * lh };
}

const iconPath = (slug) => fs.readFileSync(path.join(here, 'node_modules/simple-icons/icons', `${slug}.svg`), 'utf8').match(/ d="([^"]+)"/)[1];
const icon = (slug, x, y, size, fill) => `<path fill="${fill}" transform="translate(${n(x)} ${n(y)}) scale(${n(size / 24)})" d="${iconPath(slug)}"/>`;

/** Column-first list. Columns are equal when they fit, otherwise sized to content, otherwise fewer. */
function list(items, x, y, width, cols, o) {
  const { size = 15, lh = 25, fill, f = 'body', icons = false, gutter = 14, at } = o;
  const rows = Math.ceil(items.length / cols), off = icons ? 26 : 0;
  const label = (it) => (icons ? it[1] : it);
  const widths = Array.from({ length: cols }, (_, c) => Math.max(0, ...items.slice(c * rows, (c + 1) * rows).map((it) => measure(label(it), f, size) + off)));
  const spare = (width - sum(widths)) / Math.max(1, cols - 1);
  if (cols === 1 ? widths[0] > width : spare < gutter) {
    if (cols === 1) throw new Error(`List starting "${label(items[0])}" is wider than ${n(width)}px`);
    return list(items, x, y, width, cols - 1, o);
  }
  const equal = widths.every((w, c) => w + (c < cols - 1 ? gutter : 0) <= width / cols);
  const follows = at?.length === cols && widths.every((w, c) => at[c] + w <= (at[c + 1] ?? x + width));
  const starts = follows ? at : widths.map((_, c) => x + (equal ? c * width / cols : sum(widths.slice(0, c)) + c * Math.min(spare, 48)));
  let svg = '';
  items.forEach((it, i) => {
    const cx = starts[Math.floor(i / rows)], cy = y + (i % rows) * lh;
    if (icons) svg += icon(it[0], cx, cy - 14, 17, o.iconFill ? o.iconFill(it[0]) : fill);
    svg += text(label(it), cx + off, cy, { f, size, fill });
  });
  return { svg, starts, y: y + (rows - 1) * lh };
}

/* ---------- brand marks: tools/brand, taken from each project's site ---------- */

const brand = (file) => path.join(here, 'brand', file);
const RACKYARD_MARK = fs.readFileSync(brand('rackyard-mark.svg'), 'utf8').match(/ d="([^"]+)"/)[1];
const DOKI_MARK = `data:image/png;base64,${fs.readFileSync(brand('doki-mark.png')).toString('base64')}`;
/** Watermarks sit under a tile's content, faint, and run off its edge. */
const rackyardMark = (x, y, size, opacity) => `<path fill="#FFFFFF" fill-opacity="${opacity}" fill-rule="evenodd" transform="translate(${n(x)} ${n(y)}) scale(${n(size / 978)})" d="${RACKYARD_MARK}"/>`;
const dokiMark = (x, y, width, opacity, rot) => { const h = width * 128 / 183; return `<image href="${DOKI_MARK}" x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(h)}" opacity="${opacity}" transform="rotate(${rot} ${n(x + width / 2)} ${n(y + h / 2)})"/>`; };

/* ---------- tiles: (width, phone) => { theme, height, draw(height) } ---------- */

const title = (s, t, w) => para(s, PAD, PAD + 17, w - PAD * 2, { f: 'bold', size: 19, lh: 25, fill: t.title });

/* Each stack tile has its own look and motif. Logos use their brand colour where it reads against the tile. */
const SI = Object.fromEntries(Object.values(require('simple-icons')).filter((i) => i && i.slug).map((i) => [i.slug, `#${i.hex}`]));
const lum = (hex) => {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const STACK_LOOK = {
  Languages: { theme: 'st-editor', motif: 'code', accent: '#C9A3F0', mono: true },
  Frontend: { theme: 'st-canvas', motif: 'dots', accent: '#1E1A26' },
  'Backend and APIs': { theme: 'st-forge', motif: 'arrows', accent: '#E3925A' },
  'AI and automation': { theme: 'signal', motif: 'graph', accent: '#1C0F08' },
  'Databases and storage': { theme: 'st-ledger', motif: 'cylinder', accent: '#E9C46A' },
  'Cloud and DevOps': { theme: 'st-dawn', motif: 'cloud', accent: '#2A1420' },
  'Networking and cyber analysis': { theme: 'st-fiber', motif: 'fiber', accent: '#8EA2FF' },
  'Security engineering': { theme: 'st-alert', motif: 'shield', accent: '#FF5C7A' },
};

/** Motifs are drawn in a 70 by 56 box. */
const motif = (kind, c) => {
  const st = `fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  switch (kind) {
    case 'code': return text('{ }', 0, 44, { f: 'mono', size: 40, fill: c });
    case 'arrows': return `<g ${st}><path d="M0 14H66m-8 -7l8 7l-8 7"/><path d="M70 42H4m8 -7l-8 7l8 7"/></g>`;
    case 'graph': return `<g ${st}><path d="M8 28L38 8M8 28L38 48M38 8L64 28M38 48L64 28"/></g><g fill="${c}"><circle cx="8" cy="28" r="7"/><circle cx="38" cy="8" r="7"/><circle cx="38" cy="48" r="7"/><circle cx="64" cy="28" r="7"/></g>`;
    case 'cylinder': return `<g ${st}><ellipse cx="35" cy="9" rx="28" ry="8"/><path d="M7 9V47a28 8 0 0 0 56 0V9"/><path d="M7 28a28 8 0 0 0 56 0"/></g>`;
    case 'cloud': return `<path d="M18 50a15 15 0 0 1 1 -29.8a21 21 0 0 1 39 5a12 12 0 0 1 0 24.8z" ${st}/>`;
    case 'fiber': return `<g ${st}>${[0, 1, 2].map((i) => `<path d="M0 ${12 + i * 16}c12 -10 23 10 35 0s23 10 35 0"/>`).join('')}</g>`;
    case 'shield': return shield(35, 0, 46, st);
    default: return '';
  }
};

const stackTile = (name, cols, phoneCols = 2) => (w, phone) => {
  const look = STACK_LOOK[name], theme = look.theme, t = THEMES[theme], s = STACK[name], h = title(name, t, w), inner = w - PAD * 2;
  const columns = phone ? phoneCols : cols, itemF = look.mono ? 'mono' : 'body', iconF = look.mono ? 'mono' : 'medium', size = look.mono ? 14 : 15;
  const brand = (slug) => (SI[slug] && contrast(SI[slug], t.base) >= 4 ? SI[slug] : t.strong);
  // Icons line up with the columns of the list below them.
  const at = s.items.length ? list(s.items, PAD, 0, inner, columns, { f: itemF, size }).starts : undefined;
  let y = h.y, svg = h.svg;
  if (s.icons.length) {
    const l = list(s.icons, PAD, y + 36, inner, phone ? 2 : cols, { at, f: iconF, size, fill: t.strong, iconFill: brand, icons: true, lh: 29 });
    svg += l.svg; y = l.y;
  }
  if (s.items.length) {
    const l = list(s.items, PAD, y + 34, inner, columns, { f: itemF, size, fill: t.text });
    svg += l.svg; y = l.y;
  }
  const room = w - PAD - 52 > PAD + measure(name, 'bold', 19) + 16;
  return { theme, height: y + PAD + 2, draw: (hh) => {
    let bg = '';
    if (look.motif === 'dots') {
      let d = '';
      for (let yy = 12; yy < hh; yy += 16) for (let xx = 12; xx < w; xx += 16) d += `<circle cx="${xx}" cy="${yy}" r="1"/>`;
      bg = `<g fill="${look.accent}" fill-opacity=".16">${d}</g>`;
    } else if (room) bg = `<g opacity=".3" transform="translate(${n(w - PAD - 50)} ${PAD - 2}) scale(.72)">${motif(look.motif, look.accent)}</g>`;
    return bg + svg;
  } };
};

/** Interests as chips that flow onto as many lines as they need. */
const chipsTile = (name, items) => (w) => {
  const t = THEMES.sage, h0 = title(name, t, w);
  let x = PAD, y = h0.y + 22, svg = h0.svg;
  for (const s of items) {
    const cw = measure(s, 'medium', 13.5) + 24;
    if (x + cw > w - PAD) { x = PAD; y += 35; }
    svg += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="27" rx="13.5" fill="#FFFFFF" fill-opacity=".24" stroke="${t.title}" stroke-opacity=".2"/>` + text(s, x + 12, y + 18.5, { f: 'medium', size: 13.5, fill: t.strong });
    x += cw + 8;
  }
  return { theme: 'sage', height: y + 27 + PAD, draw: () => svg };
};

/* The hero speaks to the people who read this page: industry, founders, freelancers, developers, open source and public service. */
const HERO_LINE = 'I build and run the infrastructure behind real products: hosting companies, developer platforms and secure cloud systems.';
const PROOF = [['Matrix Host', 'Chief Operating Officer'], ['Rackyard', 'Shipping in 2027'], ['doki Client', 'Core contributor']];
const AUDIENCE = [
  ['For industry and enterprise', 'Infrastructure a business can run on: hosting, cloud architecture, monitoring and secure deployments.', 'build', '#FFC857'],
  ['For founders and freelancers', 'Products taken from idea to production: backend, APIs, billing integrations and automation.', 'rise', '#F7B8D6'],
  ['For developers and open source', 'Developer platforms and tools: PebbleSpace and Lumo, and core contributions to doki Client.', 'branch', '#4FD1A1'],
  ['For public service', 'Cyber crime intervention, network analysis and incident response, in service of the public.', 'shield', '#E2C275'],
];

/** A shield, from its top centre: s wide, 1.2 s tall. */
const shield = (x, y, s, attrs) => `<path d="M${n(x)} ${n(y)}l${n(s * 0.5)} ${n(s * 0.18)}v${n(s * 0.42)}c0 ${n(s * 0.3)} ${n(-s * 0.22)} ${n(s * 0.48)} ${n(-s * 0.5)} ${n(s * 0.6)}c${n(-s * 0.28)} ${n(-s * 0.12)} ${n(-s * 0.5)} ${n(-s * 0.3)} ${n(-s * 0.5)} ${n(-s * 0.6)}v${n(-s * 0.42)}z" ${attrs}/>`;

/** A regular field of dots pushed out of place by one intruder, then who I am and what I do. */
const heroTile = (w, phone) => {
  const t = THEMES.obsidian, size = phone ? 44 : 62, name = 'Jlaj Jain', nameW = measure(name, 'display', size);
  const ls = phone ? 16 : 17.5, lh = phone ? 23 : 25, line = wrap(HERO_LINE, 'body', ls, w - PAD * 2);
  const height = (phone ? 150 : 170) + size + 74 + (line.length - 1) * lh + PAD;
  return { theme: 'obsidian', height, draw: (h) => {
    const last = h - PAD - 4, first = last - (line.length - 1) * lh, alias = first - 36, nameY = alias - 40;
    const step = 22, ix = Math.round(w * (phone ? 0.72 : 0.74)), iy = phone ? 70 : 92, fieldH = nameY - size - 18;
    const cols = Math.floor((w - PAD * 2) / step), x0 = (w - cols * step) / 2;
    let dots = '', moved = '';
    for (let y = PAD + 4; y < fieldH; y += step) for (let c = 0; c <= cols; c++) {
      const x = x0 + c * step, dx = x - ix, dy = y - iy, dist = Math.hypot(dx, dy) || 1;
      const push = 34 * Math.exp(-((dist / 52) ** 2));
      if (push < 0.6) { dots += `<circle cx="${n(x)}" cy="${n(y)}" r="2"/>`; continue; }
      const px = dx / dist * push, py = dy / dist * push;
      moved += `<circle class="d" cx="${n(x + px)}" cy="${n(y + py)}" r="2.4" style="--x:${n(-px)}px;--y:${n(-py)}px"/>`;
    }
    return `<style>@media (prefers-reduced-motion:no-preference){.d{animation:d .9s 1.1s cubic-bezier(.2,.9,.3,1) backwards}.i{animation:i 1.7s .2s cubic-bezier(.2,.7,.2,1) backwards}}@keyframes d{from{transform:translate(var(--x),var(--y))}}@keyframes i{from{transform:translateX(${w - ix + 30}px)}}</style>`
      + `<linearGradient id="name" gradientUnits="userSpaceOnUse" x1="${PAD}" y1="0" x2="${n(PAD + nameW)}" y2="0">${stops([[0, '#F3F0F6'], [0.55, '#F2D6EA'], [1, C.orchid]])}</linearGradient>`
      + `<g fill="#3A3542">${dots}</g><g fill="${C.orchid}">${moved}</g>`
      + `<g class="i"><circle cx="${ix}" cy="${iy}" r="40" fill="url(#halo)"/><circle cx="${ix}" cy="${iy}" r="12" fill="url(#orb)"/></g>`
      + text(name, PAD - 2, nameY, { f: 'display', size, fill: 'url(#name)' })
      + text('Known online as Intruder', PAD, alias, { size: phone ? 17 : 19, fill: t.text })
      + line.map((l, i) => text(l, PAD, first + i * lh, { size: ls, fill: '#E6E1EC' })).join('');
  } };
};

/** Where the work happens now. */
const proofTile = (w) => {
  const t = THEMES.orchid;
  let y = PAD + 16, svg = '';
  PROOF.forEach(([org, role], i) => {
    if (i) svg += hline(PAD, w - PAD, y - 23, C.obsidian, 0.14);
    svg += text(org, PAD, y, { f: 'bold', size: 17, fill: t.title }) + text(role, PAD, y + 21, { size: 14.5, fill: t.text });
    y += 58;
  });
  const height = y - 58 + 21 + PAD;
  return { theme: 'orchid', height, draw: (h) => `<g transform="translate(0 ${n((h - height) / 2)})">${svg}</g>` };
};

/** CCIO, as a badge. */
const BADGE = { gold: '#E2C275', text: '#D4C8A6' };
const ccioTile = (w) => {
  const sub = para('Cyber Crime Intervention Officer', PAD, PAD + 62, w - PAD * 2 - 66, { size: 14.5, lh: 21, fill: BADGE.text });
  const height = sub.y + PAD + 2;
  return { theme: 'badge', height, draw: (h) => `<g transform="translate(0 ${n((h - height) / 2)})">${text('CCIO', PAD, PAD + 34, { f: 'display', size: 32, fill: BADGE.gold })}${sub.svg}</g>`
    + shield(w - PAD - 26, h / 2 - 31, 52, `fill="none" stroke="${BADGE.gold}" stroke-width="2.5" stroke-linejoin="round"`)
    + shield(w - PAD - 26, h / 2 - 22, 37, `fill="${BADGE.gold}" fill-opacity=".2"`) };
};

/** Small line glyphs, 24 px square, for the audience tiles. */
const glyph = (kind, x, y, c) => {
  const st = `fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === 'build') return `<path d="M${x} ${y + 24}V${y + 11}l7 -5v5l7 -5v5l4 -3V${y}h6v${24}z" ${st}/>`;
  if (kind === 'rise') return `<path d="M${x} ${y + 21}L${x + 8} ${y + 13}L${x + 14} ${y + 17}L${x + 24} ${y + 5}M${x + 17} ${y + 5}H${x + 24}V${y + 12}" ${st}/>`;
  if (kind === 'branch') return `<g ${st}><circle cx="${x + 5}" cy="${y + 4}" r="3"/><circle cx="${x + 5}" cy="${y + 21}" r="3"/><circle cx="${x + 19}" cy="${y + 8}" r="3"/><path d="M${x + 5} ${y + 7}V${y + 18}M${x + 19} ${y + 11}c0 6 -14 3 -14 7"/></g>`;
  return shield(x + 11, y, 20, st);
};

const audienceTile = (i) => (w) => {
  const [head, body, kind, accent] = AUDIENCE[i], t = THEMES.graphite;
  const hd = para(head, PAD, PAD + 54, w - PAD * 2, { f: 'bold', size: 16, lh: 21, fill: t.title });
  const p = para(body, PAD, hd.y + 25, w - PAD * 2, { size: 14, lh: 21, fill: t.text });
  return { theme: 'graphite', height: p.y + PAD + 2, draw: () => glyph(kind, PAD, PAD, accent) + hd.svg + p.svg };
};

/* About reads like an engineer's datasheet on drafting paper. */
const draftGrid = (w, h) => {
  let d = '';
  for (let x = 24; x < w; x += 24) d += `M${x} 0V${n(h)}`;
  for (let y = 24; y < h; y += 24) d += `M0 ${y}H${n(w)}`;
  return `<path d="${d}" stroke="#FFFFFF" stroke-opacity=".03"/>`;
};

const aboutTile = (w, phone) => {
  const t = THEMES.graphite, iw = w - PAD * 2, vx = PAD + (phone ? 84 : 100);
  const head = para(ABOUT[0], PAD, PAD + 20, iw, { f: 'bold', size: phone ? 19 : 21, lh: 27, fill: t.title });
  // Rows share any height the tile is given beyond its content.
  const lay = (extra) => {
    let svg = head.svg, y = head.y + 22;
    for (const [k, v] of ABOUT_FIELDS) {
      svg += hline(PAD, w - PAD, y, '#FFFFFF', 0.09);
      const p = para(v, vx, y + 27 + extra / 2, w - PAD - vx, { size: 15, lh: 22.5, fill: t.strong });
      // Field names are bold and underlined so they stand out from the values.
      const ky = y + 27 + extra / 2;
      svg += text(k, PAD, ky, { f: 'monoBold', size: 13.5, fill: C.orchid }) + `<rect x="${PAD}" y="${n(ky + 5)}" width="${n(measure(k, 'monoBold', 13.5))}" height="1.6" fill="${C.orchid}"/>` + p.svg;
      y = p.y + 15 + extra / 2;
    }
    return { svg: svg + hline(PAD, w - PAD, y, '#FFFFFF', 0.09), y };
  };
  const height = lay(0).y + PAD;
  return { theme: 'graphite', height, draw: (h) => draftGrid(w, h) + lay((h - height) / ABOUT_FIELDS.length).svg };
};

/** Expertise as a tree of areas, the way a network architect groups a topology. */
const expertiseTile = (w) => {
  const t = THEMES.graphite, h0 = title('Areas of expertise', t, w), sx = PAD + 4.5;
  let y = h0.y + 38, svg = h0.svg, lines = '';
  EXPERTISE_TREE.forEach(([g, leaves]) => {
    svg += `<rect x="${PAD}" y="${n(y - 9.5)}" width="9" height="9" rx="2" fill="${C.orchid}"/>` + text(`${g}/`, PAD + 18, y, { f: 'mono', size: 13, fill: t.title });
    const top = y + 4;
    leaves.forEach((l) => {
      y += 24;
      lines += `M${sx} ${n(y - 5)}H${PAD + 15}`;
      svg += text(l, PAD + 22, y, { size: 14.5, fill: t.text });
    });
    lines += `M${sx} ${n(top)}V${n(y - 5)}`;
    y += 32;
  });
  y -= 32;
  return { theme: 'graphite', height: y + PAD + 4, draw: (h) => draftGrid(w, h) + `<path d="${lines}" fill="none" stroke="${C.gray}" stroke-opacity=".7" stroke-width="1.2"/>` + svg };
};


const pebble = (x, y, rx, ry, rot, fill) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${n(x)} ${n(y)})" fill="${fill}"/>`;

/* PebbleSpace has its own look: a riverbed. Warm stone, polished pebbles in moss, slate and sand, and Bricolage Grotesque. */
const PB = { ink: '#22211E', text: '#3A3833', line: '#2B2A26', label: '#57534B' };
const stone = (id, light, dark) => radial(id, 0.36, 0.3, 0.75, [[0, light], [1, dark]]);
stone('stone-slate', '#8C98A3', '#4B5560'); stone('stone-moss', '#A3BC98', '#5E7A58'); stone('stone-sand', '#F6F1E8', '#C9BDAA'); stone('stone-char', '#5A5A60', '#1F1F22');

const pebbleHead = (w, y) => {
  const p = para(PROJECTS.PebbleSpace, PAD, y + 30, w, { f: 'pbSans', size: 15.5, lh: 23, fill: PB.text });
  return { svg: text('PebbleSpace', PAD - 1, y, { f: 'pbDisplay', size: 34, fill: PB.ink }) + p.svg, y: p.y };
};

/** PebbleSpace: a commit graph whose commits are pebbles, with a feature branch merged back into main. */
const pebbleSpaceTile = (w) => {
  const textH = pebbleHead(w - PAD * 2, 0).y;
  return { theme: 'pebble', height: 196 + textH + PAD, draw: (h) => {
    const top = h - PAD - 4 - textH, mid = (top - 30) / 2 + 26, up = mid - 46, s = w / 434, X = (v) => n(v * s);
    const stones = [[44, mid, 14, 11, -12, 'char'], [96, mid, 18, 14, 10, 'slate'], [168, up, 16, 12, -8, 'moss'], [252, up, 20, 15, 12, 'sand'], [206, mid, 13, 10, 8, 'char'], [326, mid, 24, 18, -10, 'slate'], [396, mid, 13, 10, 14, 'char']];
    return `<g fill="none" stroke="${PB.line}" stroke-width="3" stroke-linecap="round"><path d="M0 ${n(mid)}H${w}"/><path d="M${X(96)} ${n(mid)}C${X(130)} ${n(mid)} ${X(124)} ${n(up)} ${X(164)} ${n(up)}H${X(258)}C${X(298)} ${n(up)} ${X(292)} ${n(mid)} ${X(326)} ${n(mid)}"/></g>`
      + stones.map(([x, y, rx, ry, rot]) => pebble(x * s + 1.5, y + 4, rx, ry, rot, '#000000" fill-opacity=".14')).join('')
      + stones.map(([x, y, rx, ry, rot, k]) => pebble(x * s, y, rx, ry, rot, `url(#stone-${k})`)).join('')
      + text('main', PAD, mid + 32, { f: 'mono', size: 12.5, fill: PB.label })
      + text('feature', 186 * s, up - 26, { f: 'mono', size: 12.5, fill: PB.label })
      + pebbleHead(w - PAD * 2, top).svg;
  } };
};


/* Lumo has its own look: lumo means light. A night-dark tile, warm amber light, and a monospaced name for a tool used from the command line. */
const LM = { title: '#FFF4DD', text: '#C9BFAE', dim: '#8C8273', amber: '#FFC857', ember: '#F08A24' };
radial('lumo-core', 0.38, 0.35, 0.7, [[0, '#FFF8E6'], [0.5, LM.amber], [1, LM.ember]]);
radial('lumo-halo', 0.5, 0.5, 0.5, [[0, LM.amber, 0.45], [0.5, LM.ember, 0.12], [1, LM.ember, 0]]);
const LUMO_DESC = PROJECTS.Lumo.replace(/ Formerly PebbleNest\.$/, '');

/** Lumo: a lit repository, with its peers on two orbits. */
const lumoTile = (w) => {
  const ty = PAD + 24, nameW = measure('Lumo', 'monoBold', 27);
  const svg = `<style>@media (prefers-reduced-motion:no-preference){.cur{animation:cur 1.1s steps(1) infinite}}@keyframes cur{50%{opacity:0}}</style>`
    + text('Lumo', PAD - 1, ty, { f: 'monoBold', size: 27, fill: LM.title }) + `<rect class="cur" x="${n(PAD + nameW + 5)}" y="${ty - 20}" width="13" height="24" fill="${LM.amber}"/>`
    + text('formerly PebbleNest', PAD, ty + 24, { f: 'mono', size: 12.5, fill: LM.dim });
  const p = para(LUMO_DESC, PAD, ty + 54, w - PAD * 2 - 112, { size: 15, lh: 22.5, fill: LM.text });
  return { theme: 'lumo', height: p.y + PAD + 2, draw: (h) => {
    const cx = w - PAD - 46, cy = h / 2, at = (r, a) => [n(cx + r * Math.cos(a * Math.PI / 180)), n(cy + r * Math.sin(a * Math.PI / 180))];
    const peers = [[26, -40, 3.5, LM.title], [26, 150, 3, LM.amber], [42, 30, 4.5, LM.amber], [42, 205, 3.5, LM.title], [42, 285, 3, LM.ember]];
    return svg + p.svg + `<circle cx="${n(cx)}" cy="${n(cy)}" r="56" fill="url(#lumo-halo)"/>`
      + [26, 42].map((r) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="none" stroke="${LM.amber}" stroke-opacity=".28" stroke-dasharray="2 5" stroke-linecap="round"/>`).join('')
      + `<circle cx="${n(cx)}" cy="${n(cy)}" r="11" fill="url(#lumo-core)"/>`
      + peers.map(([r, a, pr, fill]) => { const [x, y] = at(r, a); return `<circle cx="${x}" cy="${y}" r="${pr}" fill="${fill}"/>`; }).join('');
  } };
};

/* Auralis has its own look: a studio level meter on matte black, in Syne. */
const meter = (x0, y0) => {
  const levels = [3, 6, 9, 10, 7, 8, 5, 2];
  let s = '';
  levels.forEach((L, i) => {
    for (let j = 0; j < 10; j++) {
      const lit = j < L, c = j < 6 ? '#4ADE80' : j < 8 ? '#FACC15' : '#F87171';
      s += `<rect x="${n(x0 + i * 10.5)}" y="${n(y0 + (9 - j) * 6.6)}" width="8" height="5" rx="1.5" fill="${lit ? c : '#FFFFFF'}"${lit ? '' : ' fill-opacity=".07"'}/>`;
    }
  });
  return s;
};
const auralisTile = (w) => {
  const p = para(PROJECTS.Auralis, PAD, PAD + 52, w - PAD * 2 - 104, { size: 15, lh: 22.5, fill: '#B5B5B5' });
  const svg = text('Auralis', PAD - 1, PAD + 22, { f: 'auDisplay', size: 26, fill: '#F5F5F5' }) + p.svg;
  return { theme: 'auralis', height: p.y + PAD + 2, draw: (h) => svg + meter(w - PAD - 84, h / 2 - 33) };
};

/* Quantum Host has its own look: deep teal, Space Grotesk, and status lights that are two colours at once, like a qubit. */
const QH = { title: '#E8FFFB', text: '#A6C7C2', unit: '#0A1B1D', unitText: '#DDF5F1', cyan: '#5EEAD4' };
linear('qubit', [[0, QH.cyan], [0.5, QH.cyan], [0.5, '#A78BFA'], [1, '#A78BFA']]);
const rackTile = (w, phone) => {
  const rw = phone ? w - PAD * 2 : 252, unit = 27, big = { f: 'qhDisplay', size: 38, fill: QH.title };
  let p;
  if (phone) {
    const d = para(PROJECTS['Quantum Host'], PAD, PAD + 52, rw, { f: 'qhMedium', size: 15, lh: 22.5, fill: QH.text });
    p = { svg: text('Quantum Host', PAD - 1, PAD + 24, { f: 'qhDisplay', size: 28, fill: QH.title }) + d.svg, y: d.y };
  } else {
    p = { svg: text('Quantum', PAD - 1, PAD + 30, big) + text('Host', PAD - 1, PAD + 72, big)
      + para(PROJECTS['Quantum Host'], PAD, PAD + 108, w - PAD * 3 - rw, { f: 'qhMedium', size: 15, lh: 22.5, fill: QH.text }).svg };
  }
  const rackH = HOSTING.length * (unit + 4) - 4, ry = phone ? p.y + 22 : PAD, rx = w - PAD - rw;
  return { theme: 'quantum', height: ry + rackH + PAD, draw: (h) => {
    const u = Math.min(34, (h - ry - PAD + 4) / HOSTING.length - 4), top = ry + (h - ry - PAD - (HOSTING.length * (u + 4) - 4)) / 2;
    return p.svg + HOSTING.map((s, i) => {
      const y = top + i * (u + 4);
      return `<rect x="${rx}" y="${n(y)}" width="${rw}" height="${n(u)}" rx="6" fill="${QH.unit}" stroke="${QH.cyan}" stroke-opacity=".14"/>` + text(s, rx + 12, y + u / 2 + 5, { f: 'qhMedium', size: 14.5, fill: QH.unitText })
        + `<circle cx="${rx + rw - 15}" cy="${n(y + u / 2)}" r="4.5" fill="url(#qubit)"/>`;
    }).join('');
  } };
};

/* Rackyard has its own look, taken from rackyard.cloud: grayscale, hairlines, Outfit and JetBrains Mono, and specs over adjectives. */
const RY = { fg: '#F4F4F2', fg2: '#A8A8A6', fg3: '#868684', line: '#353535', hair: '#2A2A2A' };
const hline = (x1, x2, y, stroke, op = 1) => `<path d="M${n(x1)} ${n(y)}H${n(x2)}" stroke="${stroke}" stroke-opacity="${op}"/>`;
const rackyardTile = (w, phone) => {
  const leftW = phone ? w - PAD * 2 : 330, markS = phone ? 28 : 32, markH = markS * 940 / 978;
  const wmS = phone ? 19 : 22, wmX = PAD + markS + 12, wmY = PAD + markH / 2 + 8;
  // Linked titles are bold, underlined and in the brand's strongest colour.
  let svg = rackyardMark(PAD, PAD, markS, 1) + `<g stroke="#FFFFFF" stroke-width=".8" stroke-linejoin="round">${text('RACKYARD', wmX, wmY, { f: 'rkDisplay', size: wmS, fill: '#FFFFFF' })}</g>`
    + `<rect x="${n(wmX)}" y="${n(wmY + 7)}" width="${n(measure('RACKYARD', 'rkDisplay', wmS))}" height="2.5" fill="#FFFFFF"/>`;
  const sub = PAD + markH + 26;
  svg += text('Information Technologies', PAD, sub, { f: 'rkMedium', size: 15, fill: RY.fg2 });
  const head = para('The cloud is physical.', PAD, sub + 46, leftW, { f: 'rkBold', size: phone ? 26 : 30, lh: 34, fill: RY.fg });
  const p = para(PROJECTS.Rackyard, PAD, head.y + 32, leftW, { f: 'rkSans', size: 15.5, lh: 23.5, fill: RY.fg2 });
  svg += head.svg + p.svg;
  let tx = PAD, ty = p.y + 24;
  for (const s of RACKYARD_PRODUCTS) {
    const tw = measure(s, 'mono', 12.5) + 20;
    if (tx + tw > PAD + leftW) { tx = PAD; ty += 34; }
    svg += `<rect x="${n(tx)}" y="${n(ty)}" width="${n(tw)}" height="26" rx="4" fill="#FFFFFF" fill-opacity=".03" stroke="${RY.line}"/>` + text(s, tx + 10, ty + 17.5, { f: 'mono', size: 12.5, fill: RY.fg });
    tx += tw + 8;
  }
  const leftEnd = ty + 26;

  // The spec sheet: where each plan runs and on what.
  const x0 = phone ? PAD : PAD + leftW + 48, tw = w - PAD - x0, c2 = x0 + (phone ? 122 : 146);
  let ry = phone ? leftEnd + 40 : PAD + 10;
  let tab = text('Region', x0, ry, { f: 'mono', size: 11.5, fill: RY.fg3 }) + text('Processor', c2, ry, { f: 'mono', size: 11.5, fill: RY.fg3 });
  ry += 12; tab += hline(x0, x0 + tw, ry, RY.line);
  for (const [region, cpu] of RACKYARD_REGIONS) {
    const soon = cpu === 'Coming soon';
    const c = para(cpu, c2, ry + 24, x0 + tw - c2, { f: 'mono', size: phone ? 12 : 13, lh: 18, fill: soon ? RY.fg3 : RY.fg2 });
    tab += `<rect x="${x0}" y="${n(ry + 15.5)}" width="7" height="7" ${soon ? `fill="none" stroke="${RY.fg3}"` : `fill="${RY.fg}"`}/>`
      + text(region, x0 + 16, ry + 24, { f: 'rkMedium', size: phone ? 13.5 : 14.5, fill: soon ? RY.fg3 : RY.fg }) + c.svg;
    ry = c.y + 13; tab += hline(x0, x0 + tw, ry, RY.hair);
  }
  ry += 26;
  RACKYARD_FACTS.forEach(([k, v], i) => {
    const fx = x0 + i * tw / RACKYARD_FACTS.length;
    tab += text(k, fx, ry, { f: 'mono', size: 11.5, fill: RY.fg3 }) + text(v, fx, ry + 21, { f: 'rkMedium', size: 15, fill: RY.fg });
  });
  const height = Math.max(leftEnd, ry + 21) + PAD + 2;
  return { theme: 'rackyard', height, draw: (h) => rackyardMark(w - (phone ? 190 : 250), h - (phone ? 170 : 210), phone ? 230 : 290, 0.045)
    + (phone ? '' : `<path d="M${PAD + leftW + 24} ${PAD}V${n(h - PAD)}" stroke="${RY.line}"/>`) + svg + tab };
};

/* Minecraft has its own look: emerald voxels and Pixelify Sans. */
const blockArt = (cx, cy, colors = ['#7BE3A6', '#3FAE72', '#24734A'], ink = '#04140A') => {
  const s = 32, k = 0.866, P = (x, y) => [cx + x * s, cy + y * s];
  const faces = [
    [[0, -1], [k, -0.5], [0, 0], [-k, -0.5], colors[0]],
    [[-k, -0.5], [0, 0], [0, 1], [-k, 0.5], colors[1]],
    [[0, 0], [k, -0.5], [k, 0.5], [0, 1], colors[2]],
  ];
  const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  return faces.map(([a, b, c, d, fill]) => {
    const [A, B, Cc, D] = [a, b, c, d].map(([x, y]) => P(x, y));
    let grid = '';
    for (const f of [1 / 3, 2 / 3]) {
      const l1 = [lerp(A, B, f), lerp(D, Cc, f)], l2 = [lerp(A, D, f), lerp(B, Cc, f)];
      for (const [u, v] of [l1, l2]) grid += `M${n(u[0])} ${n(u[1])}L${n(v[0])} ${n(v[1])}`;
    }
    return `<path d="M${[A, B, Cc, D].map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z" fill="${fill}"/><path d="${grid}" stroke="${ink}" stroke-opacity=".25" stroke-width="1.2"/>`;
  }).join('') + [[-46, -30, 6], [40, -38, 5], [46, 24, 4], [-40, 30, 4]].map(([dx, dy, u]) => `<rect x="${n(cx + dx)}" y="${n(cy + dy)}" width="${u}" height="${u}" fill="${colors[0]}" fill-opacity=".55"/>`).join('');
};
const minecraftTile = (w) => {
  const p = para(PROJECTS.Minecraft, PAD, PAD + 52, w - PAD * 2 - 104, { size: 15, lh: 22.5, fill: '#B5D3BC' });
  const svg = text('Minecraft', PAD - 1, PAD + 22, { f: 'mcDisplay', size: 26, fill: '#E7FBEA' }) + p.svg;
  return { theme: 'voxel', height: Math.max(p.y + PAD + 2, 124), draw: (h) => svg + blockArt(w - PAD - 40, h / 2) };
};

/* doki Client has its own look, taken from dokiclient.com: Plasma purple, its six themes, a rounded display face and Geist Pixel. */
const DK = { onPlasma: '#0B0620', plate: '#201F2B', card: '#2D2C3D', line: '#403E56', text: '#F3F3F7', text2: '#C1BFD4', bright: '#B8A1FF', volt: '#C3F04A', soft: '#EDE8FF' };

/** The launcher window, in doki's deck colours: the loaders as instances, and the button that starts the game. */
const launcherArt = (x, y, ww) => {
  const bar = 32, row = 28, H = bar + 10 + DOKI_LOADERS.length * row + 10 + 36 + 14;
  let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(ww)}" height="${H}" rx="16" fill="${DK.plate}" stroke="${DK.line}"/>`
    + [DOKI_THEMES[5][1], DOKI_THEMES[3][1], DOKI_THEMES[2][1]].map((c, i) => `<circle cx="${n(x + 18 + i * 13)}" cy="${n(y + bar / 2)}" r="4.5" fill="${c}"/>`).join('')
    + text('doki', x + ww / 2, y + bar / 2 + 4.5, { f: 'dkPixel', size: 13, fill: DK.text2, anchor: 'middle' })
    + hline(x, x + ww, y + bar, DK.line);
  DOKI_LOADERS.forEach((l, i) => {
    const ry = y + bar + 10 + i * row;
    if (i === 1) s += `<rect x="${n(x + 8)}" y="${n(ry)}" width="${n(ww - 16)}" height="${row - 3}" rx="9" fill="${DK.card}"/>`;
    s += `<rect x="${n(x + 18)}" y="${n(ry + 4.5)}" width="16" height="16" rx="3" fill="${DOKI_THEMES[i][1]}"/>` + text(l, x + 44, ry + 17.5, { f: 'dkSans', size: 14, fill: DK.text });
  });
  const py = y + H - 14 - 36;
  return { height: H, svg: s + `<rect x="${n(x + 14)}" y="${n(py)}" width="${n(ww - 28)}" height="36" rx="18" fill="${DK.bright}"/>` + text('Play', x + ww / 2, py + 24, { f: 'dkDisplay', size: 17, fill: DK.onPlasma, anchor: 'middle' }) };
};

/** A four-point pixel sparkle. */
const sparkle = (x, y, u, fill) => [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]].map(([a, b]) => `<rect x="${n(x + a * u)}" y="${n(y + b * u)}" width="${u}" height="${u}" fill="${fill}"/>`).join('');

/** doki Client: a project I contribute to, linked from the README. */
const dokiTile = (w, phone) => {
  const leftW = phone ? w - PAD * 2 : 460, size = phone ? 38 : 46, ty = PAD + (phone ? 34 : 40), titleW = measure('doki Client', 'dkBold', size);
  let svg = text('doki Client', PAD - 2, ty, { f: 'dkBold', size, fill: DK.volt }) + `<rect x="${PAD - 1}" y="${n(ty + 8)}" width="${n(titleW)}" height="3.5" rx="1.75" fill="${DK.volt}"/>`
    + sparkle(PAD + titleW + 14, ty - size * 0.62, 5, '#FFFFFF') + sparkle(PAD + titleW + 32, ty - size * 0.95, 3, DK.bright);
  const label = 'Core contributor', sw = measure(label, 'dkPixel', 14) + 26, sy = ty + 26;
  svg += `<g transform="rotate(-3 ${n(PAD + sw / 2)} ${n(sy + 15)})"><rect x="${PAD}" y="${n(sy)}" width="${n(sw)}" height="30" rx="15" fill="${DK.volt}"/>${text(label, PAD + 13, sy + 20, { f: 'dkPixel', size: 14, fill: DK.onPlasma })}</g>`;
  const tag = para(DOKI_TAGLINE, PAD, sy + 70, leftW, { f: 'dkMedium', size: phone ? 19 : 21, lh: 27, fill: '#FFFFFF' });
  const p = para(DOKI_SHORT, PAD, tag.y + 30, leftW, { f: 'dkSans', size: 15, lh: 23, fill: DK.soft });
  svg += tag.svg + p.svg;
  const dy = p.y + 34;
  svg += DOKI_THEMES.map(([, c], i) => `<circle cx="${PAD + 9 + i * 22}" cy="${n(dy - 5)}" r="8" fill="${c}" stroke="${DK.onPlasma}" stroke-opacity=".35" stroke-width="1.5"/>`).join('')
    + text(`${DOKI_THEMES.length} themes`, PAD + DOKI_THEMES.length * 22 + 8, dy, { f: 'dkPixel', size: 13, fill: DK.soft });
  const ww = phone ? w - PAD * 2 : 296, lx = phone ? PAD : w - PAD - 26 - ww, ly = phone ? dy + 34 : 0;
  const art = launcherArt(lx, 0, ww);
  const height = Math.max(phone ? ly + art.height + PAD + 6 : art.height + PAD * 2 + 10, dy + PAD + 10);
  return { theme: 'doki', height, draw: (h) => {
    const top = phone ? ly : (h - art.height) / 2;
    return (phone ? dokiMark(w - 175, -14, 210, 0.16, 12) : dokiMark(300, h - 175, 270, 0.16, -10)) + svg
      + `<g transform="translate(0 ${n(top)}) rotate(${phone ? 0 : 2} ${n(lx + ww / 2)} ${n(art.height / 2)})">${art.svg}</g>`;
  } };
};

/* AI Infrastructure has its own look: a workflow, with each system as a node on one line, on signal orange in Sora. */
const AI_INK = '#1C0F08';
const aiTile = (w) => {
  const t = THEMES.signal, tx = PAD + 7;
  let svg = text('AI Infrastructure', PAD - 1, PAD + 22, { f: 'aiDisplay', size: 23, fill: t.title }) + text(PROJECTS['AI Infrastructure'], PAD, PAD + 48, { size: 15, fill: t.text });
  const y0 = PAD + 72;
  let y = y0;
  AI_SYSTEMS.forEach((s) => {
    const nw = measure(s, 'aiMedium', 14) + 26;
    svg += `<path d="M${tx} ${y + 13}H${PAD + 22}" stroke="${AI_INK}" stroke-width="2"/><rect x="${PAD + 22}" y="${y}" width="${n(nw)}" height="26" rx="8" fill="${AI_INK}"/>`
      + text(s, PAD + 35, y + 17.5, { f: 'aiMedium', size: 14, fill: '#FFE9DA' }) + `<circle cx="${tx}" cy="${y + 13}" r="4.5" fill="${AI_INK}"/>`;
    y += 34;
  });
  svg = `<path d="M${tx} ${y0 + 13}V${y - 21}" stroke="${AI_INK}" stroke-width="2"/>` + svg;
  return { theme: 'signal', height: y - 8 + PAD, draw: () => svg };
};

/** Goals as a checklist for the year. */
const goalsTile = (w) => {
  const t = THEMES.orchid, h0 = title(GOALS_TITLE, t, w);
  let y = h0.y + 34, svg = h0.svg;
  GOALS.forEach((g) => {
    const p = para(g, PAD + 24, y, w - PAD * 2 - 24, { size: 15, lh: 22, fill: t.text });
    svg += `<rect x="${PAD}" y="${n(y - 12.5)}" width="14" height="14" rx="4" fill="#FFFFFF" fill-opacity=".25" stroke="${C.obsidian}" stroke-width="1.6"/>` + p.svg; y = p.y + 31;
  });
  return { theme: 'orchid', height: y - 31 + PAD + 2, draw: () => svg };
};

const mottoTile = (w) => ({ theme: 'obsidian', height: 136, draw: (h) => MOTTO.map(([a, b], i) => {
  const small = w < 400, y = h / 2 - 10 + i * 40, size = small ? 18 : 22, x2 = PAD + (small ? 205 : 240);
  const grad = `<linearGradient id="m${i}" gradientUnits="userSpaceOnUse" x1="${x2}" y1="0" x2="${n(x2 + measure(b, 'display', size))}" y2="0">${stops([[0, C.pink], [1, C.violet]])}</linearGradient>`;
  return grad + text(a, PAD, y, { f: 'display', size, fill: '#FFFFFF' })
    + `<path d="M${n(PAD + measure(a, 'display', size) + 12)} ${n(y - 7)}H${x2 - 14}m-6 -6l6 6l-6 6" fill="none" stroke="${C.gray}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    + text(b, x2, y, { f: 'display', size, fill: `url(#m${i})` });
}).join('') });

/** Signed off by hand. */
const signatureTile = (w) => {
  const t = THEMES.plum, p = para(SIGNATURE, PAD, PAD + 18, w - PAD * 2, { f: 'medium', size: 19, lh: 27, fill: t.title });
  return { theme: 'plum', height: p.y + 50 + PAD, draw: (h) => p.svg + text(CREDIT, PAD, h - PAD - 4, { f: 'sign', size: Math.min(25, 25 * (w - PAD * 2) / measure(CREDIT, 'sign', 25)), fill: '#F6DDF0' }) };
};

/* Matrix Host has its own look, taken from matrixhost.in: void black, bone, periwinkle and mint, in Archivo. */
const MX = { bone: '#EDEBE6', muted: '#A09E99', subtle: '#7E7C77', accent: '#A9BEFF', ok: '#4FD1A1', card: '#151617' };
const MATRIX_MARK = [...fs.readFileSync(brand('matrixhost-mark.svg'), 'utf8').matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
const matrixMark = (x, y, size, op) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(size / 300)})" fill="${MX.bone}" opacity="${op}"><path d="${MATRIX_MARK[0]}"/><path d="${MATRIX_MARK[1]}" fill-opacity=".62"/></g>`;
const matrixTile = (w, phone) => {
  const leftW = phone ? w - PAD * 2 : 370, size = phone ? 32 : 38, ty = PAD + size * 0.74, markS = phone ? 30 : 36, markH = markS * 280 / 300;
  const name = 'Matrix Host', nx = PAD + markS + 12, nameW = measure(name, 'mxBold', size);
  let svg = matrixMark(PAD, ty - size * 0.72 / 2 - markH / 2, markS, 1)
    + text(name, nx, ty, { f: 'mxBold', size, fill: MX.accent }) + `<rect x="${n(nx)}" y="${n(ty + 7)}" width="${n(nameW)}" height="3.5" rx="1.75" fill="${MX.accent}"/>`;
  const role = 'Chief Operating Officer', cy = ty + 28, cw = measure(role, 'mxMedium', 14) + 40;
  svg += `<rect x="${PAD}" y="${n(cy)}" width="${n(cw)}" height="30" rx="15" fill="#FFFFFF" fill-opacity=".04" stroke="#FFFFFF" stroke-opacity=".12"/><circle cx="${PAD + 16}" cy="${n(cy + 15)}" r="4" fill="${MX.ok}"/>`
    + text(role, PAD + 28, cy + 20, { f: 'mxMedium', size: 14, fill: MX.bone });
  const head = para('Build. Deploy. Scale.', PAD, cy + 76, leftW, { f: 'mxBold', size: phone ? 26 : 30, lh: 34, fill: MX.bone });
  const p = para(MATRIX_DESC, PAD, head.y + 32, leftW, { f: 'mxSans', size: 15.5, lh: 23.5, fill: MX.muted });
  svg += head.svg + p.svg + text('Part of Chorus Group', PAD, p.y + 32, { f: 'mxMedium', size: 13.5, fill: MX.subtle });
  const leftEnd = p.y + 32;

  // Where it runs, as status cards.
  const x0 = phone ? PAD : PAD + leftW + 44, gw = w - PAD - x0, cols = phone ? 2 : 3, gap = 10, cwid = (gw - gap * (cols - 1)) / cols, ch = 62;
  const rows = Math.ceil(MATRIX_LOCATIONS.length / cols), gridH = rows * ch + (rows - 1) * gap;
  const blockH = 22 + gridH + 26 + 40;
  const lay = (top) => {
    let s = text('Where it runs', x0, top, { f: 'mono', size: 11.5, fill: MX.subtle });
    MATRIX_LOCATIONS.forEach(([city, services], i) => {
      const x = x0 + (i % cols) * (cwid + gap), y = top + 14 + Math.floor(i / cols) * (ch + gap);
      s += `<rect x="${n(x)}" y="${n(y)}" width="${n(cwid)}" height="${ch}" rx="12" fill="${MX.card}" stroke="#FFFFFF" stroke-opacity=".08"/><circle cx="${n(x + 15)}" cy="${n(y + 21)}" r="3.5" fill="${MX.ok}"/>`
        + text(city, x + 27, y + 26, { f: 'mxMedium', size: 15, fill: MX.bone }) + text(services, x + 14, y + 47, { f: 'mono', size: 11.5, fill: MX.muted });
    });
    const fy = top + 14 + gridH + 30;
    MATRIX_FACTS.forEach(([k, v], i) => {
      const fx = x0 + i * gw / MATRIX_FACTS.length;
      s += text(k, fx, fy, { f: 'mono', size: 11.5, fill: MX.subtle }) + text(v, fx, fy + 21, { f: 'mxMedium', size: 15, fill: MX.bone });
    });
    return s;
  };
  const gridTop = phone ? leftEnd + 40 : PAD + 10;
  const height = Math.max(leftEnd, gridTop + blockH - 20) + PAD + 4;
  return { theme: 'matrix', height, draw: (h) => matrixMark(w - (phone ? 170 : 230), h - (phone ? 150 : 190), phone ? 210 : 260, 0.04) + svg
    + lay(phone ? gridTop : (h - blockH) / 2 + 14) };
};

/* ---------- layout ---------- */

function place(tile, x, y, w, h, phone) {
  const t = tile(w, phone), id = `c${Math.round(x)}-${Math.round(y)}`;
  if (h < t.height - 0.5) throw new Error('Tile is shorter than its content');
  const box = `width="${n(w)}" height="${n(h)}"`, th = THEMES[t.theme];
  return `<g transform="translate(${n(x)} ${n(y)})"><clipPath id="${id}"><rect ${box} rx="${R}"/></clipPath><rect ${box} rx="${R}" fill="${th.bg}"/>${th.glow ? `<rect ${box} rx="${R}" fill="${th.glow}"/>` : ''}<g clip-path="url(#${id})">${t.draw(h)}</g>${edge(th, 0, 0, w, h, R)}</g>`;
}
function svgDoc(w, h, body) {
  const defs = [...glyphs.values()].filter((g) => body.includes(`"#${g.id}"`)).map((g) => `<path id="${g.id}" d="${g.d}"/>`).join('')
    + [...DEFS].filter(([id]) => body.includes(`url(#${id})`)).map(([, d]) => d).join('');
  glyphs = new Map();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}" height="${n(h)}" viewBox="0 0 ${n(w)} ${n(h)}"><defs>${defs}</defs>${body}</svg>\n`;
}

/** rows: arrays of { w, tiles } cells; tiles stacked in one cell share the row height. */
function strip(name, rows) {
  let y = 0, body = '';
  for (const row of rows) {
    const natural = row.map((c) => c.tiles.map((t) => t(c.w, false).height));
    const rowH = Math.max(...natural.map((hs) => sum(hs) + GAP * (hs.length - 1)));
    let x = 0;
    row.forEach((c, i) => {
      const spare = (rowH - sum(natural[i]) - GAP * (c.tiles.length - 1)) / c.tiles.length;
      let cy = y;
      c.tiles.forEach((t, j) => { const h = natural[i][j] + spare; body += place(t, x, cy, c.w, h, false); cy += h + GAP; });
      x += c.w + GAP;
    });
    if (x - GAP !== DESKTOP) throw new Error(`${name}: row is ${x - GAP}px wide, expected ${DESKTOP}`);
    y += rowH + GAP;
  }
  fs.writeFileSync(path.join(ASSETS, `${name}.svg`), svgDoc(DESKTOP, y, body));

  y = 0; body = '';
  for (const t of rows.flat().flatMap((c) => c.tiles)) { const h = t(PHONE, true).height; body += place(t, 0, y, PHONE, h, true); y += h + GAP; }
  fs.writeFileSync(path.join(ASSETS, `${name}-phone.svg`), svgDoc(PHONE, y, body));
}
const cell = (w, ...tiles) => ({ w, tiles });

strip('hero', [
  [cell(584, heroTile), cell(284, proofTile, ccioTile)],
  AUDIENCE.map((_, i) => cell(211, audienceTile(i))),
]);
strip('about', [[cell(556, aboutTile), cell(312, expertiseTile)]]);
strip('rackyard', [[cell(880, rackyardTile)]]);
strip('matrix', [[cell(880, matrixTile)]]);
strip('doki', [[cell(880, dokiTile)]]);
strip('projects', [
  [cell(434, pebbleSpaceTile), cell(434, lumoTile, auralisTile, minecraftTile)],
  [cell(556, rackTile), cell(312, aiTile)],
]);
strip('stack', [
  [cell(434, stackTile('Languages', 3)), cell(434, stackTile('Frontend', 3))],
  [cell(608, stackTile('Backend and APIs', 3)), cell(260, stackTile('AI and automation', 1))],
  [cell(340, stackTile('Databases and storage', 2)), cell(528, stackTile('Cloud and DevOps', 3))],
  [cell(434, stackTile('Networking and cyber analysis', 2)), cell(434, stackTile('Security engineering', 2))],
]);
strip('next', [
  [cell(364, goalsTile), cell(504, chipsTile('Current interests', INTERESTS))],
  [cell(434, mottoTile), cell(434, signatureTile)],
]);

// Link pills. Each image is a quarter of the row with its share of the gap built in, so four fill 100%.
LINKS.forEach((l, i) => {
  for (const phone of [false, true]) {
    const total = phone ? PHONE : DESKTOP, g = phone ? 8 : GAP, q = total / 4, pw = (total - 3 * g) / 4, ph = phone ? 68 : 56;
    const x = i * (pw + g) - i * q, th = THEMES[l.href ? 'obsidian' : 'orchid'], size = phone ? 13.5 : 17;
    const start = x + (pw - measure(l.label, 'medium', size) - 30) / 2;
    const inner = phone
      ? icon(l.icon, x + pw / 2 - 11, 12, 22, th.title) + text(l.label, x + pw / 2, 54, { f: 'medium', size, fill: th.title, anchor: 'middle' })
      : icon(l.icon, start, ph / 2 - 10, 20, th.title) + text(l.label, start + 30, ph / 2 + 6, { f: 'medium', size, fill: th.title });
    fs.writeFileSync(path.join(ASSETS, `link-${l.id}${phone ? '-phone' : ''}.svg`), svgDoc(q, ph + GAP, `<rect x="${n(x)}" width="${n(pw)}" height="${ph}" rx="${phone ? 20 : 28}" fill="${th.bg}"/>${th.glow ? `<rect x="${n(x)}" width="${n(pw)}" height="${ph}" rx="${phone ? 20 : 28}" fill="${th.glow}"/>` : ''}${inner}${edge(th, x, 0, pw, ph, phone ? 20 : 28)}`));
  }
});

/* ---------- README ---------- */

// GitHub's sanitizer keeps <picture> intact only inside a block such as <div>.
// Keep it on one line: whitespace between the link pills would make the fourth one wrap.
const picture = (name, alt, width = '100%') => `<picture><source media="(max-width: 600px)" srcset="assets/${name}-phone.svg"><img align="top" width="${width}" src="assets/${name}.svg" alt="${alt}"></picture>`;
const bullets = (a) => a.map((s) => `- ${s}`).join('\n');
const stackText = Object.entries(STACK).map(([k, s]) => `**${k}:** ${[...s.icons.map((i) => i[1]), ...s.items].join(', ')}`).join('\n\n');

const readme = `<div>
${picture('hero', `Jlaj Jain, known online as Intruder. ${HERO_LINE} ${PROOF.map(([o, r]) => `${o}: ${r}`).join('. ')}. CCIO (Cyber Crime Intervention Officer). ${AUDIENCE.map(([h, b]) => `${h}: ${b}`).join(' ')}`)}
${LINKS.map((l) => { const p = picture(`link-${l.id}`, l.href ? l.label : `Discord: ${l.label}`, '25%'); return l.href ? `<a href="${l.href}">${p}</a>` : p; }).join('')}
</div>

### About

<div>
${picture('about', 'About Jlaj Jain and areas of expertise. Full text at the end of this page.')}
</div>

### Projects

<div>
<a href="${RACKYARD_URL}">${picture('rackyard', 'Rackyard Information Technologies: VPS, VDS, Minecraft and Discord bot hosting. Opens rackyard.cloud.')}</a><a href="${MATRIX_URL}">${picture('matrix', 'Matrix Host: VPS, Minecraft and game server hosting in India. Jlaj is Chief Operating Officer. Opens matrixhost.in.')}</a><a href="${DOKI_URL}">${picture('doki', 'doki Client, a lightweight Minecraft launcher built in Rust. Jlaj is a core contributor. Opens dokiclient.com.')}</a>${picture('projects', 'More projects: PebbleSpace, Lumo (formerly PebbleNest), Auralis, Quantum Host, AI Infrastructure and Minecraft plugins. Full text at the end of this page.')}
</div>

### Tech stack

<div>
${picture('stack', `Tech stack: ${Object.keys(STACK).join(', ')}. Full text at the end of this page.`)}
</div>

### What's next

<div>
${picture('next', `${GOALS_TITLE}, current interests, and a motto: consistency leads to mastery, execution leads to results. ${SIGNATURE}`)}
</div>

<details>
<summary>Read this page as text</summary>

#### About

${HERO_LINE}

${AUDIENCE.map(([h, b]) => `- **${h}:** ${b}`).join('\n')}

${ABOUT.join('\n\n')}

**Areas of expertise:** ${EXPERTISE.join(', ')}

#### Projects

**[Rackyard Information Technologies](${RACKYARD_URL}):** ${PROJECTS.Rackyard} Includes ${RACKYARD_TEXT}

**[Matrix Host](${MATRIX_URL}) (Chief Operating Officer):** ${MATRIX_DESC} Part of Chorus Group.

**[doki Client](${DOKI_URL}) (core contributor):** ${DOKI}

${['PebbleSpace', 'Lumo', 'Auralis'].map((k) => `**${k}:** ${PROJECTS[k]}`).join('\n\n')}

**Quantum Host:** ${PROJECTS['Quantum Host']} Includes ${HOSTING.join(', ')}.

**AI Infrastructure:** ${PROJECTS['AI Infrastructure']} Includes ${AI_SYSTEMS.join(', ')}.

**Minecraft plugins:** ${PROJECTS.Minecraft}

#### Tech stack

${stackText}

#### ${GOALS_TITLE}

${bullets(GOALS)}

#### Current interests

${INTERESTS.join(', ')}

</details>
`;
fs.writeFileSync(path.join(OUT, 'README.md'), readme);

/* ---------- local preview (not needed on GitHub) ---------- */

const frame = (dark) => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0;background:${dark ? '#0d1117' : '#fff'};color:${dark ? '#f0f6fc' : '#1f2328'};font:16px/1.5 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif}main{max-width:846px;margin:0 auto;padding:24px}@media(max-width:600px){main{padding:16px}}h3{font-size:1.25em;margin:24px 0 16px}img{max-width:100%;border:0}</style><main>${marked.parse(readme)}</main>`;
const js = (s) => JSON.stringify(s).replaceAll('<', '\\u003c');
fs.writeFileSync(path.join(OUT, 'preview.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>README preview</title>
<style>body{margin:0;height:100vh;display:flex;flex-direction:column;background:#dfe5ec;font:15px "Segoe UI",system-ui,sans-serif}form{display:flex;gap:20px;justify-content:center;flex-wrap:wrap;padding:12px;background:#fff}iframe{flex:1;width:100%;border:0;margin:0 auto}body.phone iframe{width:390px;max-width:100%}</style></head>
<body><form><label><input type="checkbox" id="dark" checked> Dark theme</label><label><input type="checkbox" id="phone"> Phone width</label></form><iframe title="README preview"></iframe>
<script>
const pages={dark:${js(frame(true))},light:${js(frame(false))}};
const $=(id)=>document.getElementById(id),f=document.querySelector('iframe'),q=new URLSearchParams(location.search);
if(q.has('light'))$('dark').checked=false;
if(q.has('phone'))$('phone').checked=true;
function show(){document.body.className=$('phone').checked?'phone':'';f.srcdoc=pages[$('dark').checked?'dark':'light']}
$('dark').onchange=$('phone').onchange=show;show();
</script></body></html>
`);
console.log('Built', OUT);

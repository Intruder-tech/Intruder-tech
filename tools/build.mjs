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
  Pebble: 'Your code lives on GitHub. Your reputation lives here: a profile, a project showcase and analytics built from your real activity.',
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
const GOALS = ['Ship Pebble', 'Contribute as an open source developer', 'Build a production-grade distributed system', 'Build Android, iOS, Rust and Electron applications', 'Expand cloud and engineering infrastructure to build autonomous AI systems', 'Build n8n automations, and more'];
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
linear('bg-pebble', [[0, '#1B1520'], [1, '#0C0A0E']]);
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
  pebble: { bg: 'url(#bg-pebble)', edge: 0.1, title: '#EEEAF0', text: '#BDB6C4', strong: '#EEEAF0' },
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
  // Pebble's face.
  pbDisplay: font('figtree', 900), pbMedium: font('figtree', 500), pbBold: font('figtree', 700), pbSans: font('figtree', 400),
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
const AUDIENCE = [
  ['For industry and enterprise', 'Infrastructure a business can run on: hosting, cloud architecture, monitoring and secure deployments.', 'build', '#FFC857'],
  ['For founders and freelancers', 'Products taken from idea to production: backend, APIs, billing integrations and automation.', 'rise', '#F7B8D6'],
  ['For developers and open source', 'Developer platforms and tools: Pebble and Lumo, and core contributions to doki Client.', 'branch', '#4FD1A1'],
  ['For public service', 'Cyber crime intervention, network analysis and incident response, in service of the public.', 'shield', '#E2C275'],
];

/** A shield, from its top centre: s wide, 1.2 s tall. */
const shield = (x, y, s, attrs) => `<path d="M${n(x)} ${n(y)}l${n(s * 0.5)} ${n(s * 0.18)}v${n(s * 0.42)}c0 ${n(s * 0.3)} ${n(-s * 0.22)} ${n(s * 0.48)} ${n(-s * 0.5)} ${n(s * 0.6)}c${n(-s * 0.28)} ${n(-s * 0.12)} ${n(-s * 0.5)} ${n(-s * 0.3)} ${n(-s * 0.5)} ${n(-s * 0.6)}v${n(-s * 0.42)}z" ${attrs}/>`;

/** A regular field of dots pushed out of place by one intruder, then who I am and what I do. */
const HERO_TITLE = 'Network architect and software developer';
const ROLE_BADGES = [['Open-source developer', '#4FD1A1'], ['Founding member', '#FFC857'], ['Core contributor', '#F7B8D6']];

const ISO_C = 0.866, ISO_S = 0.5, SERVER = { W: 210, D: 110, G: 56, ox: 100, oy: 268, w: 384, h: 446 };
const isoPoly = (pts, attrs) => `<path d="M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z" ${attrs}/>`;
// Light comes from the top left: tops catch it, fronts fall off downwards, sides sit in shade.
linear('iso-sheen', [[0, '#FFFFFF', 0.1], [1, '#FFFFFF', 0]], 1, 1);
linear('iso-front', [[0, '#FFFFFF', 0.06], [1, '#000000', 0.3]], 0, 1);
linear('iso-side', [[0, '#000000', 0.15], [1, '#000000', 0.42]], 1, 0);
linear('iso-ao', [[0, '#000000', 0.5], [0.55, '#000000', 0.12], [1, '#000000', 0]], 1, 1);
linear('ihs', [[0, '#EEEAF2'], [0.45, '#BDB7C7'], [1, '#85808F']], 1, 1);
linear('copper', [[0, '#F6BE8A'], [0.5, '#C9712F'], [1, '#7C3B14']], 1, 1);
linear('carrier', [[0, '#45414E'], [1, '#25222B']], 0, 1);
linear('latch', [[0, '#B4AEBD'], [1, '#55505E']], 0, 1);
linear('blade', [[0, '#7A7584'], [1, '#3A3642']], 1, 1);
DEFS.set('fx-soft', '<filter id="fx-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>');
DEFS.set('fx-floor', '<filter id="fx-floor" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>');
DEFS.set('fx-led', '<filter id="fx-led" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>');
DEFS.set('fx-brush', '<filter id="fx-brush" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.2 -0.45"/><feComposite in2="SourceAlpha" operator="in"/></filter>');

/** An exploded rack server in isometric: storage chassis, compute board, cooling and lid, pulled apart along guide lines. */
const serverArt = (ox, oy) => {
  const { W, D, G } = SERVER, k = ISO_C;
  const p = (u, v, z) => [ox + (u - v) * k, oy + (u + v) * ISO_S - z];
  const at = (u, v, z) => p(u, v, z).map(n).join(' ');
  // Face transforms: draw on a face in its own units, from the given corner.
  const topAt = (u, v, z) => `matrix(${k} ${ISO_S} ${-k} ${ISO_S} ${at(u, v, z)})`;
  const frontAt = (u, v, z) => `matrix(${k} ${ISO_S} 0 1 ${at(u, v, z)})`;
  const sideAt = (u, v, z) => `matrix(${-k} ${ISO_S} 0 1 ${at(u, v, z)})`;
  /** A solid box: front (facing +v), side (facing +u) and top, each shaded. */
  const box = (u0, v0, z0, du, dv, dz, [top, front, side], edge = 0.26) => {
    const u1 = u0 + du, v1 = v0 + dv, z1 = z0 + dz;
    const f = [p(u0, v1, z1), p(u1, v1, z1), p(u1, v1, z0), p(u0, v1, z0)], s = [p(u1, v0, z1), p(u1, v1, z1), p(u1, v1, z0), p(u1, v0, z0)];
    const t = [p(u0, v0, z1), p(u1, v0, z1), p(u1, v1, z1), p(u0, v1, z1)];
    return isoPoly(f, `fill="${front}"`) + isoPoly(f, 'fill="url(#iso-front)"') + isoPoly(s, `fill="${side}"`) + isoPoly(s, 'fill="url(#iso-side)"')
      + isoPoly(t, `fill="${top}"`) + isoPoly(t, 'fill="url(#iso-sheen)"')
      + (edge ? `<path d="M${at(u0, v1, z1)}L${at(u1, v1, z1)}L${at(u1, v0, z1)}M${at(u1, v1, z1)}L${at(u1, v1, z0)}" fill="none" stroke="#FFFFFF" stroke-opacity="${edge}" stroke-width=".8" stroke-linejoin="round"/>` : '');
  };
  /** A soft contact shadow under something standing on a surface at height z. */
  const contact = (u0, v0, du, dv, z, op = 0.55) => isoPoly([p(u0 - 1, v0 + 2, z), p(u0 + du + 3, v0 + 2, z), p(u0 + du + 3, v0 + dv + 3, z), p(u0 - 1, v0 + dv + 3, z)], `fill="#000000" fill-opacity="${op}" filter="url(#fx-soft)"`);
  const brushed = (u, v, z, du, dv, op = 0.07) => `<rect transform="${topAt(u, v, z)}" width="${du}" height="${dv}" fill="#FFFFFF" opacity="${op}" filter="url(#fx-brush)"/>`;
  const occlusion = (z) => `<rect transform="${topAt(0, 0, z)}" width="${W}" height="${D}" fill="url(#iso-ao)"/>`;
  const screw = (x, y, r = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#latch)"/><path d="M${n(x - r * 0.55)} ${y}h${n(r * 1.1)}M${x} ${n(y - r * 0.55)}v${n(r * 1.1)}" stroke="#2A2730" stroke-width="${n(r * 0.3)}"/>`;
  const led = (x, y, c, r = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" filter="url(#fx-led)"/>`;

  const z = { st: 0, cp: 26 + G, co: 26 + G + 18 + G, lid: 26 + G + 18 + G + 34 + G };
  const metal = ['#3A3642', '#2A2731', '#1E1C23'], dark = ['#24212A', '#19171D', '#121015'];

  // Storage: the chassis, eight hot-swap carriers with mesh fronts, latches and status lights, vents and rails on the side.
  const leds = ['#4FD1A1', '#4FD1A1', C.orchid, '#4FD1A1', '#8FB4FF', '#4FD1A1', '#4FD1A1', '#FFC857'];
  const bays = Array.from({ length: 8 }, (_, i) => {
    const x = 11 + i * 23.6, holes = Array.from({ length: 15 }, (_, h) => `<circle cx="${n(x + 4 + (h % 5) * 2.6)}" cy="${n(6.5 + Math.floor(h / 5) * 2.8)}" r=".8" fill="#08070A"/>`).join('');
    return `<rect x="${n(x - 1)}" y="2" width="23.5" height="22.5" rx="1" fill="#09080B"/><rect x="${n(x)}" y="3" width="21.5" height="20" rx="1.2" fill="url(#carrier)"/>${holes}`
      + `<rect x="${n(x + 2)}" y="16" width="17.5" height="4.5" rx="1.5" fill="url(#latch)"/><path d="M${n(x + 3)} 16.6h15.5" stroke="#FFFFFF" stroke-opacity=".5" stroke-width=".5"/>${led(n(x + 18), 6, leds[i], 1.3)}${led(n(x + 18), 10.5, i % 3 ? '#4FD1A1' : '#FFC857', 0.9)}`;
  }).join('');
  const storage = box(0, 0, 0, W, D, 26, metal) + brushed(0, 0, 26, W, D) + occlusion(26)
    + `<g transform="${frontAt(0, D, 26)}"><rect x="0" y="0" width="8" height="26" fill="url(#latch)" opacity=".55"/><rect x="${W - 8}" y="0" width="8" height="26" fill="url(#latch)" opacity=".55"/>${screw(4, 6, 1.4)}${screw(4, 20, 1.4)}${screw(W - 4, 6, 1.4)}${screw(W - 4, 20, 1.4)}${bays}</g>`
    + `<g transform="${sideAt(W, 0, 26)}">${Array.from({ length: 12 }, (_, i) => `<rect x="${8 + i * 8}" y="4" width="5" height="9" rx="1.5" fill="#0B0A0D"/><rect x="${8 + i * 8}" y="12" width="5" height="1" fill="#FFFFFF" fill-opacity=".07"/>`).join('')}`
    + `<path d="M4 17.5H${D - 4}" stroke="#000000" stroke-opacity=".5" stroke-width="1.6"/><path d="M4 19H${D - 4}" stroke="#FFFFFF" stroke-opacity=".08"/>${screw(10, 22.5, 1.1)}${screw(D / 2, 22.5, 1.1)}${screw(D - 10, 22.5, 1.1)}</g>`;

  // Compute: the board, two processors under brushed heat spreaders, upright memory, power stages, capacitors and slots.
  const zb = z.cp + 4, cpus = [[64, 50], [150, 50]];
  const items = [];
  for (const [cu, cv] of cpus) {
    items.push([cu + cv, contact(cu - 17, cv - 17, 34, 34, zb, 0.4) + box(cu - 17, cv - 17, zb, 34, 34, 3, ['url(#ihs)', '#8E8898', '#6E6978'], 0.45) + brushed(cu - 17, cv - 17, zb + 3, 34, 34, 0.12)
      + `<g transform="${topAt(cu - 17, cv - 17, zb + 3)}"><rect x="4" y="4" width="26" height="26" rx="1" fill="none" stroke="#FFFFFF" stroke-opacity=".25" stroke-width=".5"/></g>`]);
    for (const du of [-31, -27, -23, 22, 26, 30]) {
      const u = cu + du;
      items.push([u + 25 + 1, contact(u, 25, 2.6, 50, zb, 0.5) + box(u, 25, zb, 2.6, 50, 14, ['#2B2833', '#1A181F', '#22202A'], 0.18)
        + `<g transform="${sideAt(u + 2.6, 25, zb + 14)}"><rect x="5" y="2.5" width="40" height="7" rx=".6" fill="#3B3746"/><rect x="5" y="2.5" width="14" height="7" fill="${C.orchid}" fill-opacity=".55"/><rect x="2" y="12" width="46" height="2" fill="#C9A24A"/></g>`]);
    }
  }
  for (let i = 0; i < 8; i++) items.push([36 + i * 9 + 82, contact(36 + i * 9, 82, 6, 6, zb, 0.5) + box(36 + i * 9, 82, zb, 6, 6, 5, ['#5A5663', '#3A3642', '#2C2933'], 0.2)]);
  for (let i = 0; i < 7; i++) {
    const [x, y] = p(124 + i * 11, 96, zb), r = 2.6;
    items.push([124 + i * 11 + 96 + 2, `<rect x="${n(x - r)}" y="${n(y - 6)}" width="${2 * r}" height="6" fill="#6E6978"/><rect x="${n(x - r)}" y="${n(y - 6)}" width="${n(r * 0.8)}" height="6" fill="#FFFFFF" fill-opacity=".18"/><ellipse cx="${n(x)}" cy="${n(y - 6)}" rx="${r}" ry="${n(r * 0.55)}" fill="#B4AEBD"/><path d="M${n(x - 1.4)} ${n(y - 6)}h2.8" stroke="#5A5663" stroke-width=".6"/>`]);
  }
  for (const v of [94, 101]) items.push([16 + v, box(16, v, zb, 92, 3.5, 4, ['#1A181F', '#111014', '#0D0C10'], 0.12)]);
  items.sort((a, b) => a[0] - b[0]);
  const [ox2, oy2] = p(150, 50, zb + 3);
  const compute = box(0, 0, z.cp, W, D, 4, ['#3D1E4B', '#2B1535', '#200F28'], 0.22) + occlusion(zb)
    + `<g transform="${topAt(0, 0, zb)}"><path d="M10 14H44V30M86 14H120V30M180 14H200V60M14 74H38L46 82M110 90H200M190 70H204" fill="none" stroke="${C.orchid}" stroke-opacity=".35" stroke-width=".8"/>`
    + [[9, 9], [W - 9, 9], [9, D - 9], [W - 9, D - 9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#C9A24A"/><circle cx="${x}" cy="${y}" r="1.7" fill="#120A16"/>`).join('')
    + cpus.map(([cu, cv]) => `<rect x="${cu - 23}" y="${cv - 23}" width="46" height="46" rx="2" fill="#1C1022" stroke="#B4AEBD" stroke-opacity=".45" stroke-width=".8"/>`).join('') + '</g>'
    + items.map(([, s]) => s).join('')
    + `<circle cx="${n(ox2)}" cy="${n(oy2)}" r="34" fill="url(#halo)"/><circle cx="${n(ox2)}" cy="${n(oy2)}" r="7" fill="url(#orb)"/>`;

  // Cooling: a tray, finned heatsinks with copper heat pipes over the processors, and a wall of six fans in front.
  const zc = z.co + 4, cool = [];
  for (const [cu] of cpus) {
    const u0 = cu - 22;
    cool.push([u0 + 30, contact(u0, 30, 44, 40, zc) + box(u0, 30, zc, 44, 40, 20, ['#9A95A3', '#6E6978', '#56515F'], 0.35)
      + `<g transform="${topAt(u0, 30, zc + 20)}">${Array.from({ length: 14 }, (_, i) => `<rect x="${n(1.2 + i * 3.1)}" y="0" width="1.5" height="40" fill="#D4CFDB"/><rect x="${n(2.7 + i * 3.1)}" y="0" width="1.6" height="40" fill="#3F3B48"/>`).join('')}`
      + `<path d="M8 40V12Q8 5 15 5H29Q36 5 36 12V40" fill="none" stroke="url(#copper)" stroke-width="3.2" stroke-linecap="round"/><path d="M14 40V16Q14 11 19 11H25Q30 11 30 16V40" fill="none" stroke="url(#copper)" stroke-width="3.2" stroke-linecap="round"/></g>`
      + `<g transform="${frontAt(u0, 70, zc + 20)}">${Array.from({ length: 14 }, (_, i) => `<rect x="${n(1.2 + i * 3.1)}" y="0" width="1.5" height="20" fill="#B9B3C4"/>`).join('')}${[8, 14, 30, 36].map((x) => `<circle cx="${x}" cy="17" r="1.7" fill="url(#copper)"/>`).join('')}</g>`]);
  }
  const fan = (u0) => {
    const c = 15.5, blades = Array.from({ length: 7 }, (_, i) => `<path transform="rotate(${i * 51.4} ${c} ${c})" d="M${c} ${c}C${c + 2} ${c - 6} ${c + 9} ${c - 9} ${c + 12} ${c - 5}C${c + 8} ${c - 3} ${c + 4} ${c} ${c} ${c}Z" fill="url(#blade)"/>`).join('');
    return contact(u0, 80, 31, 24, zc, 0.5) + box(u0, 80, zc, 31, 24, 31, ['#2E2B35', '#1F1D24', '#18161C'], 0.2)
      + `<g transform="${frontAt(u0, 104, zc + 31)}"><circle cx="${c}" cy="${c}" r="14" fill="#070609"/>${blades}<circle cx="${c}" cy="${c}" r="4.6" fill="url(#latch)"/><circle cx="${c}" cy="${c}" r="2.4" fill="${C.orchid}" fill-opacity=".8"/>`
      + `<g fill="none" stroke="#8E8996" stroke-opacity=".55" stroke-width=".45"><circle cx="${c}" cy="${c}" r="13.5"/><circle cx="${c}" cy="${c}" r="9.5"/><circle cx="${c}" cy="${c}" r="5.6"/><path d="M${c} 2V29M2 ${c}H29"/></g>`
      + [[3, 3], [28, 3], [3, 28], [28, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#0B0A0D"/>`).join('') + '</g>'
      + `<g transform="${topAt(u0, 80, zc + 31)}"><rect x="11" y="3" width="9" height="4" rx="1" fill="#0E0D11"/><rect x="12" y="4" width="2" height="2" fill="#C9A24A"/><rect x="16" y="4" width="2" height="2" fill="#C9A24A"/></g>`;
  };
  for (let i = 0; i < 6; i++) cool.push([5 + i * 33.5 + 80, fan(5 + i * 33.5)]);
  cool.sort((a, b) => a[0] - b[0]);
  const cooling = box(0, 0, z.co, W, D, 4, metal, 0.24) + brushed(0, 0, zc, W, D) + occlusion(zc) + cool.map(([, s]) => s).join('');

  // Lid: brushed steel, a perforated grille over the fans, a seam, an etched nameplate, a status window and screws.
  const zl = z.lid + 5, holes = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 31; c++) { const x = n(10 + c * 6.3 + (r % 2) * 3.15), y = 76 + r * 7; holes.push(`<circle cx="${x}" cy="${n(y + 0.6)}" r="1.6" fill="#FFFFFF" fill-opacity=".1"/><circle cx="${x}" cy="${y}" r="1.6" fill="#08070A"/>`); }
  const lid = box(0, 0, z.lid, W, D, 5, ['#4A4653', '#36333E', '#2A2731'], 0.34) + brushed(0, 0, zl, W, D, 0.1)
    + `<g transform="${topAt(0, 0, zl)}"><path d="M6 64H${W - 6}" stroke="#000000" stroke-opacity=".45"/><path d="M6 65H${W - 6}" stroke="#FFFFFF" stroke-opacity=".08"/>${holes.join('')}`
    + `<rect x="14" y="14" width="78" height="28" rx="2" fill="url(#ihs)" opacity=".85"/><rect x="14" y="14" width="78" height="28" rx="2" fill="none" stroke="#000000" stroke-opacity=".35"/>`
    + text('intruder-r1', 20, 27, { f: 'monoBold', size: 9.5, fill: '#2A2731' }) + text('rack server', 20, 37, { f: 'mono', size: 6.5, fill: '#4A4653' })
    + `<path d="${Array.from({ length: 14 }, (_, i) => `M${72 + i * 1.3 + (i % 3) * 0.5} 30v8`).join('')}" stroke="#2A2731" stroke-width=".7"/>`
    + `<rect x="${W - 50}" y="20" width="34" height="8" rx="4" fill="#0B0A0D"/>${led(W - 42, 24, '#4FD1A1', 1.6)}${led(W - 35, 24, C.orchid, 1.2)}${led(W - 28, 24, '#4FD1A1', 1.2)}`
    + [[7, 7], [W - 7, 7], [7, D - 7], [W - 7, D - 7], [W / 2, 7], [W / 2, D - 7]].map(([x, y]) => screw(x, y, 2)).join('') + '</g>'
    + `<g transform="${frontAt(0, D, zl)}"><path d="M8 2.5H${W - 8}" stroke="#000000" stroke-opacity=".45"/></g>`;

  const layers = [
    { name: 'Storage', note: '8 drive bays', zb: z.st, mid: 13, svg: storage },
    { name: 'Compute', note: '2 sockets', zb: z.cp, mid: 9, svg: compute },
    { name: 'Cooling', note: '6 fans', zb: z.co, mid: 17, svg: cooling },
    { name: 'Lid', note: 'Vented cover', zb: z.lid, mid: 3, svg: lid },
  ];
  // Guides run between each layer's top and the next layer's bottom, at the three near corners.
  const tops = [26, z.cp + 4, z.co + 4];
  let guides = '', labels = '';
  layers.slice(1).forEach((L, i) => { for (const [u, v] of [[0, D], [W, D], [W, 0]]) { const [x1, y1] = p(u, v, tops[i]), [, y2] = p(u, v, L.zb); guides += `M${n(x1)} ${n(y1)}V${n(y2)}`; } });
  layers.forEach((L) => {
    const [x, y] = p(W, 0, L.zb + L.mid), lx = ox + k * W + 20;
    labels += `<circle cx="${n(x + 3)}" cy="${n(y)}" r="2" fill="${C.orchid}"/><path d="M${n(x + 6)} ${n(y)}H${n(lx - 6)}" stroke="${C.gray}" stroke-opacity=".55"/>`
      + text(L.name, lx, y - 1, { f: 'monoBold', size: 11.5, fill: '#D9D3E2' }) + text(L.note, lx, y + 14, { f: 'mono', size: 10, fill: '#8E8996' });
  });
  const floor = isoPoly([p(-14, -6, -4), p(W + 10, -6, -4), p(W + 10, D + 14, -4), p(-14, D + 14, -4)], 'fill="#000000" fill-opacity=".55" filter="url(#fx-floor)"');
  // One moment of motion: the server comes apart on load.
  const style = '<style>@media (prefers-reduced-motion:no-preference){.L{animation:L 1.3s .3s cubic-bezier(.2,.8,.2,1) backwards}.gd{animation:gd .6s 1.4s backwards}}@keyframes L{from{transform:translateY(var(--dy))}}@keyframes gd{from{opacity:0}}</style>';
  return style + floor + `<g class="gd"><path d="${guides}" stroke="${C.orchid}" stroke-opacity=".45" stroke-dasharray="3 4"/>${labels}</g>`
    + layers.map((L, i) => `<g class="L" style="--dy:${n(L.zb - [0, 26, 26 + 18, 26 + 18 + 34][i])}px">${L.svg}</g>`).join('');
};

const heroTile = (w, phone) => {
  const t = THEMES.obsidian, size = phone ? 46 : 58, name = 'Jlaj Jain', nameW = measure(name, 'display', size);
  const textW = phone ? w - PAD * 2 : 390, scale = 0.88, artW = SERVER.w * scale, artH = SERVER.h * scale, artTop = PAD + 6;
  const top = phone ? artTop + artH + 30 : 0;
  let y = top + PAD + size * 0.8;
  let svg = `<linearGradient id="name" gradientUnits="userSpaceOnUse" x1="${PAD}" y1="0" x2="${n(PAD + nameW)}" y2="0">${stops([[0, '#F3F0F6'], [0.55, '#F2D6EA'], [1, C.orchid]])}</linearGradient>`
    + text(name, PAD - 2, y, { f: 'display', size, fill: 'url(#name)' });
  y += 32; svg += text('Known online as Intruder', PAD, y, { size: phone ? 17 : 18, fill: t.text });
  const ttl = para(HERO_TITLE, PAD, y + 46, textW, { f: 'bold', size: phone ? 23 : 27, lh: phone ? 29 : 33, fill: '#FFFFFF' });
  const pitch = para(HERO_LINE, PAD, ttl.y + 34, textW, { size: phone ? 15.5 : 16, lh: 24, fill: '#E6E1EC' });
  svg += ttl.svg + pitch.svg;
  let bx = PAD, by = pitch.y + 26;
  for (const [label, c] of ROLE_BADGES) {
    const bw = measure(label, 'medium', 14) + 40;
    if (bx + bw > PAD + textW) { bx = PAD; by += 38; }
    svg += `<rect x="${n(bx)}" y="${n(by)}" width="${n(bw)}" height="30" rx="15" fill="#FFFFFF" fill-opacity=".05" stroke="#FFFFFF" stroke-opacity=".15"/><circle cx="${n(bx + 16)}" cy="${n(by + 15)}" r="4" fill="${c}"/>`
      + text(label, bx + 28, by + 20, { f: 'medium', size: 14, fill: '#EDE9F2' });
    bx += bw + 8;
  }
  const textH = by + 30 + PAD - top;
  const height = phone ? top + textH : Math.max(textH, artH + artTop + PAD);
  return { theme: 'obsidian', height, draw: (h) => {
    const ax = phone ? (w - artW) / 2 : w - PAD - artW + 2, ay = phone ? artTop : (h - artH) / 2;
    return `<g transform="translate(${n(ax)} ${n(ay)}) scale(${scale})">${serverArt(SERVER.ox, SERVER.oy)}</g>`
      + `<g transform="translate(0 ${n(phone ? 0 : (h - textH) / 2)})">${svg}</g>`;
  } };
};

/** doki's bunny with a Rust badge: the launcher is built in Rust. */
const dokiRustTile = (w) => {
  const bw = 96, bh = bw * 128 / 183, bx = PAD + bw - 8, by = PAD + bh - 6, ty = PAD + bh + 42;
  const svg = `<image href="${DOKI_MARK}" x="${PAD - 4}" y="${PAD}" width="${bw}" height="${n(bh)}"/>`
    + `<circle cx="${n(bx)}" cy="${n(by)}" r="18" fill="${DK.onPlasma}" stroke="${DK.volt}" stroke-width="2"/>` + icon('rust', bx - 12, by - 12, 24, '#FFFFFF')
    + text('doki Client', PAD - 1, ty, { f: 'dkBold', size: 24, fill: '#FFFFFF' })
    + text('Core contributor', PAD, ty + 25, { f: 'dkPixel', size: 13.5, fill: DK.volt })
    + text('Built in Rust, with Tauri 2', PAD, ty + 49, { f: 'dkSans', size: 14.5, fill: DK.soft });
  return { theme: 'doki', height: ty + 49 + PAD + 2, draw: () => svg };
};

/** Where the work happens. */
const PROOF = [['Rackyard', 'Shipped in 2026, legacy continuing'], ['doki Client', 'Core contributor'], ['Matrix Host', 'Co-founder']];
const proofTile = (w) => {
  const t = THEMES.orchid;
  let y = PAD + 16, svg = '';
  PROOF.forEach(([org, role], i) => {
    if (i) svg += hline(PAD, w - PAD, y - 23, C.obsidian, 0.14);
    const r = para(role, PAD, y + 21, w - PAD * 2, { size: 14.5, lh: 20, fill: t.text });
    svg += text(org, PAD, y, { f: 'bold', size: 17, fill: t.title }) + r.svg;
    y = r.y + 37;
  });
  const height = y - 37 + PAD;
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


/* Pebble has its own look, taken from its site: a near-black night, a heavy Figtree wordmark that fades from white into orchid, and an obsidian stone split by light, standing in still water. */
const PB = { text: '#BDB6C4', soft: '#D9D3DE', dot: '#B65DBD', crack: '#E879F9' };
radial('pb-glow', 0.62, 0.55, 0.55, [[0, '#B65DBD', 0.28], [0.5, '#6B2A72', 0.1], [1, '#1A1320', 0]]);
radial('pb-pool', 0.5, 0.5, 0.5, [[0, '#E879F9', 0.45], [0.4, '#C026D3', 0.15], [1, '#C026D3', 0]]);
radial('pb-spill', 0.5, 0.5, 0.5, [[0, '#F0ABFC', 0.5], [1, '#C026D3', 0]]);
radial('pb-fog', 0.5, 0.5, 0.5, [[0, '#E9E4EE', 0.1], [1, '#E9E4EE', 0]]);
radial('pb-vol', 0.3, 0.2, 0.9, [[0, '#FFFFFF', 0.16], [0.55, '#000000', 0], [1, '#000000', 0.5]]);
linear('pb-face', [[0, '#8A8592'], [1, '#3E3A44']], 0.4, 1);
linear('pb-front', [[0, '#504B57'], [1, '#141217']], 0.2, 1);
linear('pb-side', [[0, '#2C2931'], [1, '#0E0D11']], 1, 1);
linear('pb-water', [[0, '#050407', 0.55], [0.5, '#050407', 0.3], [1, '#050407', 0]], 0, 1);
linear('pb-fade', [[0, '#FFFFFF', 0.75], [1, '#FFFFFF', 0]], 0, 1);
linear('pb-leaf', [[0, '#7FA36A'], [1, '#2C4224']], 1, 1);
// The stone's surface: noise lit as a relief, with a wet specular sheen, and edges roughened by the same noise.
DEFS.set('pb-rock', '<filter id="pb-rock" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">'
  + '<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="9" result="edge"/><feDisplacementMap in="SourceGraphic" in2="edge" scale="4" xChannelSelector="R" yChannelSelector="G" result="shape"/>'
  + '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="4" result="n"/>'
  + '<feDiffuseLighting in="n" surfaceScale="2.6" diffuseConstant="1" lighting-color="#D6D0DC" result="d"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting>'
  + '<feSpecularLighting in="n" surfaceScale="2.6" specularConstant=".75" specularExponent="32" lighting-color="#F3E8FF" result="s"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting>'
  + '<feComposite in="d" in2="shape" operator="arithmetic" k1=".7" k3=".42" result="lit"/><feComposite in="s" in2="shape" operator="in" result="sh"/>'
  + '<feComposite in="lit" in2="sh" operator="arithmetic" k2="1" k3=".38" result="o"/><feComposite in="o" in2="shape" operator="in"/></filter>');
DEFS.set('pb-glowf', '<filter id="pb-glowf" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>');
DEFS.set('pb-blur', '<filter id="pb-blur" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="1.6 2.6"/></filter>');
DEFS.set('pb-haze', '<filter id="pb-haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>');
const PEBBLE_LINE = 'Your developer identity, powered by GitHub.';
const pebbleDesc = (w, y) => para(PROJECTS.Pebble, PAD, y, w, { f: 'pbSans', size: 15.5, lh: 23, fill: PB.text });

/** The stone: faceted and textured, split by glowing cracks, with plants at its foot and its light mirrored in the water. */
const pebbleStone = (cx, cy, R, w) => {
  const P = (pts) => pts.map(([x, y]) => `${n(cx + x * R)} ${n(cy + y * R)}`).join('L');
  const outline = [[-1, -0.08], [-0.86, -0.55], [-0.55, -0.8], [-0.28, -0.74], [-0.1, -0.65], [0.35, -0.4], [0.62, -0.26], [0.82, -0.12], [0.98, 0.12], [1, 0.26], [0.86, 0.52], [0.3, 0.62], [-0.4, 0.6], [-0.9, 0.38]];
  const top = [[-0.86, -0.55], [-0.55, -0.8], [-0.28, -0.74], [-0.1, -0.65], [0.35, -0.4], [0.62, -0.26], [0.82, -0.12], [0.45, 0.03], [-0.2, -0.22], [-0.72, -0.32]];
  const side = [[-0.86, -0.55], [-0.72, -0.32], [-0.9, 0.38], [-1, -0.08]];
  const ledge = [[-0.2, -0.22], [0.45, 0.03], [0.4, 0.28], [-0.35, 0.12]];
  const rock = `<g filter="url(#pb-rock)"><path d="M${P(outline)}Z" fill="url(#pb-front)"/><path d="M${P(side)}Z" fill="url(#pb-side)"/><path d="M${P(top)}Z" fill="url(#pb-face)"/>`
    + `<path d="M${P(ledge)}Z" fill="#000000" fill-opacity=".18"/><path d="M${P(outline)}Z" fill="url(#pb-vol)"/></g>`;
  // Cracks: a dark groove, then light: a wide glow, the fissure and a white-hot core. Small branches leave the main lines.
  const cracks = [[[-0.6, -0.76], [-0.5, -0.44], [-0.57, -0.14], [-0.44, 0.16], [-0.5, 0.58]], [[-0.06, -0.62], [0.12, -0.4], [0.36, -0.28], [0.5, -0.03], [0.46, 0.2]], [[0.74, -0.06], [0.63, 0.22], [0.75, 0.52]]];
  const branches = [[[-0.5, -0.44], [-0.36, -0.36]], [[-0.44, 0.16], [-0.28, 0.24]], [[0.36, -0.28], [0.56, -0.3]], [[0.63, 0.22], [0.5, 0.36]], [[-0.57, -0.14], [-0.7, -0.05]]];
  const cp = cracks.map((c) => `M${P(c)}`).join(''), bp = branches.map((c) => `M${P(c)}`).join('');
  const glow = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${cp}${bp}" stroke="#050406" stroke-width="3.6" stroke-opacity=".8"/>`
    + `<g filter="url(#pb-glowf)"><path d="${cp}" stroke="#D946EF" stroke-width="2.6"/><path d="${bp}" stroke="#D946EF" stroke-width="1.3"/></g><path d="${cp}" stroke="#FCE7FF" stroke-width=".9"/></g>`
    + [[-0.5, -0.3, 0.32], [0.3, -0.25, 0.3], [0.66, 0.3, 0.26]].map(([x, y, r]) => `<ellipse cx="${n(cx + x * R)}" cy="${n(cy + y * R)}" rx="${n(r * R)}" ry="${n(r * R * 0.8)}" fill="url(#pb-spill)" opacity=".45"/>`).join('');
  const leaf = (x, y, a, s) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s)})"><path d="M0 0Q4 -3.4 10 0Q4 3.4 0 0Z" fill="url(#pb-leaf)"/><path d="M.5 0H9" stroke="#1F2E19" stroke-width=".35"/></g>`;
  const plant = (x0, y0, dx, hgt, seed) => {
    const P1 = [x0 + dx * 0.25, y0 - hgt * 0.55], P2 = [x0 + dx, y0 - hgt], B = (t) => [0, 1].map((i) => (1 - t) ** 2 * [x0, y0][i] + 2 * (1 - t) * t * P1[i] + t * t * P2[i]);
    const T = (t) => [0, 1].map((i) => 2 * (1 - t) * (P1[i] - [x0, y0][i]) + 2 * t * (P2[i] - P1[i]));
    let s = `<path d="M${n(x0)} ${n(y0)}Q${n(P1[0])} ${n(P1[1])} ${n(P2[0])} ${n(P2[1])}" fill="none" stroke="#33452B" stroke-width="1.5" stroke-linecap="round"/>`;
    for (let i = 1; i <= 7; i++) {
      const t = i / 7.4, [x, y] = B(t), [tx, ty] = T(t), a = Math.atan2(ty, tx) * 180 / Math.PI, side = (i + seed) % 2 ? 1 : -1, sz = 0.95 - t * 0.35;
      s += leaf(x, y, a + side * 48, sz) + (i % 3 === 0 ? leaf(x, y, a - side * 40, sz * 0.8) : '');
    }
    return s;
  };
  const wy = cy + 0.55 * R, ry = R * 0.85;
  const stones = [[-1.55, 0.03, 0.42], [1.45, 0.02, 0.36], [-1.05, 0.06, 0.2]].map(([x, y, s]) => `<path d="M${P([[x - s, y + 0.02], [x - s * 0.6, y - s * 0.32], [x + s * 0.3, y - s * 0.38], [x + s, y - s * 0.1], [x + s * 0.9, y + 0.03]].map(([a, b]) => [a, b + 0.55]))}Z" fill="#46424C" filter="url(#pb-rock)"/>`).join('');
  const above = `<clipPath id="pb-above"><rect x="0" y="0" width="${w}" height="${n(wy + 1)}"/></clipPath>`;
  const reflect = `<mask id="pb-rm" maskUnits="userSpaceOnUse"><rect x="0" y="${n(wy)}" width="${w}" height="${n(ry)}" fill="url(#pb-fade)"/></mask>`;
  const scene = (withPlants) => rock + glow + (withPlants ? plant(cx - 0.3 * R, wy + 1, 0.22 * R, 0.5 * R, 1) : '');
  return above + reflect
    // Mist on the water and still water below the line.
    + `<ellipse cx="${n(cx)}" cy="${n(wy - 4)}" rx="${n(R * 2.2)}" ry="${n(R * 0.22)}" fill="url(#pb-fog)" filter="url(#pb-haze)"/>`
    + `<rect x="0" y="${n(wy)}" width="${w}" height="${n(ry)}" fill="url(#pb-water)"/>`
    + `<g mask="url(#pb-rm)"><g transform="translate(0 ${n(2 * wy)}) scale(1 -1)" filter="url(#pb-blur)">${rock}${glow}</g></g>`
    + `<ellipse cx="${n(cx + 0.1 * R)}" cy="${n(wy + 6)}" rx="${n(R * 1.1)}" ry="${n(R * 0.16)}" fill="url(#pb-pool)"/>`
    + [[-1.9, 8, 0.6, 0.12], [-0.9, 15, 0.9, 0.09], [0.2, 11, 0.7, 0.14], [0.6, 24, 1.1, 0.07], [1.3, 17, 0.6, 0.1], [-0.4, 30, 0.8, 0.06]].map(([dx, dy, l, o]) => `<path d="M${n(cx + dx * R)} ${n(wy + dy)}h${n(l * R)}" stroke="#FFFFFF" stroke-opacity="${o}" stroke-linecap="round"/>`).join('')
    + [-0.5, 0.66].map((x) => `<path d="M${n(cx + x * R)} ${n(wy + 3)}v${n(R * 0.28)}" stroke="#E879F9" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" filter="url(#pb-haze)"/>`).join('')
    + plant(cx - 0.82 * R, wy + 1, -0.38 * R, 0.95 * R, 0) + plant(cx + 0.92 * R, wy + 1, 0.32 * R, 0.8 * R, 1)
    + `<g clip-path="url(#pb-above)">${scene(false)}</g>` + stones
    + plant(cx - 0.3 * R, wy + 1, 0.22 * R, 0.5 * R, 1) + plant(cx + 0.55 * R, wy + 1, -0.1 * R, 0.36 * R, 0);
};

/** Small stones that float above the scene, as on the site. */
const pebbleChips = (pts) => pts.map(([x, y, s, a]) => `<path transform="translate(${n(x)} ${n(y)}) rotate(${a}) scale(${s})" d="M-6 1L-3 -4L4 -5L7 0L3 4L-4 4Z" fill="#6A6571" filter="url(#pb-rock)"/>`).join('');

/** Pebble: the wordmark, the stone in front of it, and what it is. */
const pebbleTile = (w) => {
  const tw = w - PAD * 2, S = tw / measure('Pebble.', 'pbDisplay', 1) * 0.97, R = tw * 0.21, cap = S * 0.74;
  const descH = pebbleDesc(tw, 0).y + 34;
  const artH = cap + 0.9 * R + 30;
  return { theme: 'pebble', height: PAD + 14 + 96 + artH + 30 + descH + 12 + PAD, draw: (h) => {
    const descY = h - PAD - 4 - descH, top = PAD + 110, chx = w - PAD - 128, chy = PAD + 66, base = top + (descY - 30 - top - artH) / 2 + cap;
    const wordW = measure('Pebble', 'pbDisplay', S);
    return `<rect width="${w}" height="${h}" fill="url(#pb-glow)"/>`
      + `<circle cx="${PAD + 4}" cy="${PAD + 9}" r="4" fill="${PB.dot}"/>` + text(PEBBLE_LINE, PAD + 16, PAD + 14, { f: 'pbMedium', size: 14, fill: PB.soft })
      + `<linearGradient id="pb-word" gradientUnits="userSpaceOnUse" x1="0" y1="${n(base - cap)}" x2="0" y2="${n(base)}">${stops([[0, '#EEEAF0'], [0.45, '#D9D2DE'], [1, '#A86FB4']])}</linearGradient>`
      + text('Pebble', PAD - S * 0.04, base, { f: 'pbDisplay', size: S, fill: 'url(#pb-word)' })
      + `<circle cx="${n(PAD - S * 0.04 + wordW + S * 0.13)}" cy="${n(base - S * 0.1)}" r="${n(S * 0.1)}" fill="${PB.dot}"/>`
      + `<path d="M${chx} ${PAD + 26}V${n(base - cap - 10)}M${chx - 34} ${chy}H${w - PAD}" stroke="#FFFFFF" stroke-opacity=".14"/><circle cx="${chx}" cy="${chy}" r="17" fill="none" stroke="#FFFFFF" stroke-opacity=".22"/><circle cx="${chx}" cy="${chy}" r="3" fill="#FFFFFF"/>`
      + text('Real activity', chx + 26, chy - 10, { f: 'pbMedium', size: 13.5, fill: PB.soft }) + text('Nothing made up', chx + 26, chy + 22, { f: 'pbMedium', size: 13.5, fill: PB.soft })
      + pebbleChips([[w - PAD - 40, base - cap * 0.55, 1.5, 20], [PAD + tw * 0.86, base + 0.3 * R, 0.9, -30], [chx - 40, chy + 30, 0.8, 50]])
      + pebbleStone(PAD + tw * 0.56, base + 0.02 * R, R, w)
      + text('Good work gets buried.', PAD, descY, { f: 'pbBold', size: 21, fill: '#EEEAF0' })
      + pebbleDesc(tw, descY + 34).svg;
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

/* Minecraft has its own look: a pixel-textured emerald voxel and Pixelify Sans. */
const seeded = (s) => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
/** A voxel block whose faces are 8 by 8 pixel textures, lit from the top left. */
const blockArt = (cx, cy, s = 34) => {
  const k = 0.866, rnd = seeded(7);
  const faces = [
    [[0, -1], [k, -0.5], [-k, -0.5], ['#8EF0B6', '#7BE3A6', '#6AD898', '#5FCF8E', '#A3F7C6']],
    [[-k, -0.5], [0, 0], [-k, 0.5], ['#3FAE72', '#36A066', '#4AB97C', '#2F9160', '#58C488']],
    [[0, 0], [k, -0.5], [0, 1], ['#24734A', '#1E6640', '#2B8054', '#1A5A39', '#33905F']],
  ];
  const shadow = `<ellipse cx="${n(cx)}" cy="${n(cy + s + 10)}" rx="${n(s * 0.95)}" ry="${n(s * 0.2)}" fill="#000000" fill-opacity=".35"/>`;
  return shadow + faces.map(([a, b, d, pal]) => {
    const A = [cx + a[0] * s, cy + a[1] * s], U = [(b[0] - a[0]) * s / 8, (b[1] - a[1]) * s / 8], V = [(d[0] - a[0]) * s / 8, (d[1] - a[1]) * s / 8];
    let px = '';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) px += `<rect x="${i}" y="${j}" width="1.04" height="1.04" fill="${pal[Math.floor(rnd() * pal.length)]}"/>`;
    return `<g transform="matrix(${n(U[0])} ${n(U[1])} ${n(V[0])} ${n(V[1])} ${n(A[0])} ${n(A[1])})" shape-rendering="crispEdges">${px}<rect width="8" height="8" fill="none" stroke="#04140A" stroke-opacity=".35" stroke-width=".12"/></g>`;
  }).join('') + [[-52, -34, 6, 0.6], [44, -42, 5, 0.5], [52, 22, 4, 0.4], [-46, 26, 4, 0.35], [-30, -52, 3, 0.4]].map(([dx, dy, u, o]) => `<rect x="${n(cx + dx)}" y="${n(cy + dy)}" width="${u}" height="${u}" fill="#8EF0B6" fill-opacity="${o}"/>`).join('');
};
const MC_TAGS = ['Java', 'Paper API', 'Plugins'];
const minecraftTile = (w) => {
  const p = para(PROJECTS.Minecraft, PAD, PAD + 52, w - PAD * 2 - 110, { size: 15, lh: 22.5, fill: '#B5D3BC' });
  let svg = text('Minecraft', PAD + 1, PAD + 24, { f: 'mcDisplay', size: 26, fill: '#04140A' }) + text('Minecraft', PAD - 1, PAD + 22, { f: 'mcDisplay', size: 26, fill: '#E7FBEA' }) + p.svg;
  let tx = PAD; const ty = p.y + 16;
  for (const t of MC_TAGS) {
    const tw = measure(t, 'mcDisplay', 12.5) + 18;
    svg += `<rect x="${n(tx)}" y="${n(ty)}" width="${n(tw)}" height="24" fill="#0A2414" stroke="#3FAE72" stroke-width="1.5" shape-rendering="crispEdges"/><rect x="${n(tx)}" y="${n(ty + 21)}" width="${n(tw)}" height="3" fill="#3FAE72" fill-opacity=".35" shape-rendering="crispEdges"/>`
      + text(t, tx + 9, ty + 16.5, { f: 'mcDisplay', size: 12.5, fill: '#A3F7C6' });
    tx += tw + 8;
  }
  return { theme: 'voxel', height: Math.max(ty + 24 + PAD, 150), draw: (h) => svg + blockArt(w - PAD - 46, h / 2 - 6) };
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
  const role = 'Co-founder', cy = ty + 28, cw = measure(role, 'mxMedium', 14) + 40;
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
  [cell(880, heroTile)],
  [cell(290, dokiRustTile), cell(290, proofTile), cell(276, ccioTile)],
  AUDIENCE.map((_, i) => cell(211, audienceTile(i))),
]);
strip('about', [[cell(556, aboutTile), cell(312, expertiseTile)]]);
strip('rackyard', [[cell(880, rackyardTile)]]);
strip('matrix', [[cell(880, matrixTile)]]);
strip('doki', [[cell(880, dokiTile)]]);
strip('projects', [
  [cell(434, pebbleTile), cell(434, lumoTile, auralisTile, minecraftTile)],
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
${picture('hero', `Jlaj Jain, known online as Intruder. ${HERO_TITLE}. ${HERO_LINE} Shown beside an exploded rack server. ${ROLE_BADGES.map(([b]) => b).join(', ')}. doki Client is built in Rust. ${PROOF.map(([o, r]) => `${o}: ${r}`).join('. ')}. CCIO (Cyber Crime Intervention Officer). ${AUDIENCE.map(([h, b]) => `${h}: ${b}`).join(' ')}`)}
${LINKS.map((l) => { const p = picture(`link-${l.id}`, l.href ? l.label : `Discord: ${l.label}`, '25%'); return l.href ? `<a href="${l.href}">${p}</a>` : p; }).join('')}
</div>

### About

<div>
${picture('about', 'About Jlaj Jain and areas of expertise. Full text at the end of this page.')}
</div>

### Projects

<div>
<a href="${RACKYARD_URL}">${picture('rackyard', 'Rackyard Information Technologies: VPS, VDS, Minecraft and Discord bot hosting. Opens rackyard.cloud.')}</a><a href="${DOKI_URL}">${picture('doki', 'doki Client, a lightweight Minecraft launcher built in Rust. Jlaj is a core contributor. Opens dokiclient.com.')}</a>${picture('projects', 'More projects: Pebble, Lumo (formerly PebbleNest), Auralis, Quantum Host, AI Infrastructure and Minecraft plugins. Full text at the end of this page.')}<a href="${MATRIX_URL}">${picture('matrix', 'Matrix Host: VPS, Minecraft and game server hosting in India. Jlaj is a co-founder. Opens matrixhost.in.')}</a>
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

**${HERO_TITLE}.** ${HERO_LINE}

${AUDIENCE.map(([h, b]) => `- **${h}:** ${b}`).join('\n')}

${ABOUT.join('\n\n')}

**Areas of expertise:** ${EXPERTISE.join(', ')}

#### Projects

**[Rackyard Information Technologies](${RACKYARD_URL}):** ${PROJECTS.Rackyard} Includes ${RACKYARD_TEXT}

**[doki Client](${DOKI_URL}) (core contributor):** ${DOKI}

${['Pebble', 'Lumo', 'Auralis'].map((k) => `**${k}:** ${PROJECTS[k]}`).join('\n\n')}

**Quantum Host:** ${PROJECTS['Quantum Host']} Includes ${HOSTING.join(', ')}.

**AI Infrastructure:** ${PROJECTS['AI Infrastructure']} Includes ${AI_SYSTEMS.join(', ')}.

**Minecraft plugins:** ${PROJECTS.Minecraft}

**[Matrix Host](${MATRIX_URL}) (co-founder):** ${MATRIX_DESC} Part of Chorus Group.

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

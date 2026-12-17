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
  { id: 'discord', icon: 'discord', label: 'wrintruder' },
];

const ROLES = ['Full-Stack Engineer', 'Backend Engineer', 'Cloud Infrastructure Engineer', 'AI Systems Architect', 'Network Analyst'];

const ABOUT = [
  "I'm Jlaj Jain, better known online as Intruder.",
  'A Full-Stack Engineer, Cloud Infrastructure Architect, Backend Developer, CCIO (Cyber Crime Intervention Officer) and AI Automation Engineer focused on building scalable systems that power modern platforms.',
  "Over the years I've worked across cloud infrastructure, backend engineering, automation, networking, AI integrations and secure deployments.",
  'My current focus revolves around building developer-first infrastructure and cloud-native platforms.',
];

const EXPERTISE = ['AI Infrastructure & Automation', 'Cloud Architecture', 'Backend Engineering', 'Security Engineering', 'Network Analysis', 'Distributed Systems', 'System Design', 'Infrastructure Automation', 'SaaS Engineering', 'Developer Platforms'];

const PROJECTS = {
  PebbleSpace: 'A modern self-hosted Git platform focused on collaboration, automation, organizations, scalable infrastructure and developer experience.',
  PebbleNest: 'A distributed version control system built from scratch with modern workflows, custom CLI tooling and optimized repository storage.',
  Auralis: 'Cloud-native distributed audio infrastructure built with modern backend architecture, control planes, node orchestration and scalable networking.',
  'Quantum Host': 'Cloud hosting infrastructure.',
  'AI Infrastructure': 'Building AI-powered systems.',
};
const HOSTING = ['VPS', 'Dedicated Servers', 'Shared Hosting', 'Domains', 'Infrastructure Automation', 'Billing Integrations', 'Control Panels'];
const AI_SYSTEMS = ['Automation Systems', 'Monitoring Dashboards', 'Developer Assistants', 'Workflow Engines', 'AI Integrations', 'Cloud Automation'];

const STACK = {
  Languages: { icons: [['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['python', 'Python'], ['cplusplus', 'C++'], ['html5', 'HTML'], ['css3', 'CSS'], ['gnubash', 'Bash']], items: [] },
  Frontend: { icons: [['react', 'React'], ['nextdotjs', 'Next.js'], ['vite', 'Vite'], ['tailwindcss', 'Tailwind']], items: ['shadcn/ui', 'Headless UI', 'Radix UI', 'React Bits', 'Framer Motion'] },
  'Backend and APIs': { icons: [['nodedotjs', 'Node.js'], ['express', 'Express'], ['fastapi', 'FastAPI'], ['django', 'Django']], items: ['REST APIs', 'API Gateway', 'OAuth', 'JWT Authentication', 'Session Authentication', 'RBAC', 'Webhooks', 'gRPC', 'WebSockets', 'Event Driven Architecture', 'Background Workers', 'Queues', 'SMTP Systems', 'Redis Caching', 'Rate Limiting', 'File Storage APIs'] },
  'AI and automation': { icons: [], items: ['OpenAI APIs', 'AI Agents', 'Claude', 'GitHub Copilot', 'Automation Pipelines', 'AI Workflows', 'Prompt Engineering', 'LLM Integrations', 'Workflow Automation'] },
  'Databases and storage': { icons: [['postgresql', 'PostgreSQL'], ['mysql', 'MySQL'], ['mongodb', 'MongoDB'], ['firebase', 'Firebase']], items: ['Redis', 'SQLite', 'Object Storage', 'Blob Storage', 'Database Replication', 'Database Backups', 'ORM Design', 'Query Optimization'] },
  'Cloud and DevOps': { icons: [['docker', 'Docker'], ['linux', 'Linux'], ['microsoftazure', 'Azure'], ['googlecloud', 'Google Cloud'], ['git', 'Git'], ['github', 'GitHub']], items: ['Ubuntu', 'Debian', 'AlmaLinux', 'Rocky Linux', 'Nginx', 'Caddy', 'Cloudflare', 'systemd', 'Reverse Proxies', 'SSL Management', 'DNS', 'CDN', 'VPS Management', 'Dedicated Servers', 'Virtualization', 'CI/CD', 'GitHub Actions', 'Containerized Deployments'] },
  'Networking and cyber analysis': { icons: [['linux', 'Linux'], ['raspberrypi', 'Raspberry Pi'], ['python', 'Python'], ['gnubash', 'Bash']], items: ['TCP/IP', 'UDP', 'DNS', 'HTTP/HTTPS', 'SSH', 'VPN', 'Reverse Proxies', 'Firewalls', 'Packet Analysis', 'Wireshark', 'Nmap', 'OSINT', 'Threat Analysis', 'Log Analysis', 'Network Monitoring', 'Port Analysis', 'Infrastructure Diagnostics', 'Incident Response', 'Cloud Networking'] },
  'Security engineering': { icons: [['linux', 'Linux'], ['gnubash', 'Bash']], items: ['Security Headers', 'CSP', 'Authentication', 'Authorization', 'Session Security', 'Secrets Management', 'Audit Logging', 'Rate Limiting', 'Abuse Detection', 'Network Hardening', 'Infrastructure Security', 'API Security', 'Secure Deployments', 'Secure Cookies', 'Reverse Proxy Security'] },
};

const GOALS = ['Ship PebbleSpace', 'Ship PebbleNest', 'Scale Quantum Host', 'Build AI-first Infrastructure', 'Learn Rust for infrastructure engineering', 'Build production-grade distributed systems', 'Contribute to Open Source', 'Publish technical articles', 'Expand cloud infrastructure knowledge'];
const INTERESTS = ['Distributed Systems', 'Cloud Native Infrastructure', 'Backend Architecture', 'High Performance APIs', 'AI Powered SaaS', 'Infrastructure Automation', 'Cyber Defense', 'Network Monitoring', 'Developer Experience', 'DevOps Engineering', 'Secure Platforms', 'Modern Authentication Systems', 'Control Plane Engineering'];
const MOTTO = [['Consistency', 'Mastery'], ['Execution', 'Results']];
const SIGNATURE = 'Building platforms that developers love and infrastructure that businesses trust.';
const CREDIT = 'Crafted with controlled chaos by Intruder';

/* ---------- tokens ---------- */

const C = { ink: '#0E1F3B', deep: '#1D4270', sky: '#38BDF8', ice: '#D9E9F6', amber: '#FFC94A' };
const THEMES = {
  ink: { bg: C.ink, title: '#FFFFFF', text: '#B9CDE4', strong: '#FFFFFF' },
  deep: { bg: C.deep, title: '#FFFFFF', text: '#CFE0F1', strong: '#FFFFFF' },
  sky: { bg: C.sky, title: C.ink, text: '#0B2A4A', strong: C.ink },
  ice: { bg: C.ice, title: C.ink, text: '#2F4A6B', strong: C.ink },
};
const GAP = 12, PAD = 24, R = 22, DESKTOP = 880, PHONE = 380;

/* ---------- type ---------- */

const font = (f, w) => fontkit.openSync(require.resolve(`@fontsource/${f}/files/${f}-latin-${w}-normal.woff`));
const F = { display: font('unbounded', 600), body: font('onest', 400), medium: font('onest', 500), bold: font('onest', 600) };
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
    if (icons) svg += icon(it[0], cx, cy - 14, 17, fill);
    svg += text(label(it), cx + off, cy, { f, size, fill });
  });
  return { svg, starts, y: y + (rows - 1) * lh };
}

/* ---------- tiles: (width, phone) => { theme, height, draw(height) } ---------- */

const title = (s, t, w) => para(s, PAD, PAD + 17, w - PAD * 2, { f: 'bold', size: 19, lh: 25, fill: t.title });

const listTile = (name, items, theme, cols, phoneCols = cols) => (w, phone) => {
  const t = THEMES[theme], h = title(name, t, w);
  const l = list(items, PAD, h.y + 34, w - PAD * 2, phone ? phoneCols : cols, { fill: t.text });
  return { theme, height: l.y + PAD + 2, draw: () => h.svg + l.svg };
};

const stackTile = (name, theme, cols, phoneCols = 2) => (w, phone) => {
  const t = THEMES[theme], s = STACK[name], h = title(name, t, w), inner = w - PAD * 2;
  const columns = phone ? phoneCols : cols;
  // Icons line up with the columns of the list below them.
  const at = s.items.length ? list(s.items, PAD, 0, inner, columns, {}).starts : undefined;
  let y = h.y, svg = h.svg;
  if (s.icons.length) {
    const l = list(s.icons, PAD, y + 36, inner, phone ? 2 : cols, { at, f: 'medium', fill: t.strong, icons: true, lh: 29 });
    svg += l.svg; y = l.y;
  }
  if (s.items.length) {
    const l = list(s.items, PAD, y + 34, inner, columns, { fill: t.text });
    svg += l.svg; y = l.y;
  }
  return { theme, height: y + PAD + 2, draw: () => svg };
};

/** A regular field of dots pushed out of place by one intruder. */
const heroTile = (w, phone) => ({ theme: 'ink', height: phone ? 290 : 312, draw: (h) => {
  const t = THEMES.ink, size = phone ? 46 : 62, step = 22;
  const ix = Math.round(w * (phone ? 0.7 : 0.73)), iy = 92, fieldH = h - (phone ? 128 : 140);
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
    + `<g fill="#4C6C95">${dots}</g><g fill="#8FB4DC">${moved}</g><circle class="i" cx="${ix}" cy="${iy}" r="12" fill="${C.amber}"/>`
    + text('Jlaj Jain', PAD - 2, h - PAD - 40, { f: 'display', size, fill: t.title })
    + text('Known online as Intruder', PAD, h - PAD - 4, { size: 19, fill: t.text });
} });

const rolesTile = (w) => {
  const l = list(ROLES, PAD, PAD + 15, w - PAD * 2, 1, { f: 'medium', size: 16, lh: 28, fill: THEMES.sky.strong });
  const height = l.y + PAD;
  return { theme: 'sky', height, draw: (h) => `<g transform="translate(0 ${n((h - height) / 2)})">${l.svg}</g>` };
};

const ccioTile = () => ({ theme: 'ice', height: 112, draw: (h) =>
  text('CCIO', PAD, h / 2 + 6, { f: 'display', size: 32, fill: C.ink })
  + text('Cyber Crime Intervention Officer', PAD, h / 2 + 34, { fill: THEMES.ice.text }) });

const aboutTile = (w) => {
  const t = THEMES.ice, iw = w - PAD * 2;
  let p = para(ABOUT[0], PAD, PAD + 20, iw, { f: 'bold', size: 22, lh: 29, fill: t.title }), svg = p.svg;
  ABOUT.slice(1).forEach((s, i) => { p = para(s, PAD, p.y + (i ? 34 : 38), iw, { size: 15.5, lh: 23.5, fill: t.text }); svg += p.svg; });
  return { theme: 'ice', height: p.y + PAD + 2, draw: () => svg };
};

const projectHead = (name, t, w, y, size) => {
  const p = para(PROJECTS[name], PAD, y + 28, w, { size: 15, lh: 22.5, fill: t.text });
  return { svg: text(name, PAD - 1, y, { f: 'display', size, fill: t.title }) + p.svg, y: p.y };
};

const pebble = (x, y, rx, ry, rot, fill) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${n(x)} ${n(y)})" fill="${fill}"/>`;

/** PebbleSpace: a commit graph whose commits are pebbles. */
const pebbleSpaceTile = (w) => {
  const t = THEMES.sky, textH = projectHead('PebbleSpace', t, w - PAD * 2, 0, 28).y;
  return { theme: 'sky', height: 168 + textH + PAD, draw: (h) => {
    const top = h - PAD - 4 - textH, mid = (top - 30) / 2 + 22, up = mid - 46, s = w / 434, X = (v) => n(v * s);
    return `<g fill="none" stroke="${C.ink}" stroke-width="3"><path d="M0 ${n(mid)}H${w}"/><path d="M${X(96)} ${n(mid)}C${X(130)} ${n(mid)} ${X(124)} ${n(up)} ${X(164)} ${n(up)}H${X(258)}C${X(298)} ${n(up)} ${X(292)} ${n(mid)} ${X(326)} ${n(mid)}"/></g>`
      + [[44, mid, 14, 11, -12, C.ink], [96, mid, 18, 14, 10, C.ink], [168, up, 16, 12, -8, '#FFFFFF'], [252, up, 20, 15, 12, '#FFFFFF'], [206, mid, 13, 10, 8, C.ink], [326, mid, 24, 18, -10, C.ink], [396, mid, 13, 10, 14, C.ink]]
        .map(([x, ...rest]) => pebble(x * s, ...rest)).join('')
      + projectHead('PebbleSpace', t, w - PAD * 2, top, 28).svg;
  } };
};

const artTile = (name, theme, art) => (w) => {
  const p = projectHead(name, THEMES[theme], w - PAD * 2 - 92, PAD + 18, 21);
  return { theme, height: p.y + PAD + 2, draw: (h) => p.svg + art(w - PAD - 36, h / 2) };
};

/** PebbleNest: pebbles gathered in a nest. */
const nestArt = (cx, cy) => `<g fill="none" stroke="#4C78AC" stroke-width="3" stroke-linecap="round"><path d="M${n(cx - 36)} ${n(cy + 2)}a36 30 0 0 0 72 0"/><path d="M${n(cx - 27)} ${n(cy + 4)}a27 20 0 0 0 54 0"/></g>`
  + pebble(cx + 1, cy - 18, 11, 8, 0, '#FFFFFF') + pebble(cx - 12, cy - 2, 13, 10, -14, C.sky) + pebble(cx + 13, cy, 12, 9, 12, C.ice);

/** Auralis: an audio waveform. */
const waveArt = (cx, cy) => [14, 34, 58, 82, 50, 68, 30, 12].map((v, i) => `<rect x="${n(cx - 37 + i * 10)}" y="${n(cy - v / 2)}" width="5" height="${v}" rx="2.5" fill="${C.sky}"/>`).join('');

/** Quantum Host: each service is a unit in a server rack. */
const rackTile = (w, phone) => {
  const rw = phone ? w - PAD * 2 : 252, unit = 27;
  const t = THEMES.ink, big = { f: 'display', size: 34, fill: t.title };
  const p = phone ? projectHead('Quantum Host', t, rw, PAD + 18, 21) : {
    svg: text('Quantum', PAD - 1, PAD + 28, big) + text('Host', PAD - 1, PAD + 68, big)
      + para(PROJECTS['Quantum Host'], PAD, PAD + 104, w - PAD * 3 - rw, { size: 15, lh: 22.5, fill: t.text }).svg };
  const rackH = HOSTING.length * (unit + 4) - 4, ry = phone ? p.y + 22 : PAD, rx = w - PAD - rw;
  return { theme: 'ink', height: ry + rackH + PAD, draw: (h) => {
    const u = (h - ry - PAD + 4) / HOSTING.length - 4;
    return p.svg + HOSTING.map((s, i) => {
      const y = ry + i * (u + 4);
      return `<rect x="${rx}" y="${n(y)}" width="${rw}" height="${n(u)}" rx="5" fill="#1B355C"/>` + text(s, rx + 12, y + u / 2 + 5, { size: 14.5, fill: '#E4EEF8' }) + `<circle cx="${rx + rw - 14}" cy="${n(y + u / 2)}" r="3" fill="${C.sky}"/>`;
    }).join('');
  } };
};

const aiTile = (w, phone) => {
  const t = THEMES.ice, p = projectHead('AI Infrastructure', t, w - PAD * 2, PAD + 18, 21);
  const l = list(AI_SYSTEMS, PAD, p.y + 34, w - PAD * 2, phone ? 2 : 1, { f: 'medium', size: phone ? 14 : 15, lh: 24, fill: t.strong });
  return { theme: 'ice', height: l.y + PAD + 2, draw: () => p.svg + l.svg };
};

const mottoTile = (w) => ({ theme: 'ink', height: 136, draw: (h) => MOTTO.map(([a, b], i) => {
  const small = w < 400, y = h / 2 - 10 + i * 40, size = small ? 18 : 22, x2 = PAD + (small ? 205 : 240);
  return text(a, PAD, y, { f: 'display', size, fill: '#FFFFFF' })
    + `<path d="M${n(PAD + measure(a, 'display', size) + 12)} ${n(y - 7)}H${x2 - 14}m-6 -6l6 6l-6 6" fill="none" stroke="#6F95C2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    + text(b, x2, y, { f: 'display', size, fill: C.sky });
}).join('') });

const signatureTile = (w) => {
  const t = THEMES.deep, p = para(SIGNATURE, PAD, PAD + 18, w - PAD * 2, { f: 'medium', size: 19, lh: 27, fill: t.title });
  return { theme: 'deep', height: p.y + 34 + PAD, draw: (h) => p.svg + text(CREDIT, PAD, h - PAD - 2, { size: 14.5, fill: t.text }) };
};

/* ---------- layout ---------- */

function place(tile, x, y, w, h, phone) {
  const t = tile(w, phone), id = `c${Math.round(x)}-${Math.round(y)}`;
  if (h < t.height - 0.5) throw new Error('Tile is shorter than its content');
  const box = `width="${n(w)}" height="${n(h)}"`;
  return `<g transform="translate(${n(x)} ${n(y)})"><clipPath id="${id}"><rect ${box} rx="${R}"/></clipPath><rect ${box} rx="${R}" fill="${THEMES[t.theme].bg}"/><g clip-path="url(#${id})">${t.draw(h)}</g></g>`;
}
function svgDoc(w, h, body) {
  const defs = [...glyphs.values()].filter((g) => body.includes(`"#${g.id}"`)).map((g) => `<path id="${g.id}" d="${g.d}"/>`).join('');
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

strip('hero', [[cell(584, heroTile), cell(284, rolesTile, ccioTile)]]);
strip('about', [[cell(556, aboutTile), cell(312, listTile('Areas of expertise', EXPERTISE, 'ink', 1))]]);
strip('projects', [
  [cell(434, pebbleSpaceTile), cell(434, artTile('PebbleNest', 'ink', nestArt), artTile('Auralis', 'deep', waveArt))],
  [cell(556, rackTile), cell(312, aiTile)],
]);
strip('stack', [
  [cell(434, stackTile('Languages', 'ice', 3)), cell(434, stackTile('Frontend', 'ink', 3))],
  [cell(608, stackTile('Backend and APIs', 'ink', 3)), cell(260, stackTile('AI and automation', 'sky', 1))],
  [cell(340, stackTile('Databases and storage', 'deep', 2)), cell(528, stackTile('Cloud and DevOps', 'ice', 3))],
  [cell(434, stackTile('Networking and cyber analysis', 'ink', 2)), cell(434, stackTile('Security engineering', 'deep', 2))],
]);
strip('next', [
  [cell(364, listTile('Goals for 2026', GOALS, 'sky', 1)), cell(504, listTile('Current interests', INTERESTS, 'ice', 2))],
  [cell(434, mottoTile), cell(434, signatureTile)],
]);

// Link pills. Each image is a quarter of the row with its share of the gap built in, so four fill 100%.
LINKS.forEach((l, i) => {
  for (const phone of [false, true]) {
    const total = phone ? PHONE : DESKTOP, g = phone ? 8 : GAP, q = total / 4, pw = (total - 3 * g) / 4, ph = phone ? 68 : 56;
    const x = i * (pw + g) - i * q, th = THEMES[l.href ? 'deep' : 'ice'], size = phone ? 13.5 : 17;
    const start = x + (pw - measure(l.label, 'medium', size) - 30) / 2;
    const inner = phone
      ? icon(l.icon, x + pw / 2 - 11, 12, 22, th.title) + text(l.label, x + pw / 2, 54, { f: 'medium', size, fill: th.title, anchor: 'middle' })
      : icon(l.icon, start, ph / 2 - 10, 20, th.title) + text(l.label, start + 30, ph / 2 + 6, { f: 'medium', size, fill: th.title });
    fs.writeFileSync(path.join(ASSETS, `link-${l.id}${phone ? '-phone' : ''}.svg`), svgDoc(q, ph + GAP, `<rect x="${n(x)}" width="${n(pw)}" height="${ph}" rx="${phone ? 20 : 28}" fill="${th.bg}"/>${inner}`));
  }
});

/* ---------- README ---------- */

// GitHub's sanitizer keeps <picture> intact only inside a block such as <div>.
// Keep it on one line: whitespace between the link pills would make the fourth one wrap.
const picture = (name, alt, width = '100%') => `<picture><source media="(max-width: 600px)" srcset="assets/${name}-phone.svg"><img align="top" width="${width}" src="assets/${name}.svg" alt="${alt}"></picture>`;
const bullets = (a) => a.map((s) => `- ${s}`).join('\n');
const stackText = Object.entries(STACK).map(([k, s]) => `**${k}:** ${[...s.icons.map((i) => i[1]), ...s.items].join(', ')}`).join('\n\n');

const readme = `<div>
${picture('hero', `Jlaj Jain, known online as Intruder. ${ROLES.join(', ')}, and CCIO (Cyber Crime Intervention Officer).`)}
${LINKS.map((l) => { const p = picture(`link-${l.id}`, l.href ? l.label : `Discord: ${l.label}`, '25%'); return l.href ? `<a href="${l.href}">${p}</a>` : p; }).join('')}
</div>

### About

<div>
${picture('about', 'About Jlaj Jain and areas of expertise. Full text at the end of this page.')}
</div>

### Projects

<div>
${picture('projects', 'Current projects: PebbleSpace, PebbleNest, Auralis, Quantum Host and AI Infrastructure. Full text at the end of this page.')}
</div>

### Tech stack

<div>
${picture('stack', `Tech stack: ${Object.keys(STACK).join(', ')}. Full text at the end of this page.`)}
</div>

### What's next

<div>
${picture('next', `Goals for 2026, current interests, and a motto: consistency leads to mastery, execution leads to results. ${SIGNATURE}`)}
</div>

<details>
<summary>Read this page as text</summary>

#### About

${ABOUT.join('\n\n')}

**Areas of expertise:** ${EXPERTISE.join(', ')}

#### Projects

${['PebbleSpace', 'PebbleNest', 'Auralis'].map((k) => `**${k}:** ${PROJECTS[k]}`).join('\n\n')}

**Quantum Host:** ${PROJECTS['Quantum Host']} Includes ${HOSTING.join(', ')}.

**AI Infrastructure:** ${PROJECTS['AI Infrastructure']} Includes ${AI_SYSTEMS.join(', ')}.

#### Tech stack

${stackText}

#### Goals for 2026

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

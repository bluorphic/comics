const CATS = [
  { n: "Superhero & Action/Adventure", h: 10, a: ["Crimson", "Iron", "Storm", "Shadow", "Rising", "Final", "Silent", "Burning", "Steel", "Thunder"], b: ["Guardian", "Vanguard", "Strike Force", "Blade", "Legion"] },
  { n: "Science Fiction & Fantasy", h: 150, a: ["Neon", "Lost", "Eternal", "Starlit", "Quantum", "Forgotten", "Hollow", "Astral", "Ember", "Crystal"], b: ["Kingdom", "Frontier", "Dragon Gate", "Orbit", "Chronicle"] },
  { n: "Horror, Thriller & Mystery/Crime", h: 280, a: ["Midnight", "Whispering", "Cold", "Vanishing", "Black", "Dead", "Broken", "Pale", "Locked", "Hidden"], b: ["Manor", "Case File", "Witness", "Alley", "Lullaby"] },
  { n: "Comedy, Humor & Slice of Life", h: 45, a: ["Lucky", "Sleepy", "Noisy", "Sunny", "Clumsy", "Cozy", "Awkward", "Lazy", "Happy", "Tiny"], b: ["Café", "Roommates", "Club", "Weekend", "Neighbors"] },
  { n: "Non-Fiction & Autobiographical", h: 200, a: ["My", "Our", "Her", "His", "A Doctor’s", "A Farmer’s", "A Runner’s", "A Teacher’s", "An Immigrant’s", "A Pilot’s"], b: ["First Year", "Long Road", "Diary", "True Story", "Journey"] },
  { n: "Romance & Drama", h: 330, a: ["Last", "Secret", "Gentle", "Summer", "Winter", "Promised", "Distant", "Quiet", "Blooming", "Second"], b: ["Letter", "Confession", "Train Home", "Spring", "Heartbeat"] }
];

const rng = s => () => {
  s |= 0;
  s = s + 0x6D2B79F5 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};

CATS.forEach((c, ci) => {
  c.comics = Array.from({ length: 50 }, (_, i) => ({
    id: ci * 50 + i,
    title: c.a[i % 10] + " " + c.b[Math.floor(i / 10)],
    pages: 50 + ((i * 7 + ci * 3) % 11),
    h: (c.h + i * 6) % 360,
    cat: ci
  }));
});

const LAY = [
  ["1fr 1fr", "1.2fr 1fr .8fr", "'a a' 'b c' 'd d'"],
  ["1fr", "1fr 1fr 1fr", "'a' 'b' 'c'"],
  ["1fr 1fr", "1fr 1fr 1fr", "'a b' 'c c' 'd e'"],
  ["1fr 1fr", "1.4fr 1fr", "'a b' 'c c'"]
];

const app = document.getElementById("app");
const NM = ["Akira", "Hana", "Ren", "Yuki", "Kaito", "Mei", "Sora", "Aoi", "Daichi", "Rin", "Haru", "Emi"];
const HC = ["#1a1411", "#3b2a1e", "#6b4423", "#a8793f", "#c9a56a", "#7d7d80", "#8a3b20"];
const SK = ["#f6d5bd", "#e8b998", "#c98f66", "#8d5a3b", "#5e3b26"];
const CL = ["#2f4a6b", "#7a2f3a", "#2f5b4a", "#8a6a3a", "#4a4a5a", "#1f1f24"];
const SKY = [
  ["#ff9a3c", "#3a1c71"],
  ["#0b1a4a", "#6b3fa0"],
  ["#0a0a14", "#2a2440"],
  ["#ffe9b8", "#ffb88c"],
  ["#8fd3ff", "#e8f6ff"],
  ["#ffc2d8", "#ff8fa3"]
];

const ACTS = [
  "Opening & Everyday Life",
  "The Turning Point",
  "Rising Stakes & Secrets",
  "The Climax",
  "Aftermath & Resolution"
];

const GENRE_BEATS = [
  [
    "{a} keeps watch over the lower districts while {b} tracks unusual power surges.",
    "An alarm sounds across the harbor as {t} threatens the city grid.",
    "{c} shares intel from the archives while {d} warns of a trap.",
    "At daybreak, {a} and {b} confront the threat head-on.",
    "The skyline calms, and {a} vows to guard tomorrow."
  ],
  [
    "Beyond the outer rim, {a} and {b} chart drifting sky-stones near {t}.",
    "A resonant signal pulls {b} toward an uncharted threshold.",
    "{c} deciphers old star-maps while {d} tests the rift stabilizer.",
    "Inside {t}, time folds as {a} reaches for the core.",
    "With balance restored, {a} and {b} set course for new horizons."
  ],
  [
    "Rain-slicked streets hide old secrets tied to {t}.",
    "A missing ledger points {a} and {b} toward a locked estate.",
    "{c} uncovers a contradictory alibi while {d} spots someone watching.",
    "Cornered in the dark, the truth behind {t} finally surfaces.",
    "The case closes on paper, though one last clue lingers."
  ],
  [
    "A quiet week turns chaotic when {b} brings {t} into the routine.",
    "A harmless shortcut spirals into a neighborhood-wide mix-up.",
    "{c} tries to keep score while {d} makes a bold suggestion.",
    "Everything comes to a head during the big community event.",
    "Laughter clears the air, and the crew plans round two."
  ],
  [
    "{a} reflects on the early days that shaped {t}.",
    "An unexpected setback tests {a} and {b} right at the start.",
    "{c} offers steady guidance while {d} brings a fresh perspective.",
    "Facing the hardest milestone yet, {a} pushes past every doubt.",
    "Looking back, every detour added meaning to {t}."
  ],
  [
    "A chance meeting sets {a} and {b} on a path shaped by {t}.",
    "Unspoken words create distance just as plans begin to shift.",
    "{c} encourages honesty while {d} helps clear the air.",
    "Under changing skies, {a} and {b} finally say what matters.",
    "A new chapter begins with quiet hope and clarity."
  ]
];

const LINE_POOL = [
  ["{a}: Something feels different about {t} today.", "{b}: Keep your guard up, {a}.", "{c}: I mapped the route ahead.", "{d}: Don't look back now."],
  ["{b}: Look there—we can't ignore this.", "{a}: Then we move together.", "{d}: That wasn't part of the plan.", "{c}: Stay close and watch the timing."],
  ["{c}: Every piece connects back to {t}.", "{d}: Are you sure about that?", "{a}: There's only one way to find out.", "{b}: I'm right behind you."],
  ["{a}: This is where we finish it!", "{b}: On your mark, {a}!", "{d}: Hold steady—almost there!", "{c}: We've got this covered."],
  ["{b}: We actually pulled it off.", "{a}: Better than we expected.", "{c}: Not a bad ending at all.", "{d}: Same time next week?"]
];

let gid = 0;

const fill = (s, cs, m) => s
  .replace(/\{a\}/g, cs.a.n)
  .replace(/\{b\}/g, cs.b.n)
  .replace(/\{c\}/g, cs.c.n)
  .replace(/\{d\}/g, cs.d.n)
  .replace(/\{t\}/g, m.title);

function cast(m) {
  const r = rng(m.id + 7);
  const pk = a => a[Math.floor(r() * a.length)];
  const mk = () => ({
    n: pk(NM),
    hair: pk(HC),
    skin: pk(SK),
    cl: pk(CL),
    st: Math.floor(r() * 4),
    gl: r() < 0.25,
    bd: r() < 0.3,
    ag: r() < 0.3,
    eye: pk(["#3b2a1e", "#5a3825", "#4a6b8a", "#4f6b45"])
  });
  const a = mk(), b = mk(), c = mk(), d = mk();
  [b, c, d].forEach(x => {
    while ([a, b, c, d].some(y => y !== x && y.n === x.n)) x.n = pk(NM);
  });
  return { a, b, c, d };
}

const SC = [
  r => {
    let s = "";
    for (let i = 0; i < 7; i++) {
      const h = 40 + r() * 80;
      s += `<rect x="${i * 30 - 5}" y="${200 - h}" width="26" height="${h}" fill="#1a1230" opacity=".85"/>`;
    }
    return s;
  },
  r => {
    let s = "";
    for (let i = 0; i < 25; i++) s += `<circle cx="${r() * 200}" cy="${r() * 120}" r="${r() * 1.6 + 0.4}" fill="#fff"/>`;
    return s + `<circle cx="150" cy="50" r="28" fill="#e8b6ff"/><ellipse cx="150" cy="50" rx="46" ry="8" fill="none" stroke="#fff" stroke-width="2"/>`;
  },
  r => `<circle cx="${60 + r() * 80}" cy="45" r="26" fill="#f2f0d8"/><path d="M20 200L28 110L24 90M28 110L45 95M180 200L172 120L180 95M172 120L155 105" stroke="#000" stroke-width="5" fill="none"/><ellipse cx="100" cy="190" rx="130" ry="20" fill="#fff" opacity=".12"/>`,
  r => `<rect x="110" y="30" width="70" height="70" fill="#bfe6ff" stroke="#6b4a2f" stroke-width="5"/><path d="M145 30V100M110 65H180" stroke="#6b4a2f" stroke-width="3"/><rect y="165" width="200" height="35" fill="#a8743f"/><circle cx="25" cy="150" r="14" fill="#3c9a50"/>`,
  r => `<circle cx="${40 + r() * 120}" cy="45" r="22" fill="#fff6a8"/><path d="M0 150Q50 110 100 145T200 130V200H0Z" fill="#4fae6a"/>`,
  r => {
    let s = "";
    for (let i = 0; i < 14; i++) s += `<circle cx="${r() * 200}" cy="${r() * 180}" r="${2 + r() * 3}" fill="#fff" opacity=".85"/>`;
    return s + `<path d="M0 30Q60 50 120 20T200 40" stroke="#6b3b2a" stroke-width="6" fill="none"/>`;
  }
];

const sh = (h, f) => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(h.substr(i, 2), 16) * f)).toString(16).padStart(2, "0")).join("");

function person(x, y, sc, c, mood, flip) {
  const B = [[13, 12], [11, 14], [9, 9], [14, 11]][mood];
  const M = ["M-6 43Q0 46 6 43", "M-6 43.5L6 43.5", "M-5 42Q0 52 5 42Z", "M-6 45Q0 41 6 45"][mood];
  const H = c.hair, K = c.skin, D = sh(K, 0.6);
  const uid = "p" + (gid++);
  const kid = "k" + uid, hid = "h" + uid;
  const lip = sh(K, 0.8).replace(/^#(..)(..)(..)$/, (a, r, g, b) => "#" + Math.min(255, parseInt(r, 16) + 40).toString(16).padStart(2, "0") + g + b);
  const e = ex => `<path d="M${ex - 7.5} 24.5Q${ex} 18.5 ${ex + 7.5} 24.5Q${ex} 28.5 ${ex - 7.5} 24.5Z" fill="#f1ecea"/><circle cx="${ex}" cy="23.8" r="3.6" fill="${c.eye}" stroke="${sh(c.eye, 0.5)}" stroke-width=".6"/><circle cx="${ex}" cy="23.8" r="1.5" fill="#000"/><circle cx="${ex + 1.1}" cy="22.7" r=".9" fill="#fff"/><path d="M${ex - 8} 24Q${ex} 17 ${ex + 8} 24" stroke="#1a1210" stroke-width="1.8" fill="none"/><path d="M${ex - 6} 20.5Q${ex} 17.5 ${ex + 6} 20.5" stroke="${D}" stroke-width=".8" fill="none"/><path d="M${ex - 6} 27Q${ex} 29.5 ${ex + 6} 27" stroke="${D}" stroke-width=".6" fill="none" opacity=".6"/>`;
  const top = c.st == 2 ? "M-23 20Q-28 -15 2 -14Q28 -12 22 18Q16 0 4 -2Q-10 4 -23 20Z" : "M-22 18Q-27 -14 0 -13Q27 -14 22 18Q20 6 10 1Q-4 7 -22 18Z";
  const back = c.st == 1 ? `<path d="M-25 10Q-30 50 -22 78L-8 60L8 60L22 78Q30 50 25 10Q0 -16 -25 10Z" fill="url(#${hid})" stroke="#111" stroke-width="1.2"/>` : "";
  const bun = c.st == 3 ? `<circle cx="0" cy="-14" r="9" fill="url(#${hid})" stroke="#111" stroke-width="1.2"/>` : "";
  return `<g transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})"><radialGradient id="${kid}" cx=".4" cy=".38" r=".75"><stop offset="0" stop-color="${sh(K, 1.07)}"/><stop offset=".6" stop-color="${K}"/><stop offset="1" stop-color="${sh(K, 0.72)}"/></radialGradient><linearGradient id="${hid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sh(H, 1.6)}"/><stop offset=".5" stop-color="${H}"/><stop offset="1" stop-color="${sh(H, 0.6)}"/></linearGradient>${back}<path d="M-34 92Q-36 62 -14 55L0 62L14 55Q36 62 34 92Z" fill="${c.cl}" stroke="#111" stroke-width="1.6"/><path d="M-20 66Q-26 80 -26 92" stroke="#fff" stroke-opacity=".12" stroke-width="3" fill="none"/><path d="M14 56Q34 64 34 92L22 92Q26 70 14 56Z" fill="#000" opacity=".2"/><path d="M-8 40L-9 57L0 64L9 57L8 40Z" fill="url(#${kid})" stroke="#111" stroke-width="1.2"/><path d="M-14 55L-4 60L-10 70ZM14 55L4 60L10 70Z" fill="${sh(c.cl, 1.3)}" stroke="#111" stroke-width="1"/><path d="M-9 46Q0 56 9 46L8 40L-8 40Z" fill="#000" opacity=".22"/><ellipse cx="-21" cy="24" rx="3" ry="5" fill="url(#${kid})" stroke="#2a1a14" stroke-width="1"/><ellipse cx="21" cy="24" rx="3" ry="5" fill="url(#${kid})" stroke="#2a1a14" stroke-width="1"/><path d="M-21 14Q-22 -6 0 -6Q22 -6 21 14Q21 30 13 40Q6 47 0 47Q-6 47 -13 40Q-21 30 -21 14Z" fill="url(#${kid})" stroke="#2a1a14" stroke-width="1.4"/><path d="M8 -4Q22 6 20 28Q16 44 2 47Q13 36 12 22Z" fill="#000" opacity=".1"/><ellipse cx="-12" cy="33" rx="6" ry="4" fill="#d9776f" opacity=".14"/><ellipse cx="12" cy="33" rx="6" ry="4" fill="#d9776f" opacity=".14"/>${e(-9)}${e(9)}<path d="M-17 ${B[0]}Q-11 ${B[0] - 3} -5 ${B[1]}M17 ${B[0]}Q11 ${B[0] - 3} 5 ${B[1]}" stroke="${sh(H, 0.9)}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-1 22Q-3 30 -4 34Q0 38 4 34Q3 32 2 30" stroke="${D}" stroke-width="1.1" fill="none"/><path d="M3 24Q6 32 4 35Q1 36 2 30Z" fill="#000" opacity=".07"/><ellipse cx="-2.2" cy="35.5" rx="1.1" ry=".7" fill="${D}"/><ellipse cx="2.2" cy="35.5" rx="1.1" ry=".7" fill="${D}"/>${mood == 2 ? "" : `<path d="M-5.5 43.5Q0 48 5.5 43.5Q0 45 -5.5 43.5Z" fill="${lip}" opacity=".85"/>`}<path d="${M}" stroke="#6a2f33" stroke-width="1.4" fill="${mood == 2 ? "#5a1a24" : "none"}"/><path d="${top}" fill="url(#${hid})" stroke="#111" stroke-width="1.2"/><path d="M-14 -8Q-4 0 -2 10M0 -12Q6 0 6 8M12 -8Q16 0 14 10" stroke="${sh(H, 1.8)}" stroke-opacity=".35" stroke-width=".9" fill="none"/>${bun}${c.gl ? `<g fill="none" stroke="#222" stroke-width="1.3"><rect x="-16" y="19" width="13" height="10" rx="3"/><rect x="3" y="19" width="13" height="10" rx="3"/><path d="M-3 23H3"/></g>` : ""}${c.bd && c.st != 1 && c.st != 3 ? `<path d="M-17 30Q-14 46 0 49Q14 46 17 30Q12 38 0 38Q-12 38 -17 30Z" fill="${H}" opacity=".55"/>` : ""}${c.ag ? `<path d="M-12 10Q0 7 12 10M-9 18Q-14 20 -12 22M9 18Q14 20 12 22" stroke="${D}" stroke-width=".7" fill="none" opacity=".7"/>` : ""}</g>`;
}

function panelSvg(cs, g, r, mood, flip, shot, fx) {
  const uid = "s" + (gid++);
  const id = "g" + uid, bl = "b" + uid, vg = "v" + uid;
  const [c1, c2] = SKY[g], shv = shot ?? r();
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="${bl}"><feGaussianBlur stdDeviation="1.6"/></filter><radialGradient id="${vg}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs><rect width="200" height="200" fill="url(#${id})"/><g filter="url(#${bl})">${SC[g](r)}</g>`;
  if (fx) {
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 6.283;
      s += `<line x1="${100 + Math.cos(a) * 60}" y1="${100 + Math.sin(a) * 60}" x2="${100 + Math.cos(a) * 160}" y2="${100 + Math.sin(a) * 160}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
    }
  }
  const P = [cs.a, cs.b, cs.c, cs.d];
  const i1 = Math.floor(r() * 4), i2 = (i1 + 1 + Math.floor(r() * 3)) % 4;
  const A = P[i1], Bc = P[i2];
  if (shv < 0.4) s += person(100, 60, 1.5, A, mood, flip);
  else if (shv < 0.75) s += person(58, 80, 1, A, mood, false) + person(142, 80, 1, Bc, mood, true);
  else s += person(45, 115, 0.6, A, mood, false) + person(100, 115, 0.6, Bc, mood, false) + person(155, 115, 0.6, P[[0, 1, 2, 3].find(x => x != i1 && x != i2)], mood, true);
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${s}<rect width="200" height="200" fill="url(#${vg})"/></svg>`;
}

function coverSvg(m) {
  const r = rng(m.id + 3);
  return panelSvg(cast(m), m.cat, r, r() < 0.5 ? 0 : 2, false, 0.1, true);
}

function buildStory(m, cs) {
  const g = m.cat;
  const beats = GENRE_BEATS[g];
  const premise = `${fill(beats[0], cs, m)} ${fill(beats[4], cs, m)}`;
  const pages = Array.from({ length: m.pages }, (_, p) => {
    const st = Math.min(4, Math.floor((p / m.pages) * 5));
    const act = ACTS[st];
    const beat = fill(beats[st], cs, m);
    const pool = LINE_POOL[st];
    const lines = [
      `Page ${p + 1} (${act}): ${beat}`,
      fill(pool[(p) % pool.length], cs, m),
      fill(pool[(p + 1) % pool.length], cs, m),
      fill(pool[(p + 2) % pool.length], cs, m),
      fill(pool[(p + 3) % pool.length], cs, m)
    ];
    return { lines, beat };
  });
  return { premise, pages };
}

function lay(m, p) {
  const r = rng(m.id * 100 + p);
  const L = LAY[Math.floor(r() * LAY.length)];
  return { r, L, names: [...new Set(L[2].split(/[\s']+/).filter(x => x.length === 1))] };
}

function home() {
  app.innerHTML = `<h2>Choose your genre</h2><div class="grid">${CATS.map((c, i) => `<button class="cat raise" data-c="${i}"><h3>${c.n}</h3><small>${c.comics.length} comics</small></button>`).join("")}</div>`;
  app.querySelectorAll(".cat").forEach(b => b.onclick = () => cat(+b.dataset.c));
  scrollTo(0, 0);
}

function cat(i) {
  const c = CATS[i];
  app.innerHTML = `<p><button class="btn" id="back">← Genres</button></p><h2>${c.n}</h2><div class="cgrid">${c.comics.map(m => `<button class="card raise" data-m="${m.id}"><div class="cover">${coverSvg(m)}<span>${m.title}</span></div><p>${m.pages} pages</p></button>`).join("")}</div>`;
  document.getElementById("back").onclick = home;
  app.querySelectorAll(".card").forEach(b => b.onclick = () => read(+b.dataset.m));
  scrollTo(0, 0);
}

function read(id) {
  const m = CATS[Math.floor(id / 50)].comics[id % 50];
  const g = m.cat;
  const cs = cast(m);
  const story = buildStory(m, cs);
  let p = 0;

  app.innerHTML = `<p><button class="btn" id="back">← ${CATS[g].n}</button></p><h2>${m.title}</h2><div id="reader"><p class="syn" id="syn">${story.premise}</p><div id="pg"></div><div class="ctl"><button class="btn" id="pv">← Prev</button><span id="ct"></span><button class="btn" id="nx">Next →</button></div><p class="note" id="beat"></p></div>`;

  const pg = document.getElementById("pg");
  const ct = document.getElementById("ct");
  const beatEl = document.getElementById("beat");
  const pv = document.getElementById("pv");
  const nx = document.getElementById("nx");

  const draw = () => {
    const { r, L, names } = lay(m, p);
    const st = Math.min(4, Math.floor((p / m.pages) * 5));
    const pageData = story.pages[p];
    pg.innerHTML = `<div class="page" style="grid-template-columns:${L[0]};grid-template-rows:${L[1]};grid-template-areas:${L[2]}">${names.map((a, k) => {
      const mood = r() < 0.3 ? Math.floor(r() * 4) : [0, 2, 3, 1, 0][st];
      const txt = pageData.lines[k] || pageData.lines[pageData.lines.length - 1];
      return `<div class="panel" style="grid-area:${a}">${panelSvg(cs, g, r, mood, r() < 0.5, undefined, st == 3)}<i class="${k ? "" : "nar"}">${txt}</i></div>`;
    }).join("")}</div>`;
    ct.textContent = `${p + 1} / ${m.pages}`;
    beatEl.textContent = pageData.beat;
  };

  pv.onclick = () => { p = Math.max(0, p - 1); draw(); };
  nx.onclick = () => { p = Math.min(m.pages - 1, p + 1); draw(); };
  document.onkeydown = e => {
    if (!document.getElementById("pg")) return;
    if (e.key === "ArrowRight") nx.click();
    if (e.key === "ArrowLeft") pv.click();
  };
  document.getElementById("back").onclick = () => cat(g);
  draw();
  scrollTo(0, 0);
}

document.getElementById("home").onclick = home;
document.getElementById("theme").onclick = () => {
  const d = document.documentElement;
  const dk = matchMedia("(prefers-color-scheme:dark)").matches;
  const cur = d.dataset.theme || (dk ? "dark" : "light");
  d.dataset.theme = cur === "dark" ? "light" : "dark";
};

home();
setTimeout(() => document.getElementById("splash").classList.add("hide"), 2200);

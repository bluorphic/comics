// ============================================================================
// BLUORPHIC ENGINE: 6 Genres x 50 Comics (300 Total) x 50-60 Unique Pages Each
// ============================================================================

// OPTIONAL: Add your own custom realistic human manga image paths/URLs here!
// Format: "genreId-comicNumber": "images/your-custom-cover.jpg"
const CUSTOM_COMIC_ART = {
  // Example: "superhero-1": "images/kael-vance.jpg"
};

// Curated Realistic Human Portrait & Cinematic Scene Library (for immediate live visuals)
const REALISTIC_HUMAN_PORTRAITS = {
  superhero: [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
  ],
  scifi: [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80"
  ],
  horror: [
    "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=800&q=80"
  ],
  comedy: [
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=800&q=80"
  ],
  nonfiction: [
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
  ],
  romance: [
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
  ]
};

// 6 Exact Genres Requested
const GENRES = [
  {
    id: "superhero",
    name: "Superhero & Action/Adventure",
    description: "Ordinary humans pushed beyond physical limits, vigilante protectors, and high-stakes urban battles rendered in realistic manga style.",
    banner: REALISTIC_HUMAN_PORTRAITS.superhero[0],
    titleAdj: ["Cobalt", "Azure", "Iron", "Vanguard", "Apex", "Solar", "Shadow", "Titan", "Aero", "Storm"],
    titleNoun: ["Sentinel", "Protocol", "Pulse", "Breaker", "Horizon", "Strider", "Shield", "Ascendant", "Vigil", "Phantom"],
    locations: ["Neo-Harbor Spire", "Sector 9 Rooftops", "The Aegis Subway", "Cobalt Bay Bridge", "Helios Reactor"],
    conflicts: ["stopping a kinetic meltdown", "exposing a corrupt defense syndicate", "mastering volatile bio-electric powers", "rescuing hostages from an orbital elevator"],
    sfx: ["KRAAAK!", "WHOOSH!", "SHING!", "BOOM!", "ZAP!"]
  },
  {
    id: "scifi",
    name: "Science Fiction & Fantasy",
    description: "Deep-space expeditions, cybernetic human memories, and ancient arcane bloodlines colliding across photorealistic worlds.",
    banner: REALISTIC_HUMAN_PORTRAITS.scifi[0],
    titleAdj: ["Astral", "Quantum", "Chrono", "Aether", "Cyber", "Void", "Starlight", "Obsidian", "Nebula", "Runic"],
    titleNoun: ["Odyssey", "Drifter", "Archive", "Covenant", "Relic", "Citadel", "Singularity", "Alchemy", "Gate", "Empire"],
    locations: ["Europa Ice Station", "The Astral Citadel", "New Kyoto Sub-Level", "Sunken Library of Oakhaven", "Starship Hyperion"],
    conflicts: ["decoding an ancient star-map", "preventing a timeline collapse", "awakening a dormant bloodline seal", "surviving on a terraformed frontier moon"],
    sfx: ["VWOOM!", "BZZZT!", "KRA-THOOM!", "SHIMMER!", "PULSE!"]
  },
  {
    id: "horror",
    name: "Horror, Thriller & Mystery/Crime",
    description: "Psychological cat-and-mouse investigations, locked-room murders, and eerie paranormal phenomena haunting real people.",
    banner: REALISTIC_HUMAN_PORTRAITS.horror[0],
    titleAdj: ["Silent", "Crimson", "Midnight", "Hollow", "Whispers of", "Broken", "Vanishing", "Cold", "Grim", "Pale"],
    titleNoun: ["Alibi", "Witness", "Manor", "Precinct", "Mirror", "Signal", "Trace", "Asylum", "Cipher", "Dossier"],
    locations: ["Blackwood Forensic Lab", "Pier 14 Fog Docks", "St. Jude Abandoned Ward", "The Glass Penthouse", "Rain-Soaked 4th Street"],
    conflicts: ["unmasking a serial copycat", "surviving 72 hours inside a sealed estate", "tracing an untraceable dark-web broadcast", "solving a 20-year-old cold case"],
    sfx: ["CREEEAK!", "THUMP-THUMP!", "CLICK!", "GASP!", "SHATTER!"]
  },
  {
    id: "comedy",
    name: "Comedy, Humor & Slice of Life",
    description: "Heartwarming everyday friendships, chaotic apartment roommates, culinary rivalries, and relatable human misadventures.",
    banner: REALISTIC_HUMAN_PORTRAITS.comedy[0],
    titleAdj: ["Overtime", "Sunny", "Chaotic", "Late-Night", "Accidentally", "Corner", "Broke", "Espresso", "Weekend", "Second-Hand"],
    titleNoun: ["Ramen", "Roommates", "Bookshop", "Train", "Bakery", "Club", "Dilemma", "Playlist", "Studio", "Neighbors"],
    locations: ["Bluebird Corner Café", "Apartment 4B", "Downtown Night Market", "24-Hour Laundromat", "Riverside Art College"],
    conflicts: ["saving a family ramen shop from closure", "surviving a disastrous group vacation", "winning an amateur neighborhood cook-off", "hiding a stray dog from a strict landlord"],
    sfx: ["HAHAHA!", "SIZZLE!", "SPLASH!", "DING!", "CRASH!"]
  },
  {
    id: "nonfiction",
    name: "Non-Fiction & Autobiographical",
    description: "True-to-life journeys of resilience, investigative journalism, medical breakthroughs, and deeply personal human memoirs.",
    banner: REALISTIC_HUMAN_PORTRAITS.nonfiction[0],
    titleAdj: ["Unwritten", "True", "Beyond", "Quiet", "First", "Unbroken", "Voices of", "Lines of", "Living", "Paper"],
    titleNoun: ["Memoir", "Horizon", "Dispatch", "Testimony", "Footsteps", "Journal", "Roots", "Bridges", "Truth", "Canvas"],
    locations: ["Metro Newsroom", "Himalayan Base Camp", "City General ER", "The Old Printing Press", "Harbor Immigration Pier"],
    conflicts: ["publishing an exposé against corporate pressure", "rebuilding life after moving to a new country", "documenting frontline emergency doctors", "tracing three generations of family letters"],
    sfx: ["TAP-TAP!", "FLIP!", "RUSTLE!", "CLICK!", "ECHO!"]
  },
  {
    id: "romance",
    name: "Romance & Drama",
    description: "Second-chance encounters, unspoken confessions, artistic ambition, and emotional crossroads with lifelike human expression.",
    banner: REALISTIC_HUMAN_PORTRAITS.romance[0],
    titleAdj: ["Rainy", "Velvet", "Autumn", "Unspoken", "Blue", "Golden", "Distant", "Fading", "Secret", "Last"],
    titleNoun: ["Letters", "Symphony", "Promenade", "Promise", "Seasons", "Nocturne", "Heartbeats", "Encore", "Tide", "Serenade"],
    locations: ["Conservatory Concert Hall", "Kyoto Autumn Bridge", "Observatory Hill", "Rainy Train Platform", "Botanical Glasshouse"],
    conflicts: ["reuniting after seven years apart", "choosing between a world tour and true love", "writing anonymous letters through a shared library book", "healing old family rivalries"],
    sfx: ["BADUMP!", "DRIP-DROP!", "SWISH!", "SIGH...", "CHIME!"]
  }
];

// Realistic Human Character Name Pools (Multi-character casts)
const FIRST_NAMES = [
  "Kael", "Elena", "Marcus", "Sora", "Dante", "Maya", "Julian", "Hana", "Liam", "Nadia",
  "Devon", "Clara", "Rohan", "Tessa", "Kenji", "Amara", "Victor", "Linnea", "Mateo", "Zoe",
  "Adrian", "Mei", "Tariq", "Iris", "Noah", "Freya", "Caleb", "Yuki", "Damon", "selena"
];
const LAST_NAMES = [
  "Vance", "Mercer", "Takahashi", "Moreau", "Sato", "Sterling", "Reyes", "Kowalski", "Nair", "Bennett",
  "Lindqvist", "Castillo", "Sinclair", "Park", "Alvarez", "Cross", "Hayashi", "Okafor", "Volkov", "Chen"
];
const ROLES = [
  "Protagonist", "Tactical Partner", "Rival / Foil", "Mentor", "Lead Investigator", "Confidant"
];

// Generate 50 Unique Comics per Genre (300 Total)
const COMIC_DATABASE = {};

function buildCast(genreId, seed) {
  const portraits = REALISTIC_HUMAN_PORTRAITS[genreId];
  const castSize = 4 + (seed % 3); // 4 to 6 distinct realistic human characters per comic
  const cast = [];
  for (let i = 0; i < castSize; i++) {
    const fName = FIRST_NAMES[(seed * 3 + i * 7) % FIRST_NAMES.length];
    const lName = LAST_NAMES[(seed * 5 + i * 11) % LAST_NAMES.length];
    cast.push({
      name: `${fName} ${lName}`, role: ROLES[i \% ROLES.length], avatar: portraits[(seed + i) \% portraits.length] }); } return cast; }  GENRES.forEach((genre, gIdx) => { COMIC_DATABASE[genre.id] = []; for (let i = 1; i <= 50; i++) { const adj = genre.titleAdj[(i - 1) \% genre.titleAdj.length]; const noun = genre.titleNoun[Math.floor((i - 1) / 5) \% genre.titleNoun.length]; const subTag = i > 10 ? ` Vol. ${Math.ceil(i / 10)}` : "";
    const uniqueTitle = `${adj}${noun}${subTag}: Episode${i}`;

    const totalPages = 50 + ((i * 3 + gIdx) % 11); // Strictly 50 to 60 pages!
    const cast = buildCast(genre.id, i + gIdx * 50);
    const location = genre.locations[(i + gIdx) % genre.locations.length];
    const conflict = genre.conflicts[(i * 2 + gIdx) % genre.conflicts.length];

    const customKey = `${genre.id}-${i}`;
    const coverImg = CUSTOM_COMIC_ART[customKey] || cast[0].avatar;

    COMIC_DATABASE[genre.id].push({
      id: customKey,
      number: i,
      genreId: genre.id,
      genreName: genre.name,
      title: uniqueTitle,
      totalPages,
      cover: coverImg,
      cast,
      location,
      conflict,
      synopsis: `Set in ${location}, ${cast[0].name} and${cast[1].name} are thrust into ${conflict}. A ${totalPages}-page realistic manga drama.`
    });
  }
});

// ============================================================================
// NON-REPEATING 50-60 PAGE STORY GENERATOR FOR EACH COMIC
// ============================================================================
function generateUniquePageContent(comic, pageNum) {
  const total = comic.totalPages;
  const cast = comic.cast;
  const c1 = cast[pageNum % cast.length];
  const c2 = cast[(pageNum + 1) % cast.length];
  const c3 = cast[(pageNum + 2) % cast.length];
  const genreObj = GENRES.find(g => g.id === comic.genreId);
  const sfx = genreObj.sfx[(pageNum + comic.number) % genreObj.sfx.length];

  // 5 Distinct Story Acts across pages 1 to 60 so the plot progresses naturally
  let actName = "";
  let beat1 = "";
  let beat2 = "";
  let beat3 = "";

  if (pageNum <= 12) {
    actName = "Act I: The Inciting Spark";
    beat1 = `Page ${pageNum} •${comic.location}. ${c1.name} notices the first warning signs while${comic.conflict}.`;
    beat2 = `"Look closely at the evidence, ${c2.name}. None of this happened by coincidence—someone planned every move."`;
    beat3 = `"Then we don't have time to hesitate. Let's bring ${c3.name} in before the trail goes cold!"`;
  } else if (pageNum <= 25) {
    actName = "Act II: Rising Tension & Secrets";
    beat1 = `Page ${pageNum} • Deeper inside ${comic.location}, hidden motives surface between ${c2.name} and${c3.name}.`;
    beat2 = `"I kept this file hidden to protect you, ${c1.name}, but${comic.conflict} is bigger than both of us."`;
    beat3 = `"No more secrets between us! From this page forward, we face the truth together."`;
  } else if (pageNum <= 38) {
    actName = "Act III: The Turning Point";
    beat1 = `Page ${pageNum} • A sudden ambush at ${comic.location} forces${c1.name} to make an impossible split-second choice.`;
    beat2 = `"Hold the perimeter, ${c3.name}! If we lose ground right now, everything we fought for collapses!"`;
    beat3 = `"I won't back down—not when we are finally close to ${comic.conflict}!"`; } else if (pageNum <= 50) { actName = "Act IV: The Final Climax"; beat1 = `Page ${pageNum} • All ${cast.length} allies converge at the heart of${comic.location} for the decisive confrontation.`;
    beat2 = `"This ends tonight! Every choice led us directly to this exact moment, ${c2.name}!"`;
    beat3 = `"Give it everything you have! One final push will break through their defenses!"`;
  } else {
    actName = "Act V: Aftermath & New Horizon";
    beat1 = `Page ${pageNum} of${total} • Dawn breaks over ${comic.location} as the dust finally settles.`;
    beat2 = `"We actually made it through ${comic.conflict}... I can hardly believe it's over,${c1.name}."`;
    beat3 = `"One chapter closes today, ${c3.name}, but our real journey is only just beginning."`;
  }

  return {
    actName,
    panels: [
      {
        wide: true,
        character: c1,
        narration: beat1,
        dialogue: beat2,
        sfx
      },
      {
        wide: false,
        character: c2,
        narration: `Scene ${pageNum}B • Close-Up`, dialogue: beat3, sfx: "" }, { wide: false, character: c3, narration: `Scene ${pageNum}C • Counter-Reaction`,
        dialogue: `"Stay sharp, ${c1.name}—every second counts on Page${pageNum}!"`,
        sfx: ""
      }
    ]
  };
}

// ============================================================================
// UI NAVIGATION & RENDERING LOGIC
// ============================================================================
const splashScreen = document.getElementById("splash-screen");
const genreView = document.getElementById("genre-view");
const comicsView = document.getElementById("comics-view");
const genreGrid = document.getElementById("genre-grid");
const comicsGrid = document.getElementById("comics-grid");
const backBtn = document.getElementById("back-to-genres-btn");
const homeBtn = document.getElementById("home-btn");
const searchInput = document.getElementById("search-input");

const readerModal = document.getElementById("reader-modal");
const closeReaderBtn = document.getElementById("close-reader-btn");
const prevPageBtn = document.getElementById("prev-page-btn");
const nextPageBtn = document.getElementById("next-page-btn");
const pageSelect = document.getElementById("page-select");
const totalPagesLabel = document.getElementById("total-pages-label");
const mangaPageSheet = document.getElementById("manga-page-sheet");
const readerCastBar = document.getElementById("reader-cast-bar");

let activeGenreId = null;
let activeComic = null;
let currentPage = 1;

// Dismiss Bluorphic Splash Screen smoothly
window.addEventListener("DOMContentLoaded", () => {
  renderGenres();
  setTimeout(() => {
    splashScreen.classList.add("fade-out");
  }, 1550);
});

function renderGenres() {
  genreGrid.innerHTML = "";
  GENRES.forEach((genre) => {
    const card = document.createElement("div");
    card.className = "genre-card";
    card.innerHTML = `
      <img src="${genre.banner}" alt="${genre.name}" class="genre-banner-img" loading="lazy" />
      <div class="genre-card-body">
        <span class="genre-pill">50 COMICS • 50–60 PAGES EACH</span>
        <h3>${genre.name}</h3>
        <p>${genre.description}</p>
      </div>
    `;
    card.addEventListener("click", () => openGenre(genre.id));
    genreGrid.appendChild(card);
  });
}

function openGenre(genreId) {
  activeGenreId = genreId;
  const genre = GENRES.find(g => g.id === genreId);
  const comics = COMIC_DATABASE[genreId];

  document.getElementById("selected-genre-title").textContent = genre.name;
  document.getElementById("selected-genre-desc").textContent = genre.description;
  document.getElementById("selected-genre-count").textContent = `${comics.length} REALISTIC MANGA SERIES`;

  renderComicsList(comics);

  genreView.classList.add("hidden");
  comicsView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderComicsList(comics) {
  comicsGrid.innerHTML = "";
  comics.forEach((comic) => {
    const card = document.createElement("div");
    card.className = "comic-card";
    card.innerHTML = `
      <div class="comic-cover-wrap">
        <img src="${comic.cover}" alt="${comic.title}" class="comic-cover-img" loading="lazy" />
        <div class="manga-halftone-overlay"></div>
        <span class="comic-vol-tag">#${comic.number}</span>
        <span class="comic-page-badge">${comic.totalPages} Pages</span>
      </div>
      <div class="comic-info">
        <div>
          <h4>${comic.title}</h4>
          <div class="comic-lead">Starring: ${comic.cast[0].name} &${comic.cast[1].name}</div>
          <p class="comic-synopsis">${comic.synopsis}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openComicReader(comic));
    comicsGrid.appendChild(card);
  });
}

function openComicReader(comic) {
  activeComic = comic;
  currentPage = 1;

  document.getElementById("reader-comic-title").textContent = comic.title;
  totalPagesLabel.textContent = `of ${comic.totalPages}`;  // Populate page dropdown (1 to 50-60) pageSelect.innerHTML = ""; for (let p = 1; p <= comic.totalPages; p++) { const opt = document.createElement("option"); opt.value = p; opt.textContent = p; pageSelect.appendChild(opt); }  // Render cast bar readerCastBar.innerHTML = `<strong>Cast (${comic.cast.length} Characters):</strong>`;
  comic.cast.forEach(member => {
    const chip = document.createElement("div");
    chip.className = "cast-chip";
    chip.innerHTML = `
      <img src="${member.avatar}" alt="${member.name}" />
      <span><strong>${member.name}</strong> (${member.role})</span>
    `;
    readerCastBar.appendChild(chip);
  });

  renderMangaPage();
  readerModal.classList.remove("hidden");
}

function renderMangaPage() {
  if (!activeComic) return;
  const pageData = generateUniquePageContent(activeComic, currentPage);

  document.getElementById("reader-chapter-arc").textContent =
    `${pageData.actName} • Page ${currentPage} of ${activeComic.totalPages}`; pageSelect.value = currentPage;  prevPageBtn.disabled = currentPage <= 1; nextPageBtn.disabled = currentPage >= activeComic.totalPages;  mangaPageSheet.innerHTML = ""; pageData.panels.forEach(panel => { const panelEl = document.createElement("div"); panelEl.className = `manga-panel ${panel.wide ? "wide-panel" : ""}`;
    panelEl.innerHTML = `
      <img src="${panel.character.avatar}" alt="${panel.character.name}" class="panel-art" />
      <div class="panel-screentone"></div>
      <div class="narration-box">${panel.narration}</div>${panel.sfx ? `<div class="sfx-text">${panel.sfx}</div>` : ""}
      <div class="speech-bubble">
        <span class="speaker-name">${panel.character.name} •${panel.character.role}</span>
        <p class="speech-text">${panel.dialogue}</p>
      </div>
    `;
    mangaPageSheet.appendChild(panelEl);
  });
}

// Reader Controls
prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderMangaPage();
  }
});

nextPageBtn.addEventListener("click", () => {
  if (activeComic && currentPage < activeComic.totalPages) {
    currentPage++;
    renderMangaPage();
  }
});

pageSelect.addEventListener("change", (e) => {
  currentPage = parseInt(e.target.value, 10);
  renderMangaPage();
});

closeReaderBtn.addEventListener("click", () => {
  readerModal.classList.add("hidden");
  activeComic = null;
});

// Keyboard Left/Right Arrow Support in Reader
document.addEventListener("keydown", (e) => {
  if (!activeComic) return;
  if (e.key === "ArrowRight" && currentPage < activeComic.totalPages) {
    currentPage++;
    renderMangaPage();
  } else if (e.key === "ArrowLeft" && currentPage > 1) {
    currentPage--;
    renderMangaPage();
  } else if (e.key === "Escape") {
    readerModal.classList.add("hidden");
    activeComic = null;
  }
});

// Navigation Back to Genres
function goHome() {
  activeGenreId = null;
  searchInput.value = "";
  comicsView.classList.add("hidden");
  backBtn.classList.add("hidden");
  genreView.classList.remove("hidden");
}

backBtn.addEventListener("click", goHome);
homeBtn.addEventListener("click", goHome);

// Live Search Across All 300 Comics & Characters
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    if (activeGenreId) {
      openGenre(activeGenreId);
    } else {
      goHome();
    }
    return;
  }

  const allComics = Object.values(COMIC_DATABASE).flat();
  const filtered = allComics.filter(c =>
    c.title.toLowerCase().includes(query) ||
    c.genreName.toLowerCase().includes(query) ||
    c.cast.some(member => member.name.toLowerCase().includes(query))
  );

  document.getElementById("selected-genre-title").textContent = `Search Results for "${e.target.value}"`;
  document.getElementById("selected-genre-desc").textContent = `Showing matching realistic human manga series across all 6 Bluorphic genres.`;
  document.getElementById("selected-genre-count").textContent = `${filtered.length} MATCHES FOUND`;

  renderComicsList(filtered);
  genreView.classList.add("hidden");
  comicsView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
});

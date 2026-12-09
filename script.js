// ============================================================================
// BLUORPHIC ENGINE: 4K Ultra-HD Manga + Dynamic Mystery & Clues Tracker
// ============================================================================

const CUSTOM_COMIC_ART = {
  // Example: "superhero-1": "images/kael-vance-4k.jpg"
};

// 4K Ultra-HD (3840px wide, q=100) Realistic Human Portraits
const REALISTIC_HUMAN_PORTRAITS = {
  superhero: [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=3840&q=100"
  ],
  scifi: [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=3840&q=100"
  ],
  horror: [
    "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=3840&q=100"
  ],
  comedy: [
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=3840&q=100"
  ],
  nonfiction: [
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=3840&q=100"
  ],
  romance: [
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=3840&q=100",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=3840&q=100"
  ]
};

const GENRES = [
  {
    id: "superhero",
    name: "Superhero & Action/Adventure",
    description: "Ordinary humans pushed beyond physical limits, vigilante protectors, and high-stakes urban battles rendered in 4K realistic manga style.",
    banner: REALISTIC_HUMAN_PORTRAITS.superhero[0],
    titleAdj: ["Cobalt", "Azure", "Iron", "Vanguard", "Apex", "Solar", "Shadow", "Titan", "Aero", "Storm"],
    titleNoun: ["Sentinel", "Protocol", "Pulse", "Breaker", "Horizon", "Strider", "Shield", "Ascendant", "Vigil", "Phantom"],
    locations: ["Neo-Harbor Spire", "Sector 9 Rooftops", "The Aegis Subway", "Cobalt Bay Bridge", "Helios Reactor"],
    conflicts: ["stopping a kinetic meltdown", "exposing a corrupt defense syndicate", "mastering volatile bio-electric powers", "rescuing hostages from an orbital elevator"],
    sfx: ["KRAAAK!", "WHOOSH!", "SHING!", "BOOM!", "ZAP!"],
    twists: [
      "the hero agency funding the rescue secretly triggered the disaster",
      "every use of their power erases one cherished memory",
      "the masked rival knows their civilian name and family address",
      "saving the city requires sacrificing their own abilities forever"
    ]
  },
  {
    id: "scifi",
    name: "Science Fiction & Fantasy",
    description: "Deep-space expeditions, cybernetic human memories, and ancient arcane bloodlines colliding across 4K photorealistic worlds.",
    banner: REALISTIC_HUMAN_PORTRAITS.scifi[0],
    titleAdj: ["Astral", "Quantum", "Chrono", "Aether", "Cyber", "Void", "Starlight", "Obsidian", "Nebula", "Runic"],
    titleNoun: ["Odyssey", "Drifter", "Archive", "Covenant", "Relic", "Citadel", "Singularity", "Alchemy", "Gate", "Empire"],
    locations: ["Europa Ice Station", "The Astral Citadel", "New Kyoto Sub-Level", "Sunken Library of Oakhaven", "Starship Hyperion"],
    conflicts: ["decoding an ancient star-map", "preventing a timeline collapse", "awakening a dormant bloodline seal", "surviving on a terraformed frontier moon"],
    sfx: ["VWOOM!", "BZZZT!", "KRA-THOOM!", "SHIMMER!", "PULSE!"],
    twists: [
      "the distress beacon was sent by an older version of themselves",
      "the ancient seal wasn't locking a monster out—it was keeping them safe inside",
      "one crew member's memories were rewritten before launch",
      "crossing the rift rewrites who remembers they ever existed"
    ]
  },
  {
    id: "horror",
    name: "Horror, Thriller & Mystery/Crime",
    description: "Psychological cat-and-mouse investigations, locked-room murders, and eerie paranormal phenomena haunting real people in crisp 4K.",
    banner: REALISTIC_HUMAN_PORTRAITS.horror[0],
    titleAdj: ["Silent", "Crimson", "Midnight", "Hollow", "Whispers of", "Broken", "Vanishing", "Cold", "Grim", "Pale"],
    titleNoun: ["Alibi", "Witness", "Manor", "Precinct", "Mirror", "Signal", "Trace", "Asylum", "Cipher", "Dossier"],
    locations: ["Blackwood Forensic Lab", "Pier 14 Fog Docks", "St. Jude Abandoned Ward", "The Glass Penthouse", "Rain-Soaked 4th Street"],
    conflicts: ["unmasking a serial copycat", "surviving 72 hours inside a sealed estate", "tracing an untraceable dark-web broadcast", "solving a 20-year-old cold case"],
    sfx: ["CREEEAK!", "THUMP-THUMP!", "CLICK!", "GASP!", "SHATTER!"],
    twists: [
      "the key witness's testimony matches details only the culprit could know",
      "the security footage shows someone entering the room—but never leaving",
      "every clue planted at the scene leads back to the lead detective's past",
      "the building's emergency lockdown was triggered from the inside"
    ]
  },
  {
    id: "comedy",
    name: "Comedy, Humor & Slice of Life",
    description: "Heartwarming everyday friendships, chaotic apartment roommates, culinary rivalries, and relatable human misadventures in 4K.",
    banner: REALISTIC_HUMAN_PORTRAITS.comedy[0],
    titleAdj: ["Overtime", "Sunny", "Chaotic", "Late-Night", "Accidentally", "Corner", "Broke", "Espresso", "Weekend", "Second-Hand"],
    titleNoun: ["Ramen", "Roommates", "Bookshop", "Train", "Bakery", "Club", "Dilemma", "Playlist", "Studio", "Neighbors"],
    locations: ["Bluebird Corner Café", "Apartment 4B", "Downtown Night Market", "24-Hour Laundromat", "Riverside Art College"],
    conflicts: ["saving a family ramen shop from closure", "surviving a disastrous group vacation", "winning an amateur neighborhood cook-off", "hiding a stray dog from a strict landlord"],
    sfx: ["HAHAHA!", "SIZZLE!", "SPLASH!", "DING!", "CRASH!"],
    twists: [
      "the toughest food critic in town is actually their quiet neighbor",
      "they accidentally entered the championship round instead of the beginner bracket",
      "two rivals realize they've been anonymously hyping each other's work online",
      "the strict landlord secretly used to run the exact same shop decades ago"
    ]
  },
  {
    id: "nonfiction",
    name: "Non-Fiction & Autobiographical",
    description: "True-to-life journeys of resilience, investigative journalism, medical breakthroughs, and deeply personal human memoirs in 4K.",
    banner: REALISTIC_HUMAN_PORTRAITS.nonfiction[0],
    titleAdj: ["Unwritten", "True", "Beyond", "Quiet", "First", "Unbroken", "Voices of", "Lines of", "Living", "Paper"],
    titleNoun: ["Memoir", "Horizon", "Dispatch", "Testimony", "Footsteps", "Journal", "Roots", "Bridges", "Truth", "Canvas"],
    locations: ["Metro Newsroom", "Himalayan Base Camp", "City General ER", "The Old Printing Press", "Harbor Immigration Pier"],
    conflicts: ["publishing an exposé against corporate pressure", "rebuilding life after moving to a new country", "documenting frontline emergency doctors", "tracing three generations of family letters"],
    sfx: ["TAP-TAP!", "FLIP!", "RUSTLE!", "CLICK!", "ECHO!"],
    twists: [
      "a box of unsent letters changes everything they believed about their family's sacrifice",
      "their biggest critic becomes their loudest defender when the truth goes public",
      "a single honest admission opens a door that years of perfection never could",
      "the story they set out to report ends up changing the direction of their own life"
    ]
  },
  {
    id: "romance",
    name: "Romance & Drama",
    description: "Second-chance encounters, unspoken confessions, artistic ambition, and emotional crossroads with 4K lifelike human expression.",
    banner: REALISTIC_HUMAN_PORTRAITS.romance[0],
    titleAdj: ["Rainy", "Velvet", "Autumn", "Unspoken", "Blue", "Golden", "Distant", "Fading", "Secret", "Last"],
    titleNoun: ["Letters", "Symphony", "Promenade", "Promise", "Seasons", "Nocturne", "Heartbeats", "Encore", "Tide", "Serenade"],
    locations: ["Conservatory Concert Hall", "Kyoto Autumn Bridge", "Observatory Hill", "Rainy Train Platform", "Botanical Glasshouse"],
    conflicts: ["reuniting after seven years apart", "choosing between a world tour and true love", "writing anonymous letters through a shared library book", "healing old family rivalries"],
    sfx: ["BADUMP!", "DRIP-DROP!", "SWISH!", "SIGH...", "CHIME!"],
    twists: [
      "both of them bought train tickets to the exact same station to apologize first",
      "the anonymous pen pal they've been confiding in has been sitting across from them every day",
      "one of them turned down a dream offer months ago just to stay close—without ever saying so",
      "a seven-year-old misunderstanding turns out to be a letter that never arrived"
    ]
  }
];

const MYSTERY_HOOKS = {
  superhero: [
    "a strange energy signature matching {c1}'s gear appeared at {loc} twenty minutes before the crisis",
    "someone inside the response team disabled the emergency cameras right as {conflict} began",
    "a civilian witness claims they saw a second figure wearing the exact same emblem",
    "the power source driving {conflict} is running on a frequency no lab on record recognizes"
  ],
  scifi: [
    "the timestamp on the signal from {loc} is logged three hours ahead of ship time",
    "an entry in {c2}'s personal log describes {conflict} happening word for word—written yesterday",
    "one of the airlocks at {loc} was cycled from the inside while everyone was accounted for",
    "the relic tied to {conflict} reacts to {c1}'s pulse like it already knows them"
  ],
  horror: [
    "the lock on the door at {loc} was bolted from the inside, yet a footprint leads out into the rain",
    "the last recording left behind mentions {conflict}—and cuts off right as {c2}'s name is spoken",
    "two witnesses at {loc} gave the exact same wrong detail about the weather that night",
    "a file marked sealed from five years ago has {c1}'s signature on the transfer slip"
  ],
  comedy: [
    "a mystery delivery meant for someone else at {loc} has {c1}'s name scribbled over a crossed-out label",
    "the neighborhood's 'undefeated' judge is secretly taking notes from {c2}'s late-night rehearsals",
    "everyone at {loc} is acting like {c3} already knows about the mix-up—except {c3}",
    "a harmless bet over {conflict} suddenly has half the block placing side wagers"
  ],
  nonfiction: [
    "an old receipt tucked inside a forgotten notebook points to a very different version of {conflict}",
    "a source who refused to speak for years finally leaves an unmarked envelope near {loc}",
    "comparing the first draft to the final record reveals one deliberate omission",
    "a quiet conversation at {loc} forces {c1} to question a memory they never doubted"
  ],
  romance: [
    "a book returned to the shelf at {loc} has a folded note tucked on the exact page {c1} stopped reading",
    "a flight or train ticket sitting on the table has a date circled that neither of them mentioned",
    "a song playing at {loc} carries a meaning {c2} clearly recognizes—and tries not to show",
    "an apology left half-written explains why {c1} disappeared right when things got real"
  ]
};

const HUMAN_REACTIONS = [
  "\"Keep your voice down. If someone hears us arguing here, we lose leverage.\"",
  "\"I'm not saying you're wrong, {c2}. I'm saying I don't like what it costs us.\"",
  "\"Look at their hands—they're not bluffing. Something real just went wrong.\"",
  "\"We can't fix {conflict} by guessing. Show me what you actually found.\"",
  "\"You promised we'd tell each other the truth when it got messy. This is messy.\"",
  "\"Take a breath. If we panic now, we miss the one detail that actually matters.\""
];

const CURIOSITY_ENDINGS = [
  "Wait—why was that unlocked only after {c2} stepped into the room?",
  "If that note is real, {c1} has been trusting the wrong person from page one.",
  "Everything quiet around {loc} suddenly feels like a countdown.",
  "That explains the hesitation earlier—but raises a much worse question.",
  "One more step forward, and there's no pretending they don't know the truth.",
  "What happens next isn't in any plan {c3} put together."
];

const FIRST_NAMES = [
  "Kael", "Elena", "Marcus", "Sora", "Dante", "Maya", "Julian", "Hana", "Liam", "Nadia",
  "Devon", "Clara", "Rohan", "Tessa", "Kenji", "Amara", "Victor", "Linnea", "Mateo", "Zoe",
  "Adrian", "Mei", "Tariq", "Iris", "Noah", "Freya", "Caleb", "Yuki", "Damon", "Selena"
];
const LAST_NAMES = [
  "Vance", "Mercer", "Takahashi", "Moreau", "Sato", "Sterling", "Reyes", "Kowalski", "Nair", "Bennett",
  "Lindqvist", "Castillo", "Sinclair", "Park", "Alvarez", "Cross", "Hayashi", "Okafor", "Volkov", "Chen"
];
const ROLES = [
  "Protagonist", "Tactical Partner", "Rival / Foil", "Mentor", "Lead Investigator", "Confidant"
];

const PERSONALITIES = [
  { trait: "Cynical", catchphrase: "People rarely tell the whole truth until their backs hit the wall.", thought: "Something here doesn't add up—and I'm not pretending otherwise." },
  { trait: "Reckless", catchphrase: "If we wait for a safe plan, the window closes forever!", thought: "If this goes sideways, I'm taking the fall—not them." },
  { trait: "Calculated", catchphrase: "Every move leaves a pattern if you look closely enough.", thought: "Two steps ahead. Just don't let them see my hand shake." },
  { trait: "Empathetic", catchphrase: "You don't have to carry all of this by yourself anymore.", thought: "They're hiding how much this hurts—I can see it in their eyes." },
  { trait: "Secretive", catchphrase: "Some doors stay locked for a reason.", thought: "If they find out what I did before today, everything breaks." },
  { trait: "Obsessive", catchphrase: "I didn't come this far just to walk away with half an answer.", thought: "One more piece. Just one more piece and the whole truth collapses." }
];

const SECRET_MOTIVES = [
  "hiding a personal tie to the case",
  "protecting someone from taking the blame",
  "searching for a missing family member",
  "trying to undo a past mistake",
  "testing who can truly be trusted",
  "carrying a debt they haven't confessed"
];

const COMIC_DATABASE = {};

function buildCast(genreId, seed) {
  const portraits = REALISTIC_HUMAN_PORTRAITS[genreId];
  const castSize = 4 + (seed % 3);
  const cast = [];
  for (let i = 0; i < castSize; i++) {
    const fName = FIRST_NAMES[(seed * 3 + i * 7) % FIRST_NAMES.length];
    const lName = LAST_NAMES[(seed * 5 + i * 11) % LAST_NAMES.length];
    const persona = PERSONALITIES[(seed + i * 2) % PERSONALITIES.length];
    const motive = SECRET_MOTIVES[(seed * 2 + i * 3) % SECRET_MOTIVES.length];
    cast.push({
      name: `${fName} ${lName}`,
      role: ROLES[i % ROLES.length],
      trait: persona.trait,
      catchphrase: persona.catchphrase,
      thought: persona.thought,
      motive,
      avatar: portraits[(seed + i) % portraits.length]
    });
  }
  return cast;
}

GENRES.forEach((genre, gIdx) => {
  COMIC_DATABASE[genre.id] = [];
  const hooks = MYSTERY_HOOKS[genre.id] || MYSTERY_HOOKS.superhero;
  for (let i = 1; i <= 50; i++) {
    const adj = genre.titleAdj[(i - 1) % genre.titleAdj.length];
    const noun = genre.titleNoun[Math.floor((i - 1) / 5) % genre.titleNoun.length];
    const subTag = i > 10 ? ` Vol. ${Math.ceil(i / 10)}` : "";
    const uniqueTitle = `${adj} ${noun}${subTag}: Episode ${i}`;

    const totalPages = 50 + ((i * 3 + gIdx) % 11);
    const cast = buildCast(genre.id, i + gIdx * 50);
    const location = genre.locations[(i + gIdx) % genre.locations.length];
    const conflict = genre.conflicts[(i * 2 + gIdx) % genre.conflicts.length];
    const twist = genre.twists[(i * 3 + gIdx) % genre.twists.length];
    const mystery = hooks[(i * 5 + gIdx) % hooks.length]
      .replace(/\{loc\}/g, location)
      .replace(/\{conflict\}/g, conflict)
      .replace(/\{c1\}/g, cast[0].name)
      .replace(/\{c2\}/g, cast[1].name)
      .replace(/\{c3\}/g, cast[2].name);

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
      twist,
      mystery,
      synopsis: `At ${location}, ${cast[0].name} and ${cast[1].name} face ${conflict}—while ${mystery}.`
    });
  }
});

// ============================================================================
// DYNAMIC STORY ENGINE + LIVE CLUES & RECAP BUILDER
// ============================================================================
function getUnlockedClues(comic, pageNum) {
  const total = comic.totalPages;
  const pct = pageNum / total;
  const clues = [
    {
      label: "Central Mystery",
      text: `${comic.mystery.charAt(0).toUpperCase() + comic.mystery.slice(1)} at ${comic.location}.`
    }
  ];

  if (pct > 0.2) {
    clues.push({
      label: "Hidden Motive Uncovered",
      text: `${comic.cast[0].name} is secretly ${comic.cast[0].motive}, while ${comic.cast[1].name} is ${comic.cast[1].motive}.`
    });
  } else {
    clues.push({
      label: "Locked Clue #2",
      text: `Keep reading past Page ${Math.ceil(total * 0.2)} to uncover what ${comic.cast[0].name} is hiding.`
    });
  }

  if (pct > 0.45) {
    clues.push({
      label: "Major Plot Twist",
      text: `Revealed: ${comic.twist.charAt(0).toUpperCase() + comic.twist.slice(1)}.`
    });
  } else {
    clues.push({
      label: "Locked Twist #3",
      text: `Reaches breaking point around Page ${Math.ceil(total * 0.45) + 1}.`
    });
  }

  if (pct > 0.9) {
    clues.push({
      label: "Final Resolution",
      text: `The truth behind ${comic.conflict} is settled—with one last thread left for the next volume.`
    });
  }

  return clues;
}

function generateUniquePageContent(comic, pageNum) {
  const total = comic.totalPages;
  const cast = comic.cast;
  const seed = comic.number * 137 + pageNum * 19;

  const c1 = cast[seed % cast.length];
  const c2 = cast[(seed + 1) % cast.length];
  const c3 = cast[(seed + 2) % cast.length];
  const c4 = cast[(seed + 3) % cast.length];

  const genreObj = GENRES.find(g => g.id === comic.genreId);
  const sfx = genreObj.sfx[seed % genreObj.sfx.length];

  const sub = str => str
    .replace(/\{loc\}/g, comic.location)
    .replace(/\{conflict\}/g, comic.conflict)
    .replace(/\{twist\}/g, comic.twist)
    .replace(/\{mystery\}/g, comic.mystery)
    .replace(/\{c1\}/g, c1.name)
    .replace(/\{c2\}/g, c2.name)
    .replace(/\{c3\}/g, c3.name)
    .replace(/\{c4\}/g, c4.name);

  const reactionA = sub(HUMAN_REACTIONS[seed % HUMAN_REACTIONS.length]);
  const reactionB = sub(HUMAN_REACTIONS[(seed + 2) % HUMAN_REACTIONS.length]);
  const hookLine = sub(CURIOSITY_ENDINGS[(seed + pageNum) % CURIOSITY_ENDINGS.length]);

  const pct = pageNum / total;
  let actName = "";
  let panels = [];

  if (pct <= 0.2) {
    actName = "Act I • The Hook & First Clue";
    panels = [
      {
        wide: true,
        character: c1,
        narration: `Page ${pageNum}/${total} • ${comic.location}. A routine moment breaks when ${comic.mystery}.`,
        dialogue: `"${c1.catchphrase} Tell me you're seeing this too, ${c2.name}."`,
        sfx: pageNum === 1 ? sfx : ""
      },
      {
        wide: false,
        character: c2,
        narration: `[Private Thought • ${c2.trait}] ${c2.thought}`,
        dialogue: reactionA,
        sfx: ""
      },
      {
        wide: false,
        character: c3,
        narration: `Unanswered Question • ${hookLine}`,
        dialogue: `"If ${comic.conflict} is connected to this, ${c1.name}, we shouldn't be standing here."`,
        sfx: ""
      }
    ];
  } else if (pct <= 0.45) {
    actName = "Act II • Conflicting Stories";
    panels = [
      {
        wide: true,
        character: c2,
        narration: `Page ${pageNum}/${total} • Piece by piece, the story around ${comic.location} stops lining up.`,
        dialogue: `"Why didn't you mention that earlier, ${c1.name}? It changes what I thought about ${comic.conflict}."`,
        sfx: ""
      },
      {
        wide: false,
        character: c1,
        narration: `[Private Thought] I'm still ${c1.motive}—and if ${c2.name} finds out why, everything shifts.`,
        dialogue: reactionB,
        sfx: ""
      },
      {
        wide: false,
        character: c3,
        narration: `New Clue • ${c3.name} (${c3.trait})`,
        dialogue: `"${c3.catchphrase} Look closely at what was left behind at ${comic.location}."`,
        sfx: pageNum % 3 === 0 ? sfx : ""
      }
    ];
    if (pageNum % 2 === 0) {
      panels.push({
        wide: true,
        character: c4,
        narration: `Next-Page Pull • ${hookLine}`,
        dialogue: `"Before you answer that, ${c1.name}... ${c4.name} just found something that shouldn't exist here."`,
        sfx: ""
      });
    }
  } else if (pct <= 0.7) {
    actName = "Act III • The Reversal";
    const isReveal = pageNum % 3 === 0;
    if (isReveal) {
      panels = [
        {
          wide: true,
          character: c1,
          narration: `REVELATION • Page ${pageNum}/${total} • The real picture comes into focus.`,
          dialogue: `"So that's why nothing made sense... ${comic.twist[0].toUpperCase() + comic.twist.slice(1)}."`,
          sfx
        },
        {
          wide: true,
          character: c2,
          narration: `[Private Thought • ${c2.trait}] ${c2.thought}`,
          dialogue: `"Now you know the stakes of ${comic.conflict}, ${c1.name}. Do you still want the full truth?"`,
          sfx: ""
        }
      ];
    } else {
      panels = [
        {
          wide: true,
          character: c3,
          narration: `Page ${pageNum}/${total} • Every choice at ${comic.location} carries a price.`,
          dialogue: `"${c3.catchphrase} If we push further into ${comic.conflict}, someone's cover slips."`,
          sfx: ""
        },
        {
          wide: false,
          character: c1,
          narration: `Hard Choice • ${c1.name}`,
          dialogue: reactionA,
          sfx: ""
        },
        {
          wide: false,
          character: c2,
          narration: `Curiosity Hook • ${hookLine}`,
          dialogue: `"Watch ${c4.name}'s face right now... they already know what happens next."`,
          sfx: ""
        }
      ];
    }
  } else if (pct <= 0.9) {
    actName = "Act IV • Colliding Stakes";
    panels = [
      {
        wide: true,
        character: c1,
        narration: `TURNING POINT • Page ${pageNum}/${total} • Pressure hits its peak at ${comic.location}.`,
        dialogue: `"No more stalling on ${comic.conflict}. If we don't act now, we lose the only shot we have!"`,
        sfx
      },
      {
        wide: false,
        character: c2,
        narration: `${c2.name} • ${c2.trait}`,
        dialogue: `"${c2.catchphrase} I'm covering you, ${c1.name}—move!"`,
        sfx: ""
      },
      {
        wide: false,
        character: c3,
        narration: `[Private Thought] ${c3.thought}`,
        dialogue: reactionB,
        sfx: ""
      },
      {
        wide: true,
        character: c4,
        narration: `Page-Turn Tension • ${hookLine}`,
        dialogue: `"Wait—look at what just changed! If we pull this off, everything flips!"`,
        sfx: pageNum % 2 === 1 ? sfx : ""
      }
    ];
  } else {
    actName = "Act V • Payoff & Lingering Echo";
    panels = [
      {
        wide: true,
        character: c1,
        narration: `Page ${pageNum} of ${total} • The dust settles over ${comic.location}, leaving quiet proof of what it took.`,
        dialogue: `"We finally faced ${comic.conflict}—even after learning that ${comic.twist}."`,
        sfx: ""
      },
      {
        wide: true,
        character: c2,
        narration: pageNum === total ? `FINAL PAGE • ${comic.mystery.charAt(0).toUpperCase() + comic.mystery.slice(1)}.` : `Closing Beat • ${c2.name} (${c2.trait})`,
        dialogue: pageNum === total
          ? `"The main question is settled, ${c1.name}... yet that last clue tells me our next chapter is already waiting."`
          : `"Catch your breath, ${c1.name}. We're closer to the end than we've ever been."`,
        sfx: pageNum === total ? sfx : ""
      }
    ];
  }

  return { actName, panels, clues: getUnlockedClues(comic, pageNum) };
}

// ============================================================================
// UI NAVIGATION, 4K RENDERING & LIVE CLUES CASEBOARD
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

// Inject Story Recap / Clues Bar right below reader topbar
const recapBar = document.createElement("div");
recapBar.className = "recap-bar";
recapBar.innerHTML = `
  <div class="recap-header">
    <span class="recap-title" id="recap-status">🔍 Story Caseboard • Clues & Twists So Far</span>
    <button type="button" class="recap-toggle-btn" id="recap-toggle-btn">Hide Clues ▲</button>
  </div>
  <div class="recap-body" id="recap-body"></div>
`;
readerModal.insertBefore(recapBar, readerModal.querySelector(".reader-stage"));

const recapBody = document.getElementById("recap-body");
const recapToggleBtn = document.getElementById("recap-toggle-btn");
let recapOpen = true;

recapToggleBtn.addEventListener("click", () => {
  recapOpen = !recapOpen;
  recapBody.classList.toggle("hidden", !recapOpen);
  recapToggleBtn.textContent = recapOpen ? "Hide Clues ▲" : "Show Clues ▼";
});

let activeGenreId = null;
let activeComic = null;
let currentPage = 1;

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
        <span class="genre-pill">4K ULTRA-HD • 50 COMICS • 50–60 PAGES EACH</span>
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
  document.getElementById("selected-genre-count").textContent = `${comics.length} 4K REALISTIC MANGA SERIES`;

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
        <span class="comic-vol-tag">#${comic.number} • 4K</span>
        <span class="comic-page-badge">${comic.totalPages} Pages</span>
      </div>
      <div class="comic-info">
        <div>
          <h4>${comic.title}</h4>
          <div class="comic-lead">Starring: ${comic.cast[0].name} & ${comic.cast[1].name}</div>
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

  document.getElementById("reader-comic-title").textContent = `${comic.title} [4K]`;
  totalPagesLabel.textContent = `of ${comic.totalPages}`;

  pageSelect.innerHTML = "";
  for (let p = 1; p <= comic.totalPages; p++) {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    pageSelect.appendChild(opt);
  }

  readerCastBar.innerHTML = `<strong>Cast (${comic.cast.length} Characters):</strong>`;
  comic.cast.forEach(member => {
    const chip = document.createElement("div");
    chip.className = "cast-chip";
    chip.innerHTML = `
      <img src="${member.avatar}" alt="${member.name}" />
      <span><strong>${member.name}</strong> (${member.role} • ${member.trait})</span>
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
    `${pageData.actName} • Page ${currentPage} of ${activeComic.totalPages}`;
  pageSelect.value = currentPage;
  prevPageBtn.disabled = currentPage <= 1;
  nextPageBtn.disabled = currentPage >= activeComic.totalPages;

  // Render Live Story Recap & Clues Caseboard
  recapBody.innerHTML = "";
  pageData.clues.forEach(clue => {
    const item = document.createElement("div");
    item.className = "recap-card";
    item.innerHTML = `<strong>${clue.label}</strong>${clue.text}`;
    recapBody.appendChild(item);
  });

  // Render 4K Panels
  mangaPageSheet.innerHTML = "";
  pageData.panels.forEach(panel => {
    const panelEl = document.createElement("div");
    panelEl.className = `manga-panel ${panel.wide ? "wide-panel" : ""}`;
    panelEl.innerHTML = `
      <img src="${panel.character.avatar}" alt="${panel.character.name}" class="panel-art" decoding="sync" />
      <div class="panel-screentone"></div>
      <div class="narration-box">${panel.narration}</div>
      ${panel.sfx ? `<div class="sfx-text">${panel.sfx}</div>` : ""}
      <div class="speech-bubble">
        <span class="speaker-name">${panel.character.name} • ${panel.character.role} (${panel.character.trait})</span>
        <p class="speech-text">${panel.dialogue}</p>
      </div>
    `;
    mangaPageSheet.appendChild(panelEl);
  });
}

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

function goHome() {
  activeGenreId = null;
  searchInput.value = "";
  comicsView.classList.add("hidden");
  backBtn.classList.add("hidden");
  genreView.classList.remove("hidden");
}

backBtn.addEventListener("click", goHome);
homeBtn.addEventListener("click", goHome);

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
  document.getElementById("selected-genre-desc").textContent = `Showing matching 4K realistic human manga series across all 6 Bluorphic genres.`;
  document.getElementById("selected-genre-count").textContent = `${filtered.length} MATCHES FOUND`;

  renderComicsList(filtered);
  genreView.classList.add("hidden");
  comicsView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
});
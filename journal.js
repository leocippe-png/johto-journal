// The Johto Journal · which stops are open, and the English texts.
// A stop opens only when its Instagram post goes out: add it to `unlock` with the post time and link.
// Preview everything with ?preview at the end of the address.
window.JOURNAL = {
  unlock: {
    // "frontespizio": { at: "2027-01-04T19:00:00+01:00", post: "https://www.instagram.com/p/..." },
    // "foglianova":   { at: "2027-01-04T19:00:00+01:00", post: "https://www.instagram.com/p/..." },
  },
  stops: {
    "frontespizio": { title: "Before You Leave", desc: "Before you step out the door. The pagoda and the lighthouse on the horizon, the Pokégear map opened for the first time, the door of Elm's lab.", pages: { 1: "The journey begins" } },
    "foglianova": { title: "New Bark Town", desc: "Wind over the town, your mom asking what day it is, three Poké Balls on the desk. On the left, the choice everyone still defends, one line per row; on the right, the partner of this journey, Feraligatr, across three eras.", pages: { 2: "Expedition, one line per row", 3: "Feraligatr, three eras" } },
    "partenza": { title: "Setting Out" },
    "percorsi-29-32": { title: "Routes 29 to 32" },
    "violapoli": { title: "Violet City" },
    "alfa": { title: "Ruins of Alph" },
    "azalina": { title: "Azalea Town" },
    "lecci": { title: "Ilex Forest and the Day Care" },
    "fiordoropoli": { title: "Goldenrod City" },
    "percorsi-35-36": { title: "Routes 35 and 36" },
    "amarantopoli": { title: "Ecruteak City" },
    "torre-bruciata": { title: "The Burned Tower" },
    "olivinopoli": { title: "Routes 38 and 39, Olivine City" },
    "faro": { title: "Olivine Lighthouse" },
    "fiorlisopoli": { title: "Cianwood City" },
    "vorticose": { title: "Whirl Islands" },
    "lago": { title: "Lake of Rage and Mahogany Town" },
    "mogania": { title: "Ice Path and Pryce's Gym" },
    "ebanopoli": { title: "Blackthorn City" },
    "ho-oh": { title: "Bell Tower and Ho-Oh" },
    "vittoria": { title: "Routes 45 and 46, Victory Road" },
    "superquattro-1": { title: "Elite Four: Will and Koga" },
    "superquattro-2": { title: "Elite Four: Bruno and Karen" },
    "campione": { title: "The Champion" },
    "luce-ombra": { title: "Silver, and the Energies of Johto" },
    "kanto": { title: "Back to Kanto" },
    "monte-argento": { title: "Mt. Silver" },
    "hgss": { title: "New in HeartGold and SoulSilver" },
    "vetta": { title: "The Final Battle" }
  },
  // English name and note for each pocket, checked against the Italian name so a changed card never gets the wrong text
  pockets: {
    "1-0": { it: "Torre Campana", n: "Bell Tower", note: "Echoes the golden pagoda on the cover." },
    "1-1": { it: "JOHTO · ジョウト地方", n: "JOHTO · ジョウト地方", note: "Gold letters on forest green, like the cover." },
    "1-2": { it: "Faro di Olivinopoli", n: "Olivine Lighthouse", note: "The lighthouse from the cover: pagoda and lighthouse open the journey together." },
    "1-3": { it: "Mappa di Johto · 1/3", n: "Map of Johto · 1/3", note: "The whole region, split across three prints side by side." },
    "1-4": { it: "Mappa di Johto · 2/3", n: "Map of Johto · 2/3" },
    "1-5": { it: "Mappa di Johto · 3/3", n: "Map of Johto · 3/3" },
    "1-6": { it: "Lezione del Prof. Elm", n: "Professor Elm's Lecture", note: "Illustrated by Hideki Ishikawa. Elm introduces Chikorita, Cyndaquil and Totodile: quite literally the first scene of the game." },
    "1-7": { it: "Laboratorio di Elm", n: "Elm's Lab" },
    "1-8": { it: "Avventura di Ethan", n: "Ethan's Adventure", note: "Ethan, the hero of HeartGold and SoulSilver, leaving home." },
    "2-1": { it: "Bayleef", note: "Illustrated by Mitsuhiro Arita." },
    "2-6": { it: "Totodile", note: "Illustrated by Mitsuhiro Arita." },
    "2-8": { it: "Feraligatr", note: "The cornerstone of the collection, illustrated by Mitsuhiro Arita." },
    "3-0": { it: "Totodile", note: "The first row is the line released alongside Gold and Silver." },
    "3-2": { it: "Feraligatr", note: "The first holo Feraligatr in the history of the game." },
    "3-3": { it: "Totodile", note: "The second row is the same line in the HeartGold and SoulSilver era." },
    "3-5": { it: "Feraligatr Prime", note: "Prime cards were the signature of the Johto remakes." },
    "3-6": { it: "Il rivale Silver", n: "Silver, the Rival", note: "Silver steals the starter that beats yours: pick Chikorita and he walks off with Cyndaquil, pick Cyndaquil and he takes Totodile." },
    "3-7": { it: "Mega Feraligatr ex", note: "Feraligatr's first Mega Evolution, as a Special Illustration Rare: the modern piece of the page." },
    "3-8": { it: "Feraligatr", note: "The non-holo twin of 12/165, also by Arita: open the spread and they face each other across the pages." }
  }
};

import {characters,decorations,chapters,slotLabels} from './collection-model.mjs';
import {bears} from './strategy-model.mjs';
// Source-backed catalog. Availability depends on installed release.
export const categories=[["pieces","Bear pieces"],["bonuses","Bonuses and combinations"],["obstacles","Obstacles and goal items"],["rules","Special rules"],["characters","Teddy styles"],["room","Room decorations"],["worlds","Dream worlds"],["access","Accessibility"],["web","Website practice"]];
const core=[
  {
    "id": "blanket-rocket",
    "category": "bonuses",
    "title": "Blanket Rocket",
    "description": "Match four in a line. Clears a line according to gravity.",
    "href": "/how-to-play/#bonus-guide",
    "asset": "/assets/game/blanket-rocket.png",
    "keywords": "bonus combination four 4 line power up",
    "related": ""
  },
  {
    "id": "pillow-pop",
    "category": "bonuses",
    "title": "Pillow Pop",
    "description": "Make an L or T. Clears a 3 × 3 patch.",
    "href": "/how-to-play/#bonus-guide",
    "asset": "/assets/game/native/pillow-pop.png",
    "keywords": "bonus combination 3x3 area shape",
    "related": ""
  },
  {
    "id": "honey-heart",
    "category": "bonuses",
    "title": "Honey Heart",
    "description": "Match five in a line. Collects one bear type.",
    "href": "/how-to-play/#bonus-guide",
    "asset": "/assets/game/native/honey-heart.png",
    "keywords": "bonus combination five 5 color colour",
    "related": ""
  },
  {
    "id": "rocket-rocket",
    "category": "bonuses",
    "title": "Rocket + Rocket",
    "description": "Clears a row and a column.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/blanket-rocket.png",
    "keywords": "bonus combination ",
    "related": ""
  },
  {
    "id": "rocket-pillow-pop",
    "category": "bonuses",
    "title": "Rocket + Pillow Pop",
    "description": "Clears a three-line band, oriented by gravity.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/blanket-rocket.png",
    "keywords": "bonus combination ",
    "related": ""
  },
  {
    "id": "pillow-pop-pillow-pop",
    "category": "bonuses",
    "title": "Pillow Pop + Pillow Pop",
    "description": "Clears a larger 5 × 5 patch.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/native/pillow-pop.png",
    "keywords": "bonus combination 5x5 area",
    "related": ""
  },
  {
    "id": "honey-heart-rocket",
    "category": "bonuses",
    "title": "Honey Heart + Rocket",
    "description": "Activates rocket effects at bears of the other bonus’s color.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/native/honey-heart.png",
    "keywords": "bonus combination ",
    "related": ""
  },
  {
    "id": "honey-heart-pillow-pop",
    "category": "bonuses",
    "title": "Honey Heart + Pillow Pop",
    "description": "Activates pillow effects at bears of the other bonus’s color.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/native/honey-heart.png",
    "keywords": "bonus combination ",
    "related": ""
  },
  {
    "id": "honey-heart-honey-heart",
    "category": "bonuses",
    "title": "Honey Heart + Honey Heart",
    "description": "Clears the entire board.",
    "href": "/how-to-play/#combo-lab",
    "asset": "/assets/game/native/honey-heart.png",
    "keywords": "bonus combination ",
    "related": ""
  },
  {
    "id": "pillow-block",
    "category": "obstacles",
    "title": "Pillow Block",
    "description": "Match bears beside it or hit it with a bonus.",
    "href": "/how-to-play/#obstacles",
    "asset": "/assets/game/native/pillow-block.png",
    "keywords": "blocker adjacent goal",
    "related": "/obstacle-academy/#academy-practice"
  },
  {
    "id": "blanket-knot",
    "category": "obstacles",
    "title": "Blanket Knot",
    "description": "The bear is anchored. Match its color or hit it with a bonus to untie it.",
    "href": "/how-to-play/#obstacles",
    "asset": "/assets/game/native/blanket-knot.png",
    "keywords": "blocker adjacent goal",
    "related": "/obstacle-academy/#academy-practice"
  },
  {
    "id": "toy-box",
    "category": "obstacles",
    "title": "Toy Box",
    "description": "Make matches or use bonuses beside it. Two nearby hits are needed.",
    "href": "/how-to-play/#obstacles",
    "asset": "/assets/game/native/toy-box.png",
    "keywords": "blocker adjacent goal",
    "related": "/obstacle-academy/#academy-practice"
  },
  {
    "id": "dream-fog",
    "category": "obstacles",
    "title": "Dream Fog",
    "description": "The bear is hidden until a nearby match reveals it.",
    "href": "/how-to-play/#obstacles",
    "asset": "/assets/game/native/dream-fog.png",
    "keywords": "blocker adjacent goal",
    "related": "/obstacle-academy/#academy-practice"
  },
  {
    "id": "memory-cards",
    "category": "obstacles",
    "title": "Memory cards",
    "description": "Collect cards when the goal asks for them. Look for bears carrying the card artwork.",
    "href": "/how-to-play/#obstacles",
    "asset": "/assets/game/native/memory-card.png",
    "keywords": "memory collectible goal",
    "related": "/obstacle-academy/#academy-practice"
  },
  {
    "id": "wild-gravity",
    "category": "rules",
    "title": "Wild Gravity",
    "description": "The board changes its falling direction after every move.",
    "href": "/how-to-play/#special-rules",
    "asset": "",
    "keywords": "rotation tilt",
    "related": "/obstacle-academy/#gravity-explorer"
  },
  {
    "id": "bonus-spin",
    "category": "rules",
    "title": "Bonus Spin",
    "description": "Using a bonus rotates the board.",
    "href": "/how-to-play/#special-rules",
    "asset": "",
    "keywords": "",
    "related": ""
  },
  {
    "id": "one-color-counts",
    "category": "rules",
    "title": "One Color Counts",
    "description": "Only the glowing teddy color contributes.",
    "href": "/how-to-play/#special-rules",
    "asset": "",
    "keywords": "colour target",
    "related": ""
  },
  {
    "id": "falling-stars",
    "category": "rules",
    "title": "Falling Stars",
    "description": "Clear star spaces before the stars escape; you may miss two.",
    "href": "/how-to-play/#special-rules",
    "asset": "",
    "keywords": "",
    "related": ""
  },
  {
    "id": "limited-moves",
    "category": "rules",
    "title": "Limited Moves",
    "description": "The lamp dims with each move. There is no time limit.",
    "href": "/how-to-play/#special-rules",
    "asset": "",
    "keywords": "lamp budget timer",
    "related": ""
  },
  {
    "id": "voiceover",
    "category": "access",
    "title": "VoiceOver",
    "description": "Navigate with speech and gestures. Board reading includes bear types, coordinates, bonuses and obstacles.",
    "href": "/accessibility/#start",
    "asset": "",
    "keywords": "screen reader blind speech",
    "related": ""
  },
  {
    "id": "row-column",
    "category": "access",
    "title": "Read this row / Read this column",
    "description": "Hear the focused tile’s entire row from left to right or column from top to bottom.",
    "href": "/accessibility/#navigation",
    "asset": "",
    "keywords": "coordinates scan board",
    "related": ""
  },
  {
    "id": "rotor",
    "category": "access",
    "title": "Rotor",
    "description": "Find possible moves, bonuses and goal bears with available rotor targets.",
    "href": "/accessibility/#navigation",
    "asset": "",
    "keywords": "voiceover navigation",
    "related": ""
  },
  {
    "id": "announcement-order",
    "category": "access",
    "title": "Announcement order",
    "description": "In Settings → Accessibility, choose row and column first or color first.",
    "href": "/accessibility/#navigation",
    "asset": "",
    "keywords": "colour coordinates order",
    "related": ""
  },
  {
    "id": "board-explorer",
    "category": "access",
    "title": "Board Explorer",
    "description": "iOS source preview: large controls offer board navigation and immediate bonus previews; confirm before executing a move.",
    "href": "/accessibility/#board-explorer",
    "asset": "",
    "keywords": "voiceover preview",
    "related": ""
  },
  {
    "id": "mini-puzzle",
    "category": "web",
    "title": "Mini puzzle",
    "description": "A simplified three-puzzle browser demo, separate from native game progress.",
    "href": "/#mini-demo",
    "asset": "",
    "keywords": "try play online",
    "related": ""
  },
  {
    "id": "strategy-workshop",
    "category": "web",
    "title": "Strategy Workshop",
    "description": "Eight classic matching lessons, plus dated three-puzzle daily remixes and a text-only board view.",
    "href": "/strategy-workshop/#practice",
    "asset": "",
    "keywords": "daily date replay web pattern",
    "related": ""
  },
  {
    "id": "obstacle-academy",
    "category": "web",
    "title": "Obstacle Academy",
    "description": "Six goal-focused teaching boards and a four-direction gravity explorer.",
    "href": "/obstacle-academy/#academy-practice",
    "asset": "",
    "keywords": "practice blockers gravity",
    "related": ""
  },
  {
    "id": "player-hub",
    "category": "web",
    "title": "Player Hub",
    "description": "Four learning paths and sixteen linked activities, with an optional self-reported checklist.",
    "href": "/player-hub/",
    "asset": "",
    "keywords": "learning checklist progress",
    "related": ""
  }
];
const chapterArt={"1":"/assets/game/native/world-bedroom.jpg","2":"/assets/game/native/world-blanket-fort.jpg","3":"/assets/screenshots/moon-pillow-valley.jpg","4":"/assets/screenshots/button-forest.jpg","5":"/assets/game/native/world-star-shelf.jpg","6":"/assets/screenshots/nightlight-tower.jpg","10":"/assets/game/native/world-train.jpg","13":"/assets/game/native/world-astronaut.jpg","20":"/assets/game/native/world-sunrise.jpg"};
const pieces=bears.map(([title,asset],i)=>({id:'piece-'+i,category:'pieces',title,description:'One of the six bear types. Make a row or column of at least three matching bears.',href:'/how-to-play/#bear-types',asset,keywords:'match color colour tile board',related:'/strategy-workshop/#practice'}));
const styles=characters.map(c=>({id:'style-'+c.id,category:'characters',title:c.name,description:c.unlock+' · Signature: '+c.skill+' Style level 3: '+c.level3,href:'/wardrobe/#style-'+c.id,asset:c.asset,keywords:'teddy outfit unlock skill journey wins style',related:'/wardrobe/#teddy-compare'}));
const room=decorations.map(d=>({id:'decoration-'+d.id,category:'room',title:d.name,description:slotLabels[d.slot]+' · '+d.cost+' sparks · '+(d.chapter?'Chapter '+d.chapter:'No chapter prerequisite'),href:'/dream-journal/#decoration-'+d.id,asset:d.asset,keywords:'room decoration sparks cost chapter '+d.slot,related:'/dream-journal/#room-planner'}));
const worlds=chapters.map(c=>({id:'world-'+String(c.chapter).padStart(2,'0'),category:'worlds',title:c.name,description:'Chapter '+String(c.chapter).padStart(2,'0')+' · '+c.description,href:'/dream-journal/#chapter-'+String(c.chapter).padStart(2,'0'),asset:chapterArt[c.chapter]||'',keywords:'world journey map chapter '+c.chapter,related:'/dream-journal/#world-atlas'}));
const all=[...pieces,...core,...styles,...room,...worlds];
export const entries=categories.flatMap(([id])=>all.filter(e=>e.category===id));
export function normalizeTerm(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
export function searchEntries(query='',category='all',illustrated=false){const tokens=normalizeTerm(query).split(/\s+/).filter(Boolean);return entries.filter(e=>(category==='all'||e.category===category)&&(!illustrated||!!e.asset)&&tokens.every(token=>normalizeTerm([e.title,e.description,e.keywords].join(' ')).includes(token)));}
export function entryFor(id){return entries.find(e=>e.id===id)||null;}

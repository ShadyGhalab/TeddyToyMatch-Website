// Static catalog transcribed from the existing source-backed guide cards, not live native state.
export const slots=["window","bed","bedside","keepsakes"];
export const slotLabels={"window":"Window","bed":"Bed","bedside":"Bedside","keepsakes":"Keepsakes"};
export const decorations=[
  {
    "id": "window-0",
    "slot": "window",
    "name": "Window Stars",
    "cost": 60,
    "chapter": 0,
    "asset": "/assets/game/native/room-window-stars.png"
  },
  {
    "id": "window-1",
    "slot": "window",
    "name": "Moon Mobile",
    "cost": 180,
    "chapter": 2,
    "asset": "/assets/game/native/room-moon-mobile.png"
  },
  {
    "id": "bed-2",
    "slot": "bed",
    "name": "Cozy Quilt",
    "cost": 80,
    "chapter": 0,
    "asset": "/assets/game/native/room-quilt.png"
  },
  {
    "id": "bed-3",
    "slot": "bed",
    "name": "Starry Cushion",
    "cost": 160,
    "chapter": 2,
    "asset": "/assets/game/native/pillow-block.png"
  },
  {
    "id": "bed-4",
    "slot": "bed",
    "name": "Constellation Quilt",
    "cost": 280,
    "chapter": 6,
    "asset": "/assets/game/native/room-royal-quilt.png"
  },
  {
    "id": "bedside-5",
    "slot": "bedside",
    "name": "Dream Flowers",
    "cost": 100,
    "chapter": 0,
    "asset": "/assets/game/native/room-flowers.png"
  },
  {
    "id": "bedside-6",
    "slot": "bedside",
    "name": "Fort Lantern",
    "cost": 140,
    "chapter": 1,
    "asset": "/assets/game/native/room-lantern.png"
  },
  {
    "id": "bedside-7",
    "slot": "bedside",
    "name": "Honey Heart Keepsake",
    "cost": 240,
    "chapter": 4,
    "asset": "/assets/game/native/honey-heart.png"
  },
  {
    "id": "keepsakes-8",
    "slot": "keepsakes",
    "name": "Bedtime Books",
    "cost": 120,
    "chapter": 0,
    "asset": "/assets/game/native/room-books.png"
  },
  {
    "id": "keepsakes-9",
    "slot": "keepsakes",
    "name": "Toy Rocket",
    "cost": 160,
    "chapter": 1,
    "asset": "/assets/game/blanket-rocket.png"
  },
  {
    "id": "keepsakes-10",
    "slot": "keepsakes",
    "name": "Teddy’s Music Box",
    "cost": 220,
    "chapter": 3,
    "asset": "/assets/game/native/room-music-box.png"
  },
  {
    "id": "keepsakes-11",
    "slot": "keepsakes",
    "name": "Starlight Treasure",
    "cost": 260,
    "chapter": 5,
    "asset": "/assets/game/native/cozy-chest.png"
  }
];
export const characters=[
  {
    "id": "teddy-0",
    "wins": 0,
    "asset": "/assets/game/native/pajama-teddy.png",
    "name": "Pajama Teddy",
    "unlock": "Available from the start",
    "skill": "+1 starting move.",
    "level3": "+1 Journey move on Pillow Block levels."
  },
  {
    "id": "teddy-1",
    "wins": 5,
    "asset": "/assets/game/native/astronaut-teddy.png",
    "name": "Astronaut Teddy",
    "unlock": "5 Journey wins",
    "skill": "Starts Journey with a Blanket Rocket.",
    "level3": "+1 Journey move on Blanket Rocket goal levels."
  },
  {
    "id": "teddy-2",
    "wins": 12,
    "asset": "/assets/game/native/button-teddy.png",
    "name": "Button Teddy",
    "unlock": "12 Journey wins",
    "skill": "+1 button-bear progress when button bears score.",
    "level3": "+1 Journey move on button-bear goal levels."
  },
  {
    "id": "teddy-3",
    "wins": 25,
    "asset": "/assets/game/native/moon-teddy.png",
    "name": "Moon Teddy",
    "unlock": "25 Journey wins",
    "skill": "Gravity tilts more slowly.",
    "level3": "+1 Journey move on gravity levels."
  },
  {
    "id": "teddy-4",
    "wins": 45,
    "asset": "/assets/game/native/royal-teddy.png",
    "name": "Royal Blanket Teddy",
    "unlock": "45 Journey wins",
    "skill": "First Honey Heart created adds 2 Journey moves.",
    "level3": "+1 Journey move on Honey Heart goal levels."
  },
  {
    "id": "teddy-5",
    "wins": 70,
    "asset": "/assets/game/native/star-wizard-teddy.png",
    "name": "Star Wizard Teddy",
    "unlock": "70 Journey wins",
    "skill": "Smart hints arrive sooner.",
    "level3": "+1 Journey move on star-bear goal levels."
  },
  {
    "id": "teddy-6",
    "wins": 95,
    "asset": "/assets/game/native/honey-teddy.png",
    "name": "Honey Teddy",
    "unlock": "95 Journey wins",
    "skill": "+1 extra rescue move on failed Journey levels.",
    "level3": "+1 Journey move on golden-bear goal levels."
  },
  {
    "id": "teddy-7",
    "wins": 125,
    "asset": "/assets/game/native/crayon-teddy.png",
    "name": "Crayon Teddy",
    "unlock": "125 Journey wins",
    "skill": "Starts Journey with a Pillow Pop.",
    "level3": "+1 Journey move on memory-card levels."
  },
  {
    "id": "teddy-8",
    "wins": 160,
    "asset": "/assets/game/native/cloud-teddy.png",
    "name": "Cloud Teddy",
    "unlock": "160 Journey wins",
    "skill": "+1 Journey move; falling stars move every three turns.",
    "level3": "+1 Journey move on One Color Counts levels."
  },
  {
    "id": "teddy-9",
    "wins": 200,
    "asset": "/assets/game/native/nightlight-teddy.png",
    "name": "Nightlight Teddy",
    "unlock": "200 Journey wins",
    "skill": "+2 moves on Limited Moves levels.",
    "level3": "Smart hints arrive after 5 seconds in Journey."
  },
  {
    "id": "teddy-10",
    "wins": -1,
    "asset": "/assets/game/native/founder-teddy.png",
    "name": "Cozy Founder Teddy",
    "unlock": "Support Pack · optional purchase",
    "skill": "Supporter-exclusive Teddy, +1 move and daily Cozy Chest.",
    "level3": "+1 Journey move on Bonus Spin levels."
  }
];
export const chapters=[
  {
    "chapter": 1,
    "name": "Bedroom",
    "description": "Every dream begins under the quilt.",
    "illustrated": true
  },
  {
    "chapter": 2,
    "name": "Blanket Fort",
    "description": "Crawl through pillow tunnels and blanket walls.",
    "illustrated": true
  },
  {
    "chapter": 3,
    "name": "Moon Pillow Valley",
    "description": "Soft hills glow under a sleepy moon.",
    "illustrated": true
  },
  {
    "chapter": 4,
    "name": "Button Forest",
    "description": "Lost buttons grow on every branch.",
    "illustrated": true
  },
  {
    "chapter": 5,
    "name": "Star Shelf",
    "description": "Rescued stars wait on the toy shelf.",
    "illustrated": true
  },
  {
    "chapter": 6,
    "name": "Nightlight Tower",
    "description": "Climb toward the warm glow at the top.",
    "illustrated": true
  },
  {
    "chapter": 7,
    "name": "Sock Slide Rapids",
    "description": "Ride striped socks down a woolly river.",
    "illustrated": false
  },
  {
    "chapter": 8,
    "name": "Crayon Comet Crossing",
    "description": "Bright crayon comets draw the way home.",
    "illustrated": false
  },
  {
    "chapter": 9,
    "name": "Honey Heart Hollow",
    "description": "Sweet honey drips where kind hearts gather.",
    "illustrated": false
  },
  {
    "chapter": 10,
    "name": "Toy Train Crossing",
    "description": "All aboard the little night train!",
    "illustrated": true
  },
  {
    "chapter": 11,
    "name": "Pajama Cloud Dock",
    "description": "Fluffy cloud boats bob beside the dock.",
    "illustrated": false
  },
  {
    "chapter": 12,
    "name": "Royal Blanket Hall",
    "description": "A quilted castle fit for teddy royalty.",
    "illustrated": false
  },
  {
    "chapter": 13,
    "name": "Astronaut Nursery",
    "description": "Pillow rockets wait for the countdown.",
    "illustrated": true
  },
  {
    "chapter": 14,
    "name": "Dream Fog Meadow",
    "description": "Soft fog hides surprises in the grass.",
    "illustrated": false
  },
  {
    "chapter": 15,
    "name": "Pillow Block Quarry",
    "description": "Stacks of pillows stand in Teddy’s way.",
    "illustrated": false
  },
  {
    "chapter": 16,
    "name": "Button Rain Rooftops",
    "description": "Buttons patter down on moonlit roofs.",
    "illustrated": false
  },
  {
    "chapter": 17,
    "name": "Memory Card Gallery",
    "description": "Every frame holds a favorite memory.",
    "illustrated": false
  },
  {
    "chapter": 18,
    "name": "Falling Star Bridge",
    "description": "Catch the stars before they tumble past.",
    "illustrated": false
  },
  {
    "chapter": 19,
    "name": "Nightlight Clockroom",
    "description": "Every move counts here.",
    "illustrated": false
  },
  {
    "chapter": 20,
    "name": "Sunrise Bedroom",
    "description": "Morning light welcomes Teddy home.",
    "illustrated": true
  }
];
export function whole(value,max=999999){const n=Number(value);return Number.isFinite(n)?Math.min(max,Math.max(0,Math.floor(n))):0;}
export function chapterMatches(item,query,mode){const normalize=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();return (mode!=="illustrated"||item.illustrated)&&normalize(query).split(/\s+/).filter(Boolean).every(w=>normalize(item.name+" "+item.description+" chapter "+item.chapter+" "+String(item.chapter).padStart(2,"0")).includes(w));}
export function roomPlan(selection,budget,chapter){const available=whole(budget),currentChapter=whole(chapter,20),chosen=[],locked=[];for(const slot of slots){const item=decorations.find(d=>d.id===selection?.[slot]&&d.slot===slot);if(!item)continue;chosen.push(item);if(item.chapter>currentChapter)locked.push(item);}const cost=chosen.reduce((n,item)=>n+item.cost,0);return {chosen,locked,cost,available,remaining:available-cost,affordable:cost<=available,eligible:locked.length===0};}
export function nextUnlock(wins){const current=whole(wins),earned=characters.filter(c=>c.wins>=0&&c.wins<=current),next=characters.filter(c=>c.wins>current).sort((a,b)=>a.wins-b.wins)[0]??null;return {earned:earned.length,total:characters.filter(c=>c.wins>=0).length,next,remaining:next?next.wins-current:0};}
export function compareTeddies(a,b){return [a,b].map(id=>characters.find(c=>c.id===id)).filter(Boolean);}

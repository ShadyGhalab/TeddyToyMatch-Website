// Player hub checklist: self-reported page-memory progress, never native state.
export const trails=[
  {
    "id": "first-matches",
    "title": "Your first matches",
    "subtitle": "Start with a small puzzle, then learn the bigger patterns.",
    "asset": "/assets/game/web-demo/golden.png",
    "steps": [
      {
        "id": "first-match",
        "title": "Learn the basic swap",
        "href": "/how-to-play/#first-match",
        "detail": "Read the goal and make a line of three."
      },
      {
        "id": "mini-puzzle",
        "title": "Try the mini puzzle",
        "href": "/#mini-demo",
        "detail": "Solve the three-puzzle browser demo."
      },
      {
        "id": "pattern-practice",
        "title": "Practice bonus patterns",
        "href": "/strategy-workshop/#practice",
        "detail": "Learn four- and five-bear lines and L/T shapes."
      },
      {
        "id": "bonus-effects",
        "title": "Explore bonus combinations",
        "href": "/how-to-play/#combo-lab",
        "detail": "Compare six illustrated bonus effects."
      }
    ]
  },
  {
    "id": "tricky-puzzles",
    "title": "Tackle tricky puzzles",
    "subtitle": "Practice how to plan around obstacles, gravity and goals.",
    "asset": "/assets/game/native/toy-box.png",
    "steps": [
      {
        "id": "read-obstacles",
        "title": "Read the obstacle guide",
        "href": "/how-to-play/#obstacles",
        "detail": "Meet pillow blocks, knots, boxes and fog."
      },
      {
        "id": "obstacle-practice",
        "title": "Try the Obstacle Academy",
        "href": "/obstacle-academy/#academy-practice",
        "detail": "Practice six goal-specific moves."
      },
      {
        "id": "gravity",
        "title": "Explore gravity",
        "href": "/obstacle-academy/#gravity-explorer",
        "detail": "Compare falling directions on a fixed board."
      },
      {
        "id": "special-rules",
        "title": "Learn the special rules",
        "href": "/how-to-play/#special-rules",
        "detail": "Read the five source-backed special rules."
      }
    ]
  },
  {
    "id": "dream-collection",
    "title": "Collect and explore",
    "subtitle": "Discover Teddy’s journey, characters and room decorations.",
    "asset": "/assets/game/native/room-moon-mobile.png",
    "steps": [
      {
        "id": "world-atlas",
        "title": "Explore the world atlas",
        "href": "/dream-journal/#world-atlas",
        "detail": "Browse all twenty chapter identities."
      },
      {
        "id": "compare-teddies",
        "title": "Compare teddy styles",
        "href": "/wardrobe/#teddy-compare",
        "detail": "Compare two styles and their skills."
      },
      {
        "id": "room-planner",
        "title": "Plan a room",
        "href": "/dream-journal/#room-planner",
        "detail": "Try hypothetical decoration selections and sparks budgets."
      },
      {
        "id": "daily-trail",
        "title": "Try a dated web trail",
        "href": "/strategy-workshop/#practice",
        "detail": "Remix three teaching puzzles for a chosen UTC date."
      }
    ]
  },
  {
    "id": "accessible-play",
    "title": "Explore accessible play",
    "subtitle": "Read board descriptions and try accessible browser controls.",
    "asset": "/assets/game/native/star-bear.png",
    "steps": [
      {
        "id": "voiceover-start",
        "title": "Read the VoiceOver guide",
        "href": "/accessibility/#start",
        "detail": "Learn the native game's documented controls."
      },
      {
        "id": "voiceover-navigation",
        "title": "Explore navigation",
        "href": "/accessibility/#navigation",
        "detail": "Review the native navigation improvements."
      },
      {
        "id": "text-board",
        "title": "Try a text-only web board",
        "href": "/strategy-workshop/#practice",
        "detail": "Choose Text only and use the board row reader."
      },
      {
        "id": "accessible-practice",
        "title": "Read the practice guide",
        "href": "/voiceover-match3-practice/",
        "detail": "Explore the English VoiceOver match-3 guide."
      }
    ]
  }
];
export function trailFor(id){return trails.find(t=>t.id===id)||null;}
export function trailProgress(id,completed){const t=trailFor(id);if(!t)return null;const set=new Set(Array.isArray(completed)?completed:[]),done=t.steps.filter(s=>set.has(s.id));return {done:done.length,total:t.steps.length,next:t.steps.find(s=>!set.has(s.id))||null,complete:done.length===t.steps.length};}
export function toggleStep(id,completed,stepId,checked){const t=trailFor(id);if(!t)return [];const allowed=new Set(t.steps.map(s=>s.id)),set=new Set((Array.isArray(completed)?completed:[]).filter(s=>allowed.has(s)));if(allowed.has(stepId)){if(checked)set.add(stepId);else set.delete(stepId);}return t.steps.map(s=>s.id).filter(s=>set.has(s));}
export function allProgress(state){return trails.map(t=>({id:t.id,...trailProgress(t.id,state?.[t.id])}));}

// Optional, session-scoped backup data: activity IDs only.
export const sessionKey='teddy.player-hub.session.v1';
export function emptyState(){return Object.fromEntries(trails.map(t=>[t.id,[]]));}
export function normalizeState(state){return Object.fromEntries(trails.map(t=>[t.id,t.steps.map(s=>s.id).filter(id=>Array.isArray(state?.[t.id])&&state[t.id].includes(id))]));}
export function encodeProgress(state){return JSON.stringify({version:1,checked:normalizeState(state)});}
export function decodeProgress(value){
 if(typeof value!=='string'||value.length>4096)return null;
 try{const p=JSON.parse(value);if(!p||Array.isArray(p)||typeof p!=='object'||Object.keys(p).length!==2||p.version!==1||!p.checked||Array.isArray(p.checked)||typeof p.checked!=='object')return null;
 const keys=Object.keys(p.checked);if(keys.length!==trails.length||!keys.every(id=>trailFor(id)))return null;
 for(const t of trails){const values=p.checked[t.id],allowed=new Set(t.steps.map(s=>s.id));if(!Array.isArray(values)||values.length>t.steps.length||values.some(id=>!allowed.has(id))||new Set(values).size!==values.length)return null;}
 return normalizeState(p.checked);
 }catch{return null;}
}
export function mergeProgress(current,incoming){const a=normalizeState(current),b=normalizeState(incoming);return Object.fromEntries(trails.map(t=>[t.id,t.steps.map(s=>s.id).filter(id=>a[t.id].includes(id)||b[t.id].includes(id))]));}
export function completedCount(state){return allProgress(state).reduce((sum,p)=>sum+p.done,0);}
export function nextActivity(state,selected='all'){const list=selected==='all'?trails:trails.filter(t=>t.id===selected);for(const t of list){const p=trailProgress(t.id,state?.[t.id]);if(p.next)return {trailId:t.id,trailTitle:t.title,step:p.next};}return null;}
export function readSession(storage){try{const raw=storage.getItem(sessionKey);if(raw===null)return {kind:'off',state:emptyState()};const state=decodeProgress(raw);return state?{kind:'saved',state}:{kind:'invalid',state:emptyState()};}catch{return {kind:'unavailable',state:emptyState()};}}
export function writeSession(storage,state){try{storage.setItem(sessionKey,encodeProgress(state));return true;}catch{return false;}}
export function removeSession(storage){try{storage.removeItem(sessionKey);return true;}catch{return false;}}

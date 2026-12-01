// Static site discovery helpers. No network, storage or account data.
export function words(value){return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().split(/\s+/).filter(Boolean);}
export function matches(entry,query,category="all"){const hay=words(entry.text+" "+(entry.keywords||"")).join(" ");return (category==="all"||String(entry.categories||"").split(/\s+/).includes(category))&&words(query).every(w=>hay.includes(w));}

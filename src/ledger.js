export const KEY='calorie-ledger-lite-v1';
export function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function shift(day,n){const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}
export function roll(s,day){if(s.day===day)return s;const history={...s.history};if(s.entries.length)history[s.day]=s.entries.reduce((a,e)=>a+e.items.reduce((b,i)=>b+i.calories,0),0);return {...s,day,entries:[],history:history}}
export function load(storage,day){try{const raw=storage.getItem(KEY);if(raw){const s=roll(JSON.parse(raw),day);storage.setItem(KEY,JSON.stringify(s));return s}}catch{}return {day,entries:[],history:{},target:2100}}

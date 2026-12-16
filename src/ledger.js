export const KEY='calorie-ledger-lite-v1';
export function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function shift(day,n){const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}
export function roll(s,day){const history={...s.history};if(s.day!==day && s.entries.length)history[s.day]=s.entries.reduce((a,e)=>a+e.items.reduce((b,i)=>b+i.calories,0),0);const cutoff=shift(day,-29);for(const key of Object.keys(history)){if(key<cutoff||key>=day)delete history[key]}return {...s,day,entries:s.day===day?s.entries:[],history}}
export function load(storage,day){try{const raw=storage.getItem(KEY);if(raw){const s=roll(JSON.parse(raw),day);storage.setItem(KEY,JSON.stringify(s));return s}}catch{}return {day,entries:[],history:{},target:2100}}

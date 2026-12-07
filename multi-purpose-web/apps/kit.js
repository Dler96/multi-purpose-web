/* MULTI-PURPOSE Web tool kit — shared helpers. by SSXDE_Dler */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('mpw_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('mpw_'+k,JSON.stringify(v));return true}catch(e){return false}}};
const CLD=()=>{try{return window.claude||window.parent.claude}catch(e){return window.claude}};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pdate=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const rm=(v,d=2)=>(v<0?'−':'')+'RM'+Math.abs(+v||0).toLocaleString('en-MY',{minimumFractionDigits:d,maximumFractionDigits:d});
const num=v=>{const x=parseFloat(String(v??'').replace(/,/g,''));return Number.isFinite(x)?x:0};
const uid=()=>Math.random().toString(36).slice(2,9);
// follow the site's light/dark choice
(()=>{try{const P=window.parent!==window?window.parent.document.documentElement:null;if(!P)return;const sync=()=>{const t=P.dataset.theme;if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme};sync();new MutationObserver(sync).observe(P,{attributes:true,attributeFilter:['data-theme']})}catch(e){}})();
function kitStatus(t){const el=document.getElementById('kitStatus');if(el)el.textContent=t}
function flash(btn,t){if(!btn)return;const o=btn.dataset.o||btn.textContent;btn.dataset.o=o;btn.textContent=t;clearTimeout(btn._t);btn._t=setTimeout(()=>btn.textContent=o,1600)}
async function copyText(text,btn){try{await navigator.clipboard.writeText(text);flash(btn,'Copied ✓');return true}catch(e){flash(btn,'Copy blocked: select the text');return false}}
/** Offer a file. Returns 'saved' | 'declined' | 'unavailable'. */
async function saveFile(filename,data,btn){try{const c=CLD(),d=c&&await c.use('downloads');if(!d)return 'unavailable';await d.save({filename,data});flash(btn,'Saved ✓');return 'saved'}
 catch(e){if(e&&e.code==='declined')return 'declined';if(e&&e.code==='rate_limited'){flash(btn,'Wait a moment');return 'declined'}return 'unavailable'}}
/** Private per-person storage: Claude account if available, else this browser. */
async function cloud(key,fallback){let db=null,user=null;
 try{const c=CLD();if(c){const d=await c.use('db'),u=await c.use('user');if(d&&u){user=await u.id();if(user)db=d}}}catch(e){}
 let data=null,where='browser';
 if(db){const t=setTimeout(()=>kitStatus('Still loading your saved data…'),10000);
  try{const s=await db.doc(`data/users/${user}/${key}`).get();clearTimeout(t);data=s.exists?structuredClone(s.data()):null;where='account'}catch(e){clearTimeout(t);db=null}}
 if(!db)data=LS.get(key,null);
 kitStatus(where==='account'?'Saved to your Claude account · private to you':'Saved in this browser only');
 let chain=Promise.resolve(),tm;
 const save=obj=>{clearTimeout(tm);tm=setTimeout(()=>{const snap=JSON.parse(JSON.stringify(obj));chain=chain.then(async()=>{
  try{if(db)await db.doc(`data/users/${user}/${key}`).set(snap);else if(!LS.set(key,snap))throw 0}catch(e){kitStatus(e&&e.code==='quota_exceeded'?'Storage full: delete old entries.':'Could not save just now. Try again in a moment.')}})},400)};
 return{data:data??fallback,save,where}}

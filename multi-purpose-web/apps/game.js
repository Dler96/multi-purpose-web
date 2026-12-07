/* MULTI-PURPOSE Web — tiny game helpers. by SSXDE_Dler */
const G=(()=>{
 /** Canvas that fills its box at device resolution. Logical size W×H stays fixed; drawing is scaled. */
 function canvas(box,W,H){const c=document.createElement('canvas');c.style.cssText='display:block;width:100%;height:auto;touch-action:none;border-radius:12px;background:#111';box.appendChild(c);const x=c.getContext('2d');
  function fit(){const d=devicePixelRatio||1,cw=box.clientWidth,maxH=Math.max(240,innerHeight-170),w=Math.min(cw,maxH*W/H);c.style.width=w+'px';c.style.height=w*H/W+'px';c.style.margin='0 auto';c.width=Math.round(w*d);c.height=Math.round(w*H/W*d);x.setTransform(c.width/W,0,0,c.height/H,0,0)}
  fit();addEventListener('resize',fit);return{c,x,W,H,fit,
   /** pointer position in logical units */ pos(e){const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}}}
 function best(key,score){const k='mpw_best_'+key;let b=0;try{b=+localStorage.getItem(k)||0}catch(e){}if(score!==undefined&&score>b){b=score;try{localStorage.setItem(k,String(b))}catch(e){}}return b}
 function bestLow(key,score){const k='mpw_bestlow_'+key;let b=0;try{b=+localStorage.getItem(k)||0}catch(e){}if(score!==undefined&&(!b||score<b)){b=score;try{localStorage.setItem(k,String(b))}catch(e){}}return b}
 /** Swipe directions on an element: cb('left'|'right'|'up'|'down') */
 function swipe(el,cb,min=24){let s=null;el.addEventListener('pointerdown',e=>{s={x:e.clientX,y:e.clientY}});el.addEventListener('pointerup',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s=null;if(Math.max(Math.abs(dx),Math.abs(dy))<min)return cb('tap');cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))});
  el.style.touchAction='none'}
 function keys(map){addEventListener('keydown',e=>{const k={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space',Enter:'enter'}[e.key]||e.key.toLowerCase();if(map[k]){e.preventDefault();map[k]()}})}
 /** requestAnimationFrame loop with dt in seconds (capped). Returns stop(). */
 function loop(fn){let last=performance.now(),id,on=true;const f=t=>{if(!on)return;const dt=Math.min(.05,(t-last)/1000);last=t;fn(dt);id=requestAnimationFrame(f)};id=requestAnimationFrame(f);return()=>{on=false;cancelAnimationFrame(id)}}
 let ac=null,muted=(()=>{try{return localStorage.getItem('mpw_mute')==='1'}catch(e){return false}})();
 function beep(f=440,d=.08,type='square',v=.08){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
 function muteBtn(el){const draw=()=>el.textContent=muted?'🔇 Sound off':'🔊 Sound on';draw();el.onclick=()=>{muted=!muted;try{localStorage.setItem('mpw_mute',muted?'1':'0')}catch(e){}draw()}}
 const rnd=n=>Math.floor(Math.random()*n),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
 return{canvas,best,bestLow,swipe,keys,loop,beep,muteBtn,rnd,shuffle,vib}})();

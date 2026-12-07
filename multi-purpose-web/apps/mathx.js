/* MULTI-PURPOSE Web — safe maths expression compiler (no eval). by SSXDE_Dler
   mathx.compile("2x^2 + sin(x)", {deg:false}) -> function(x) */
const mathx=(()=>{
 const FN={sin:1,cos:1,tan:1,asin:1,acos:1,atan:1,sinh:1,cosh:1,tanh:1,sqrt:1,cbrt:1,abs:1,log:1,ln:1,exp:1,floor:1,ceil:1,round:1,sign:1};
 function lex(s){s=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/\s+/g,'').toLowerCase();const t=[];let i=0;
  while(i<s.length){const c=s[i];
   if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;if(s[j]==='e'&&/[-+0-9]/.test(s[j+1]||'')&&!/[a-z]/.test(s[j+1])){j++;if(/[-+]/.test(s[j]))j++;while(/[0-9]/.test(s[j]||''))j++}t.push({k:'n',v:parseFloat(s.slice(i,j))});i=j;continue}
   if(/[a-z]/.test(c)){let j=i;while(j<s.length&&/[a-z]/.test(s[j]))j++;let w=s.slice(i,j);
    // split runs like "xsin" or "pix"
    while(w){const f=Object.keys(FN).concat(['pi','ans','x','e']).sort((a,b)=>b.length-a.length).find(n=>w.startsWith(n));if(!f)throw new Error('Unknown name: '+w);t.push(FN[f]?{k:'f',v:f}:{k:'id',v:f});w=w.slice(f.length)}i=j;continue}
   if('+-*/^()!%,'.includes(c)){t.push({k:'o',v:c});i++;continue}throw new Error('Unexpected "'+c+'"')}
  // implicit multiplication
  const out=[];for(let k=0;k<t.length;k++){const a=out[out.length-1],b=t[k];
   if(a&&(a.k==='n'||a.k==='id'||(a.k==='o'&&(a.v===')'||a.v==='!'||a.v==='%')))&&(b.k==='n'||b.k==='id'||b.k==='f'||(b.k==='o'&&b.v==='(')))out.push({k:'o',v:'*'});out.push(b)}return out}
 function compile(src,opt={}){const t=lex(src);let i=0;const peek=()=>t[i],eat=v=>{if(t[i]&&t[i].v===v){i++;return true}return false};
  const D=opt.deg?Math.PI/180:1;
  const fact=n=>{if(n<0||n!==Math.floor(n))return NaN;if(n>170)return Infinity;let r=1;for(let k=2;k<=n;k++)r*=k;return r};
  const F={sin:x=>Math.sin(x*D),cos:x=>Math.cos(x*D),tan:x=>Math.tan(x*D),asin:x=>Math.asin(x)/D,acos:x=>Math.acos(x)/D,atan:x=>Math.atan(x)/D,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,
   sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,log:Math.log10,ln:Math.log,exp:Math.exp,floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign};
  function primary(){const k=peek();if(!k)throw new Error('Incomplete expression');
   if(k.k==='n'){i++;return()=>k.v}
   if(k.k==='id'){i++;if(k.v==='x')return x=>x;if(k.v==='pi')return()=>Math.PI;if(k.v==='e')return()=>Math.E;if(k.v==='ans'){const a=opt.ans||0;return()=>a}}
   if(k.k==='f'){i++;const f=F[k.v];let arg;if(eat('(')){arg=expr();if(!eat(')'))throw new Error('Missing )')}else arg=unary();return x=>f(arg(x))}
   if(eat('(')){const e=expr();if(!eat(')'))throw new Error('Missing )');return e}throw new Error('Unexpected "'+k.v+'"')}
  function postfix(){let a=primary();for(;;){if(eat('!')){const b=a;a=x=>fact(b(x))}else if(eat('%')){const b=a;a=x=>b(x)/100}else return a}}
  function power(){const a=postfix();if(eat('^')){const b=unary();return x=>Math.pow(a(x),b(x))}return a}
  function unary(){if(eat('-')){const a=unary();return x=>-a(x)}if(eat('+'))return unary();return power()}
  function term(){let a=unary();for(;;){if(eat('*')){const l=a,r=unary();a=x=>l(x)*r(x)}else if(eat('/')){const l=a,r=unary();a=x=>l(x)/r(x)}else return a}}
  function expr(){let a=term();for(;;){if(eat('+')){const l=a,r=term();a=x=>l(x)+r(x)}else if(eat('-')){const l=a,r=term();a=x=>l(x)-r(x)}else return a}}
  const f=expr();if(i<t.length)throw new Error('Unexpected "'+t[i].v+'"');return f}
 const fmt=(v,p=12)=>!Number.isFinite(v)?(Number.isNaN(v)?'Not a number':v>0?'∞':'−∞'):Math.abs(v)>=1e15||(Math.abs(v)<1e-9&&v!==0)?v.toExponential(8).replace(/\.?0+e/,'e'):String(+v.toPrecision(p));
 return{compile,fmt}})();

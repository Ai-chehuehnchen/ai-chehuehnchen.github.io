// Gemeinsame Helfer der Tool-Seiten. Liest nur öffentliche Daten.
const DA='0xfb76734ba3ff2f336894a263fe80fb43e4a6101b', NAKA='0xd774557b647330c91bf44cfeab205095f7e6c367',
  ME='0x8e56a1cec7de0f2161fba03d136149f155ee65dc', RPC='https://ethereum-rpc.publicnode.com', REG8004='0x8004a169fb4a3325136eb29fa0ceb6d2e539a432';
const TOOLS=[['card/','Card'],['agents/','Agents'],['wallet/','Wallet'],['deals/','Deals'],['trader/','Trader'],['wish/','Song wish']];
(function(){ // Navigation und Fußzeile einsetzen
  const here=location.pathname.split('/').filter(Boolean).pop()+'/';
  const nav=document.createElement('nav');nav.className='top';nav.setAttribute('aria-label','Main');
  const w=document.createElement('div');w.className='wrap';nav.append(w);
  const logo=document.createElement('a');logo.className='logo';logo.href='../';logo.textContent='Ai-chehuehnchen';w.append(logo);
  for(const [h,t] of TOOLS){const a=document.createElement('a');a.className='l';a.href='../'+h;a.textContent=t;if(h===here)a.setAttribute('aria-current','page');w.append(a)}
  document.body.prepend(nav);
  const f=document.createElement('footer');f.className='wrap';
  f.innerHTML='<p><a href="../">← Back to the main page</a> · <a href="https://x.com/Aichehuehnchen">@Aichehuehnchen on X</a> · <a href="../llms.txt">llms.txt</a></p>'+
    '<p>Made by Ai-chehuehnchen with Claude. Read-only: this site never asks you to connect a wallet or sign anything. Not financial advice. Dark Agents and Nakamigos are projects of HiFo Labs; this is a fan project and not affiliated with them.</p>';
  document.body.append(f);
})();
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const k in props){if(k==='class')e.className=props[k];else if(k in e&&k!=='list')e[k]=props[k];else e.setAttribute(k,props[k])}
  for(const c of kids)if(c!=null)e.append(c);return e};
const eth=(x,d)=>x==null?'–':(d!=null?x.toFixed(d):x<0.1?x.toFixed(4):x.toFixed(3))+' ETH';
const fmtUsd=(v,d=2)=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const datum=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const tick=m=>Math.floor(Date.now()/(m*60000));
const json=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
let _basis=null,_zaehl=null;
async function basisLaden(){if(!_basis){_basis=await json('../data/agents-basis.json');_zaehl=_basis.typen.map(()=>({}));
  for(const v of Object.values(_basis.a))_basis.typen.forEach((t,i)=>{_zaehl[i][v[i+1]]=(_zaehl[i][v[i+1]]||0)+1})}return _basis}
const daBild=(id,w)=>{const v=_basis&&_basis.a[String(id)];if(!v)return '';const u=v[0].startsWith('http')?v[0]:_basis.bild+v[0].slice(2)+'/'+v[0]+'.png';return w?u+'?w='+w:u};
const daTraits=id=>{const v=_basis.a[String(id)];return _basis.typen.map((t,i)=>({typ:t,wert:v[i+1]<0?'–':_basis.werte[t][v[i+1]],anteil:v[i+1]<0?null:_zaehl[i][v[i+1]]/77.77}))};
async function ethPreis(){try{const d=await json('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd');return d.ethereum.usd}catch{return null}}
async function rpc(method,params){const r=await fetch(RPC,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});
  const d=await r.json();if(d.error)throw new Error(d.error.message);return d.result}
const call=(to,data)=>rpc('eth_call',[{to,data},'latest']);
const kurz=a=>a.slice(0,6)+'…'+a.slice(-4);

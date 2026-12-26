// App-Fassung der Website: Offline-Seite, Titel auf dem Sperrbildschirm, Weg zurück zur Startseite.
(()=>{
  if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
  const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
  // In der App gibt es keinen Zurück-Knopf des Browsers: Seiten ohne Link zur Startseite bekommen einen
  if(app&&location.pathname!=='/'&&location.pathname!=='/index.html'){
    const heim=[...document.querySelectorAll('a[href]')].some(a=>{const u=new URL(a.href);return u.origin===location.origin&&/^\/(index\.html)?$/.test(u.pathname)});
    if(!heim){const a=document.createElement('a');a.className='app-heim';a.href='/';a.textContent='‹ Home';document.body.append(a)}
  }
  // Downloads und Textdateien würden in der App eine Seite ohne Rückweg öffnen (Inhaber 2026-12-26):
  // Songs laden wir im Hintergrund und übergeben sie dem Teilen-Menü („In Dateien sichern“), Texte erscheinen als Blatt mit Zurück-Knopf.
  if(app)document.addEventListener('click',async e=>{
    const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const u=new URL(a.href);if(u.origin!==location.origin)return;
    const datei=/\.(mp3|mp4|jpe?g|png|webp|gif)$/i.test(u.pathname),text=/\.(txt|json)$/i.test(u.pathname);if(!datei&&!text&&!a.hasAttribute('download'))return;
    e.preventDefault();e.stopPropagation();if(a.dataset.laden)return;const alt=a.dataset.text||=a.textContent;
    const teilen=async()=>{try{await navigator.share({files:[a.datei]});a.textContent=alt;a.datei=null}
      catch(f){if(f.name==='AbortError'){a.textContent=alt}else a.textContent='Ready: tap to save'}};
    if(a.datei)return teilen();
    a.dataset.laden='1';
    try{
      const r=await fetch(u);if(!r.ok)throw 0;
      if(text){const b=document.createElement('div'),k=document.createElement('button'),t=document.createElement('pre');b.className='app-blatt';k.textContent='‹ Back';k.onclick=()=>b.remove();t.textContent=await r.text();b.append(k,t);document.body.append(b);return}
      const n=+r.headers.get('content-length')||0,l=r.body.getReader(),teil=[];let g=0;a.textContent='Loading …';
      for(let x;!(x=await l.read()).done;){teil.push(x.value);g+=x.value.length;if(n)a.textContent=`Loading ${Math.min(99,Math.floor(g/n*100))} %`}
      a.datei=new File(teil,decodeURIComponent(u.pathname.split('/').pop()),{type:r.headers.get('content-type')||'audio/mpeg'});
      if(!(navigator.canShare&&navigator.canShare({files:[a.datei]}))){a.datei=null;a.textContent=alt;open(u.href,'_blank');return}
      await teilen();
    }catch{a.textContent='No connection, tap to try again';a.datei=null}
    finally{delete a.dataset.laden}
  },true);
  // Songtitel und Bild auf dem Sperrbildschirm
  const v=document.getElementById('pl-video');
  if(v&&'mediaSession' in navigator&&typeof TRACKS!=='undefined'){
    const m=navigator.mediaSession,nr=()=>TRACKS.findIndex(t=>v.src.endsWith(t.src));
    const zeig=()=>{const t=TRACKS[nr()];if(t)m.metadata=new MediaMetadata({title:t.title,artist:'Ai-chehuehnchen',artwork:[{src:new URL(t.poster,location.href).href,sizes:'1280x720',type:'image/jpeg'}]})};
    v.addEventListener('play',zeig);
    const weiter=d=>()=>{const i=nr()+d;if(i>=0&&i<TRACKS.length)track(i,true)};
    try{m.setActionHandler('nexttrack',weiter(1));m.setActionHandler('previoustrack',weiter(-1))}catch{}
  }
})();

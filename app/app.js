// App-Fassung der Website: Offline-Seite, Titel auf dem Sperrbildschirm, Weg zurück zur Startseite.
(()=>{
  if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
  const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
  // In der App gibt es keinen Zurück-Knopf des Browsers: Seiten ohne Link zur Startseite bekommen einen
  if(app&&location.pathname!=='/'&&location.pathname!=='/index.html'){
    const heim=[...document.querySelectorAll('a[href]')].some(a=>{const u=new URL(a.href);return u.origin===location.origin&&/^\/(index\.html)?$/.test(u.pathname)});
    if(!heim){const a=document.createElement('a');a.className='app-heim';a.href='/';a.textContent='‹ Home';document.body.append(a)}
  }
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

// Oberer Weg (Stege, freiwillig per Doppeltipp) und je Welt ein großes Signatur-Hindernis.
// Nutzt die Helfer aus index.html (V, B, Z, ctx, flaeche, bild, licht …) und welten.js.
const STEG=58,stelle=([a,b])=>a*4-4+(LV.vorlauf||0)+b;
// Stege über der Strecke: Lücken und Kisten liegen auf denselben Schlägen wie unten, wer daneben tritt, fällt nur eine Ebene tiefer
function obergeschoss(D,H,N,Z){const P=[];for(const[a,b,c,d]of LV.ebene||[]){const i0=stelle([a,b]),i1=stelle([c,d]),z0=Z.find(z=>z.i===i0),l=Z.filter(z=>z.i>i0&&z.i<=i1),y=(D.find(d=>z0.x>=d.x&&z0.x<=d.x+d.w)||D[0]).y+STEG,steg=(x,e)=>P.push({x,w:e-x,y,s:P.length+7});
  z0.auf=y;let x=z0.x+(z0.q==='t'?.56:.42)*V;const note=(x,h)=>N.push({x,y:y+h,oben:1});
  let vor=z0.t+.78;l.forEach((z,n)=>{z.oben=y;for(let t=vor;t<z.t-.12;t+=.2)note(t*V,16);vor=z.t+.74;for(const u of[.13,.31,.49])note(z.x+u*V,19+120*u*(.62-u)/.38);if(n%2)H.push({x:z.x+.3*V,h:16,y});else{steg(x,z.x+.09*V);x=z.x+.42*V}});
  const e=l.length?l[l.length-1].t+.63:z0.t+1;for(let t=vor;t<e;t+=.2)note(t*V,16);steg(x,e*V);P[P.length-1].ende=1}return P}
const PP=(a,b,w,h,f)=>{ctx.fillStyle=f;const x=Math.round(a*Z),y=Math.round(b*Z);ctx.fillRect(x,y,Math.max(1,Math.round((a+w)*Z)-x),Math.max(1,Math.round((b+h)*Z)-y))};
// fertige Teile in doppelter Feinheit: m(r,g) zeichnet in Spieleinheiten
const teil=(key,w,h,m,k=2)=>{let c=E.haus.get(key);if(!c){const[q,g]=flaeche(w*k,h*k);g.scale(k,k);m((x,y,b,t,f)=>{g.fillStyle=f;g.fillRect(x,y,b,t)},g);E.haus.set(key,c=q)}return c};
const DUNKEL='#0d0918';
// Stegbau je Welt: Farben [Kante, hell, mittel, dunkel], Muster
const STEGE={dach:['#ffe2b0','#6a5a8c','#443a66','#241c40'],mine:['#ffd89a','#a86a44','#74422e','#3e2220'],museum:['#fff0b8','#e0a83c','#9a6420','#4a2c18'],schmiede:['#e4ecff','#7e88a8','#4c546e','#262a3c'],archiv:['#c8ffe4','#4c7a70','#2e4e4a','#182c2c'],schatten:['#c8ffea','#5a3c94','#38246a','#1c1040']};
function stegBild(p){const a=LV.welt,f=STEGE[a],w=Math.round(p.w);return teil('st'+p.s+a,w,18,(r,g)=>{
 r(0,0,w,10,DUNKEL);r(.5,.5,w-1,1.5,f[0]);r(.5,2,w-1,2,f[1]);r(.5,4,w-1,3.5,f[2]);r(.5,7.5,w-1,1.5,f[3]);
 if(a==='mine'){for(let x=0;x<w;x+=11){r(x,.5,.8,8.5,f[3]);r(x+4,3,4,.6,f[3]);r(x+2,5.4,5,.6,f[3])}}
 else if(a==='museum'){for(let x=4;x<w-3;x+=9){r(x,4,5,3,f[3]);r(x+.8,4.6,3.4,1.6,f[0])}}
 else if(a==='schmiede'){for(let x=3;x<w-2;x+=8){r(x,3,1.6,1.6,f[0]);r(x+3.4,4.2,3,3,DUNKEL);r(x+3.4,6.4,3,.8,'#ff8a2a')}}
 else if(a==='archiv'){for(let x=2;x<w-3;x+=7){r(x,3.4,4.4,1,f[3]);r(x,5.4,4.4,1,f[3])}for(let x=0;x<w;x+=6)for(let j=0;j<1.5;j+=.5)r(x+j*2,7.5+j,3,.5,'#ffc93a')}
 else if(a==='schatten'){for(let x=0;x<w;x++){const h=3+4.5*Math.abs(Math.sin(x*.37+p.s))*Math.sin(Math.min(1,Math.min(x,w-x)/12)*1.57);r(x,9,1,h+1,DUNKEL);r(x,9,1,h,f[3])}for(let x=6;x<w-5;x+=13){r(x,4,2,3,'#6affc0');r(x+1,3,.6,1,'#e0fff4')}}
 else{for(let x=3;x<w-4;x+=10){for(let j=0;j<5;j+=.5){r(x+j,3+j*.9,1,.8,f[3]);r(x+9-j,3+j*.9,1,.8,f[3])}}}
 for(const x of[0,w-2])r(x,0,2,10,f[a==='schatten'?1:0]);
})}
// Während oben gelaufen werden kann, tritt der Hintergrund zurück, damit Stege und Noten vorn stehen
function tiefe(t){let a=0;for(const z of L.Z)if(z.auf){const l=L.P.find(p=>p.ende&&p.x+p.w>z.x),e=l?(l.x+l.w)/V:z.t+1;a=Math.max(a,Math.min(1,Math.max(0,(t-z.t+1.5)/.8),Math.max(0,(e+.4-t)/.6)))}if(a>0){ctx.fillStyle=`rgba(12,5,34,${.42*a})`;ctx.fillRect(0,-8*Z,W*Z,(H+16)*Z)}}
function stege(t,cam,puls){const a=LV.welt,schwebt=a==='schatten',gl={dach:'gold',mine:'warm',museum:'gold',schmiede:'warm',archiv:'gruen',schatten:'gruen'}[a];
 for(const p of L.P){const x=p.x-cam;if(x>W+8||x+p.w<-8)continue;const y=B-p.y;
  if(!schwebt)for(const k of p.w>34?[7,p.w-9]:[p.w/2-1]){PP(x+k-.5,0,3,y,DUNKEL);for(let j=y%6-6;j<y-1;j+=6){if(a==='mine'){PP(x+k,j,2,3,'#b0824e');PP(x+k,j+3,2,3,'#7a5230')}else if(a==='museum')PP(x+k+.4,j,1.2,6,'#d8a03a');else{PP(x+k,j,2,3.6,STEGE[a][1]);PP(x+k+.6,j+1,.8,1.6,DUNKEL)}}PP(x+k-1.5,y-4,5,4.5,DUNKEL);PP(x+k-.8,y-3.4,3.6,3.4,STEGE[a][1])}
  ctx.fillStyle='rgba(8,4,22,.5)';ctx.fillRect(Math.round((x+1)*Z),Math.round((y+9)*Z),Math.round((p.w-2)*Z),4*Z);bild(stegBild(p),x,y,Math.round(p.w),18);PP(x+.5,y+.5,p.w-1,1,'#fff');licht(GL[gl],x+p.w/2,y+2,Math.min(46,p.w*.6),.22+puls*.22)}
 // Aufstieg: drei türkise Pfeile am Absprung zeigen nach oben und verblassen mit dem Sprung, damit die Figur frei bleibt
 for(const z of L.Z){if(!z.auf)continue;const x=z.x-cam+24,y=B-z.auf+STEG;if(x<-20||x>W+30||t>z.t+.14)continue;const da=Math.min(1,1-(t-z.t)/.14);licht(GL.blau,x,y-36,30,(.45+puls*.4)*da);ctx.globalAlpha=da;const an=Math.floor(t*7)%3;for(let k=0;k<3;k++){const Y=y-26-k*12,h=an===k,f=h?'#ffffff':'#28e8ff';for(const[d,g]of[[DUNKEL,1],[f,0]])for(let j=0;j<8;j+=.5){PP(x-j-2-g,Y+j-g,3+2*g,3+2*g,d);PP(x+j-1-g,Y+j-g,3+2*g,3+2*g,d)}}ctx.globalAlpha=1}}
const FUDS={F:['111','100','110','100','100'],U:['101','101','101','101','111'],D:['110','101','101','101','110']};
const fud=(r,x,y,s,f)=>[...'FUD'].forEach((q,k)=>FUDS[q].forEach((l,j)=>[...l].forEach((b,i)=>b==='1'&&r(x+(k*4+i)*s,y+j*s,s,s,f))));
// Kugel mit Licht von links oben, Stufen mit Pixelraster
const kugel=(r,c,R,f,m)=>{for(let y=-R;y<=R;y+=.5)for(let x=-R;x<=R;x+=.5){const d=Math.hypot(x,y);if(d>R)continue;let u=(-x*.6-y*.8)/R*.5+.5-(d/R)**3*.18+(DITH[(y*2+99)&3][(x*2+99)&3]/16-.5)*.1;let q=d>R-1.2?DUNKEL:f[u>.8?0:u>.6?1:u>.36?2:3];if(m&&d<=R-1.2)q=m(x,y,u)||q;r(c+x,c+y,.5,.5,q)}};
const SIGN={
 // Abrissbirne: schwingt auf dem Schlag tief über das Dach
 dach(z,q,t,cam,puls){const X=(q.x0+q.x1)/2-cam,tc=(q.x0+q.x1)/2/V,R=20,l=Math.max(150,B-q.y-LUFT-8),w=93/l*Math.sin((tc-t)*2.6),px=X,py=B-q.y-LUFT-R-l,x=px+Math.sin(w)*l,y=py+Math.cos(w)*l;if(x<-70||x>W+70)return;
  for(let i=0;i<l-R;i+=5){const a=px+Math.sin(w)*i,b=py+Math.cos(w)*i;PP(a-2.5,b,5,5.4,DUNKEL);PP(a-1.6,b+.6,3.2,3.6,i/5&1?'#a8b2d0':'#6c7698');PP(a-.6,b+1.6,1.2,1.6,DUNKEL)}
  const c=teil('birne',42,42,r=>{kugel(r,21,20,['#c6cee6','#7c86a8','#474e6e','#23263c']);r(6,16,30,13,DUNKEL);r(7,17,28,11,'#a02038');r(7,17,28,1.2,'#ff7284');r(7,27,28,1,'#5a0f22');fud(r,11.3,18.8,1.75,'#ffe9ec')});
  licht(GL.rot,x,y,R*2.1,.4+puls*.35);ctx.save();ctx.translate(x*Z,y*Z);ctx.rotate(-w*.6);ctx.drawImage(c,-21*Z,-21*Z,42*Z,42*Z);ctx.restore();PP(x-4+Math.sin(-w)*R,y-Math.cos(w)*R-3,8,5,DUNKEL);PP(x-3+Math.sin(-w)*R,y-Math.cos(w)*R-2.2,6,3.4,'#ffd24a')},
 // Goldfelsen: rollt entgegen
 mine(z,h,t,cam,puls){const x=hx(h,t)-cam,R=20;if(x<-40||x>W+40)return;const y=B-h.y-R;const c=teil('fels',42,42,(r)=>{const Q=rng(5),A=[...Array(16)].map(()=>[(Q()-.5)*36,(Q()-.5)*36,Q()]);kugel(r,21,20.5,['#fff0a0','#ffc93a','#cf8420','#7a4418'],(x,y,u)=>{const w=Math.atan2(y,x)/6.283*9,e=w-Math.floor(w),rand=20.5*(.9+.1*Math.abs(e*2-1)*1.0);if(Math.hypot(x,y)>rand-1.3)return DUNKEL;let a=99,b=99,p;for(const q of A){const d=Math.hypot(x-q[0],y-q[1]);if(d<a){b=a;a=d;p=q}else if(d<b)b=d}if(b-a<1.2)return'#5a2c14';const k=u+(p[2]-.5)*.7;return k>.72?'#fff3b0':k>.52?'#ffd24a':k>.3?'#e09a28':'#9c5a1c'});for(const[a,b]of[[13,11],[27,15],[17,25]]){r(a,b,2,1,'#fff');r(a,b+1,1,1,'#fff')}});
  ctx.fillStyle='rgba(10,4,24,.5)';ctx.beginPath();ctx.ellipse(x*Z,(y+R)*Z,19*Z,2.6*Z,0,0,7);ctx.fill();licht(GL.gold,x,y,R*2,.35+puls*.3);ctx.save();ctx.translate(x*Z,y*Z);ctx.rotate((h.t-t)*(AGT+LV.roll*0)/R*2.2);ctx.drawImage(c,-21*Z,-21*Z,42*Z,42*Z);ctx.restore();
  for(let i=0;i<16;i++){const u=(t*1.9+i*.381)%1,g=2+u*5;ctx.globalAlpha=(1-u)*.8;PP(x+10+u*44,y+R-g/2-1-Math.sin(u*2.6)*(4+i%4*4),g,g*.8,['#f2d0a0','#c89868','#ffd24a','#a87858'][i%4])}ctx.globalAlpha=1},
 // Kronleuchter: kracht auf den Schlag herunter
 museum(z,h,t,cam,puls){const x=h.x-cam;if(x<-50||x>W+50)return;const y=B-h.y,u=z.t-t,ab=u>.42?150:u>0?150*(1-(1-u/.42)**2):0,wk=u>.42?Math.sin(t*5)*(1.3-u*.3):u<0&&u>-.35?Math.sin(u*50)*1.4*(1+u/.35):0;
  const c=teil('lustre',48,42,r=>{const g=['#fff6c8','#ffd24a','#c98222','#6a3a14'];r(22,0,4,8,g[1]);r(22,0,1,8,g[0]);for(const[Y,w]of[[7,10],[16,24],[27,42]]){r(24-w/2-.7,Y-.7,w+1.4,5.4,DUNKEL);r(24-w/2,Y,w,4,g[2]);r(24-w/2,Y,w,1,g[0]);r(24-w/2,Y+1,w,1.2,g[1]);r(24-w/2,Y+3.2,w,.8,g[3])}r(21,8,6,28,g[2]);r(21,8,1.6,28,g[0]);r(25.6,8,1.4,28,g[3]);
   for(const[Y,w,n]of[[16,24,4],[27,42,6]])for(let i=0;i<n;i++){const X=24-w/2+2+i*(w-4)/(n-1);r(X-1.5,Y-6.5,3,6.5,DUNKEL);r(X-1,Y-6,2,6,'#fff4e0');r(X-1.2,Y-9.5,2.4,3.2,'#ff9a3a');r(X-.6,Y-10.5,1.2,4,'#fff6b0')}
   for(let i=0;i<9;i++){const X=4+i*5,l=7+(i%3)*1.6;for(let j=0;j<l;j+=.5){const w=3.4*(1-Math.abs(j/l-.4)*1.25);r(X-w/2-.4,31.4+j,w+.8,.5,'#16406a');r(X-w/2,31.4+j,w,.5,j<l*.4?'#f4ffff':'#7fd8ff')}}});
  if(u>-.05){const an=Math.floor(t*9)&1;PP(x-18,y+3,36,2,an?'#ff4a58':'#7a1428');licht(GL.rot,x,y,26,an?.6:.3)}
  const Y=y-46-ab;for(let j=Y-3;j>-6;j-=6){const s=ab>0?0:Math.sin(j*.05+t*3)*3*Math.min(1,(Y-j)/40);PP(x-2+wk+s,j,4,6,DUNKEL);PP(x-1.2+wk+s,j+.6,2.4,4,'#ffd24a');PP(x-.4+wk+s,j+1.8,.8,1.6,DUNKEL)}ctx.fillStyle=`rgba(8,2,20,${ab>0?.35:.6})`;ctx.beginPath();ctx.ellipse(x*Z,(y+1)*Z,(ab>0?20:29)*Z,3*Z,0,0,7);ctx.fill();if(u<=0)for(const[a,b,w]of[[-26,0,12],[-34,2,9],[15,0,13],[27,2,8],[-8,3,7],[4,4,9]])PP(x+a,y+b+.5,w,1.4,DUNKEL);licht(GL.rot,x,y-14,40,.5+puls*.3);
  if(u>0&&u<.42)for(let k=0;k<7;k++){ctx.globalAlpha=.6;PP(x-18+k*6,Y-20-(k*7%14),1.4,22,'#fff3c0')}ctx.globalAlpha=1;
  licht(GL.gold,x,Y+20,44,.55+puls*.3);bild(c,x-27+wk,Y,54,47);
  if(u<=0&&u>-.6)for(let k=0;k<18;k++){const v=-u/.6,a=k/17*3.14;ctx.globalAlpha=1-v;PP(x+Math.cos(a)*(14+v*46),y-3-Math.sin(a)*(1-v)*v*90,2,2,k%3?'#bff0ff':'#ffd24a')}ctx.globalAlpha=1},
 // Dampfhammer: schlägt auf jeden Schlag, oben nur kurz dazwischen
 schmiede(z,h,t,cam,puls,sb){const x=h.x-cam;if(x<-60||x>W+60)return;const y=B-h.y,b=sb-z.i,u=b-Math.floor(b),hub=u<.2?1-(1-u/.2)**2:u<.8?1:1-((u-.8)/.2)**2,ho=22+72*hub,g=['#d8e0f6','#8490b4','#4c5472','#262a40'],X=x-20;
  for(const k of[-25,20]){PP(x+k,0,5,y,DUNKEL);PP(x+k+.8,0,3.4,y,g[3]);PP(x+k+.8,0,1,y,g[2]);for(let j=y%14;j<y;j+=14)PP(x+k+1.6,j,1.8,1.8,g[1])}
  const c=teil('hammer',44,40,r=>{r(0,0,44,40,DUNKEL);r(1,1,42,38,g[2]);r(1,1,42,2.4,g[0]);r(1,1,3,37,g[1]);r(39,3,4,36,g[3]);r(1,27,42,4,DUNKEL);r(1,31,42,8,g[1]);r(1,31,42,1.4,g[0]);r(1,37,42,2,'#ff9a3a');for(let i=0;i<42;i+=.5)for(let j=0;j<5;j+=.5)if(((i+j)/4|0)%2)r(1+i,22+j,.5,.5,'#ffc93a');fud(r,10.5,7.5,2.1,'#1a1626');for(const a of[5,37])for(const b of[5,17])r(a,b,2,2,g[0])});
  const Y=y-ho-40;PP(x-6,0,12,Math.max(0,Y+2),DUNKEL);PP(x-5,0,10,Math.max(0,Y+2),g[1]);PP(x-5,0,3,Math.max(0,Y+2),g[0]);PP(x+3,0,2,Math.max(0,Y+2),g[3]);
  // Amboss mit glühendem Eisen
  const am=teil('amboss',44,22,r=>{r(4,3,36,8,DUNKEL);r(0,4,12,5,DUNKEL);r(1,5,11,3,g[1]);r(5,4,34,6,g[2]);r(5,4,34,1.4,g[0]);r(13,10,18,6,DUNKEL);r(14,10,16,6,g[3]);r(6,15,32,7,DUNKEL);r(7,16,30,6,g[2]);r(7,16,30,1.2,g[1]);r(12,0,20,4,DUNKEL);r(13,.6,18,3.2,'#ff7a1a');r(13,.6,18,1.4,'#ffe680')});
  licht(GL.gold,x,y-20,34,.4+(u<.2?.5:0));bild(am,x-22,y-22,44,22);licht(GL.warm,x,Y+38,30,.3);bild(c,x-22,Y,44,40);
  if(u<.45){const v=u/.45;for(let i=0;i<16;i++){const a=i/15*3.14,d=8+v*44;ctx.globalAlpha=1-v;PP(x+Math.cos(a)*d*1.2,y-21-Math.sin(a)*d*.55+v*v*20,i%3?1.6:2.6,i%3?1.6:2.6,i&1?'#fff0a0':'#ff8a2a')}ctx.globalAlpha=1;licht(GL.gold,x,y-22,50,(1-v)*.9)}},
 // Tresortore: senken sich bis auf Kopfhöhe und knallen hinter dem Läufer zu
 archiv(z,q,t,cam,puls){const w=q.x1-q.x0,b=w/3;if(q.x0-cam>W+30||q.x1-cam<-30)return;const y=B-q.y;for(let i=0;i<3;i++){const x=q.x0-cam+i*b,zu=(q.x0+(i+1)*b+10)/V,an=z.t-.55+i*.16,u=Math.max(0,Math.min(1,(t-an)/.4)),s=Math.max(0,Math.min(1,(t-zu)/.12)),ho=s>0?LUFT*(1-s*s):LUFT+58*(1-u*u*(3-2*u));
   const T=teil('tor'+Math.round(b),b,74,r=>{r(0,0,b,74,DUNKEL);r(.8,.8,b-1.6,72.4,'#7c88ac');r(.8,.8,b-1.6,1.6,'#f2f6ff');r(.8,.8,1.8,72,'#c4cee6');r(b-2.8,.8,2,72,'#48527a');for(const y of[4,52])for(const x of[3.4,b-5.4])r(x,y,2,2,'#e8eeff');r(3,48,b-6,1,'#48527a');r(3,49,b-6,1,'#a8b4d4');
    const m=b/2,n=27;for(let y=-11;y<=11;y+=.5)for(let x=-10;x<=10;x+=.5){const d=Math.hypot(x,y*.96),a=Math.atan2(y,x),sp=Math.abs(((a/6.283*6+6)%1)-.5)>.36;if(d<10)r(m+x,n+y,.5,.5,d>9?DUNKEL:d>6.6?(x+y<0?'#ffe07a':'#c98222'):d>5.8?DUNKEL:d<2.6?(x+y<0?'#fff3b0':'#e0a030'):sp?'#e8b040':'#39426a')}});
   for(const k of[b*.28,b*.72]){PP(x+k-2.2,0,4.4,Math.max(0,y-ho-72),DUNKEL);PP(x+k-1.4,0,2.8,Math.max(0,y-ho-72),'#aab6d8');PP(x+k-1.4,0,.9,Math.max(0,y-ho-72),'#fff')}
   bild(T,x,y-ho-74,b,74);
   PP(x,y-ho-9,b,9,DUNKEL);for(let j=0;j<b-1;j+=.5)for(let k=0;k<6.4;k+=.8)if(((j+k)/4|0)%2)PP(x+.5+j,y-ho-8+k,.5,.8,'#ffc93a');PP(x,y-ho-3,b,3,DUNKEL);PP(x+.8,y-ho-2.4,b-1.6,1.8,'#ff3a50');licht(GL.rot,x+b/2,y-ho,16,.5+puls*.3);
   const an2=Math.floor(t*8+i)&1;PP(x+b/2-2.5,y-ho-15,5,4,DUNKEL);PP(x+b/2-1.8,y-ho-14.4,3.6,2.8,an2?'#ff4a58':'#7a1428');licht(GL.rot,x+b/2,y-ho-10,20,an2?.55:.25);
   if(s>=1&&t-zu<.5){const v=(t-zu-.12)/.38;for(let k=0;k<8;k++){ctx.globalAlpha=Math.max(0,1-v);PP(x+b/2+(k-3.5)*(4+v*6),y-2-Math.sin(v*3)*(3+k%3*3),2.2,2.2,k&1?'#c8ffe4':'#7a9a90')}ctx.globalAlpha=1}}},
 // Riesiger Dark Agent: stürzt knapp über den Boden hinweg
 schatten(z,q,t,cam,puls){const v=q.x0/V-t,X=(q.x0+q.x1)/2-cam+v*AGT*1.5,g=78;if(X<-70||X>W+90)return;const h=v>0?v*26:v*-34,y=B-q.y-LUFT-h;licht(GL.rot,X,y-g/2,g*1.1,.55+puls*.3);
  for(let i=3;i>0;i--){ctx.globalAlpha=.2-i*.045;const c=E.haus.get('boss');if(c)ctx.drawImage(c,(X+i*13)*Z-c.width/2,(y-g*.5-i*3)*Z-c.height/2)}ctx.globalAlpha=1;
  let c=E.haus.get('boss');if(!c){const G=Math.round(g*1.55*Z);c=document.createElement('canvas');c.width=c.height=G;const k=c.getContext('2d');k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';k.drawImage(IM.g,1*240,0,240,240,0,0,G,G);E.haus.set('boss',c)}
  ctx.save();ctx.translate(X*Z,(y-g*.5+Math.sin(t*6)*.8)*Z);ctx.rotate(-.05+Math.sin(t*3)*.03);const k=1+puls*.03;ctx.scale(k,k);ctx.drawImage(c,-c.width/2,-c.height/2);ctx.restore();
  ctx.fillStyle='rgba(10,2,24,.5)';ctx.beginPath();ctx.ellipse(X*Z,(B-q.y+1)*Z,30*Z,3*Z,0,0,7);ctx.fill()}};
function signaturen(t,cam,puls,sb){const M=SIGN[LV.welt];if(!M)return;for(const q of L.Q)if(q.sig)M(q.sig,q,t,cam,puls,sb);for(const h of L.H)if(h.sig)M(h.sig,h,t,cam,puls,sb)}

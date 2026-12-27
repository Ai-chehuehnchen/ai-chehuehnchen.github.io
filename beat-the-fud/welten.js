// Welten der Level. Jede Welt: bau() rechnet Bilder vor, kulisse() zeichnet alles hinter der Strecke (öffnet ctx.save, zeichne() schließt), haus() ist das Bild einer Plattform.
// Nutzt die Zeichenhelfer aus index.html (flaeche, mx, rng, bild, wh, licht, figur …).
const DITH=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
// Verlauf in Stufen mit Pixelraster
function verlauf(g,w,h,st,bis){for(let y=0;y<h;y++){const u=Math.min(.999,y/bis)*(st.length-1),i=Math.floor(u),f=u-i;for(let x=0;x<w;x++){g.fillStyle=st[Math.min(st.length-1,i+(f>.38+DITH[y&3][x&3]/16*.6?1:0))];g.fillRect(x,y,1,1)}}}
// Kristall: Fuß (x,y), Höhe h, Breite b, neig = Versatz der Spitze; f = [Glanz, hell, mittel, dunkel]; ab=-1 hängt von oben
function kristall(r,x,y,h,b,neig,f,ab=1){const sp=Math.max(3,h*.3);for(let j=0;j<h;j++){const k=j>h-sp?(h-j)/sp:Math.min(1,.72+j/h*.5),w=Math.max(1,b*k),m=x+neig*j/h,Y=y-ab*j,a=Math.round(m-w/2),l=Math.round(m-w*.18),q=Math.round(m+w*.2),e=Math.round(m+w/2);
  r(a,Y,l-a,1,f[2]);r(l,Y,Math.max(1,q-l),1,f[1]);r(q,Y,e-q,1,f[3]);if(b>4&&j<h-sp)r(l,Y,1,1,f[0]);if(j>h-sp*.7&&b>3)r(a,Y,Math.max(1,(e-a)*.4),1,f[0])}}
const KF={blau:['#eaffff','#7fe9ff','#2ea6de','#1b4f96'],lila:['#fbe8ff','#c990ff','#7f45d0','#3f2184'],gold:['#fffbe0','#ffdc7a','#e89a3a','#8a4420'],rosa:['#ffe9f6','#ff94cf','#d0468f','#6e1f5e']};
// Felskachel aus unregelmäßigen Brocken, nahtlos in x; einmal gerechnet und dann gekachelt
function felskachel(w,h,z,f,li,du,saat,kraft=1){const[c,g]=flaeche(w,h),R=rng(saat),nx=Math.round(w/z),ny=Math.ceil(h/z*1.25)+2,P=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([(i+.15+R()*.7+(j&1)*.5)*w/nx,(j-.8+R()*.7)*z*.8,R()]);
 const I=g.createImageData(w,h),D=I.data,ton=[.34,.18,0,-.16,-.34].map(k=>hex(k>0?mx(f,li,k*kraft):mx(f,du,-k*kraft))),riss=hex(mx(f,du,.62*kraft));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let a=1e9,b=1e9,p=0;const J=Math.floor(y/z/.8+.8);for(let j=Math.max(0,J-2);j<=Math.min(ny-1,J+2);j++)for(let i=0;i<nx;i++){const q=P[j*nx+i];let dx=Math.abs(x-q[0]%w);if(dx>w/2)dx=w-dx;if(dx>z*2)continue;const d=Math.hypot(dx*.86,(y-q[1])*1.12);if(d<a){b=a;a=d;p=q}else if(d<b)b=d}
  let dx=x-p[0]%w;if(dx>w/2)dx-=w;if(dx<-w/2)dx+=w;const u=(-(y-p[1])*1.1-dx*.55)/z+(p[2]-.5)*.5+DITH[y&3][x&3]/16*.16-.08,t=b-a<1.1?riss:ton[u>.42?0:u>.14?1:u>-.18?2:u>-.42?3:4],o=(y*w+x)*4;D[o]=t[0];D[o+1]=t[1];D[o+2]=t[2];D[o+3]=255}g.putImageData(I,0,0);return c}
// Münzhaufen und Truhe
const GOLD=['#fff6c0','#ffd860','#e8982c','#8f4a1c'];
function haufen(r,x,y,w,h,R){for(let a=-w/2;a<w/2;a++){const u=a/(w/2),k=h*(1-Math.abs(u)**1.5)*(1+.12*Math.sin(a*.9));for(let j=0;j<k;j++){const q=(a*7+j*13+(j&1)*5)%11;r(x+a,y-j,1,1,j>k-1.5?GOLD[0]:q<2?GOLD[0]:q<6?GOLD[1]:q<9||u<.3?GOLD[2]:GOLD[3])}}for(let i=0;i<w/7;i++){const a=(R()-.5)*w*.8,u=a/(w/2),k=h*(1-Math.abs(u)**1.5);r(x+a,y-k-1,4,2,GOLD[1]);r(x+a,y-k-1,3,1,GOLD[0])}}
function truhe(r,x,y){r(x,y-12,24,12,'#2a1018');r(x+1,y-11,22,10,'#8a4326');r(x+1,y-11,22,1,'#c0703c');for(const a of[1,11,20])r(x+a,y-11,3,10,'#e8a838');r(x+10,y-9,4,5,'#fff0a0');r(x+11,y-7,2,2,'#2a1018');r(x-1,y-24,26,8,'#2a1018');r(x,y-23,24,6,'#6e301e');r(x,y-23,24,1,'#b0623a');for(const a of[0,11,21])r(x+a,y-23,3,6,'#e8a838');for(let i=0;i<22;i++)r(x+1+i,y-13-Math.sin(i/21*3.14)*4,1,5,GOLD[i%3])}
const nah=(R,a)=>a[R()*a.length|0];
WELT.mine={
 // zwei Abschnitte: blaue Mine, dann goldene Schatzkammer
 Z:[{st:['#070a22','#0b1036','#11184c','#182762','#1f3a7a','#25538f','#2f74a4','#48a0b8'],w:['#22356f','#182555','#10183c'],k:['blau','lila'],h:'#5ad8ff'},
    {st:['#120720','#200b36','#34104c','#4d165c','#702262','#9a3864','#c65c5e','#ee955c'],w:['#6a2c62','#451a50','#29103a'],k:['gold','rosa'],h:'#ffb45a'}],
 hinten(n){const q=this.Z[n],[c,g,r]=flaeche(W,H),R=rng(31+n),hz=B-14;verlauf(g,W,H,q.st,hz);
  // ferne Höhlenwand: große, matte Brocken; in der Schatzkammer mit gehauenen Bögen
  g.globalAlpha=.3;g.drawImage(felskachel(W,H,30,q.st[3],q.h,'#03020c',9+n,.8),0,0);g.globalAlpha=1;
  if(n){const f=mx(q.st[4],'#12041c',.35),l=mx(f,q.h,.4),b=HOCH?56:74,o=hz-(HOCH?150:104);for(let i=-1;i*b<W+b;i++){const x=i*b+10;r(x,o+18,12,H,f);r(x,o+18,2,H,l);r(x-3,o+14,18,5,f);r(x-3,o+14,18,1,l);r(x-3,hz-16,18,40,f);r(x-3,hz-16,18,1,l);for(let a=0;a<=60;a++){const p=Math.PI*a/60,X1=x+6+b/2-Math.cos(p)*(b/2-5),Y1=o+16-Math.sin(p)*22;r(X1-3,Y1-6,7,8,f);r(X1-3,Y1+1,6,1,l)}}}
  // ferner Riesendiamant mit Strahlen
  const X=W*(HOCH?.68:.74)|0,Y=H*(HOCH?.3:.36)|0,m=HOCH?34:36;g.globalCompositeOperation='lighter';
  for(let i=0;i<9;i++){const a=.35+i*.3+R()*.12,l=W*.9,b=.035+R()*.05;const G=g.createRadialGradient(X,Y,m*.4,X,Y,l);G.addColorStop(0,n?'rgba(255,190,110,.17)':'rgba(120,220,255,.16)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);g.lineTo(X+Math.cos(a+b*2)*l,Y+Math.sin(a+b*2)*l);g.fill()}
  const G=g.createRadialGradient(X,Y,4,X,Y,m*3);G.addColorStop(0,n?'rgba(255,200,120,.6)':'rgba(130,230,255,.55)');G.addColorStop(.4,n?'rgba(255,150,90,.2)':'rgba(80,170,255,.2)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  this.diamant(r,X,Y,m,KF[q.k[0]]);
  // Felspfeiler hält den Diamanten mit Krallen
  {const f=mx(q.w[0],q.h,.24),l=mx(q.w[0],q.h,.7),d=mx(q.w[0],'#05030f',.35),o=Y+m*.5|0;for(let y=o;y<H;y++){const k=y-o,w=k<m*.42?m*.5-k*.32:m*.36+(k-m*.42)*.22+Math.sin(y*.35)*1.5;if(k<m*.34){r(X-w-3,y,6,1,l);r(X-w-1,y,5,1,f);r(X+w-3,y,6,1,d)}else{r(X-w,y,w*2,1,f);r(X-w,y,2,1,l);r(X+w*.35,y,w*.65,1,d);if(y%9<1)r(X-w+3,y,w*.8,1,d)}}}
  if(0)for(let i=0;i<W*.3;i++){const x=R()*W|0,y=R()*hz|0,b=R();if(Math.hypot(x-X,y-Y)<m*1.25)continue;r(x,y,1,1,b>.7?'#fff':KF[q.k[i&1]][1]);if(b>.9){r(x-1,y,3,1,KF[q.k[i&1]][0]);r(x,y-1,1,3,KF[q.k[i&1]][0])}}
  return c},
 // geschliffener Diamant von der Seite, Facetten als Flächen
 diamant(r,X,Y,m,f){const o=-m*.62|0,t=-m*.24|0,u=m*.86|0;for(let y=o;y<=u;y++){const w=y<t?m*(.62+.38*(y-o)/(t-o)):m*(1-(y-t)/(u-t));for(let x=-w|0;x<=w;x++){let c;if(y<t){const s=(x/m+.62)/1.24*5,z=(y-o)/(t-o);c=(Math.floor(s+z*.5)+(s%1>z?0:1))&1?f[1]:f[0]}else{const k=x/Math.max(1,w);c=k<-.62?f[2]:k<-.2?f[1]:k<.18?mx(f[1],f[0],.55):k<.6?f[2]:f[3]}if(y===t||y===t+1)c=f[0];r(X+x,Y+y,1,1,c)}}
  const R='#0a1030';for(let y=o;y<=u;y++){const w=(y<t?m*(.62+.38*(y-o)/(t-o)):m*(1-(y-t)/(u-t)))|0;r(X-w-1,Y+y,1,1,R);r(X+w+1,Y+y,1,1,R)}r(X-m*.62,Y+o-1,m*1.24,1,R);r(X-m*.45,Y+o+3,m*.22,2,'#fff');r(X-m*.45,Y+o+5,2,m*.1,'#fff')},
 // Felsschicht mit Tropfsteinen oben, Zacken und Kristallen unten; wiederholt sich nach BR
 schicht(n,k,mi,ma){const q=this.Z[n],fa=q.w[k],[c,g,r]=flaeche(BR,H),R=rng(140+k*17+n),li=mx(fa,q.h,.35),tief=B-14+k*4,oben=HOCH?H*(.16-.035*k):30-k*7;
  const d=(f)=>{for(const o of[0,-BR,BR])f(o)};
  // Decke
  let p=R()*6;for(let x=0;x<BR;x++){const y=oben+Math.sin(x/BR*6.283*3+k)*5+Math.sin(x/BR*6.283*11+k*2)*3;r(x,0,1,y,fa);r(x,y-1,1,1,li)}
  for(let i=0;i<22-k*3;i++){const x=R()*BR,h=8+R()*(HOCH?46:26)*(1+k*.15),b=5+R()*9;d(o=>{for(let j=0;j<h;j++){const w=b*(1-j/h);r(x+o-w/2,oben-4+j,w,1,fa);r(x+o-w/2,oben-4+j,1,1,li)}})}
  // Boden: runde Felsbuckel und Zacken
  for(let i=0;i<30;i++){const x=R()*BR,w=mi+R()*(ma-mi),h=(k===0?46:k===1?36:26)*(.4+R()*.8);d(o=>{for(let a=-w/2;a<w/2;a++){const u=a/(w/2),y=tief-h*Math.pow(1-u*u,.7)-((Math.floor(a/5)&1)?2:0);r(x+o+a,y,1,H-y,fa)}})}
  r(0,tief,BR,H-tief,fa);
  if(n&&k)for(let i=0;i<7;i++){const x=40+i*92+R()*30,w=44+R()*34;haufen((a,b,c,e,q)=>r(a,b,c,e,mx(q,fa,k===1?.42:.2)),Math.min(BR-w/2-1,Math.max(w/2+1,x)),tief+6,w,(k===1?22:17)+R()*10,R)}
  // Lichtkante auf jeder Oberkante
  const D=g.getImageData(0,0,BR,H).data;g.fillStyle=li;for(let x=0;x<BR;x++)for(let y=Math.round(oben)+60;y<H;y++)if(D[(y*BR+x)*4+3]){g.fillRect(x,y,1,1);if((x*7+y)%5<2)g.fillRect(x,y+1,1,1);break}
  for(let i=0;i<260;i++){const x=R()*BR|0,y=tief-20+R()*60|0;if(D[(Math.min(H-1,y)*BR+x)*4+3])r(x,y,2+R()*4,1,mx(fa,R()>.5?q.h:'#05030f',.16))}
  const LI=[];for(let i=0;i<(n?7:13)-k;i++){const x=R()*BR,f=KF[q.k[R()>.62?1:0]].map((z,j)=>mx(z,fa,[.25,.38,.45,.5][j]-k*.13)),n=2+R()*3|0,y=tief+4-R()*10;d(o=>{const Q=rng(i+7);for(let j=0;j<n;j++)kristall(r,x+o+(j-n/2)*7+Q()*3,y,12+Q()*(k===2?26:20),5+Q()*5,(j-n/2+.5)*7,f)});LI.push([x,y-10])}
  // Holzstützen mit Laternen in der vordersten Schicht
  if(k===2)for(let i=0;i<4;i++){const x=70+i*160,h=tief-oben+4,ho='#5a3428',hd='#38202a',hl='#8a5438';for(const a of[0,52]){r(x+a,oben-2,6,h,ho);r(x+a,oben-2,1,h,hl);r(x+a+5,oben-2,1,h,hd)}r(x-6,oben+6,70,6,ho);r(x-6,oben+6,70,1,hl);r(x-6,oben+11,70,1,hd);for(let j=0;j<9;j++){r(x+6+j,oben+12+9-j,3,3,hd);r(x+49-j,oben+12+9-j,3,3,hd)}r(x+28,oben+12,1,9,'#1a1020');r(x+25,oben+21,7,9,'#1a1020');r(x+26,oben+22,5,7,'#ffd98a');r(x+27,oben+23,3,5,'#fff6d0');LI.push([x+28,oben+25,1])}
  // Kristalle leuchten auf ihre Umgebung
  g.globalCompositeOperation='source-atop';for(const[x,y,w]of LI)d(o=>{g.globalAlpha=w?.5:.26;const m=w?44:30;g.drawImage(w||n?GL.warm:GL.kalt,x+o-m,y-m,2*m,2*m)});g.globalAlpha=1;return c},
 bau(){E.mine=[0,1].map(n=>({h:this.hinten(n),r:[this.schicht(n,0,40,90),this.schicht(n,1,34,70),this.schicht(n,2,26,58)]}));E.fels=[felskachel(384,H-B+30,19,'#3a4f90','#a8e4ff','#0a0c26',5),felskachel(384,H-B+30,19,'#7e3c50','#ffc08a','#1c0818',6)];this.kleines()},
 kleines(){{const p=['..ooooooo..','.owwllwllo.','owwllwwlllo','ooooooooooo','ommllwllddo','.omllwlldo.','..omlwldo..','...omldo...','....odo....','.....o.....'],F={o:'#0c1c4a',w:'#ffffff',l:'#9ff2ff',m:'#4cc4f0',d:'#2a7cc8'};E.edel=['blau','gold'].map(q=>{const[c,g,r]=flaeche(11,10);p.forEach((z,y)=>[...z].forEach((a,x)=>a!=='.'&&r(x,y,1,1,(q==='gold'?{o:'#3a1408',w:'#ffffff',l:'#ffe680',m:'#ffb83a',d:'#d8741c'}:F)[a])));return c})}
  // Lore: Wanne aus Stahl mit Warnstreifen, voll mit FUD
  const[c,g,r]=flaeche(38,37);g.drawImage(E.kiste,3,1);g.drawImage(E.kiste,18,0);g.translate(0,3);
  for(let j=0;j<13;j++){const e=j*.42|0;r(e,13+j,38-2*e,1,'#0d0a18');r(1+e,13+j,36-2*e,1,j<8?'#5c6c8c':'#414d6a');r(1+e,13+j,2,1,'#93a6c8');r(35-e,13+j,2,1,'#29324a')}
  r(0,12,38,5,'#0d0a18');r(1,13,36,3,'#ffc93a');for(let i=0;i<36;i+=6)for(let j=0;j<3;j++)r(1+i+j,13+2-j,3,1,'#1c1626');r(1,12,36,1,'#fff0b0');for(const x of[9,18,27]){r(x,17,2,8,'#7d90b4');r(x+2,17,1,8,'#29324a')}r(5,26,28,2,'#0d0a18');E.lore=c;
  const[k,h,p]=flaeche(11,11);for(let y=0;y<11;y++)for(let x=0;x<11;x++){const d=Math.hypot(x-5,y-5);if(d<5.4)p(x,y,1,1,d>4.2?'#0d0a18':d>3?'#c6d2e8':'#3a4258')}p(5,2,1,7,'#e8eefa');p(4,4,3,3,'#ffc93a');E.rad=[0,1,2,3].map(i=>{const[a,b]=flaeche(11,11);b.translate(5.5,5.5);b.rotate(i*Math.PI/8);b.drawImage(k,-5.5,-5.5);return a})},
 lore(x,y,t,puls){const ru=Math.floor(t*14)&1;licht(GL.warm,x-34,y-8,34,.55);bild(E.lore,x-19,y-35-ru*.5,38,37);const q=E.rad[3-(Math.floor(t*18)&3)];bild(q,x-14,y-9,11,11);bild(q,x+3,y-9,11,11);ctx.fillStyle='#fff6d0';ctx.fillRect(Math.round((x-20)*Z),Math.round((y-15)*Z),3*Z,4*Z);licht(GL.warm,x-19,y-13,15,.9);licht(GL.rot,x,y-22,24,.2+puls*.15);
  for(let i=0;i<4;i++){const u=(t*3+i*.27)%1;ctx.globalAlpha=1-u;ctx.fillStyle=i&1?'#ffe08a':'#ff9a3a';ctx.fillRect(Math.round((x+9+u*20)*Z),Math.round((y-1-Math.sin(u*3)*7*(i&1?1:.5))*Z),Z,Z)}ctx.globalAlpha=1},
 sammel:x=>E.edel[x/V<33.4?1:0],
 kulisse(t,cam,takt,puls,sb,ru){const u=t<33.6?0:Math.min(1,(t-33.6)/1.4),lagen=f=>{if(u<1)f(E.mine[0]);if(u>0){ctx.globalAlpha=u;f(E.mine[1]);ctx.globalAlpha=1}},gl=u>.5?GL.gold:GL.kalt;
  lagen(q=>bild(q.h,0,0,W,H));licht(gl,W*(HOCH?.68:.74),H*(HOCH?.3:.36),(HOCH?70:78)*(1+puls*.08),.16+puls*.3);
  ctx.save();ctx.translate(0,Math.round(ru*Z));lagen(q=>wh(q.r[0],cam*.12,H));lagen(q=>wh(q.r[1],cam*.25,H));lagen(q=>wh(q.r[2],cam*.42,H));
  // schwebender Kristallstaub
  if(!RUHIG)for(let i=0;i<26;i++){const x=((i*83.7-cam*(.3+i%3*.12)+Math.sin(takt*.7+i)*8)%(W+20)+W+20)%(W+20)-10,y=(i*47.3+takt*(-4-i%4*2))%B,Y=y<0?y+B:y,a=.35+.45*Math.sin(takt*2.2+i*1.9);if(a<.1)continue;ctx.globalAlpha=a;ctx.fillStyle=u>.5?'#ffe6a0':'#c8f6ff';ctx.fillRect(Math.round(x*Z),Math.round(Y*Z),Z*(i%5?1:2),Z*(i%5?1:2))}ctx.globalAlpha=1;
  // Felsvorsprünge mit Zuschauern
  const c2=cam*.62;for(const b of L.B){const x=b.x-c2;if(x>W+40||x+b.w<-50)continue;const y=B-b.y-(HOCH?14:0),gold=u>.5;const key=(gold?'g':'b')+b.s;let c=E.haus.get(key);if(!c)E.haus.set(key,c=this.vorsprung(b,H-y+2,gold));bild(c,x-3,y,b.w+6,H-y+2);
   const s=E.schild[b.schild[0]]||=schild(...b.schild),sy=y-s.h-6;ctx.fillStyle='#38202a';ctx.fillRect(Math.round((x+5)*Z),Math.round((sy+4)*Z),3*Z,(s.h+4)*Z);ctx.drawImage(s.c,Math.round((x-.5)*Z),Math.round(sy*Z));licht(s.gl,x+7,sy+s.h/2,s.h*.9,.22+puls*.22);
   const hg=[[b.w-16,24,1],[b.w-26,15,0]];if(b.turm&&gold){let c=E.haus.get('schatz');if(!c){const[q,g,r]=flaeche(44,28);haufen(r,30,27,26,12,rng(3));truhe(r,2,28);E.haus.set('schatz',c=q)}bild(c,x+b.w-46,y-27,44,28);licht(GL.gold,x+b.w-30,y-14,26,.3+puls*.3)}else if(b.turm)for(const[a,h,f]of hg){const k='k'+(gold?1:0)+f;let c=E.haus.get(k);if(!c){const[q,g,r]=flaeche(20,h+2);kristall(r,10,h+1,h,9,f?3:-3,KF[this.Z[gold?1:0].k[f]]);E.haus.set(k,c=q)}bild(c,x+a-10,y-h+1,20,h+2);licht(gold?GL.gold:GL.kalt,x+a,y-h*.5,h*1.1,.25+puls*.25)}
   if(b.art===1&&IM.c)for(let i=0;i<2;i++){const q=(b.nr*2+i)%7,hub=Math.round(Math.abs(Math.sin((sb+i*.5)*Math.PI*.5))*2.4),X=x+22+i*30;licht(GL.lila,X+12,y-12,26,.3+puls*.15);ctx.drawImage(IM.c,q*24,0,24,24,Math.round(X*Z),Math.round((y-22-hub)*Z),24*Z,24*Z)}
   else if(E.z){const f=(o,q)=>{const p=Math.floor((sb*.5+o)*4)%14;figur(E.z[q][p<8?p:14-p],x+34+(o?28:0),y,.8)},an=ANDERE[wahl];f(0,an[b.wer%5]);if(b.zwei)f(.5,an[(b.wer+2)%5])}
   bild(this.kante(b.w,gold),x-3,y,b.w+6,7)}},
 tief:'rgba(5,3,18,.78)',
 kante(w,gold){const k='e'+w+gold;let c=E.haus.get(k);if(!c){const[q,g,r]=flaeche(w+6,7);this.oben(r,w,gold,rng(w));E.haus.set(k,c=q)}return c},
 oben(r,w,gold,R){r(0,0,w+6,7,gold?'#36182a':'#231a34');r(0,1,w+6,4,gold?'#8a4a3a':'#5e4256');r(0,1,w+6,1,gold?'#c07a52':'#8c6a7c');for(let x=11;x<w;x+=13){r(x,1,1,4,gold?'#36182a':'#231a34');r(x+2,3,1,1,gold?'#d89a68':'#a88a9a')}},
 // Fels mit Schichten, Rissen, Edelsteinen und Holzstützen
 fels(w,h,R,gold,hell){const[c,g,r]=flaeche(w+6,h),f=gold?'#7a3c50':'#3a4f90',d=mx(f,'#070518',.42),l=mx(f,gold?'#ffb27a':'#8fe0ff',.26),li=[];g.save();g.beginPath();g.rect(3,0,w,h);g.clip();r(3,0,w,h,f);
  const ka=E.fels[gold?1:0];for(let x=3-(R()*200|0);x<w+3;x+=ka.width)g.drawImage(ka,x,6);
  for(let x=22+R()*18|0;x<w-16;x+=34+R()*30|0){const y=16+R()*Math.max(4,h*.5-20)|0,q=KF[gold?nah(R,['gold','rosa']):nah(R,['blau','lila','blau'])];for(let i=0;i<3;i++)kristall(r,x+i*5-5,y+8,7+R()*8,5,(i-1)*4,q);r(x-8,y+7,18,3,d);r(x-8,y+7,18,1,l);li.push([x,y+2])}
  r(3,6,2,h,l);r(w,6,3,h,d);g.restore();g.globalCompositeOperation='source-atop';for(const[x,y]of li){g.globalAlpha=.42;g.drawImage(gold?GL.warm:GL.kalt,x-22,y-22,44,44)}g.globalAlpha=1;g.globalCompositeOperation='source-over';return[c,g,r]},
 vorsprung(b,h,gold){const w=b.w,R=rng(b.s),[c,g,r]=flaeche(w+6,h),ho=gold?'#5e2f34':'#3f2c44',hl=gold?'#94523e':'#6a4a5c',hd=gold?'#36182a':'#231a34';
  for(let y=14;y<h;y+=46){r(3,y+40,w,4,ho);r(3,y+40,w,1,hl);for(let x=8;x<w-20;x+=38)for(let j=0;j<34;j++){r(x+j,y+j+4,3,2,hd);r(x+34-j,y+j+4,3,2,ho)}}
  for(let x=5;x<w;x+=38){r(x,6,6,h,ho);r(x,6,2,h,hl);r(x+5,6,1,h,hd)}r(w-4,6,6,h,ho);r(w-4,6,2,h,hl);this.oben(r,w,gold,R);return c},
 // Strecke: Fels mit Holzschwellen und Schienen
 haus(d,y){const w=Math.ceil(d.w),h=H-y+2,R=rng(d.s),[c,g,r]=this.fels(w,h,R,d.x/V>33.4,0);r(0,0,w+6,2,'#fff0cf');r(0,2,w+6,1,'#c9d6ea');r(0,3,w+6,3,'#3a2434');for(let x=2;x<w+2;x+=9){r(x,3,6,3,'#9a6242');r(x,3,6,1,'#c98a5a')}r(0,6,w+6,2,'#1c1330');
  for(let x=30+R()*30|0;x<w-20;x+=96+R()*50|0){r(x,8,7,h,'#5a3428');r(x,8,1,h,'#8a5438');r(x+6,8,1,h,'#2c1822');for(let j=0;j<8;j++){r(x-1-j,15-j,4,2,'#4a2a26');r(x+4+j,15-j,4,2,'#4a2a26')}}return c}
};
function ctxKiste(g,x,y){g.drawImage(E.kiste,x,y)}
// Rahmen für alle Welten: Kisten müssen vor der Lore gezeichnet sein (kleines() läuft in groesse vor bau)
// ---------- gemeinsamer Ablauf für die Welten 3 bis 6 ----------
// M: st/licht je Abschnitt, hinten(n), schicht(n,k), vorsprung(b,h,n), kante(w,n); wahlweise mitte(k,…) zwischen den Schichten, deko(b,…), staub [Farben], steigt
const phase=t=>t<LV.wechsel?0:Math.min(1,(t-LV.wechsel)/1.4),wo=x=>x/V<LV.wechsel?0:1;
function vorrechnen(M){E.welt=[0,1].map(n=>({h:M.hinten(n),r:[0,1,2].map(k=>M.schicht(n,k))}));M.kleines()}
function szene(M,t,cam,takt,puls,sb,ru){const u=phase(t),n=u>.5?1:0,lagen=f=>{if(u<1)f(E.welt[0]);if(u>0){ctx.globalAlpha=u;f(E.welt[1]);ctx.globalAlpha=1}},A={t,cam,takt,puls,sb,n,u};
 lagen(q=>bild(q.h,0,0,W,H));M.mitte?.(0,A);ctx.save();ctx.translate(0,Math.round(ru*Z));[.12,.25,.42].forEach((f,k)=>{lagen(q=>wh(q.r[k],cam*f,H));M.mitte?.(k+1,A)});
 if(!RUHIG&&M.staub){const f=M.staub[n],s=M.steigt||4;for(let i=0;i<30;i++){const x=((i*83.7-cam*(.3+i%3*.12)+Math.sin(takt*.7+i)*8)%(W+20)+W+20)%(W+20)-10,y=(((i*47.3-takt*s*(1+i%4*.5))%B)+B)%B,a=.4+.45*Math.sin(takt*2.2+i*1.9);if(a<.1)continue;ctx.globalAlpha=a;ctx.fillStyle=f[i%f.length];ctx.fillRect(Math.round(x*Z),Math.round(y*Z),Z*(i%5?1:2),Z*(i%5?1:2))}ctx.globalAlpha=1}
 const c2=cam*.62;for(const b of L.B){const x=b.x-c2;if(x>W+40||x+b.w<-50)continue;const y=B-b.y-(HOCH?14:0),key=n+'v'+b.s;let c=E.haus.get(key);if(!c)E.haus.set(key,c=M.vorsprung(b,H-y+2,n));bild(c,x-3,y,b.w+6,H-y+2);
  const s=E.schild[b.schild[0]]||=schild(...b.schild),sy=y-s.h-6;ctx.fillStyle=M.pfosten||'#241a34';ctx.fillRect(Math.round((x+5)*Z),Math.round((sy+4)*Z),3*Z,(s.h+4)*Z);ctx.drawImage(s.c,Math.round((x-.5)*Z),Math.round(sy*Z));licht(s.gl,x+7,sy+s.h/2,s.h*.9,.22+puls*.22);
  M.deko?.(b,x,y,A);
  if(b.art===1&&IM.c)for(let i=0;i<2;i++){const q=(b.nr*2+i)%7,hub=Math.round(Math.abs(Math.sin((sb+i*.5)*Math.PI*.5))*2.4),X=x+22+i*30;licht(GL.lila,X+12,y-12,26,.3+puls*.15);ctx.drawImage(IM.c,q*24,0,24,24,Math.round(X*Z),Math.round((y-22-hub)*Z),24*Z,24*Z)}
  else if(E.z){const f=(o,q)=>{const p=Math.floor((sb*(LV.rut[0]>1?.5:1)+o)*4)%14;figur(E.z[q][p<8?p:14-p],x+34+(o?28:0),y,.8)},an=ANDERE[wahl];f(0,an[b.wer%5]);if(b.zwei)f(.5,an[(b.wer+2)%5])}
  if(M.kante){const k=n+'e'+b.w;let c=E.haus.get(k);if(!c){const[q,g,r]=flaeche(b.w+6,7);M.kante(r,b.w,n);E.haus.set(k,c=q)}bild(c,x-3,y,b.w+6,7)}}}
// Sammelstück aus Zeichenbild
const muster=(p,F)=>{const[c,g,r]=flaeche(11,p.length);p.forEach((z,y)=>[...z].forEach((a,x)=>F[a]&&r(x,y,1,1,F[a])));return c};
const umlauf=f=>{for(const o of[0,-BR,BR])f(o)};
// ---------- Level 3: Museum bei Nacht ----------
WELT.museum={gross:13,pfosten:'#8a6a30',staub:[['#bcd8ff','#fff'],['#ffe6a0','#fff']],steigt:-2,
 st:[['#080d22','#0c1631','#122244','#193157','#22426a'],['#1a0514','#2e0a20','#48122c','#661c36','#842c3e']],
 mk:[['#dfe8ff','#a3b2da','#66769f','#39456c'],['#fff2dc','#e2bfa0','#a87866','#64404a']],
 hinten(n){const st=this.st[n],[c,g,r]=flaeche(W,H),R=rng(51),hz=B-34;verlauf(g,W,H,st,hz);
  // Damastmuster der Tapete
  for(let y=10,j=0;y<hz;y+=16,j++)for(let x=(j&1)*10;x<W;x+=20){const f=mx(st[Math.min(4,y/hz*4|0)],n?'#ff9a78':'#8ab8ff',.09);r(x+3,y,2,8,f);r(x+1,y+2,6,3,f);r(x+2,y+9,4,1,f)}
  // hohe Bogenfenster mit Nacht und Skyline
  const b=HOCH?74:104,fw=HOCH?46:58,o=HOCH?H*.2|0:34,X0=W*(HOCH?.66:.72)|0;for(let i=-4;i<4;i++){const X=X0+i*b;if(X<-fw||X>W+fw)continue;const inn=(x,y)=>{const dx=(x-X)/(fw/2);return Math.abs(dx)<=1&&y>=o+fw/2-Math.sqrt(1-dx*dx)*fw/2};
   for(let y=o-4;y<hz-6;y++)for(let x=X-fw/2-4|0;x<X+fw/2+4;x++){if(inn(x,y)){const v=(y-o)/(hz-o),d=v*4+DITH[y&3][x&3]/16*.7;r(x,y,1,1,(n?['#120a30','#1c1040','#2c1650','#4a2060','#6a2c66']:['#0a1a4a','#12306c','#1c4a8e','#2f6cae','#5a96c8'])[Math.min(4,d|0)])}else{const dx=(x-X)/(fw/2+4);if(Math.abs(dx)<=1&&y>=o+fw/2-Math.sqrt(1-dx*dx)*(fw/2+4))r(x,y,1,1,(x<X)?(n?'#d89a5a':'#7f92c4'):(n?'#8a4e3a':'#42528a'))}}
   if(i===0){const m=17,mx0=X+3,my=o+34;for(let y=-m;y<=m;y++)for(let x=-m;x<=m;x++)if(x*x+y*y<=m*m+4&&inn(mx0+x,my+y))r(mx0+x,my+y,1,1,x+y>m*.7?'#ffe6bb':'#fff8e4');for(const[a,d,s]of[[-5,-5,4],[5,2,5],[-3,8,3]])for(let y=-s;y<=s;y++)for(let x=-s;x<=s;x++)if(x*x+y*y<=s*s)r(mx0+a+x,my+d+y,1,1,'#efd6a4')}
   else for(let k=0;k<7;k++){const x=X-fw/2+R()*fw|0,y=o+12+R()*40|0;if(inn(x,y))r(x,y,1,1,'#fff')}
   for(let x=X-fw/2;x<X+fw/2;){const w=6+R()*8|0,h=10+R()*26|0;for(let k=0;k<w&&x+k<X+fw/2;k++)r(x+k,hz-6-h,1,h,n?'#1c0c34':'#0a1440');if(R()>.3)r(x+2,hz-h,1,2,'#ffcf74');x+=w}
   const sp=n?'#a86a44':'#566aa2';r(X-1,o,2,hz-o-6,sp);for(let y=o+30;y<hz-10;y+=28)r(X-fw/2,y,fw,2,sp);r(X-fw/2-6,hz-6,fw+12,4,n?'#d89a5a':'#8a9cce');r(X-fw/2-6,hz-2,fw+12,2,'#1a1430')}
  // Holzvertäfelung unten, Stuck oben
  const ho=n?'#3c1420':'#141c3a';r(0,hz,W,H,ho);r(0,hz,W,2,n?'#b87a48':'#5a6ca4');for(let x=6;x<W;x+=34){r(x,hz+7,26,20,mx(ho,'#05030f',.35));r(x,hz+7,26,1,mx(ho,'#05030f',.7));r(x,hz+26,26,1,mx(ho,n?'#ffb48a':'#9ab8ff',.3))}
  // Mondlicht fällt schräg herein
  g.globalCompositeOperation='lighter';for(let i=-3;i<4;i++){const X=X0+i*b,G=g.createLinearGradient(0,o,0,H);G.addColorStop(0,n?'rgba(255,190,120,.10)':'rgba(130,180,255,.20)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.beginPath();g.moveTo(X-fw/2,o+14);g.lineTo(X+fw/2,o+14);g.lineTo(X+fw/2-70,H);g.lineTo(X-fw/2-110,H);g.fill()}g.globalCompositeOperation='source-over';return c},
 schicht(n,k){const[c,g,r]=flaeche(BR,H),m=this.mk[n],oben=HOCH?H*.12|0:14;
  if(k===0){ // Marmorsäulen mit Gebälk
   const f=m.map(q=>mx(q,this.st[n][1],.34));r(0,0,BR,oben,f[3]);r(0,oben,BR,3,f[1]);r(0,oben+3,BR,2,f[2]);r(0,oben+5,BR,2,f[3]);for(let x=0;x<BR;x+=8)r(x,oben-5,4,4,f[2]);
   for(let i=0;i<5;i++){const x=20+i*128;r(x-5,oben+7,26,4,f[1]);r(x-3,oben+11,22,4,f[2]);r(x-6,oben+9,3,6,f[1]);r(x+19,oben+9,3,6,f[2]);const u=B-22;r(x,oben+15,16,u-oben-15,f[1]);for(const[a,w,q]of[[0,2,f[0]],[4,1,f[2]],[7,1,f[0]],[8,1,f[2]],[11,1,f[2]],[12,4,f[3]]])r(x+a,oben+15,w,u-oben-15,q);r(x-3,u,22,5,f[1]);r(x-3,u,22,1,f[0]);r(x-5,u+5,26,80,f[2]);r(x-5,u+5,26,1,f[0]);r(x+13,u+5,8,80,f[3])}}
  if(k===1){ // Bilderleiste und Kronleuchter; die Bilder selbst zeichnet mitte()
   r(0,oben+18,BR,2,n?'#c8925a':'#5e70a8');r(0,oben+20,BR,1,'#0a0818');}
  if(k===2){ // Büsten, Vasen, Absperrungen
   const b=B-12;r(0,b+4,BR,H,mx(this.st[n][0],n?'#7a3030':'#2c4478',.35));r(0,b+4,BR,1,mx(this.st[n][2],'#ffffff',.4));for(let i=0;i<8;i++){const x=24+i*80;
    if(i%2===0){r(x-2,b-20,24,4,m[0]);r(x,b-16,20,22,m[1]);r(x,b-16,2,22,m[0]);r(x+14,b-16,6,22,m[2]);r(x-2,b+2,24,4,m[2]);r(x+6,b-10,8,5,'#d8a848');
     if(i%4===0){ // Büste mit Spartanerhelm
      ['.....cccccc.....','...cccccccccc...','..cccddddddccc..','..ccwwllllmmcc..','..cwwlllllmmdc..','...wlllllllmd...','...wllllllmmd...','...woooolooood..','...wwooolooomd..','...wllllolmmmd..','...wllllolmmmd..','...wllllolmmmd..','....wlllolmmd...','....wwllolmmd...','.....wllolmd....','......wlmmd.....','.....wwllmmd....','...wwwlllllmmd..','..wwllllllllmmd.','..wllllllllmmmd.'].forEach((z,q)=>[...z].forEach((a,p)=>{const F={c:n?'#d84a5a':'#4a6cc8',d:m[3],w:m[0],l:m[1],m:m[2],'м':m[2],o:'#0c1024'}[a];if(F)r(x+2+p,b-40+q,1,1,F)}))}
     else{for(let j=0;j<24;j++){const w=j<4?10:j<7?6:7+Math.sin((j-7)/17*Math.PI)*8;r(x+10-w/2,b-44+j,w,1,j===10||j===17?'#d8a848':n?'#b84a4a':'#3a70c0');r(x+10-w/2,b-44+j,2,1,'#e8f0ff')}}}
    else{for(const a of[-26,26]){r(x+10+a,b-12,3,18,'#d8a848');r(x+9+a,b-14,5,3,'#ffe08a');r(x+8+a,b+5,7,2,'#8a6428')}for(let j=0;j<=50;j++)r(x-14+j,b-9+Math.sin(j/50*Math.PI)*7,1,3,j%9<1?'#ff7a88':'#b02440')}}}
  return c},
 // gerahmte Werke hängen an Drähten, scharf in Bildschirmauflösung
 mitte(k,{cam,sb,puls,n}){if(k!==2||!IM.f)return;const ab=148,c=cam*.25,oben=HOCH?H*.12|0:14;for(let i=Math.floor((c-60)/ab);i*ab<c+W+20;i++){const x=i*ab+40-c,q=((i%6)+6)%6,g=HOCH?50:46,y=oben+(HOCH?52:30)+(q%3)*5,P=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(a*Z),Math.round(b*Z),Math.round(w*Z),Math.round(h*Z))};
   P(x+8,oben+20,1,y-oben-24,'#8a94b8');P(x+g-9,oben+20,1,y-oben-24,'#8a94b8');P(x-6,y-6,g+12,g+12,'#1c1020');P(x-5,y-5,g+10,g+10,'#c8923a');P(x-5,y-5,g+10,1,'#fff0a8');P(x-5,y-5,1,g+10,'#ffdf80');P(x-3,y-3,g+6,g+6,'#7a4c1c');P(x-1,y-1,g+2,g+2,'#1c1020');
   if(q%3===2){P(x,y,g,g,'#2a1c48');ctx.drawImage(IM.c,(q+(i&3))%7*24,0,24,24,Math.round(x*Z),Math.round(y*Z),Math.round(g*Z),Math.round(g*Z))}else{ctx.imageSmoothingEnabled=true;ctx.drawImage(q%3?IM.k:IM.f,(((i>>1)%(q%3?5:4))+(q%3?5:4))%(q%3?5:4)*320,0,320,320,Math.round(x*Z),Math.round(y*Z),Math.round(g*Z),Math.round(g*Z));ctx.imageSmoothingEnabled=false}
   P(x+g/2-7,y-12,14,3,'#d8a848');licht(GL.warm,x+g/2,y+6,g*.8,.28+puls*.14);
   if(n){const X=x+98,Y=oben+30;P(X,oben,1,Y-oben,'#d8a848');P(X-14,Y+6,29,2,'#d8a848');P(X-9,Y,19,2,'#ffe08a');P(X-1,Y-2,3,12,'#d8a848');for(const a of[-14,-7,0,7,14]){P(X+a,Y+2,1,4,'#fff');P(X+a-.5,Y-1,2,3,'#fff0b0')}licht(GL.warm,X,Y+2,40,.5+puls*.25)}}},
 vorsprung(b,h,n){const w=b.w,m=this.mk[n].map(q=>mx(q,this.st[n][0],.3)),[c,g,r]=flaeche(w+6,h);r(3,6,w,h,m[2]);r(3,6,2,h,m[1]);r(w-4,6,7,h,m[3]);for(let x=12;x<w-24;x+=40){r(x,14,30,Math.min(26,h-20),m[3]);r(x+1,15,28,Math.min(24,h-22),mx(m[2],m[3],.4));r(x+8,20,14,6,'#c8923a');r(x+8,20,14,1,'#ffe08a')}if(h>50){r(0,44,w+6,3,m[1]);for(let y=54;y<h;y+=14)for(let x=3;x<w;x+=28)r(x+((y/14|0)&1)*14,y,1,14,m[3])}return c},
 kante(r,w,n){const m=this.mk[n].map(q=>mx(q,this.st[n][0],.18));r(0,0,w+6,2,m[1]);r(0,2,w+6,3,m[2]);r(0,5,w+6,2,m[3])},
 // Boden: Marmor mit rotem Läufer, darunter getäfelte Wand
 haus(d,y){const n=wo(d.x),w=Math.ceil(d.w),h=H-y+2,[c,g,r]=flaeche(w+6,h),f=n?'#5c1c30':'#1e3a5c',l=mx(f,n?'#ffb48a':'#a8d0ff',.3),dk=mx(f,'#05030f',.45);r(3,0,w,h,f);
  for(let yy=14;yy<h;yy+=52)for(let x=10;x<w-16;x+=46){const b=Math.min(36,w-x-6),k=Math.min(40,h-yy);r(x,yy,b,k,'#b07c34');r(x,yy,b,1,'#ffdf90');r(x+1,yy+1,b-2,k-2,dk);r(x+2,yy+2,b-4,k-4,mx(f,dk,.35));for(let q=yy+8;q<yy+k-6;q+=9)for(let z=x+7+((q/9|0)&1)*5;z<x+b-6;z+=10){r(z,q,2,4,l);r(z-1,q+1,4,2,l)}}
  r(0,0,w+6,2,'#fffaf0');r(0,2,w+6,3,n?'#e0465a':'#c23a58');r(0,2,w+6,1,'#ff8a9a');r(0,5,w+6,2,'#e8b450');r(0,7,w+6,3,n?'#a88878':'#8a9ac0');r(0,10,w+6,1,'#120c20');for(let x=2;x<w+4;x+=5)r(x,5,1,2,'#8a6020');r(3,10,2,h,l);r(w,10,3,h,dk);return c},
 kleines(){E.edel3=muster(['...........','ooooooooooo','owwwwwwwwwo','owgggrggggo','.ogggrrggo.','.oggrrrggo.','oggggrrgggo','oggggggggdo','ooooooooooo','...........'],{o:'#2a0e04',w:'#fffbe0',g:'#ffd23a',d:'#d8901c',r:'#d02848'});
  const[c,g,r]=flaeche(9,30);r(0,0,9,30,'#14060c');for(let y=1;y<29;y++)for(let x=1;x<8;x++)r(x,y,1,1,(x+y)%8<4?'#ffcf30':'#1c1218');r(1,1,7,4,'#ff3050');r(2,1,3,1,'#ffc0c8');r(0,5,9,1,'#14060c');E.pfahl=c},
 lore(x,y,t,puls){const P=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(a*Z),Math.round(b*Z),Math.round(w*Z),Math.round(h*Z))};licht(GL.rot,x,y-12,40,.7+puls*.3);P(x-13,y-23,26,21,'rgba(255,20,60,.30)');
  for(const a of[4,10,16,22]){const z=1.6+.7*Math.sin(t*38+a);licht(GL.rot,x,y-a,17,.55);P(x-13,y-a-z,26,z*2,'#ff1840');P(x-13,y-a-.5,26,1,'#fff')}
  for(const q of[-17,9]){bild(E.pfahl,x+q,y-29,9,30)}if(Math.floor(t*7)&1)for(const q of[-12.5,13.5]){licht(GL.rot,x+q,y-30,16,1);P(x+q-2,y-31,4,3,'#ffd0d8')}},
 sammel:()=>E.edel3,tief:'rgba(4,2,14,.86)',bau(){vorrechnen(this)},kulisse(...a){szene(this,...a)}};
// ---------- Level 4: Schmiede ----------
WELT.schmiede={gross:12,pfosten:'#2c2430',staub:[['#ff9a3a','#ffd860'],['#fff0a0','#ff7a2a','#ffd860']],steigt:26,
 st:[['#0c0a18','#160e20','#261226','#40162a','#661e28','#962e22','#cc5420'],['#200610','#3a0a14','#5e1016','#8c1e16','#c03c18','#ea6c20','#ffa838']],
 ei:['#aeb8d0','#6a7490','#3e4660','#20243a'],
 hinten(n){const st=this.st[n],[c,g,r]=flaeche(W,H),R=rng(71),hz=B-8;verlauf(g,W,H,st,hz);g.globalAlpha=.28;g.drawImage(felskachel(W,H,34,st[2],st[5],'#04020a',19,.8),0,0);g.globalAlpha=1;
  // Lavafälle
  for(const[u,b]of HOCH?[[.12,9],[.9,13]]:[[.06,12],[.42,8],[.95,15]]){const X=W*u|0;for(let y=0;y<H;y++){const w=b+Math.sin(y*.09+u*9)*1.6;r(X-w/2-2,y,w+4,1,'#7a1c10');r(X-w/2,y,w,1,'#f0641c');r(X-w*.3,y,w*.6,1,y%13<5?'#ffe070':'#ffb030');if(y%17<2)r(X-w/2,y,2,1,'#ffd860')}g.globalCompositeOperation='lighter';const G=g.createLinearGradient(X-46,0,X+46,0);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(.5,'rgba(255,110,30,.4)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(X-46,0,92,H);g.globalCompositeOperation='source-over'}return c},
 schicht(n,k){const[c,g,r]=flaeche(BR,H),st=this.st[n],fa=[mx(st[2],'#08050f',.25),mx(st[1],'#0a0814',.3),'#120d1c'][k],li=mx(fa,'#ff8a3a',[.35,.4,.42][k]),R=rng(160+k),tief=B-10+k*3,oben=HOCH?H*(.13-.03*k)|0:22-k*7;
  if(k===0)for(let i=0;i<16;i++){const x=R()*BR,w=26+R()*40,h=30+R()*44;umlauf(o=>{for(let a=-w/2;a<w/2;a++){const y=tief-h*(1-Math.abs(a)/(w/2))-(Math.floor(a/4)&1)*2;r(x+o+a,y,1,H-y,fa);r(x+o+a,y,1,1,li)}})}
  if(k===1){ // Schornsteine und Öfen
   for(let i=0;i<7;i++){const x=24+i*92,w=22+R()*10|0,h=54+R()*34|0,y=tief-h;r(x,y,w,H-y,fa);r(x,y,1,H,li);r(x-3,y-3,w+6,5,fa);r(x-3,y-3,w+6,1,li);for(let j=y+8;j<tief+20;j+=7)r(x+2,j,w-3,1,mx(fa,'#000000',.4));if(i%2){const a=x+w/2,b=tief-16;for(let j=0;j<14;j++){const q=Math.min(8,4+j);r(a-q,b+j,q*2,1,j<3?'#ffcf60':j<8?'#ff8a2a':'#d8401a')}for(const q of[-5,0,5])r(a+q,b,1,14,fa)}}}
  if(k===2){ // Stahlträger, Ketten, Fässer
   const e=['#4a4258','#2c2638','#17131f'];r(0,oben,BR,9,e[1]);r(0,oben,BR,1,e[0]);r(0,oben+8,BR,1,e[2]);for(let x=4;x<BR;x+=16){r(x,oben+3,2,2,e[0]);for(let j=0;j<5;j++)r(x+5+j,oben+2+j,1,1,e[2])}
   for(let i=0;i<4;i++){const x=40+i*160;r(x,oben+9,9,H,e[1]);r(x,oben+9,2,H,e[0]);r(x+7,oben+9,2,H,e[2]);for(let y=oben+22;y<tief;y+=18){r(x+4,y,2,2,e[0])}for(let j=0;j<16;j++){r(x+9+j,oben+24-j,3,2,e[1]);r(x-3-j,oben+24-j,3,2,e[1])}}
   for(let i=0;i<5;i++){const x=100+i*128,l=(HOCH?60:26)+R()*24|0;for(let y=oben+9;y<oben+9+l;y+=5){r(x,y,3,4,e[0]);r(x+1,y+1,1,2,'#0a0812')}r(x-3,oben+9+l,9,3,e[0]);r(x-3,oben+12+l,2,6,e[0]);r(x+4,oben+12+l,2,4,e[0])}
   for(let i=0;i<9;i++){const x=70+i*70+R()*20|0;if(i%3===2){haufen((a,b,c,h,q)=>r(a,b,c,h,q===GOLD[0]||q===GOLD[1]?'#3c3448':'#1c1626'),x+10,tief+6,34,14,R);for(let q=0;q<5;q++)r(x-2+q*6,tief-3+(q&1)*3,3,2,'#ff7a2a')}else{r(x,tief-15,14,22,e[1]);r(x,tief-15,2,22,e[0]);r(x+11,tief-15,3,22,e[2]);r(x-1,tief-12,16,2,e[0]);r(x-1,tief-3,16,2,e[0])}}
   r(0,tief+5,BR,H,fa);r(0,tief+5,BR,1,li)}
  return c},
 // Riesenhammer schlägt im Takt auf den Amboss; Zahnräder drehen sich
 mitte(k,{cam,sb,puls,takt,t}){const P=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(a*Z),Math.round(b*Z),Math.round(w*Z),Math.round(h*Z))};
  if(k===1){const X=W*(HOCH?.62:.7),Y=B-46-(HOCH?16:0),u=sb-Math.floor(sb),hub=u<.72?Math.sin(u/.72*Math.PI/2)*34:34*(1-((u-.72)/.28)**2),e=this.ei.map(q=>mx(q,'#3a1420',.25));licht(GL.gold,X,Y-4,70,.35+puls*.6);
   {const w=.46*hub/34,D=X+118,q=Y-4;ctx.save();ctx.translate(Math.round(D*Z),Math.round(q*Z));ctx.rotate(w);const T=(a,b,c,d,f)=>P(a,b,c,d,f);T(-110,-22,112,12,'#0c0a16');T(-110,-20,110,8,'#8a5630');T(-110,-20,110,2,'#d89a58');T(-110,-14,110,2,'#54301c');for(let a=-60;a<0;a+=16)T(a,-21,5,10,'#3a2418');
    T(-118,-52,38,54,'#0c0a16');T(-116,-50,34,50,e[2]);T(-116,-50,34,3,e[0]);T(-116,-50,5,50,e[1]);T(-88,-50,6,50,e[3]);T(-120,-10,42,12,'#0c0a16');T(-118,-8,38,8,e[1]);T(-118,-8,38,2,e[0]);T(-118,-2,38,2,'#ff9a3a');T(-120,-54,42,11,'#0c0a16');T(-118,-52,38,7,e[1]);T(-118,-52,38,2,e[0]);ctx.restore();P(D-9,q-26,18,H,'#0c0a16');P(D-7,q-24,14,H,e[2]);P(D-7,q-24,3,H,e[1]);P(D-3,q-19,6,6,e[0])}
   P(X-24,Y-2,88,14,'#0c0a16');P(X-34,Y,24,7,'#0c0a16');P(X-32,Y+1,22,4,e[1]);P(X-22,Y,84,10,e[2]);P(X-22,Y,84,2,e[0]);P(X-6,Y+10,50,10,e[3]);P(X-14,Y+20,68,60,e[3]);P(X-14,Y+20,68,2,e[1]);P(X-6,Y-3,56,4,puls>.35?'#fff6c0':'#ffa83a');licht(GL.gold,X+22,Y-2,50,.3+puls*.7);
   if(puls>.12)for(let i=0;i<16;i++){const a=-.25-i/15*2.64,d=(1-puls)*70+6;P(X+24+Math.cos(a)*d*1.2,Y-4+Math.sin(a)*d*.8+(1-puls)**2*24,i%3?1:2,i%3?1:2,i&1?'#fff0a0':'#ff9a3a')}}
  if(k===2)for(let i=0;i<4;i++){const ab=170,c=cam*.25,x=((i*ab-c)%(ab*4)+ab*4)%(ab*4)-50,g=i&1?44:62,q=E.zahn[i&1?1:0][Math.floor((i&1?-1:1)*sb*2+800)%8];bild(q,x,(HOCH?H*.2:26)+(i&1)*24,g,g)}},
 zahn(g,f){return[...Array(8)].map((_,w)=>{const[c,k]=flaeche(g,g),I=k.createImageData(g,g),m=g/2-.5,z=g>50?12:9;for(let y=0;y<g;y++)for(let x=0;x<g;x++){const dx=x-m,dy=y-m,d=Math.hypot(dx,dy)/m,a=Math.atan2(dy,dx)+w/8*6.283/z,s=((a/6.283*z)%1+1)%1,ra=s<.5?1:.84;let q=null;if(d<ra&&d>.62)q=d>ra-.07?0:(dx+dy<0?1:2);else if(d<=.62&&d>.24){const sp=((Math.atan2(dy,dx)+w/8*6.283/z)/6.283*5%1+1)%1;if(sp<.3)q=dx+dy<0?1:2}else if(d<=.24)q=d<.1?3:1;if(q!==null){const h=hex(f[q]),o=(y*g+x)*4;I.data.set([...h,255],o)}}k.putImageData(I,0,0);return c})},
 vorsprung(b,h,n){const w=b.w,[c,g,r]=flaeche(w+6,h),e=['#5a4a5c','#362a3e','#1e1628'];for(let x=5;x<w;x+=34){r(x,6,7,h,e[1]);r(x,6,2,h,e[0]);r(x+6,6,1,h,e[2]);for(let y=16;y<h;y+=34)for(let j=0;j<27;j++)if(x+j+7<w){r(x+7+j,y+j,3,2,e[2]);r(x+7+j,y+27-j,3,2,e[1])}}return c},
 kante(r,w,n){r(0,0,w+6,7,'#17111f');r(0,1,w+6,4,'#4a3a4c');r(0,1,w+6,1,'#c8744a');for(let x=6;x<w;x+=10)r(x,3,2,1,'#8a6a70')},
 // Boden: Stahlplatten auf Basalt mit glühenden Rissen
 haus(d,y){const n=wo(d.x),w=Math.ceil(d.w),h=H-y+2,R=rng(d.s),[c,g,r]=flaeche(w+6,h),ka=E.basalt[n];g.save();g.beginPath();g.rect(3,0,w,h);g.clip();for(let x=3-(R()*200|0);x<w+3;x+=ka.width)g.drawImage(ka,x,8);g.restore();
  for(let x=26+R()*20|0;x<w-26;x+=84+R()*40|0){r(x,18,20,14,'#0d0a14');r(x+1,19,18,12,'#ff8a2a');r(x+1,25,18,6,'#ffcf50');for(let q=3;q<18;q+=5)r(x+q,18,2,14,'#0d0a14');g.globalCompositeOperation='source-atop';g.globalAlpha=.6;g.drawImage(GL.gold,x-16,-1,52,52);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  r(0,0,w+6,2,'#fff2dc');r(0,2,w+6,5,'#59607c');r(0,2,w+6,1,'#a8b0cc');r(0,6,w+6,2,'#1a1626');for(let x=5;x<w+2;x+=11){r(x,4,2,1,'#c8d0e8');r(x+5,2,1,4,'#363c54')}r(3,8,2,h,'#ff9a4a');r(w,8,3,h,'#0d0a14');return c},
 grube(x,y,w,t){const X=Math.round(x*Z),b=Math.ceil(w*Z),o=y+(HOCH?52:26);ctx.fillStyle='rgba(16,4,10,.8)';ctx.fillRect(X,(y-1)*Z,b,(H-y+4)*Z);for(let i=0;i<w;i+=2){const h=Math.round(Math.sin(i*.5+t*5)*1.5);ctx.fillStyle='#ffe680';ctx.fillRect(X+i*Z,(o+h)*Z,2*Z,2*Z);ctx.fillStyle='#ff9a2a';ctx.fillRect(X+i*Z,(o+h+2)*Z,2*Z,5*Z);ctx.fillStyle='#e8501a';ctx.fillRect(X+i*Z,(o+h+7)*Z,2*Z,(H-o)*Z)}licht(GL.gold,x+w/2,o,w*.9+14,.75)},
 kleines(){E.zahn=[this.zahn(62,['#5e5068','#3e3448','#2a2234','#16101e']),this.zahn(44,['#7a5244','#543430','#3a2226','#1a1018'])];const k=(f,s)=>felskachel(384,H-B+30,18,f,'#c08a78','#0a0610',s,.8);E.basalt=['#3a3044','#4a2c38'].map((f,i)=>{const c=k(f,25+i),g=c.getContext('2d'),I=g.getImageData(0,0,c.width,c.height),q=hex(mx(f,'#0a0610',.62*.8)),D=I.data;for(let o=0;o<D.length;o+=4)if(Math.abs(D[o]-q[0])+Math.abs(D[o+1]-q[1])+Math.abs(D[o+2]-q[2])<4){const y=o/4/c.width|0,z=Math.sin(o/4%c.width*.05)+Math.sin(y*.11);if(z>.15){D[o]=255;D[o+1]=z>.9?190:110;D[o+2]=z>.9?80:36}}g.putImageData(I,0,0);return c});
  E.edel4=muster(['...........','...ooooooo.','..owwwwwlo.','.owlllllmo.','owwwwwwlmmo','olllllllmmo','olllllllmo.','ommmmmmmo..','ooooooooo..','...........'],{o:'#3a1408',w:'#fffbe0',l:'#ffd24a',m:'#d8861c'});
  E.flamme=[0,1,2,3].map(i=>{const[c,g,r]=flaeche(30,38),R=rng(i+3);const L=(k,w0,f)=>{for(let y=0;y<31*k;y++){const u=y/(31*k),w=(1-u*u)*w0*(.85+.15*Math.sin(u*8+i*1.6))+1,x=15+Math.sin(u*5+i*1.6)*2.6*u;r(x-w/2,31-y,w,1,f)}};L(1,20,'#081030');L(.94,17,'#1c50e0');L(.8,13,'#38b0ff');L(.58,9,'#a8f0ff');L(.36,5,'#ffffff');for(let q=0;q<4;q++)r(7+R()*16,1+R()*9,2,2,'#6ad0ff');r(1,30,28,8,'#0a0810');for(let x=2;x<28;x++)for(let y=31;y<37;y++)r(x,y,1,1,(x+y)%8<4?'#ffcf30':'#1c1218');r(8,29,14,2,'#d8f4ff');return c})},
 lore(x,y,t,puls){licht(GL.blau,x,y-14,40,.75+puls*.25);bild(E.flamme[Math.floor(t*14)&3],x-15,y-37,30,38)},
 sammel:()=>E.edel4,bau(){vorrechnen(this)},kulisse(...a){szene(this,...a)}};
// ---------- Level 5: Geheimarchiv ----------
WELT.archiv={gross:13,hoch:12/11,pfosten:'#1c2c2a',staub:[['#6affb0','#c8ffe0'],['#ff8a8a','#ffd0d0']],steigt:6,
 st:[['#03090c','#061418','#0a2024','#0e2e30','#144040','#1c5650'],['#0c0408','#1a070e','#2c0b16','#42101e','#5c1826','#7a2430']],
 me:[['#8ab4a8','#48685f','#263d3a','#101e20'],['#c08a90','#6e444c','#40242c','#1c0e14']],
 hinten(n){const st=this.st[n],[c,g,r]=flaeche(W,H),R=rng(91),hz=B-10,l=n?'#ff6a6a':'#4affa0';verlauf(g,W,H,st,hz);
  // Tiefe Halle: Regalreihen laufen auf einen Fluchtpunkt zu
  const X=W*(HOCH?.64:.7)|0,Y=H*(HOCH?.33:.42)|0;for(let i=1;i<7;i++){const u=i*i*7+20,v=i*i*4+16;for(const s of[-1,1]){const x=X+s*u,w=5+i*4;r(s>0?x:x-w,Y-v,w,v*2.2,mx(st[1],'#020506',.2+i*.05));r(s>0?x:x-1,Y-v,1,v*2.2,mx(st[4],l,.25));for(let y=Y-v+4;y<Y+v*1.2-3;y+=4+i){r(s>0?x+1:x-w+1,y,w-2,1,mx(st[3],l,.12));for(let q=0;q<w-3;q+=3)if(R()>.86)r((s>0?x:x-w)+2+q,y+1,1,2,R()>.8?(n?'#ffd0a0':'#ffd860'):mx(st[3],l,.5))}}r(X-u-3,Y-v-3,u*2+6,2,mx(st[2],l,.1))}
  for(let y=Y+12;y<H;y++){const k=(y-Y)/40;r(X-26*k,y,52*k,1,mx(st[3],l,(y%7<2)?.16:.05))}
  return c},
 schicht(n,k){const[c,g,r]=flaeche(BR,H),e=this.me[n].map(q=>mx(q,this.st[n][1],[.68,.5,.12][k])),R=rng(190+k),l=n?'#ff5a5a':'#3dffa0',tief=B-8+k*2,oben=HOCH?H*(.13-.03*k)|0:20-k*5;
  if(k===0)for(let i=0;i<9;i++){ // Serverschränke
   const x=i*71+4,w=46,h=(HOCH?96:70)+(i%3)*12,y=tief-h;r(x,y,w,H-y,e[3]);r(x,y,w,1,e[1]);r(x,y,1,H,e[1]);r(x+w-2,y,2,H,'#04080a');for(let j=y+5;j<tief+20;j+=8){r(x+4,j,w-9,6,mx(e[3],'#000000',.35));r(x+4,j,w-9,1,e[2]);if(R()>.5)r(x+7,j+3,4+R()*22,1,mx(l,e[3],R()>.7?.25:.72))}}
  if(k===1){ // Aktenschränke mit überquellenden Akten
   for(let i=0;i<10;i++){const x=i*64+10,w=30,h=44+(i*37%26),y=tief-h;r(x,y,w,H-y,e[2]);r(x,y,w,2,e[0]);r(x,y,2,H,e[1]);r(x+w-3,y,3,H,e[3]);for(let j=y+5;j<tief+20;j+=13){r(x+4,j,w-9,11,e[3]);r(x+4,j,w-9,1,e[1]);r(x+5,j+1,w-11,9,e[2]);r(x+11,j+3,8,2,'#d8e8d8');r(x+12,j+7,6,1,e[0])}if(i%2){const o=y+18;r(x-6,o,w+4,3,e[0]);r(x-6,o+3,w+4,8,e[1]);for(let q=0;q<8;q++){r(x-4+q*4,o-7-R()*4,3,10,[e[0],e[1],mx(e[0],'#ffffff',.25)][q%3])}}else{r(x+3,y-5,20,5,'#c8b070');r(x+5,y-9,17,4,'#e8d8a0');r(x+4,y-12,18,3,'#a88a50')}}}
  if(k===2){ // Rohre, Kabel, Lampen
   r(0,oben,BR,5,e[2]);r(0,oben,BR,1,e[0]);r(0,oben+4,BR,1,e[3]);r(0,oben+8,BR,3,e[1]);r(0,oben+10,BR,1,e[3]);for(let i=0;i<8;i++){const x=i*80+12;r(x,oben-2,5,15,e[1]);r(x,oben-2,1,15,e[0])}
   for(let i=0;i<6;i++){const x=i*107+30,a=26+R()*20;umlauf(o=>{for(let j=0;j<=a;j++)r(x+o+j,oben+11+Math.sin(j/a*Math.PI)*(HOCH?26:14),1,2,'#0a1214')})}
   for(let i=0;i<4;i++){const x=i*160+80;r(x,oben+11,8,H,e[2]);r(x,oben+11,2,H,e[0]);r(x+7,oben+11,1,H,e[3]);for(let y=oben+24;y<tief-8;y+=22){r(x+1,y,6,8,n?'#ff4a50':'#ffd24a');for(let j=0;j<8;j++)r(x+1+((j+0)%6),y+j,2,1,'#141414')}}
   r(0,tief+4,BR,H,e[3]);r(0,tief+4,BR,1,e[1])}
  return c},
 // Monitorwand mit Akten und schwarzen Balken; Suchscheinwerfer schwenken
 mitte(k,{cam,sb,puls,takt,n}){const P=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(a*Z),Math.round(b*Z),Math.round(w*Z),Math.round(h*Z))};
  if(k===2&&IM.f){const ab=176,c=cam*.25,o=HOCH?H*.17|0:26;for(let i=Math.floor((c-70)/ab);i*ab<c+W+20;i++){const x=i*ab+50-c,g=HOCH?58:54,y=o+((i&1)?8:0),q=((i%4)+4)%4;P(x+g/2-2,0,4,y,'#0a1416');P(x-6,y-6,g+12,g+12,'#050c0e');P(x-5,y-5,g+10,g+10,n?'#5a343c':'#3a5850');P(x-5,y-5,g+10,1,n?'#c08a90':'#8ab4a8');P(x-1,y-1,g+2,g+2,'#050c0e');ctx.imageSmoothingEnabled=true;ctx.drawImage(IM.f,q*320,0,320,320,Math.round(x*Z),Math.round(y*Z),g*Z,g*Z);ctx.imageSmoothingEnabled=false;
    for(let j=0;j<5;j++){const an=(Math.floor(sb/2)+i*3)%7>j;if(an)P(x+6+(j*7)%12,y+9+j*9,g-18-(j*5)%14,4,j===(Math.floor(sb/2)+i)%5?'#ff4a58':'#000')}
    for(let j=0;j<g;j+=3){ctx.globalAlpha=.16;P(x,y+j,g,1,'#000')}ctx.globalAlpha=.14;P(x,y+(takt*22+i*20)%g,g,5,n?'#ff9a9a':'#9affc8');ctx.globalAlpha=1;P(x+g+1,y+g-6,2,2,Math.floor(sb)&1?'#ff4a58':'#5a1a20');licht(n?GL.rot:GL.gruen,x+g/2,y+g/2,g*.95,.3+puls*.18)}}
  if(k===3)for(let i=0;i<(HOCH?1:2);i++){const x=W*(HOCH?.75:.4+i*.45),a=Math.sin(takt*.55+i*2.2)*.5,l=H*.75;ctx.globalCompositeOperation='lighter';const G=ctx.createLinearGradient(x*Z,0,(x+Math.sin(a)*l)*Z,l*Z);G.addColorStop(0,n?'rgba(255,80,80,.30)':'rgba(170,255,210,.24)');G.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=G;ctx.beginPath();ctx.moveTo((x-3)*Z,0);ctx.lineTo((x+3)*Z,0);ctx.lineTo((x+Math.sin(a+.13)*l)*Z,l*Z);ctx.lineTo((x+Math.sin(a-.13)*l)*Z,l*Z);ctx.fill();ctx.globalCompositeOperation='source-over'}
  if(k===3&&n){ctx.globalAlpha=.05+puls*.1;ctx.fillStyle='#ff2030';ctx.fillRect(0,0,W*Z,H*Z);ctx.globalAlpha=1}},
 vorsprung(b,h,n){const w=b.w,e=this.me[n].map(q=>mx(q,this.st[n][0],.32)),[c,g,r]=flaeche(w+6,h);for(let x=5;x<w-10;x+=36){r(x,6,30,h,e[3]);r(x,6,1,h,e[1]);r(x+29,6,1,h,e[2]);for(let y=12;y<h;y+=15){r(x+3,y+11,25,2,e[2]);let q=x+4;const R=rng(x+y+b.s);while(q<x+25){const z=2+R()*3|0;r(q,y+2+R()*3,z,12-3,[e[1],e[2],n?'#7a4a3a':'#6a6a40',n?'#8a6a50':'#8a8a5a'][R()*4|0]);q+=z+(R()>.8?2:0)}}}return c},
 kante(r,w,n){const e=this.me[n];r(0,0,w+6,7,e[3]);r(0,1,w+6,4,e[2]);r(0,1,w+6,1,e[1]);for(let x=3;x<w;x+=6)r(x,3,3,1,e[3])},
 haus(d,y){const n=wo(d.x),w=Math.ceil(d.w),h=H-y+2,R=rng(d.s),[c,g,r]=flaeche(w+6,h),e=n?['#a8707c','#5e3842','#40242e','#200f16']:['#7ab0a4','#355852','#243f3e','#0e1e20'],l=n?'#ff5a5a':'#3dffa0';r(3,0,w,h,e[2]);
  for(let yy=11,j=0;yy<h;yy+=34,j++)for(let x=3-(j&1)*30;x<w+3;x+=60){r(x,yy,60,34,mx(e[2],e[3],R()*.4));r(x,yy,60,1,e[1]);r(x,yy,1,34,e[1]);r(x+59,yy,1,34,e[3]);r(x,yy+33,60,1,e[3]);for(const[a,b]of[[3,3],[55,3],[3,29],[55,29]])r(x+a,yy+b,2,2,e[1]);const z=R();
   if(z>.62){r(x+12,yy+8,36,18,'#060e10');for(let q=0;q<3;q++)for(let p=0;p<8;p++)if(R()>.35)r(x+15+p*4,yy+11+q*5,2,2,R()>.85?'#ffd24a':R()>.4?l:mx(l,'#060e10',.65))}else if(z>.36){for(let q=0;q<6;q++){r(x+14,yy+8+q*3,32,1,'#060e10');r(x+14,yy+9+q*3,32,1,e[1])}}else if(z>.27){for(let q=0;q<9;q++){const f=['#e8d8a0','#c8705a','#6a9ac0','#d8c070'][R()*4|0],hh=12+R()*8;r(x+10+q*4.5,yy+28-hh,4,hh,mx(f,e[3],.35));r(x+10+q*4.5,yy+30-hh,4,2,mx(f,'#000000',.55))}r(x+8,yy+28,44,2,e[3])}else if(z>.18){r(x+16,yy+5,28,24,e[3]);r(x+18,yy+7,24,20,e[1]);r(x+26,yy+12,8,8,e[3]);r(x+29,yy+9,2,14,e[0]);r(x+23,yy+15,14,2,e[0])}else if(z>.1){r(x+10,yy+11,40,12,'#f0ead0');r(x+13,yy+14,14,2,'#0a0a0a');r(x+13,yy+18,26,2,'#0a0a0a');r(x+30,yy+14,16,2,'#d03040')}}
  r(0,0,w+6,2,'#f0fff6');r(0,2,w+6,4,e[1]);r(0,2,w+6,1,e[0]);for(let x=3;x<w+3;x+=4)r(x,3,2,2,e[3]);r(0,6,w+6,2,l);r(0,8,w+6,2,e[3]);g.globalCompositeOperation='source-atop';g.globalAlpha=.3;for(let x=0;x<w;x+=30)g.drawImage(n?GL.rot:GL.gruen,x-14,-8,58,34);g.globalAlpha=1;g.globalCompositeOperation='source-over';r(3,10,1,h,e[0]);r(w,10,3,h,e[3]);return c},
 kleines(){E.edel5=muster(['...ooooo...','..owwwggo..','..ogooogo..','..ogooodo..','..owgggdo..','...oogoo...','....ogooo..','....ogggdo.','....ogooo..','....ogggdo.','....odooo..','.....o.....'],{o:'#1a0e04',g:'#ffe05a',w:'#fffbe0',d:'#e89a20'});
  const s='REDACTED';const[c,g,r]=flaeche(54,17);r(0,0,54,17,'#ff4a58');r(1,1,52,15,'#000');r(1,1,52,1,'#5a5a66');E.balken=c},
 // schwarzer Zensurbalken fliegt flach über den Boden
 lore(x,y,t,puls){const P=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(a*Z),Math.round(b*Z),Math.round(w*Z),Math.round(h*Z))},Y=y-23+Math.sin(t*16)*1.2;licht(GL.rot,x,y-12,46,.7+puls*.3);
  for(let i=5;i>0;i--){ctx.globalAlpha=.5-i*.085;P(x-22+i*9,Y+1+i*.6,44,19-i*1.2,i&1?'#ff2a48':'#8a0c24')}ctx.globalAlpha=1;for(let i=0;i<4;i++)P(x+30+((i*13+t*160)%34),Y+2+i*5,16,1.5,'#ff8a98');
  P(x-20,y+.5,42,2,'rgba(0,0,0,.5)');P(x-24,Y-1,48,22,'#ff2a48');P(x-22,Y+1,44,18,'#000');P(x-22,Y+1,44,2,'#3c3c48');P(x-28,Y+3,4,14,'#ff2a48');P(x-31,Y+6,3,8,'#ffb0ba');ctx.font=4.8*Z+'px P';ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#fff';ctx.fillText('REDACTED',Math.round(x*Z),Math.round((Y+8)*Z))},
 sammel:()=>E.edel5,tief:'rgba(1,4,6,.88)',bau(){vorrechnen(this)},kulisse(...a){szene(this,...a)}};
// ---------- Level 6: Schattenwelt ----------
WELT.schatten={gross:12,pfosten:'#1a1030',staub:[['#b07aff','#6affc0'],['#ffe6a0','#ff9ad0']],steigt:9,
 st:[['#04020e','#0a0520','#140a36','#22104e','#341a68','#4a2a80'],['#0c0630','#241058','#4a1c7c','#8a3090','#d2548a','#ff8a6a','#ffc878']],
 hinten(n){const st=this.st[n],[c,g,r]=flaeche(W,H),R=rng(111),hz=B-14;verlauf(g,W,H,st,hz);for(let i=0;i<W*.4;i++){const x=R()*W|0,y=R()*hz*.6|0,b=R();r(x,y,1,1,b>.7?'#fff':b>.4?'#a98aff':'#5ad8b0');if(b>.94){r(x-1,y,3,1,'#d8c8ff');r(x,y-1,1,3,'#d8c8ff')}}
  // Polarlicht
  g.globalCompositeOperation='lighter';for(let b=0;b<3;b++)for(let x=0;x<W;x++){const y=H*(.1+b*.07)+Math.sin(x*.021+b*2)*14+Math.sin(x*.06+b)*5,h=34+Math.sin(x*.045+b*3)*16,a=(.5+.5*Math.sin(x*.03+b*1.7))*(n?.16:.26);const f=n?['255,190,120','255,120,190','190,140,255'][b]:['60,255,170','150,90,255','70,200,255'][b];for(let j=0;j<h;j+=2){g.fillStyle=`rgba(${f},${a*(1-j/h)*(x%3===0?1.25:1)})`;g.fillRect(x,y+j,1,2)}}g.globalCompositeOperation='source-over';return c},
 // Schattenbäume, Ruinen, schwebende Splitter
 schicht(n,k){const[c,g,r]=flaeche(BR,H),st=this.st[n],fa=mx(st[k===0?3:k===1?2:1],'#05020e',[.3,.42,.45][k]),li=mx(fa,n?'#ffb07a':'#8a6aff',.5),R=rng(210+k),tief=B-12+k*4;
  for(let x=0;x<BR;x++){const y=tief+Math.sin(x/BR*6.283*4+k)*5+Math.sin(x/BR*6.283*13+k)*2;r(x,y,1,H,fa);r(x,y,1,1,li)}
  const ast=(x,y,a,l,w)=>{if(w<.7||l<4)return;for(let j=0;j<l;j++){const X=x+Math.cos(a)*j+Math.sin(j*.35)*1.2,Y=y+Math.sin(a)*j;umlauf(o=>{r(X+o-w/2,Y,Math.max(1,w),1.5,fa);if(w>1.6)r(X+o-w/2,Y,1,1,li)})}const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;ast(X,Y,a-.35-R()*.4,l*.68,w*.62);ast(X,Y,a+.35+R()*.4,l*.68,w*.62);if(R()>.5)ast(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5,a+(R()>.5?.9:-.9),l*.45,w*.45)};
  for(let i=0;i<[7,6,5][k];i++)ast(40+i*BR/[7,6,5][k]+R()*30,tief+4,-Math.PI/2+(R()-.5)*.25,[17,24,32][k]*(HOCH?1.35:1),[3.4,5,7][k]);
  if(k===1)for(let i=0;i<4;i++){const x=90+i*160,h=34+i%2*14;r(x,tief-h,9,h+20,fa);r(x,tief-h,1,h,li);r(x+34,tief-h-6,9,h+26,fa);r(x+34,tief-h-6,1,h,li);r(x-3,tief-h-10,49,7,fa);r(x-3,tief-h-10,49,1,li);r(x+14,tief-h-16,14,6,fa)}
  if(k===2)for(let i=0;i<5;i++){const x=60+i*128+R()*30,y=(HOCH?H*.2:40)+(i%2)*26+R()*10,w=34+R()*26|0;umlauf(o=>{for(let a=0;a<w;a++){const m=Math.min(a,w-a),d=4+Math.sqrt(m)*3+Math.sin(a*.7+i)*2;r(x+o+a,y-Math.min(3,m*.5),1,d,fa);r(x+o+a,y-Math.min(3,m*.5),1,1,li);if(a%9===4)r(x+o+a,y+d-3,1,5+R()*8,fa)}r(x+o+w*.35,y-13,2,12,fa);r(x+o+w*.35-5,y-17,12,6,fa);r(x+o+w*.35-3,y-19,8,3,fa);r(x+o+w*.35-3,y-19,8,1,li)})}
  return c},
 // Mond aus Schatten: ein riesiger Dark Agent, dazu kleinere, alle glatt gezeichnet
 // Agenten einmal in Bildschirmgröße rechnen, danach nur noch kopieren
 agent(q,g){const G=Math.round(g*Z),key='ag'+q+'_'+G;let c=E.haus.get(key);if(!c){c=document.createElement('canvas');c.width=c.height=G;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(IM.a,q*224,0,224,224,0,0,G,G);E.haus.set(key,c)}return c},
 mitte(k,{cam,takt,puls,n,t}){if(!IM.a||k===1||k===2)return;const D=(q,g,x,y,a)=>{ctx.globalAlpha=a;const c=this.agent(q,g);ctx.drawImage(c,Math.round(x*Z-c.width/2),Math.round(y*Z-c.height/2));ctx.globalAlpha=1};
  if(k===0){const X=W*(HOCH?.62:.7),Y=H*(HOCH?.3:.36)+Math.sin(takt*.9)*3;licht(n?GL.gold:GL.lila,X,Y,135*(1+puls*.04),.25+puls*.25);D(Math.floor(Math.max(0,t)/12)%8,150,X,Y,.56+puls*.12)}
  if(k===3)for(let i=Math.floor((cam*.5-70)/104);i*104<cam*.5+W+70;i++)D(((i*3+2)%8+8)%8,HOCH?50:42,i*104+30-cam*.5,(HOCH?H*[.16,.42,.26][((i%3)+3)%3]:[34,74,52][((i%3)+3)%3])+Math.sin(takt*1.7+i*2)*5,.5+puls*.15)},
 insel(w,h,f,l,R,tiefe){const[c,g,r]=flaeche(w+6,h);for(let x=0;x<w;x++){const u=Math.min(x,w-x),t=Math.min(tiefe,10+u*.9)+Math.sin(x*.4)*3+Math.sin(x*.13)*6*(tiefe>40?1:.5);for(let y=4;y<t;y++){const z=y/t+DITH[y&3][x&3]/16*.22;r(x+3,y,1,1,z<.25?l:z<.55?f:z<.85?mx(f,'#05020e',.4):mx(f,'#05020e',.7))}}return[c,g,r]},
 vorsprung(b,h,n){const[c]=this.insel(b.w,h,n?'#5a2860':'#2c1a58',n?'#8a4478':'#46308a',rng(b.s),44);return c},
 kante(r,w,n){r(0,0,w+6,6,'#0a0520');r(0,1,w+6,4,n?'#8a4478':'#46308a');r(0,1,w+6,1,n?'#ffb07a':'#9a7aff')},
 // schwebender Obsidian mit leuchtender Kante und Runen
 haus(d,y){const n=wo(d.x),w=Math.ceil(d.w),h=H-y+2,R=rng(d.s),[c,g,r]=flaeche(w+6,h),ka=E.obsidian[n],l=n?'#ffc05a':'#5affb4';g.save();g.beginPath();for(let x=0;x<w;x+=2){const u=Math.min(x,w-x),t=Math.min(h,30+u*2.2+Math.sin(x*.3+d.s)*4+Math.sin(x*.09)*8);g.rect(x+3,0,2,t)}g.clip();for(let x=3-(R()*200|0);x<w+3;x+=ka.width)g.drawImage(ka,x,6);
  for(let x=24+R()*20|0;x<w-24;x+=52+R()*34|0){const q=[['101','101','010','101','101'],['111','001','011','000','010'],['010','111','101','111','010'],['110','101','110','100','100']][R()*4|0];q.forEach((z,j)=>[...z].forEach((a,i)=>a==='1'&&r(x+i*4,20+j*4,3,3,l)));g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(n?GL.gold:GL.gruen,x-20,4,52,52);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  g.restore();r(0,0,w+6,2,'#ffffff');r(0,2,w+6,3,l);r(0,5,w+6,2,mx(l,'#0a0520',.6));r(0,7,w+6,1,'#0a0520');for(let x=4;x<w;x+=3+R()*7|0)r(x,7,1,2+R()*6,mx(l,'#0a0520',.35));return c},
 kleines(){E.obsidian=[['#2a1c54','#9a7aff'],['#5a2a5e','#ffb48a']].map(([f,q],i)=>felskachel(384,H-B+30,22,f,q,'#05020e',31+i,.9));E.edel6=muster(['.....o.....','....owo....','....owo....','.ooowwlooo.','owwwwwllllo','.oowwllloo.','..owlollo..','..oloooloo.','.oloo..olo.','.oo.....oo.'],{o:'#1c0a34',w:'#ffffff',l:'#ffe05a'});
  // FUD-Geist: eigenes kleines Pixelwesen, rot, mit Zipfeln
  E.spuk=[0,1,2,3].map(i=>{const[c,g,r]=flaeche(30,30);const D=(o,f)=>{for(let y=0;y<26;y++){const w=y<10?Math.sqrt(1-((10-y)/10.5)**2)*12:12,z=y>18?Math.sin(y*.1+i*1.57)*1.5:0;for(let x=-w;x<w;x++){const u=(x+12)/8+i*.5;if(y>20&&(u%1<.35)&&y>20+(1-Math.abs((u%1)-.17)*4))continue;r(15+x+z+o[0],2+y+o[1],1,1,f?f:x+y*.5<-4?'#ff8a7a':x+y*.3>10?'#8a1428':'#d8283c')}}};for(const o of[[-1,0],[1,0],[0,-1],[0,1]])D(o,'#1c0410');D([0,0]);
   r(7,9,6,2,'#1c0410');r(6,8,3,2,'#1c0410');r(17,9,6,2,'#1c0410');r(21,8,3,2,'#1c0410');r(8,11,5,4,'#fff2b0');r(17,11,5,4,'#fff2b0');r(9,12,2,3,'#1c0410');r(18,12,2,3,'#1c0410');r(9,18,12,4,'#1c0410');for(let x=10;x<20;x+=3){r(x,18,2,2,'#fff');r(x+1,20,2,2,'#fff')}return c})},
 lore(x,y,t,puls){licht(GL.rot,x,y-15,54,.8+puls*.2);licht(GL.rot,x,y-15,30,.5);for(let i=1;i<4;i++){ctx.globalAlpha=.34-i*.08;bild(E.spuk[Math.floor(t*10+i)&3],x-19+i*10,y-37+Math.sin(t*9-i)*1.5,38,38)}ctx.globalAlpha=1;bild(E.spuk[Math.floor(t*10)&3],x-19,y-37+Math.sin(t*9)*1.5,38,38)},
 grube(x,y,w,t){const X=Math.round(x*Z),b=Math.ceil(w*Z);ctx.fillStyle='rgba(3,1,12,.8)';ctx.fillRect(X,(y-1)*Z,b,(H-y+4)*Z);for(let i=0;i<10;i++){const q=(i*37)%Math.max(4,w|0),v=((i*23+t*(12+i*3))%(H-y));ctx.globalAlpha=1-v/(H-y);ctx.fillStyle=i&1?'#b07aff':'#6affc0';ctx.fillRect(X+Math.round(q*Z),Math.round((H-v)*Z),Z,2*Z)}ctx.globalAlpha=1},
 sammel:()=>E.edel6,bau(){vorrechnen(this)},kulisse(...a){szene(this,...a)}};

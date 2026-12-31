/* Game rules, physics, shop and loop. */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- saved progress ---------- */
const KEY='dumpling-guard-1';
let S={v:2,w:1,top:1,coins:0,gems:0,hp:100,marks:[],inv:{cushion:{n:2,hp:45}},sh:'cushion',own:[],wear:{fab:'sky'},lv:{},g:{soup:1,kit:0,tape:0,bubble:1,clock:0,horn:0,giant:0,gold:0,decoy:0,hole:0,angel:0},best:0,mute:false};
const toolOf=id=>SHIELDS.find(t=>t.id===id),usable=id=>S.inv[id]?.hp>0;
function merge(d){if(!d||!d.w)return;
 if(!d.v){ /* saves from the first version */
  const inv={};(d.own||[]).forEach(id=>{const t=toolOf(id);if(t)inv[id]={n:1,hp:t.dur}});const own=(d.own||[]).filter(id=>!toolOf(id));
  d={...d,v:2,inv:Object.keys(inv).length?inv:S.inv,own,wear:{fab:'sky',...(d.hat?{hat:d.hat}:{})}};delete d.hat}
 d={...d,top:Math.max(d.top||0,d.w)};S={...S,...d,g:{...S.g,...d.g},wear:{fab:'sky',...d.wear}};if(!usable(S.sh))S.sh=Object.keys(S.inv).find(usable)||''}
try{merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const has=id=>S.own.includes(id),BARE={id:'',w:0,s:0},BIG={},big=t=>BIG[t.id]=BIG[t.id]||{...t,w:t.w*1.5,dp:t.dp*1.45,s:99,size:1.5},tool=()=>usable(S.sh)?G.giant>0?big(toolOf(S.sh)):toolOf(S.sh):BARE,armor=()=>[...ARMOR].reverse().find(a=>has(a.id));
/* ---------- sound ---------- */
let AC;const wake=()=>{try{AC=AC||new(self.AudioContext||self.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
function tone(f,t,ty='square',v=.08,to=f,dl=0){if(!AC||S.mute)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+t)}
function noise(t,v=.2,f=900){if(!AC||S.mute)return;const b=AC.createBuffer(1,AC.sampleRate*t,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(AC.destination);s.start()}
const SFX={block(c){tone(260+Math.min(c,20)*28,.1,'triangle',.18,420+Math.min(c,20)*34)},smack(){noise(.09,.3,2600);tone(620,.14,'square',.06,980)},weak(){tone(150,.2,'sawtooth',.09,70)},hurt(){noise(.1,.35,700);tone(200,.12,'triangle',.16,90)},boom(){noise(.5,.5,500);tone(110,.4,'sine',.25,34)},buy(){tone(660,.09,'square',.06);tone(990,.16,'square',.06,990,.08)},gem(){[1046,1318,1568].forEach((f,i)=>tone(f,.16,'triangle',.12,f,i*.07))},win(){[523,659,784,1046].forEach((f,i)=>tone(f,.18,'square',.06,f,i*.1))},ko(){[440,370,311,220].forEach((f,i)=>tone(f,.28,'triangle',.14,f*.9,i*.18))},zap(){tone(1400,.12,'sawtooth',.05,260)},honk(){tone(330,.16,'sawtooth',.08,280)},horn(){tone(420,.7,'sawtooth',.14,400);tone(530,.7,'sawtooth',.1,505)},snap(){noise(.18,.5,3200);tone(300,.3,'square',.09,60)}};
let voiceBusy=0;
function talk(ev,odds=1,d=1.5){if(Math.random()>odds)return;G.say={t:pick(LINES[ev]),d};const v=VOICE[ev];if(v.length&&!S.mute&&performance.now()>voiceBusy){voiceBusy=performance.now()+900;const p=pick(v),a=new Audio(self.BOOT?.media[p]||p);a.play().catch(()=>{})}}
/* ---------- view ---------- */
let W=400,H=700,sc=1,FY=300,wall=null,wallKey='';
const G={mode:'shop',t:0,atk:[],fx:[],txt:[],queue:0,next:0,combo:0,earn:0,boss:null,bub:0,slow:0,shake:0,room:0,fresh:null,say:null,ko:0,end:0,fear:0};
/* Buddy: B is his chest; the rest hangs off it as a ragdoll */
const pt=()=>({x:200,y:200,vx:0,vy:0,px:0,py:0});
const B={x:200,y:200,vx:0,vy:0,a:0,va:0,limp:0,hurt:0,joy:0,blink:3,grab:false,dir:1,run:0,goal:null,ph:0,ha:0,ear:[.35,-.35],ev:[0,0],h:pt(),el:[pt(),pt()],hn:[pt(),pt()],kn:[pt(),pt()],ft:[pt(),pt()]};
const D={x:200,y:120,dx:200,dy:120,odx:200,ody:120,fx:200,fy:120,ox:200,oy:120,oa:-Math.PI/2,sp:0,a:-Math.PI/2,kick:0},P={x:200,y:120,gx:0,gy:0};
function size(){const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2);cv.width=w*r;cv.height=h*r;sc=Math.min(w/390,h/690);W=w/sc;H=h/sc;wallKey=''}
addEventListener('resize',size);size();
const floorAt=()=>G.mode==='shop'?H*.385:H-168/sc;
FY=floorAt();B.x=W/2;B.y=FY-55;
/* ---------- room ---------- */
function room(){const R=ROOMS[G.room%4],k=[W|0,H|0,G.room,G.mode==='shop'].join();
 if(k!==wallKey){wallKey=k;const r=cv.width/W;wall=document.createElement('canvas');wall.width=cv.width;wall.height=cv.height;const o=x,F=floorAt();x=wall.getContext('2d');x.scale(r,r);x.lineCap=x.lineJoin='round';
  x.fillStyle=R[0];x.fillRect(0,0,W,H);x.fillStyle=R[1];for(let i=0;i<W;i+=56)x.fillRect(i,0,28,H);
  const m=Math.min(W*.4,F*.4,230),my=F*.5+10;ov(W/2,my,m+13,m+13,R[1],5);x.save();x.beginPath();x.arc(W/2,my,m,0,TAU);x.clip();
  const g=x.createLinearGradient(0,my-m,0,my+m);g.addColorStop(0,R[2]);g.addColorStop(1,R[3]);x.fillStyle=g;x.fillRect(0,0,W,H);ov(W/2+m*.35,my-m*.3,m*.24,m*.24,'#fffbe6',0);
  x.translate(W/2,my);x.scale(m/100,m/100);x.globalAlpha=.4;sh('M-110 40Q-70 -20 -40 20Q-10 -34 26 18Q60 -10 110 36V110H-110Z',R[1],0);x.globalAlpha=.75;sh('M-110 62Q-60 20 -20 56Q30 22 110 64V110H-110Z',R[1],0);x.globalAlpha=1;x.restore();ov(W/2,my,m,m,0,5);
  for(const s of[-1,1]){const a=W/2+s*(W/2-34),b=Math.min(F*.36,150);ln(a,0,a,b-26,3);rr(a-9,b-30,18,8,2,'#ffc933');ov(a,b,24,22,'#ffcf5c');sh(`M${a} ${b-21}V${b+21}M${a-12} ${b-18}Q${a-20} ${b} ${a-12} ${b+18}M${a+12} ${b-18}Q${a+20} ${b} ${a+12} ${b+18}`,0,2,'#d98a1e');rr(a-9,b+20,18,7,2,'#ffc933');ln(a,b+28,a,b+46,4,'#ffc933')}
  x=o}
 x.setTransform(1,0,0,1,0,0);x.drawImage(wall,0,0);const r=cv.width/W;x.setTransform(r,0,0,r,0,0);
 if(G.shake>0&&!calm)x.translate(rnd(-1,1)*G.shake,rnd(-1,1)*G.shake);
 x.fillStyle=R[4];x.fillRect(-20,FY,W+40,H-FY+30);x.fillStyle=R[5];for(let i=0;i<8;i++)x.fillRect(-20,FY+26+i*i*5+i*20,W+40,4);x.fillStyle=INK;x.fillRect(-20,FY-2,W+40,4);x.fillStyle='#0000001f';x.fillRect(-20,FY+2,W+40,9);
 ov(W/2,FY+13,Math.min(128,W*.36),9,'#ffc933',3);ov(W/2,FY+13,Math.min(108,W*.3),5.5,R[0],0)}
/* ---------- text + sparks ---------- */
const pop=(a,b,t,c='#fff',s=20)=>{if(G.txt.length<24)G.txt.push({x:a,y:b,t,c,s,l:.9})};
function burst(a,b,c,n=8,v=170,soft){for(let i=0;i<n&&G.fx.length<170;i++){const q=rnd(0,TAU),k=rnd(.3,1)*v;G.fx.push({x:a,y:b,vx:Math.cos(q)*k,vy:Math.sin(q)*k-(soft?60:0),l:rnd(.25,.6)*(soft?2.6:1),r:rnd(2.5,6),c,soft})}}
const ring=(a,b,r,c)=>G.fx.push({x:a,y:b,ring:r,l:.3,c,vx:0,vy:0}),bolt=(a,b,c,d,col)=>G.fx.push({bolt:[a,b,c,d],l:.14,c:col,x:0,y:0,vx:0,vy:0});
/* ---------- rules ---------- */
function bank(n,a,b){n=Math.round(n);S.coins+=n;G.earn+=n;pop(a,b,'+'+n,'#ffe25a',19)}
function wear(n){const i=S.inv[S.sh];if(!i||G.giant>0)return;i.hp-=n;if(i.hp<=0){const t=toolOf(S.sh);burst(D.x,D.y,'#c5d0d8',16,280);burst(D.x,D.y,'#ffe25a',8,200);SFX.snap();G.shake=9;pop(D.x,D.y-26,t.n+(t.gem?' needs repair!':' broke!'),'#ff8d7d',22);talk('broke');if(i.n>1){i.n--;i.hp=t.dur}else if(t.gem)i.hp=0;else delete S.inv[S.sh];S.sh='';G.broke=1;belt()}else beltHp()}
const wearOf=d=>1+d.dmg*.2+d.h*.9;
/* Endless mode: no waves or bosses, difficulty follows the clock instead. Every 25 seconds counts as one wave harder, starting from the easiest. */
const CHUNK=300,lvl=()=>G.endless?1+G.time/25:S.w,payRate=()=>(G.endless?.5+Math.floor(G.time/60)*.05:1)*(G.gold>0?3:1),chunkGems=n=>2+n*2,clockText=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function startEndless(){wake();S.mid=1;S.start={hp:S.hp,marks:S.marks.map(m=>({...m}))};S.hp=100;S.marks=[]; /* a run has its own full health; endRun puts back what he had */
 Object.assign(G,{mode:'play',endless:true,time:0,minute:0,met:1,atk:[],queue:Infinity,gap:1.7,next:1.4,combo:0,earn:0,gems:0,bub:0,slow:0,boss:null,ko:0,end:0,sent:9,fresh:null,room:0});
 resetPlay();banner('Endless',tool().w?'Hold out as long as you can':'No tool equipped!');ui()}
function endless(dt){G.time+=dt;const L=lvl(),t=G.time;
 G.gap=L<20?1.7-(L-1)*.062:Math.max(.26,.52-(L-20)*.011);
 const kinds=Object.keys(ATK).sort((a,b)=>ATK[a].from-ATK[b].from),met=kinds.filter(k=>ATK[k].from<=L).length;if(met>G.met){G.met=met;banner('New: '+ATK[kinds[met-1]].n,'')}
 const room=Math.floor(t/120);if(room!==G.room)G.room=room;
 const m=Math.floor(t/60);if(m>G.minute){G.minute=m;const c=25+m*20;S.coins+=c;G.earn+=c;pop(W/2,FY*.34,m+(m>1?' minutes: +':' minute: +')+c,'#ffe25a',26);SFX.buy();
  if(m%2===0){const id=m%4===0?'soup':'tape';S.g[id]++;pop(W/2,FY*.34+34,'Free '+(id==='soup'?'soup!':'duct tape!'),'#9be37f',22);ui()}
  if(m*60%CHUNK===0){const g=chunkGems(m*60/CHUNK);S.gems+=g;G.gems+=g;SFX.gem();banner('+'+g+' gems',m+' minutes survived');for(let i=0;i<g;i++)G.fx.push({gem:1,x:W/2,y:FY*.3,vx:rnd(-170,170),vy:rnd(-260,-80),l:1.7,c:''})}
  S.mid=Math.floor(t);save()}}
function endRun(){delete S.mid;const t=G.time,best=S.endless||0,rec=t>best+.5;S.endless=Math.max(best,Math.floor(t));S.hp=S.start?.hp||100;S.marks=S.start?.marks||[];
 $('ttl').textContent=rec&&best?'New endless record: '+clockText(t):'You lasted '+clockText(t);
 $('sub').textContent=`Earned ${G.earn.toLocaleString()} coins${G.gems?` and ${G.gems} gems`:''}. ${rec?'':'Best: '+clockText(best)+'. '}${G.gems?'':'Gems start at 5 minutes. '}`;toShop()}
function spawn(k,src){const d=ATK[k],o={k,t:0,x:0,y:0,vx:0,vy:0,a:0,warn:d.warn||0,dmg:d.dmg*(1+lvl()*.014),st:'in',ph:rnd(0,9)},e=Math.random();
 if(src){o.own=1;o.x=src.x;o.y=src.y+30;o.warn*=.6}else if(d.drop){o.x=clamp(foe(o).x+rnd(-14,14),30,W-30);o.y=-50}else if(d.floor){o.x=e<.5?-30:W+30;o.y=FY-d.r}
 else if(e<.36){o.x=-30;o.y=rnd(FY*.15,FY-50)}else if(e<.72){o.x=W+30;o.y=rnd(FY*.15,FY-50)}else{o.x=rnd(20,W-20);o.y=-30}
 if(k==='laser'){o.x=clamp(o.x,18,W-18);o.y=clamp(o.y,90,FY-30);o.hurt=0;o.held=0}
 if(k==='magnet'){o.x=e<.5?-40:W+40;o.y=rnd(FY*.32,FY*.62)}if(k==='bomb')o.fuse=3.3;o.ox=o.x;o.oy=o.y;aim(o);G.atk.push(o)}
/* from wave 7, some attacks bring a second one from the opposite side */
function twin(k){const a=G.atk[G.atk.length-1],l=Object.keys(ATK).filter(q=>ATK[q].from<=lvl()&&ATK[q].h<=Math.max(1,tool().s)&&!['laser','magnet'].includes(q)&&!ATK[q].drop&&!ATK[q].floor);spawn(pick(l));const b=G.atk[G.atk.length-1];b.x=a.x<W/2?W+30:-30;b.y=rnd(FY*.2,FY-60);b.ox=b.x;b.oy=b.y;aim(b)}
function aim(o){const d=ATK[o.k],v=d.v*(1+Math.min(G.endless?.8:.45,lvl()*.012)),q=foe(o),T0=hyp(q.x-o.x,q.y-o.y)/(v||1),tx=clamp(q.x+q.run*Math.min(1,T0)*.45,40,W-40),dx=tx-o.x,dy=q.y-14-o.y,l=hyp(dx,dy)||1;
 if(d.floor){o.vx=Math.sign(dx)*v;o.vy=0}else if(d.arc){const T=Math.max(.7,l/v);o.vx=dx/T;o.vy=dy/T-150*T}else{o.vx=dx/l*v;o.vy=dy/l*v}o.a=Math.atan2(o.vy,o.vx)}
const heft=o=>ATK[o.k].h,bodyDist=(a,b)=>Math.min(hyp(a-B.x,b-B.y-3)-23,hyp(a-B.h.x,b-B.h.y)-28);
function boom(a,b){SFX.boom();G.shake=9;ring(a,b,95,'#ffe25a');burst(a,b,'#ff9d2e',16,300);burst(a,b,'#fff',6,200)}
function addMark(kinds,a,b){for(const k of kinds){const hd=hyp(a-B.h.x,b-B.h.y)-28<hyp(a-B.x,b-B.y)-23?Math.random()<.8:Math.random()<.3,cx=hd?B.h.x:B.x,cy=hd?B.h.y:B.y,an=Math.atan2(b-cy,a-cx)-(hd?B.ha:B.a)+rnd(-.7,.7),r=hd?rnd(12,22):rnd(4,13);
  const m={k,p:hd?'h':'t',x:Math.round(Math.cos(an)*r),y:Math.round(Math.sin(an)*r*.85),r:+(k==='arrow'?an:k==='bump'?0:rnd(-.6,.6)).toFixed(2)};if(k==='bump'&&hd){m.x=clamp(m.x,-18,18);m.y=-21}if(S.marks.filter(q=>q.k===k).length>3)S.marks.splice(S.marks.findIndex(q=>q.k===k),1);S.marks.push(m)}
 while(S.marks.length>16)S.marks.shift()}
function heal(n){S.hp=Math.min(100,S.hp+n);S.marks.splice(0,S.hp>=100?99:Math.ceil(S.marks.length*n/100));B.joy=1.6;pop(B.x,B.y-90,'+'+n,'#9be37f',26);SFX.buy();talk('heal')}
function hurt(n,a,b,kinds){if(G.mode!=='play'||G.bub>0)return;const ar=armor();n*=1-(ar?ar.r:0);S.hp-=n;G.combo=0;B.hurt=.55;B.joy=0;B.limp=Math.max(B.limp,Math.min(1.5,.35+n*.05));G.shake=Math.max(G.shake,Math.min(10,n*.5));
 const dx=B.x-a,dy=B.y-b,l=hyp(dx,dy)||1;B.vx+=dx/l*(150+n*11);B.vy+=dy/l*70-120-n*5;B.va+=(dx>0?1:-1)*(2+n*.25);
 for(const p of[B.h,...B.el,...B.hn,...B.kn,...B.ft]){p.vx+=dx/l*rnd(50,190);p.vy-=rnd(0,190)}
 if(kinds)addMark(kinds,a,b);burst(B.x+rnd(-8,8),B.y-16,'#fff',4+Math.min(12,n*.7),130,1);
 pop(B.x+rnd(-20,20),B.y-86,'-'+Math.max(1,Math.round(n)),'#ff8d7d',25);SFX.hurt();talk('hurt',.4);
 if(S.hp<=0&&S.g.angel>0&&!G.saved){S.g.angel--;G.saved=true;S.hp=50;S.marks.splice(0,S.marks.length>>1);G.bub=3;banner('Second chance!','Back on his feet with 50 health');SFX.win();burst(B.x,B.y,'#ffe25a',20,260);ui();return}
 if(S.hp<=0){S.hp=0;G.mode='ko';G.ko=0;SFX.ko();talk('ko',1,3);B.vy-=190;B.va+=9;B.grab=false;grabId=null;burst(B.x,B.y,'#fff',22,240,1)}}
/* Knock an attack away. Only attacks the boss sent (o.own) can hurt it, and only if you aim: they fly the way your tool faces. */
const bossUp=()=>G.boss&&!G.boss.dead;
function aimAt(ox,oy){const b=G.boss,to=Math.atan2(b.y-oy,b.x-ox),off=Math.atan2(Math.sin(D.a-to),Math.cos(D.a-to));return{to,off,dist:hyp(b.x-ox,b.y-oy)}}
function send(o,nx,ny,pw,sv,aimed){const v=Math.max(300,hyp(o.vx,o.vy)*1.2);o.st='out';o.life=2.4;o.pw=pw;o.spin=rnd(-14,14);
 if(aimed){const{to,off}=aimAt(o.x,o.y),a=to+off*.85+rnd(-.07,.07);o.vx=Math.cos(a)*680;o.vy=Math.sin(a)*680;o.hit=1}
 else{o.vx=nx*v+(sv?sv[0]*.25:0);o.vy=ny*v-60+(sv?sv[1]*.25:0)}}
function blocked(o,who,nx=0,ny=-1,sv){const d=ATK[o.k],t=tool();let c=d.c*(1.15+lvl()*.05)*payRate();
 if(who==='you'){G.combo++;const sm=D.sp>620;c*=(t.coin||1)*(1+Math.min(1,G.combo*.03))*(sm?1.6:1);
  if(sm){SFX.smack();pop(o.x,o.y-24,'Smack!','#fff',23);G.shake=Math.max(G.shake,3)}else SFX.block(G.combo);
  if(G.combo%10===0){pop(B.x,B.y-116,G.combo+' in a row!','#9ff0dc',25);B.joy=1.2;talk('cheer')}
  D.kick=9;ring(o.x,o.y,28,'#fff');burst(o.x,o.y,d.h>3?'#ffe25a':'#fff',6);
  const aimed=bossUp()&&o.own;toFace(o);if(t.cut&&!aimed){o.st='gone';burst(o.x,o.y,'#ff4fa3',12,240)}else send(o,nx,ny,(t.back||1)*(1+(t.s-1)*.13)*(sm?1.5:1),sv,aimed);wear(wearOf(d))}
 else{c*=.75;burst(o.x,o.y,'#9ff0ff',9);o.st='gone'}
 bank(c,o.x,o.y)}
const gemPrize=()=>S.w<S.top?1:3+Math.ceil(S.w/5); /* a boss you already beat drops one gem */
function hitBoss(n){const b=G.boss;if(!b||b.dead)return;b.hp-=n;b.fl=.12;if(b.hp<=0){b.dead=.01;boom(b.x,b.y);SFX.win();SFX.gem();bank(90+S.w*22,b.x,b.y);const g=gemPrize();S.gems+=g;G.gems=g;for(let i=0;i<g;i++)G.fx.push({gem:1,x:b.x,y:b.y,vx:rnd(-170,170),vy:rnd(-300,-90),l:1.7,c:''});pop(W/2,FY*.5,'+'+g+' gems','#9ff0ff',34);G.atk.forEach(a=>{if(a.st==='in'){burst(a.x,a.y,'#fff',5);a.st='gone'}});B.joy=3;talk('cheer')}}
/* Distance from a point to the tool's surface. Uses the tool's real size where it is drawn (dx,dy) and where it guards (x,y, a little further out when it is on top of Buddy),
   and every spot it swept through since the last step, so fast swings can't skip past an attack. On top of Buddy it only covers the side it faces. */
function shDist(a,b){const t=tool();if(!t.w)return 999;if(D.over&&(a-B.x)*Math.cos(D.a)+(b-B.y+14)*Math.sin(D.a)<0)return 999;let m=999;
 for(const[x0,y0,x1,y1]of[[D.ox,D.oy,D.x,D.y],[D.odx,D.ody,D.dx,D.dy]]){const n=Math.min(12,Math.max(1,Math.ceil(hyp(x1-x0,y1-y0)/14)));
  for(let i=1;i<=n;i++){const k=i/n,X=x0+(x1-x0)*k,Y=y0+(y1-y0)*k,A=D.oa+Math.atan2(Math.sin(D.a-D.oa),Math.cos(D.a-D.oa))*k,c=Math.cos(A),s=Math.sin(A),dx=a-X,dy=b-Y;
   m=Math.min(m,hyp(Math.max(0,Math.abs(dx*c+dy*s)-t.dp),Math.max(0,Math.abs(dy*c-dx*s)-t.w)))}}return m}
/* put a blocked attack on the outer face of the tool, so it never flies back through it */
function toFace(o){const c=Math.cos(D.a),s=Math.sin(D.a),out=(o.x-D.x)*c+(o.y-D.y)*s,need=tool().dp+4;if(out<need){o.x+=c*(need-out);o.y+=s*(need-out)}}
function planWave(){const w=S.w;G.fresh=w===S.top&&Object.keys(ATK).find(k=>ATK[k].from===w)||null;const b=w%5===0;return{boss:b?BOSS[(w/5-1)%4]:null,n:b?0:Math.min(46,Math.round(7+w*1.35)),gap:Math.max(.42,1.45-w*.045)}}
function startWave(){wake();const p=planWave();S.start={hp:S.hp,marks:S.marks.map(m=>({...m}))};Object.assign(G,{mode:'play',endless:false,atk:[],queue:p.n,gap:p.gap,next:1.1,combo:0,earn:0,gems:0,bub:0,slow:0,boss:null,ko:0,end:0,sent:0});
 if(p.boss){const m=28+S.w*1.6;G.boss={i:(S.w/5-1)%4,x:W/2,y:-90,hp:m,max:m,cd:2.2,t:0,st:'float',fl:0,lc:5,side:4};banner(p.boss.n,'Aim its glowing attacks back at it')}
 else banner('Wave '+S.w,!tool().w?'No tool equipped!':G.fresh?'New: '+ATK[G.fresh].n:S.w===1?'Drag anywhere to move your shield':'');
 resetPlay();ui()}
const DEC={x:0,y:0,run:0},foe=o=>G.decoy>0&&!o.own?DEC:B; /* what an attack goes for */
function resetPlay(){G.giant=G.gold=G.decoy=0;G.hole=null;G.saved=false;G.bar=GADG.filter(g=>S.g[g.id]>0).map(g=>g.id);for(const k in N)N[k].cd=1;B.goal=null;D.x=D.dx=P.x=W/2;D.y=D.dy=P.y=FY-190;D.a=-Math.PI/2}
const banner=(a,b)=>{G.ban={a,b,l:2}};
function finish(won){if(G.endless)return endRun();const e=G.earn;let t;if(won){const bonus=Math.round(20+S.w*14);S.coins+=bonus;S.best=Math.max(S.best,S.w);if(S.w===S.top)S.w=++S.top;t=S.hp<35?'He survived. Barely.':'Buddy lives!';$('sub').textContent=`Earned ${(e+bonus).toLocaleString()} coins${G.gems?` and ${G.gems} gems`:''}. `;SFX.win();B.joy=2.5}
 else{const pity=Math.round(25+S.w*24);S.coins+=pity;S.hp=S.start?.hp||100;S.marks=S.start?.marks||[];t='Buddy got flattened';$('sub').textContent=`Back to the ${Math.ceil(S.hp)} health he started with. You keep ${e.toLocaleString()} coins, plus ${pity} for medical bills. `}
 $('ttl').textContent=t;toShop()}
/* names the attacks in this wave that the tool in use can't stop */
function heavy(){const T=tool(),b=S.w%5===0?BOSS[(S.w/5-1)%4].use:null,l=Object.keys(ATK).filter(k=>ATK[k].h>T.s&&(b?b.includes(k):ATK[k].from<=S.w));return T.w&&l.length?`Careful: your ${T.n.toLowerCase()} can't stop ${l.map(k=>ATK[k].n.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' or $1')}.`:''}
function toShop(){const p=planWave();if(!tool().w)$('sub').textContent+='Your tool broke: equip another. ';$('sub').textContent+=heavy()||(p.boss?`Next up: ${p.boss.n}, worth ${gemPrize()} gems.`:G.fresh==='magnet'?'New next wave: Magnets. They drag your tool away, metal ones most.':G.fresh?`New next wave: ${ATK[G.fresh].n}, needs strength ${ATK[G.fresh].h}.`:'');
 G.mode='shop';G.endless=false;G.giant=G.gold=G.decoy=0;G.hole=null;G.atk=[];G.boss=null;G.bub=G.slow=0;B.grab=false;grabId=null;G.room=Math.floor((S.w-1)/5);save();ui()}
function useGadget(id){const it=GADG.find(g=>g.id===id),shop=G.mode==='shop';if(it?.auto)return pop(W/2,FY-90,'Works by itself','#9ff0ff');if(!S.g[id]||!shop&&G.mode!=='play'||shop&&!it.heal)return;if(id==='tape'){const t=tool(),v=S.inv[S.sh];if(!t.w||v.hp>=t.dur){pop(B.x,B.y-90,t.w?'Not damaged':'No tool to mend');return}v.hp=Math.min(t.dur,v.hp+500);pop(D.dx,D.dy-40,'Mended!','#9be37f',24);SFX.buy()}
 if(it.heal&&S.hp>=100){pop(B.x,B.y-90,'Already full');return}
 if(id==='giant'&&!tool().w){pop(B.x,B.y-90,'No tool equipped');return}
 S.g[id]--;if(it.heal)heal(it.heal);
 if(it.gem){SFX.gem();ring(B.x,B.y,160,'#9ff0ff')}
 if(id==='giant')G.giant=12;if(id==='gold')G.gold=30;if(id==='hole')G.hole={x:W/2,y:FY*.36,t:6};
 if(id==='decoy'){G.decoy=12;DEC.x=B.x<W/2?W-58:58;DEC.y=FY-55;burst(DEC.x,DEC.y,'#fff',12,150,1)}
 if(id==='bubble'){G.bub=5;tone(300,.3,'sine',.16,900)}if(id==='clock'){G.slow=6;tone(800,.5,'sine',.14,160)}
 if(id==='horn'){SFX.horn();G.shake=10;ring(B.x,B.y,300,'#fff');G.atk.forEach(o=>{if(o.st==='in'){bank(ATK[o.k].c,clamp(o.x,30,W-30),clamp(o.y,80,H));if(o.k==='laser'){o.st='gone';return}const dx=o.x-B.x,dy=o.y-B.y,l=hyp(dx,dy)||1;o.vx=o.vy=300;send(o,dx/l,dy/l,1)}})}
 save();ui()}
/* ---------- Buddy's body ---------- */
function body(dt,real){const play=G.mode==='play',ko=G.mode==='ko',limp=ko?1:clamp(B.limp*1.4,0,1),stand=55,gr=FY-(stand-limp*33),up=!limp;
 B.limp-=dt;
 /* running about in a panic */
 let near=null,nd=999;if(play){for(const o of G.atk)if(o.st==='in'){const l=hyp(o.x-B.x,o.y-B.y);if(l<nd){nd=l;near=o}}G.fear=clamp(1-(nd-90)/260,.25,1)}else G.fear=0;
 B.run=0;
 if(B.grab&&play){const k=Math.min(1,real*16),bx=B.x,by=B.y;B.x+=(clamp(P.gx,40,W-40)-B.x)*k;B.y+=(clamp(P.gy,100,FY-stand)-B.y)*k;B.vx=(B.x-bx)/real*.5;B.vy=(B.y-by)/real*.5;B.va+=(clamp(B.vx*.002,-.6,.6)-B.a)*real*40-B.va*real*8}
 else{B.vy+=900*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;const ground=B.y>=gr-2;
  if(B.y>gr){if(up&&B.y-gr<4||B.vy<130)B.vy=0;else B.vy*=-.3;B.y+=(gr-B.y)*Math.min(1,dt*(up?16:60));if(B.y>gr+20)B.y=gr+20}
  if(ground){if(up){const cx=W/2,span=Math.min(W*.5-60,190);
    if(play){B.gt=(B.gt||0)-dt;if(B.goal===null||B.gt<=0||Math.abs(B.goal-B.x)<12){B.gt=rnd(.5,1.5);const away=near&&nd<230&&Math.random()<.6?(near.x>B.x?-1:1):pick([-1,1]);B.goal=clamp(B.x+away*rnd(50,150),cx-span,cx+span);if(Math.abs(B.goal-B.x)<25)B.goal=cx-Math.sign(B.x-cx)*rnd(20,span*.7)}
     B.run=Math.sign(B.goal-B.x)*(55+85*G.fear)}
    else if(Math.abs(cx-B.x)>10)B.run=Math.sign(cx-B.x)*110;
    B.vx+=(B.run-B.vx)*Math.min(1,dt*7);if(Math.abs(B.run)>5){B.dir=Math.sign(B.run);B.ph+=dt*Math.abs(B.vx)*.13}
    B.a=Math.atan2(Math.sin(B.a),Math.cos(B.a));B.va+=((B.vx*.0016-B.a)*90-B.va*11)*dt}
   else{B.vx*=Math.pow(.05,dt);B.a=Math.atan2(Math.sin(B.a),Math.cos(B.a));const lie=(B.a>=0?1:-1)*1.45;B.va+=((lie-B.a)*60-B.va*7)*dt}}
  if(B.x<40){B.x=40;B.vx=Math.abs(B.vx)*.6}if(B.x>W-40){B.x=W-40;B.vx=-Math.abs(B.vx)*.6}if(B.y<90){B.y=90;B.vy=Math.abs(B.vy)*.3}}
 B.va=clamp(B.va,-14,14);B.a+=B.va*dt;B.hurt-=dt;B.joy-=dt;B.blink-=dt;if(B.blink<-.12)B.blink=rnd(1.5,4);
 if(play&&(G.yell=(G.yell??3)-dt)<0){G.yell=rnd(5,10);if(G.fear>.5&&!G.say)talk('panic',1,1.2)}
 /* limbs: position-based ragdoll with "muscles" that switch off when he goes limp */
 const d=Math.max(.001,Math.min(dt,.02)),ca=Math.cos(B.a),sa=Math.sin(B.a),J=(a,b)=>[B.x+a*ca-b*sa,B.y+a*sa+b*ca],neck=J(0,-18),sho=[J(-14,-12),J(14,-12)],hip=[J(-9,19),J(9,19)];
 const run=Math.abs(B.vx)>25&&up&&!B.grab,flail=play&&up||B.grab,t=G.t*13,cheer=B.joy>0||G.mode==='shop',pose=[];
 const T=(p,a,b,k)=>pose.push([p,a,b,k]);
 T(B.h,...J(run?B.dir*3:0,-41+Math.sin(G.t*(run?16:3))*(run?2.5:1)),420);
 for(const i of[0,1]){const s=i?1:-1;
  if(flail){const q=Math.sin(t+i*2.6),r=Math.cos(t*1.13+i*2);T(B.el[i],...J(s*(27+r*3),-20+q*7),300);T(B.hn[i],...J(s*(30+r*13),-40+q*15),300)}
  else if(cheer){const q=Math.sin(G.t*8+i)*7;T(B.el[i],...J(s*28,-14),260);T(B.hn[i],...J(s*37,(B.joy>0?-36:-2)+q),260)}
  else{T(B.el[i],...J(s*25,2),200);T(B.hn[i],...J(s*29,18),200)}
  const a=B.ph+i*Math.PI,fx=hip[i][0]+(run?Math.cos(a)*19:s*3),fy=FY-4-(run?Math.max(0,-Math.sin(a))*17:0);
  if(B.grab||B.y<FY-stand-12){const q=Math.sin(t*1.2+i*3)*13;T(B.kn[i],...J(s*12,34),160);T(B.ft[i],...J(s*12+q,50),160)}
  else{T(B.kn[i],(hip[i][0]+fx)/2+B.dir*6,(hip[i][1]+fy)/2,420);T(B.ft[i],fx,fy,700)}}
 const m=1-limp,all=[B.h,...B.el,...B.hn,...B.kn,...B.ft];
 for(const p of all){p.px=p.x;p.py=p.y;p.vy+=900*d}
 for(const[p,a,b,k]of pose)if(m>0){p.vx+=((a-p.x)*k-p.vx*22)*d*m;p.vy+=((b-p.y)*k-p.vy*22-900)*d*m}
 for(const p of all){const q=Math.pow(limp?.25:.5,d);p.vx=clamp(p.vx*q,-900,900);p.vy=clamp(p.vy*q,-900,900);p.x+=p.vx*d;p.y+=p.vy*d}
 const fix=(ax,ay,p,L)=>{const dx=p.x-ax,dy=p.y-ay,l=hyp(dx,dy)||1;if(l>L||limp){p.x=ax+dx/l*L;p.y=ay+dy/l*L}},link=(a,b,L)=>{const dx=b.x-a.x,dy=b.y-a.y,l=hyp(dx,dy)||1;if(l>L||limp){const q=(l-L)/l/2;a.x+=dx*q;a.y+=dy*q;b.x-=dx*q;b.y-=dy*q}};
 for(let n=0;n<5;n++){fix(...neck,B.h,23);for(const i of[0,1]){fix(...sho[i],B.el[i],17);link(B.el[i],B.hn[i],17);fix(...hip[i],B.kn[i],17);link(B.kn[i],B.ft[i],17)}for(const p of all){const f=FY-(p===B.h?25:4);if(p.y>f){p.y=f}}}
 for(const p of all){p.vx=(p.x-p.px)/d;p.vy=(p.y-p.py)/d;if(p.y>=FY-4.1)p.vx*=.9;if(hyp(p.x-B.x,p.y-B.y)>120){p.x=B.x;p.y=B.y;p.vx=p.vy=0}}
 const w=Math.atan2(B.h.x-neck[0],neck[1]-B.h.y);B.ha+=Math.atan2(Math.sin(w-B.ha),Math.cos(w-B.ha))*Math.min(1,d*14);
 for(const i of[0,1]){const want=(i?-.3:.3)+clamp(-B.h.vx*.0035,-1,1)+clamp(B.h.vy*.002,-.9,.9)*(i?-1:1)-B.ha*.6;B.ev[i]+=((want-B.ear[i])*140-B.ev[i]*9)*d;B.ear[i]=clamp(B.ear[i]+B.ev[i]*d,-2,2)}}
/* ---------- magnets ---------- */
/* Where the tool ends up when magnets pull on it. Metal is pulled hard and can get stuck; everything else is only nudged. */
function tug(a,b,T){for(const o of G.atk)if(o.k==='magnet'&&o.st==='in'&&o.on&&T.w){const dx=o.x-a,dy=o.y-b,l=hyp(dx,dy)||1;
  if(T.metal&&hyp(D.dx-o.x,D.dy-o.y)<50&&l<150){o.stuck=1;return[o.x,o.y]}
  if(o.stuck){o.stuck=0;SFX.snap();D.kick=14}
  const f=Math.min(l,(T.metal?100:36)*clamp(1.3-l/420,.4,1));a+=dx/l*f;b+=dy/l*f}return[a,b]}
function magnet(o,dt){const left=o.ox<W/2,hx=left?58:W-58,last=G.queue<=0&&!G.atk.some(q=>q!==o&&q.st==='in'&&q.k!=='magnet');if(last)o.t+=dt*2;
 if(!o.on&&o.t>.7){o.on=1;tone(90,.5,'sawtooth',.1,150)}
 if(o.t<6){o.x+=(hx-o.x)*Math.min(1,dt*3.5);o.y=o.oy+Math.sin(G.t*2.2)*12}
 else{if(o.on){o.on=0;o.stuck=0;if(G.mode==='play')bank(ATK.magnet.c*(1+lvl()*.05)*payRate(),clamp(o.x,40,W-40),o.y)}o.x+=(left?-1:1)*230*dt;if(o.x<-60||o.x>W+60)o.st='gone'}
 o.a=Math.atan2(D.dy-o.y,D.dx-o.x)}
/* ---------- one step of the world ---------- */
function step(dt,real){G.t+=dt;clock=G.t;const play=G.mode==='play',T=tool();FY+=(floorAt()-FY)*Math.min(1,real*9);
 let[tx,ty]=play?tug(P.x,P.y,T):[P.x,P.y];const cy=B.y-14;
 ty=Math.min(ty,FY-6);const px=D.dx,py=D.dy,q=Math.min(1,real*26);D.dx+=(tx-px)*q;D.dy+=(ty-py)*q;
 const svx=(D.dx-px)/real,svy=(D.dy-py)/real;D.sp=D.sp*.7+hyp(svx,svy)*.3;D.kick*=.8;
 /* The tool glides freely over Buddy and only turns when you move it, never because he runs. It turns to face away from him, a bit more the further you move. */
 const ex=D.dx-B.x,ey=D.dy-cy,dist=hyp(ex,ey),mn=Math.max(80,46+(T.dp||0)),moved=hyp(P.x-D.fx,P.y-D.fy);D.fx=P.x;D.fy=P.y;
 D.ox=D.x;D.oy=D.y;D.odx=px;D.ody=py;D.oa=D.a;if(dist>26&&moved>.4){const w=Math.atan2(ey,ex);D.a+=Math.atan2(Math.sin(w-D.a),Math.cos(w-D.a))*Math.min(.5,moved/45)}D.over=dist<mn;
 const c0=Math.cos(D.a),s0=Math.sin(D.a),push=Math.max(0,mn-(ex*c0+ey*s0))*clamp((mn*1.4-dist)/(mn*.4),0,1);D.x=D.dx+c0*push;D.y=D.dy+s0*push;
 body(dt,real);G.bub-=real;for(const k of['giant','gold','decoy'])if(G[k]>0)G[k]-=real;if(G.hole&&(G.hole.t-=real)<=0)G.hole=null;DEC.hit-=dt;G.slow-=real;
 if(play){
  if(G.endless)endless(dt);
  if(G.queue>0){G.next-=dt;if(G.next<=0){const all=Object.keys(ATK).filter(k=>ATK[k].from<=lvl()),f=()=>Math.random()<.5?pick(all.slice(-5)):pick(all);let k=G.fresh&&(G.sent<3||Math.random()<.15)?G.fresh:f();if(k!==G.fresh&&ATK[k].h>T.s)k=f();while(k==='laser'&&G.atk.filter(o=>o.k==='laser').length>1)k=f();while(k==='magnet'&&G.atk.some(o=>o.k==='magnet'))k=f();spawn(k);if(!ATK[k].drop&&k!=='magnet'&&Math.random()<clamp((lvl()-6)*(G.endless?.018:.025),0,G.endless?.6:.2))twin(k);G.sent++;G.queue--;G.next=G.gap*rnd(.65,1.35)*(ATK[k].h>3?1.25:1)}}
  boss(dt);attacks(dt,svx,svy);helpers(dt);
  if(G.mode==='play'&&G.queue<=0&&(!G.boss||G.boss.dead)&&!G.atk.some(o=>o.st==='in')){G.end+=real;if(G.end>(G.gems?2.2:1.1))finish(true)}else G.end=0}
 if(G.mode==='ko'){G.ko+=real;attacks(dt,0,0);if(G.ko>2.6)finish(false)}
 G.shake*=Math.pow(.002,real);if(G.shake<.3)G.shake=0;
 for(const f of G.fx){f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.soft){f.vy+=90*dt;f.vx*=.985}else if(!f.ring&&!f.bolt)f.vy+=420*dt;if(f.gem&&f.y>FY-12){f.y=FY-12;f.vy*=-.5;f.vx*=.8}}G.fx=G.fx.filter(f=>f.l>0);
 for(const t of G.txt){t.l-=real;t.y-=44*real}G.txt=G.txt.filter(t=>t.l>0);
 if(G.say&&(G.say.d-=real)<0)G.say=null;if(G.ban&&(G.ban.l-=real)<0)G.ban=null}
function boss(dt){const b=G.boss;if(!b)return;b.t+=dt;b.fl-=dt;const i=BOSS[b.i],hy=Math.min(170,FY*.3);
 if(b.dead){b.dead+=dt;b.y-=260*dt;b.x+=90*dt;return}
 if(b.st==='float'){b.y+=(hy+Math.sin(b.t*2)*10-b.y)*dt*2.5;b.x+=(W/2+Math.sin(b.t*.8)*(W/2-80)-b.x)*dt*2;b.cd-=dt;b.lc-=dt;
  if(b.cd<=0){spawn(pick(S.w>20?[...i.use,'rocket','anvil']:i.use),b);b.cd=Math.max(.65,1.75-S.w*.025)}
  if((b.side-=dt)<=0){spawn(pick(i.use));b.side=Math.max(1.5,3.2-S.w*.05)} /* extra attacks from the edges, so blocking the boss alone isn't enough */if(i.lunge&&b.lc<=0){b.st='aim';b.at=.85}}
 else if(b.st==='aim'){b.at-=dt;if(b.at<=0){b.st='go';b.at=1.1;const dx=B.x-b.x,dy=B.y-14-b.y,l=hyp(dx,dy)||1;b.vx=dx/l*560;b.vy=dy/l*560}}
 else{b.at-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;let done=b.at<0||b.y>FY-20;
  if(shDist(b.x,b.y)<38){done=1;wear(8+S.w*.3);D.kick=20;G.shake=8;SFX.smack();G.combo++;pop(b.x,b.y-40,'Denied!','#fff',27);burst(b.x,b.y,'#fff',12,260)}
  else if(bodyDist(b.x,b.y)<42){done=1;if(G.bub<=0)hurt(18*(1+S.w*.014),b.x,b.y,['bruise','tear'])}
  if(done){b.st='float';b.lc=rnd(4,6)}}}
function attacks(dt,svx,svy){const bubR=86;
 for(const o of G.atk){if(o.st==='gone')continue;const d=ATK[o.k],T=tool();
  if(o.st==='out'){o.life-=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(!o.hit)o.vy+=520*dt;o.a+=o.spin*dt;
   const b=G.boss;if(b&&!b.dead&&o.hit&&hyp(b.x-o.x,b.y-o.y)<52){hitBoss((1+d.h*.45)*o.pw);if(o.k==='bomb'||o.k==='rocket')boom(o.x,o.y);else{burst(o.x,o.y,'#ffe25a',9,220);noise(.08,.2,1800)}o.st='gone'}
   if(o.life<0||o.x<-90||o.x>W+90||o.y>FY+60||o.y<-160){if(o.hit&&o.st==='out'&&bossUp())pop(clamp(o.x,40,W-40),clamp(o.y,130,FY-40),'Missed!','#ffd0e6',20);o.st='gone'}continue}
  if(o.warn>0){o.warn-=dt;if(d.drop)o.x+=(clamp(foe(o).x,30,W-30)-o.x)*dt*3;if(o.warn<=0)aim(o);continue}
  if(G.hole&&!o.own&&o.k!=='magnet'){const dx=G.hole.x-o.x,dy=G.hole.y-o.y,l=hyp(dx,dy)||1;if(l<30||o.k==='laser'){burst(o.x,o.y,'#8b6bff',7);bank(d.c*(1+lvl()*.05)*payRate()*.5,o.x,o.y);o.st='gone';continue}const v=260+(400-Math.min(400,l));o.x+=dx/l*v*dt;o.y+=dy/l*v*dt;o.a+=dt*9;continue}
  o.t+=dt;let m=1;if(T.slow&&hyp(o.x-D.x,o.y-D.y)<130)m=.4;const s=dt*m;
  if(o.k==='laser'){laser(o,dt);continue}if(o.k==='magnet'){magnet(o,dt);continue}
  if(d.arc)o.vy+=300*s;if(d.drop)o.vy=Math.min(620,o.vy+760*s);
  if(o.k==='wasp'||o.k==='rocket'){const w=Math.atan2(foe(o).y-14-o.y,foe(o).x-o.x),c=Math.atan2(o.vy,o.vx),df=Math.atan2(Math.sin(w-c),Math.cos(w-c)),n=c+clamp(df,-2.6*s,2.6*s)+(o.k==='wasp'?Math.sin(G.t*6+o.ph)*3*s:0),v=hyp(o.vx,o.vy);o.vx=Math.cos(n)*v;o.vy=Math.sin(n)*v}
  o.x+=o.vx*s;o.y+=o.vy*s;
  o.a=o.k==='wasp'||d.drop?0:o.k==='tomato'||o.k==='brick'||o.k==='bomb'?o.a+s*(o.vx>0?5:-5):o.k==='saw'?0:Math.atan2(o.vy,o.vx);
  if(o.k==='bomb'){o.fuse-=s;if(o.y>FY-16){o.y=FY-16;o.vy*=-.35;o.vx*=.7}if(o.fuse<=0){boom(o.x,o.y);const l=hyp(o.x-B.x,o.y-B.y);if(l<140)hurt(o.dmg*(1-l/280),o.x,o.y,d.mark);o.st='gone';continue}}
  if(G.mode==='ko')continue;
  const dx=o.x-B.x,dy=o.y-(B.y-14),l=hyp(dx,dy)||1,nx=dx/l,ny=dy/l;
  if(G.decoy>0&&!o.own&&o.k!=='bomb'&&hyp(o.x-DEC.x,o.y-DEC.y+20)<d.r+30){burst(o.x,o.y,'#cf9a58',10);noise(.08,.25,900);DEC.hit=.3;o.st='gone';continue}
  if(G.bub>0&&l<bubR+d.r){if(o.k==='rocket')boom(o.x,o.y);bank(d.c,o.x,o.y);send(o,nx,ny,1);tone(500,.12,'sine',.12,800);continue}
  if(!o.weak&&shDist(o.x,o.y)<d.r+3){if(T.s>=d.h){blocked(o,'you',nx,ny,[svx,svy]);continue}
   o.weak=1;o.dmg*=1-T.s/d.h*.85;o.vx*=.6;o.vy*=.6;D.kick=18;SFX.weak();pop(o.x,o.y-30,'Too heavy!','#ffb27d',21);G.shake=5;wear(wearOf(d)*1.8)}
  if(bodyDist(o.x,o.y)<d.r){if(o.k==='bomb'){const k=Math.max(l,d.r+40);o.vx=nx*50;o.vy*=.5;o.x=B.x+nx*k;continue}
   if(o.k==='rocket'||o.k==='meteor')boom(o.x,o.y);else burst(o.x,o.y,o.k==='tomato'?'#ef4433':'#fff',10);hurt(o.dmg,o.x,o.y,o.weak?d.mark.slice(0,1):d.mark);o.st='gone';continue}
  if(!d.drop&&(o.x<-80||o.x>W+80)||o.y>FY+8){if(d.drop){noise(.2,.3,400);G.shake=6}burst(o.x,Math.min(o.y,FY-4),'#e8c79a',7);if(o.y>FY)bank(1,o.x,FY-12);o.st='gone'}
  if(o.t>9)o.st='gone'}
 G.atk=G.atk.filter(o=>o.st!=='gone')}
function laser(o,dt){const T=tool(),by=B.y-10;if(o.t<.95){const w=Math.atan2(foe(o).y-10-o.y,foe(o).x-o.x);o.a=w}if(o.t<1.2){const w=Math.atan2(foe(o).y-10-o.y,foe(o).x-o.x);o.a+=Math.atan2(Math.sin(w-o.a),Math.cos(w-o.a))*dt*3;return}if(!o.on){o.on=1;SFX.zap();tone(240,.75,'sawtooth',.06,200)}
 {const w=Math.atan2(foe(o).y-10-o.y,foe(o).x-o.x);o.a+=clamp(Math.atan2(Math.sin(w-o.a),Math.cos(w-o.a)),-.5*dt,.5*dt)}
 if(o.t>2){if(o.held>.3&&o.hurt<.12)blocked(o,'you');o.st='gone';return}
 const c=Math.cos(o.a),s=Math.sin(o.a),al=(B.x-o.x)*c+(by-o.y)*s,of=Math.abs((by-o.y)*c-(B.x-o.x)*s),spots=[[D.dx,D.dy],[D.x,D.y]].map(([X,Y])=>[(X-o.x)*c+(Y-o.y)*s,Math.abs((Y-o.y)*c-(X-o.x)*s)]),hitAt=spots.find(([l,w])=>l>0&&l<al+12&&w<Math.max(T.w,T.dp)*.95),sl=hitAt?.[0],facing=!D.over||-(c*Math.cos(D.a)+s*Math.sin(D.a))>0;
 o.end=1500;const cover=T.w&&hitAt&&facing;if(G.bub>0&&of<84){o.end=al-80;return}
 let k=1;if(cover){o.end=sl;o.held+=dt;k=1-Math.min(1,T.s/5);if(Math.random()<.5)burst(D.x,D.y,'#ff4fa3',2,240);if(k>0)wear(dt*14)}
 if(of<40&&k>0&&G.mode==='play'){if(!cover)o.end=al-22;o.hurt+=dt*k;o.tick=(o.tick||0)-dt;if(o.tick<=0){o.tick=.25;hurt(o.dmg*.28*k,o.x,o.y,o.n?null:ATK.laser.mark);o.n=1;B.vx*=.4}}}
/* Helpers are backup, not the plan: slow to recharge, and they leave the boss's own attacks alone so you can aim them back. */
function helpers(dt){const live=G.atk.filter(o=>o.st==='in'&&!o.own&&o.warn<=0&&o.k!=='laser'&&o.k!=='magnet'&&o.x>0&&o.x<W&&o.y>0),L=S.lv;
 if(L.goose){const g=N.goose,l=L.goose;g.cd-=dt;g.bite-=dt;const t=live.filter(o=>o.y>FY-140&&heft(o)<=1+Math.ceil(l*.6)&&!o.weak).sort((a,b)=>Math.abs(a.x-g.x)-Math.abs(b.x-g.x))[0];
  if(t&&g.cd<=0){g.dir=t.x>g.x?1:-1;g.x+=g.dir*(170+l*40)*dt;if(Math.abs(t.x-g.x)<42){g.bite=.25;g.cd=6.6-l*.7;SFX.honk();blocked(t,'goose')}}else{g.x+=g.dir*36*dt;if(g.x<40)g.dir=1;if(g.x>W-40)g.dir=-1}}
 if(L.drone){const d=N.drone,l=L.drone;d.a+=dt*(1.3+l*.3);d.cd-=dt;d.x=B.x+Math.cos(d.a)*112;d.y=Math.min(FY-22,B.y-14+Math.sin(d.a)*104);if(d.cd<=0)for(const o of live)if(o.st==='in'&&heft(o)<=1+Math.ceil(l*.6)&&hyp(o.x-d.x,o.y-d.y)<ATK[o.k].r+28){blocked(o,'drone');d.cd=6-l*.65;tone(700,.08,'triangle',.12);break}}
 if(L.turret){const t=N.turret,l=L.turret,ty=88,tx=W*.24;t.cd-=dt;const o=live.filter(o=>o.st==='in'&&heft(o)<=1+l).sort((a,b)=>hyp(a.x-B.x,a.y-B.y)-hyp(b.x-B.x,b.y-B.y))[0],g=o;
  if(g){t.a=Math.atan2(g.y-ty,g.x-tx);if(t.cd<=0){t.cd=6.6-l*.7;bolt(tx,ty,g.x,g.y,'#ffe25a');tone(900,.07,'square',.05,300);blocked(o,'turret')}}}
 if(L.coil){const c=N.coil,l=L.coil,cx=W-34,cy=FY-56;c.cd-=dt;c.f-=dt;if(c.cd<=0){const z=live.filter(o=>o.st==='in'&&heft(o)<=1+l&&hyp(o.x-B.x,o.y-B.y)<230).slice(0,1+Math.ceil(l/2));if(z.length){c.cd=11-l*1.1;c.f=.2;SFX.zap();z.forEach(o=>{bolt(cx,cy,o.x,o.y,'#9ff0ff');blocked(o,'coil')})}}}}
/* ---------- paint ---------- */
function paint(){room();x.lineCap=x.lineJoin='round';const play=G.mode!=='shop',L=S.lv;lookAt=B;
 if(L.turret)at(W*.24,play?88:96,0,play?1:.8,DH.turret);if(L.coil)at(W-34,FY-31,0,1,DH.coil);
 const b=G.boss;if(b){at(b.x+(b.st==='aim'?rnd(-5,5):0),b.y,b.dead?b.dead*3:b.st==='go'?Math.sin(b.t*20)*.1:0,1,()=>DB[b.i](b));if(b.fl>0)ov(b.x,b.y,58,58,'#ffffff88',0);if(b.st==='aim')label('!',b.x,b.y-74,44,'#ff6a55')}
 for(const o of G.atk){const d=ATK[o.k];if(o.warn>0||(d.drop&&o.y<FY-120&&o.st==='in')){if(d.drop){const k=clamp((o.y+50)/FY,0,1);ov(o.x,FY+6,d.r*(.5+k*.7),6,'#00000066',0);const hv=tool().w&&d.h>tool().s,col=hv?'#ff4a3a':'#ffe25a';if(o.warn>0){label('!',o.x,96,36,col);if(hv)label('Dodge!',clamp(o.x,40,W-40),122,19,'#ff8d7d')}}else label('!',clamp(o.x,22,W-22),clamp(o.y,100,FY-10),36,tool().w&&d.h>tool().s?'#ff4a3a':'#ffe25a')}
  if(o.k==='laser'){const n=o.on,ex=o.x+Math.cos(o.a)*(n?o.end||900:900),ey=o.y+Math.sin(o.a)*(n?o.end||900:900);if(n){ln(o.x,o.y,ex,ey,20,'#ff4fa366');ln(o.x,o.y,ex,ey,11,'#ff4fa3');ln(o.x,o.y,ex,ey,4,'#fff')}else{x.setLineDash([7,9]);ln(o.x,o.y,ex,ey,3,'#ffd0e6');x.setLineDash([])}}}
 let near=null,nd=999;for(const o of G.atk)if(o.st==='in'){const l=hyp(o.x-B.x,o.y-B.y);if(l<nd){nd=l;near=o}}
 const look=near||(play?D:P),ll=hyp(look.x-B.h.x,look.y-B.h.y)||1,c=Math.cos(-B.ha),s=Math.sin(-B.ha),gx=(look.x-B.h.x)/ll,gy=(look.y-B.h.y)/ll;
 ov(B.x,FY+7,40*clamp(1-(FY-55-B.y)/400,.4,1),6,'#00000055',0);
 const xy=p=>[p.x,p.y];
 doll({x:B.x,y:B.y,a:B.a,hx:B.h.x,hy:B.h.y,ha:B.ha,ear:B.ear,el:B.el.map(xy),hn:B.hn.map(xy),kn:B.kn.map(xy),ft:B.ft.map(xy),hp:S.hp,marks:S.marks,wear:S.wear,dir:B.dir,ar:S.hideAr?'':armor()?.id,hurt:B.hurt>0,joy:B.joy>0||!play,fear:play&&B.joy<=0,blink:B.blink<0,ko:G.mode==='ko',lx:gx*c-gy*s,ly:gx*s+gy*c});
 if(play&&G.fear>.45&&G.mode==='play')for(let i=0;i<3;i++){const k=(G.t*1.7+i/3)%1,q=i%2?1:-1;x.globalAlpha=1-k;at(B.h.x+q*(30+k*26),B.h.y-14-k*22+k*k*30,q*.6,.9,()=>sh('M0 -7Q6 2 0 5Q-6 2 0 -7Z','#8fe3ff',2));x.globalAlpha=1}
 if(G.bub>0){x.globalAlpha=G.bub<1&&Math.sin(G.t*24)>0?.25:1;ov(B.x,B.y-14,86+Math.sin(G.t*7)*2,86-Math.sin(G.t*7)*2,'#8fe3ff44',4,'#d8f7ff');x.beginPath();x.arc(B.x,B.y-14,72,3.6,4.4);x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.globalAlpha=1}
 if(L.goose)at(play?N.goose.x:W/2-122,FY-30,0,.95,()=>{x.scale(play?N.goose.dir:1,1);DH.goose()});
 if(L.drone){if(!play){N.drone.x=W/2+100;N.drone.y=B.y-60+Math.sin(G.t*3)*8}at(N.drone.x,N.drone.y,0,1,DH.drone)}
 if(G.decoy>0){const a=G.decoy<2&&Math.sin(G.t*20)>0?.4:1;x.globalAlpha=a;ov(DEC.x,FY+7,36,6,'#00000055',0);at(DEC.x,DEC.y,DEC.hit>0?Math.sin(G.t*50)*.12:Math.sin(G.t*2)*.03,1,()=>{ln(0,0,0,52,9);ln(0,0,0,52,4,'#a87440');sh('M-46 -50Q-44 -80 0 -82Q44 -80 46 -50L40 -10L26 40H-26L-40 -10Z','#cf9a58');at(0,8,0,.86,()=>doll(rest({wear:S.wear,still:1})))});x.globalAlpha=1}
 if(G.hole)at(G.hole.x,G.hole.y,0,1.5+Math.sin(G.t*6)*.1,DG.hole);
 for(const o of G.atk){if(o.warn>0)continue;
  if(o.k==='punch'&&o.st==='in'){const n=9,dx=o.x-o.ox,dy=o.y-o.oy,l=hyp(dx,dy)||1;for(const[w,c]of[[7,INK],[3,'#c9d3da']]){x.beginPath();for(let i=0;i<=n;i++){const k=i/n,q=(i%2?1:-1)*8*(i&&i<n);x.lineTo(o.ox+dx*k-dy/l*q,o.oy+dy*k+dx/l*q)}x.lineWidth=w;x.strokeStyle=c;x.stroke()}}
  if(o.own&&o.k!=='laser'&&bossUp()){const r=ATK[o.k].r+11+Math.sin(G.t*12)*2;ov(o.x,o.y,r,r,'#ffe25a55',2.5,'#ffe25a')}
  if(o.k==='magnet'&&o.on&&tool().w){const n=tool().metal?4:2;for(let i=0;i<n;i++){const k=1-(G.t*1.6+i/n)%1,X=o.x+(D.dx-o.x)*k,Y=o.y+(D.dy-o.y)*k;x.globalAlpha=Math.sin(k*Math.PI)*.9;x.beginPath();x.arc(X,Y,13+k*13,o.a-.9,o.a+.9);x.lineWidth=4;x.strokeStyle='#ffe25a';x.stroke()}x.globalAlpha=1}
  if(o.st==='in'&&tool().w&&ATK[o.k].h>tool().s&&o.k!=='laser'){const d=ATK[o.k].r+13+Math.sin(G.t*14)*3;ov(o.x,o.y,d,d,'#ff2b2b44',4,'#ff2b2b');label('Dodge!',clamp(o.x,40,W-40),Math.max(118,o.y-d-8),19,'#ff8d7d')}
  at(o.x,o.y,o.a,1,()=>{if(o.k==='wasp'&&o.vx<0)x.scale(-1,1);DA[o.k](o)})}
 const T=tool();
 if(G.mode==='play'&&T.w&&bossUp()){const{off,dist}=aimAt(D.x,D.y),on=Math.abs(off)*.85*dist<48,L=on?dist-60:Math.min(dist,190),c=Math.cos(D.a),s=Math.sin(D.a);for(let q=44;q<L;q+=17)ov(D.x+c*q,D.y+s*q,on?4.5:3.5,on?4.5:3.5,on?'#ffe25a':'#ffffff99',on?2:0)}
 if(G.mode==='play'&&T.w){mir=Math.cos(D.a)<0;x.globalAlpha=D.over?.72:1;at(D.dx-Math.cos(D.a)*D.kick,D.dy-Math.sin(D.a)*D.kick,D.a,T.size||1,()=>{if(mir)x.scale(1,-1);DS[T.id](T.w/(T.size||1));const q=S.inv[S.sh].hp/T.dur;if(q<.6){const n=q<.25?3:q<.42?2:1;for(let i=0;i<n;i++){const y=[-T.w*.45,T.w*.3,-T.w*.05][i];x.beginPath();x.moveTo(-12,y);x.lineTo(-4,y+7);x.lineTo(1,y-2);x.lineTo(11,y+8);x.lineWidth=5;x.strokeStyle='#fff';x.stroke();x.lineWidth=2.5;x.strokeStyle=INK;x.stroke()}}});x.globalAlpha=1;mir=false}
 if(G.mode==='play'&&!T.w&&!invEmpty())label('Equip a tool below!',W/2,FY-150,22,Math.sin(G.t*9)>0?'#fff':'#ffe25a');
 for(const f of G.fx){if(f.gem)at(f.x,f.y,Math.sin(f.l*7)*.3,1,gem);else if(f.ring)ov(f.x,f.y,f.ring*(1.15-f.l*2.6),f.ring*(1.15-f.l*2.6),0,6*f.l/.3+1,f.c);else if(f.bolt){const[a,c,d,e]=f.bolt;x.beginPath();x.moveTo(a,c);for(let i=1;i<6;i++)x.lineTo(a+(d-a)*i/6+rnd(-7,7),c+(e-c)*i/6+rnd(-7,7));x.lineTo(d,e);x.lineWidth=5;x.strokeStyle=f.c;x.stroke()}else{const r=f.r*Math.min(1,f.l*4);ov(f.x,f.y,r,r,f.c,f.soft?1.5:0,'#b9a7a0')}}
 if(G.slow>0){x.fillStyle='#4a7dff26';x.fillRect(-20,-20,W+40,H+40)}
 for(const t of G.txt){x.globalAlpha=Math.min(1,t.l*2.5);x.font=`${t.s}px "Titan One",Nunito,sans-serif`;const w=x.measureText(t.t).width/2+8;label(t.t,clamp(t.x,w,W-w),t.y,t.s,t.c)}x.globalAlpha=1;
 if(G.say){x.font='900 15px Nunito,sans-serif';const w=x.measureText(G.say.t).width+22,a=clamp(B.h.x+20,w/2+8,W-w/2-8),c=Math.max(82,B.h.y-(S.wear.hat?82:62));rr(a-w/2,c-17,w,31,12,'#fff');const e=clamp(B.h.x+8,a-w/2+14,a+w/2-14);x.beginPath();x.moveTo(e-5,c+13);x.lineTo(e-2,c+25);x.lineTo(e+8,c+13);x.fillStyle='#fff';x.fill();x.lineWidth=3;x.strokeStyle=INK;x.stroke();x.fillStyle=INK;x.textAlign='center';x.fillText(G.say.t,a,c+4)}
 if(b&&!b.dead){rr(W/2-100,80,200,15,7,'#5b1a24');rr(W/2-98,82,196*clamp(b.hp/b.max,.03,1),11,5,'#ff6a55',0);label(BOSS[b.i].n,W/2,113,16)}
 if(G.mode==='play')[['giant','Giant'],['gold','x3 coins'],['decoy','Decoy']].filter(q=>G[q[0]]>0).forEach((q,i)=>label(q[1]+' '+Math.ceil(G[q[0]]),14,FY*.17+62+i*24,18,'#9ff0ff','left'));
 if(G.endless&&play){const nx=(Math.floor(G.time/CHUNK)+1)*CHUNK,n=nx/CHUNK;label(clockText(G.time),W/2,96,32,'#fff');rr(W/2-62,104,124,12,6,'#5b1a24',2.5);rr(W/2-60,106,Math.max(5,120*(G.time%CHUNK)/CHUNK),8,4,'#4fd3f0',0);at(W/2+80,108,0,.85,gem);label('+'+chunkGems(n),W/2+94,115,16,'#9ff0ff','left')}
 if(play&&G.combo>2)label('x'+G.combo,W-16,FY*.17+62,24,'#9ff0dc','right');
 if(G.ban){const k=clamp(Math.min(G.ban.l*3,(2-G.ban.l)*6),0,1);x.globalAlpha=k;label(G.ban.a,W/2,FY*.42,clamp(W*.11,34,54),'#ffe25a');if(G.ban.b)label(G.ban.b,W/2,FY*.42+36,19);x.globalAlpha=1}}
/* ---------- buttons and shop ---------- */
const TABS=['Tools','Armor','Helpers','Gadgets','Style'];let tab=0,slot='hat',paused=false;
const GEM='<svg class="gm" viewBox="-16 -10 32 26" role="img" aria-label="gems"><path d="M-9-7H9L14-1 0 13-14-1Z" fill="#4fd3f0" stroke="#35121f" stroke-width="3" stroke-linejoin="round"/></svg>';
const invEmpty=()=>!Object.keys(S.inv).some(usable);
const cost=(t,it)=>it.gem?0:t===2?Math.round(it.c*Math.pow(2.3,S.lv[it.id]||0)):t===3?Math.round(it.c*(1+(S.w-1)*.06)):t===0&&it.id==='cushion'&&invEmpty()?0:it.c;
const fixCost=t=>Math.ceil((1-S.inv[t.id].hp/t.dur)*(t.fix||t.c*.6));
const price=(t,it)=>it.gem?GEM+it.gem:cost(t,it)?cost(t,it).toLocaleString():'Free',can=(t,it)=>it.gem?S.gems>=it.gem:S.coins>=cost(t,it);
const pct=id=>S.inv[id].hp<=0?0:Math.max(2,Math.round(S.inv[id].hp/toolOf(id).dur*100)),barCol=p=>p>55?'#6fce5a':p>25?'#f7a92b':'#f0503e';
function ui(){const shop=G.mode==='shop';$('panel').hidden=!shop;$('bar').hidden=$('belt').hidden=shop;$('pz').hidden=shop;$('go').textContent=(S.w<S.top?'Replay wave ':S.w%5===0?'Boss: wave ':'Start wave ')+S.w;$('prev').disabled=S.w<=1;$('next').disabled=S.w>=S.top;$('inf').innerHTML='Endless<small>'+(S.endless?'Best '+clockText(S.endless):'No bosses')+'</small>';$('quit').textContent=G.endless?'End this run':'Back to the shop';$('sw').style.display=S.mute?'none':'';
 if(shop)shopList();else{belt();const have=GADG.filter(g=>S.g[g.id]>0||G.bar?.includes(g.id));G.bar=have.map(g=>g.id);const sl=$('bar').scrollLeft;$('bar').innerHTML=have.map(g=>`<button data-g="${g.id}" aria-label="${g.n}, ${S.g[g.id]} left" ${S.g[g.id]?'':'disabled'}><canvas></canvas>${g.s||g.n}<b>${S.g[g.id]}</b></button>`).join('');[...$('bar').children].forEach((e,i)=>icon(e.firstChild,()=>at(0,4,0,2,DG[have[i].id])));if(!have.length)$('bar').innerHTML='<span>No gadgets. You can buy some in the shop.</span>';$('bar').scrollLeft=sl}}
/* the belt: every tool you own, one tap to equip */
function belt(){const o=SHIELDS.filter(t=>usable(t.id)).sort((a,b)=>(b.id===S.sh)-(a.id===S.sh)||b.s*b.dur-a.s*a.dur);$('belt').innerHTML=o.map(t=>`<button data-e="${t.id}" aria-pressed="${t.id===S.sh}" aria-label="Equip ${t.n}, ${S.inv[t.id].n} owned"><canvas></canvas>${S.inv[t.id].n>1?`<b>${S.inv[t.id].n}</b>`:''}<i><u style="width:${pct(t.id)}%;background:${barCol(pct(t.id))}"></u></i></button>`).join('')||(G.mode==='play'?'<span>No tools left. Grab Buddy and dodge!</span>':'');[...$('belt').querySelectorAll('canvas')].forEach((e,i)=>icon(e,toolIcon(o[i])));$('belt').scrollLeft=0}
function beltHp(){const u=$('belt').querySelector('[aria-pressed=true] u');if(u&&S.sh){u.style.width=pct(S.sh)+'%';u.style.background=barCol(pct(S.sh))}}
$('belt').onclick=e=>{const b=e.target.closest('[data-e]');if(b&&usable(b.dataset.e)){S.sh=b.dataset.e;SFX.buy();belt()}};
function shopList(){$('tabs').innerHTML=TABS.map((t,i)=>`<button role="tab" data-t="${i}" aria-selected="${i===tab}">${t}</button>`).join('');$('subs').hidden=tab!==4;
 if(tab===4)$('subs').innerHTML=Object.keys(STYLE).map(k=>`<button data-k="${k}" aria-pressed="${k===slot}">${STYLE[k][0]}</button>`).join('');
 const L=$('list'),y=L.scrollTop;L.className=tab===4?'grid':'';let items,draw;
 if(tab===4){items=STYLE[slot][1];L.innerHTML=items.map(it=>{const own=has(it.id)||it.id==='sky',on=S.wear[slot]===it.id;return`<button class="sty" data-b="${it.id}" aria-pressed="${on}" ${!own&&!can(4,it)?'disabled':''}><canvas></canvas><span>${it.n}</span><em>${on?'Wearing':own?'Wear':price(4,it)}</em></button>`}).join('');draw=it=>styleIcon(slot,it.id)}
 else{items=[SHIELDS,ARMOR,HELP,GADG][tab];L.innerHTML=items.map(it=>{const l=S.lv[it.id]||0;let d=it.d,b=[];const buy=(t='')=>`<button data-b="${it.id}" ${can(tab,it)?'':'disabled'}>${t}${price(tab,it)}</button>`;
   if(tab===0){const v=S.inv[it.id];d=`Strength ${it.s}, durability ${it.dur.toLocaleString()}${it.metal?', metal':''}. ${d}`;if(v){d+=`<i><u style="width:${pct(it.id)}%;background:${barCol(pct(it.id))}"></u></i>${v.hp<=0?'Broken. Repair it to use it.':`You have ${v.n}.`}`;if(v.hp>0)b.push(`<button class="eq" data-u="${it.id}" ${S.sh===it.id?'disabled':''}>${S.sh===it.id?'Equipped':'Equip'}</button>`);if(v.hp<it.dur)b.push(`<button class="fix" data-r="${it.id}" ${S.coins<1?'disabled':''}>${S.coins<fixCost(it)?'Part repair':'Repair'}<br>${Math.min(S.coins,fixCost(it)).toLocaleString()}</button>`)}if(!(v&&it.gem))b.push(buy(v?'Spare ':''))}
   if(tab===1)b.push(!has(it.id)?buy():armor().id===it.id?`<button class="eq" data-h="1">${S.hideAr?'Show it':'Hide it'}</button>`:'<button disabled>Owned</button>');
   if(tab===2){if(l)d=`Level ${l} of 5. ${d}`;b.push(l>=5?'<button disabled>Maxed</button>':buy(l?'Upgrade<br>':''))}
   if(tab===3){d=`You have ${S.g[it.id]}. ${d}`;if(it.heal&&S.g[it.id])b.push(`<button class="eq" data-g="${it.id}" ${S.hp>=100?'disabled':''}>Use</button>`);b.push(buy())}
   return`<div class="it"><canvas></canvas><div><b>${it.n}</b><small>${d}</small></div><div class="bs">${b.join('')}</div></div>`}).join('');
  draw=it=>tab===0?toolIcon(it):tab===1?()=>at(0,11,0,.86,()=>doll(rest({ar:it.id,wear:{fab:S.wear.fab}}))):tab===2?()=>at(0,0,0,1.5,DH[it.id]):()=>at(0,4,0,2,DG[it.id])}
 [...L.children].forEach((e,i)=>icon(e.querySelector('canvas'),draw(items[i])));L.scrollTop=y}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=+b.dataset.t;$('list').scrollTop=0;shopList()}};
$('subs').onclick=e=>{const b=e.target.closest('button');if(b){slot=b.dataset.k;$('list').scrollTop=0;const s=$('subs').scrollLeft;shopList();$('subs').scrollLeft=s}};
$('list').onclick=e=>{const q=e.target.closest('button');if(!q||q.disabled)return;wake();const{b,u,g,h,r}=q.dataset;if(r){const t=toolOf(r),v=S.inv[r],c=fixCost(t),pay=Math.min(c,S.coins);if(pay<1)return;S.coins-=pay;v.hp=pay===c?t.dur:v.hp+(t.dur-v.hp)*pay/c;if(!usable(S.sh))S.sh=r;SFX.buy();save();return shopList()}if(h){S.hideAr=!S.hideAr;save();return shopList()}
 if(g)return useGadget(g);if(u){S.sh=u;SFX.buy();save();return shopList()}
 const it=[SHIELDS,ARMOR,HELP,GADG,STYLE[slot][1]][tab].find(i=>i.id===b);
 if(tab===4&&(has(b)||b==='sky')){if(S.wear[slot]===b&&slot!=='fab')delete S.wear[slot];else S.wear[slot]=b;B.vy=-170}
 else{if(!can(tab,it))return;const c=cost(tab,it);if(it.gem){S.gems-=it.gem;SFX.gem()}else{S.coins-=c;SFX.buy()}
  if(tab===0){const v=S.inv[b];if(v)v.n++;else S.inv[b]={n:1,hp:it.dur};if(!usable(S.sh))S.sh=b;else if(!v&&it.s*it.dur>tool().s*tool().dur)S.sh=b}
  else if(tab===2)S.lv[b]=(S.lv[b]||0)+1;else if(tab===3)S.g[b]++;else{S.own.push(b);if(tab===4)S.wear[slot]=b}
  B.joy=1.6;B.vy=-260;talk('buy')}
 save();shopList()};
$('go').onclick=startWave;$('inf').onclick=startEndless;
/* pick an earlier wave to replay; holding the button keeps going */
let hold=0;const stepWave=n=>{const w=clamp(S.w+n,1,S.top);if(w===S.w)return clearInterval(hold);S.w=w;G.room=Math.floor((w-1)/5);$('ttl').textContent=w<S.top?'Wave '+w+' again':'Furthest wave: '+w;$('sub').textContent=(w<S.top?'Replay it for coins. ':'')+heavy();save();ui()};
for(const[id,n]of[['prev',-1],['next',1]]){$(id).onclick=()=>{if(hold!==-1)stepWave(n);hold=0};$(id).onpointerdown=()=>{clearInterval(hold);hold=0;const t=setTimeout(()=>{hold=setInterval(()=>stepWave(n),90)},420),end=()=>{clearTimeout(t);if(hold>0){clearInterval(hold);hold=-1}removeEventListener('pointerup',end);removeEventListener('pointercancel',end)};addEventListener('pointerup',end);addEventListener('pointercancel',end)}}
$('bar').onclick=e=>{const b=e.target.closest('[data-g]');if(b)useGadget(b.dataset.g)};
$('snd').onclick=()=>{S.mute=!S.mute;wake();save();$('sw').style.display=S.mute?'none':''};
const setPause=v=>{if(v&&G.mode==='shop')return;paused=v;$('pause').hidden=!v};
$('pz').onclick=()=>setPause(true);$('res').onclick=()=>setPause(false);$('quit').onclick=()=>{setPause(false);if(G.endless)return endRun();if(S.hp<=0)S.hp=S.start?.hp||100;$('ttl').textContent='Taking a breather';$('sub').textContent='Your coins are safe. ';toShop()};
addEventListener('visibilitychange',()=>{if(document.hidden){save();setPause(true)}});
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='p')setPause(!paused);const i='123456789'.indexOf(e.key);if(i>=0&&!paused&&G.mode==='play'&&G.bar?.[i])useGadget(G.bar[i])});
/* Android's Back button: true means the game used it */
self.onBack=()=>{if(!$('pop').hidden){$('pop').hidden=true;return true}if(!$('sheet').hidden){$('sheet').hidden=true;return true}if(G.mode!=='shop'){setPause(!paused);return true}save();return false};
/* pointers: one that lands on Buddy carries him, any other drives the tool. With two fingers you can do both at once. */
let grabId=null,toolId=null;
const spot=e=>[e.clientX/sc,e.clientY/sc];
function moveTool(e){const[a,b]=spot(e);P.x=a;P.y=b-(e.pointerType==='touch'?46:0)}
cv.addEventListener('pointerdown',e=>{wake();try{cv.setPointerCapture(e.pointerId)}catch(_){}const[a,b]=spot(e);
 if(grabId===null&&bodyDist(a,b)<16){if(G.mode==='play'){grabId=e.pointerId;B.grab=true;B.limp=0;P.gx=a;P.gy=b;P.x=D.dx;P.y=D.dy}else if(G.mode==='shop'){B.vy=-230;B.limp=.5;B.va=rnd(-6,6);B.joy=1;tone(500,.12,'triangle',.12,900);talk('poke')}}
 else if(toolId===null){toolId=e.pointerId;moveTool(e)}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===grabId){[P.gx,P.gy]=spot(e)}else if(e.pointerId===toolId||e.pointerType!=='touch')moveTool(e)});
const up=e=>{if(e.pointerId===grabId){grabId=null;B.grab=false}if(e.pointerId===toolId)toolId=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
/* ---------- loop ---------- */
let last=0,hudK='',started=false;
function hud(){const k=[Math.ceil(S.hp),S.coins,S.gems].join();if(k===hudK)return;hudK=k;$('hp').style.transform=`scaleX(${S.hp/100})`;$('hp').style.background=S.hp>60?'#6fce5a':S.hp>30?'#f7a92b':'#f0503e';$('hpt').textContent='Buddy '+Math.ceil(S.hp);$('coins').textContent=S.coins>99999?Math.floor(S.coins/1000)+'k':S.coins.toLocaleString();$('gems').innerHTML=GEM+S.gems}
function tick(real){const ts=(G.slow>0?.38:1)*(G.mode==='ko'?.5:1);for(let i=0;i<2;i++)step(real*ts/2,real/2)}
function frame(t){requestAnimationFrame(frame);const real=clamp((t-last)/1000,.001,.034);last=t;if(!paused)tick(real);paint();hud();if(!started){started=true;self.BOOT?.ok()}}
function boot(d){merge(d);
 if(S.mid){S.endless=Math.max(S.endless||0,S.mid>1?S.mid:0);S.hp=S.start?.hp||100;S.marks=S.start?.marks||[];delete S.mid} /* the game was closed during an endless run */
 if(S.hp<=0)S.hp=S.start?.hp||100;G.room=Math.floor((S.w-1)/5);if(S.w>1){$('ttl').textContent='Welcome back';$('sub').textContent=`Buddy has survived ${S.best} waves with you.`}ui();requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);

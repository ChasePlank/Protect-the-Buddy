/* All drawing. Every picture in the game is drawn with code: no image files. */
const INK='#35121f',TAU=Math.PI*2,hyp=Math.hypot;
const $=i=>document.getElementById(i),cv=$('c');
let x=cv.getContext('2d'),mir=false,clock=0;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v;
const PC={},path=s=>PC[s]=PC[s]||new Path2D(s);
function sh(s,f,lw=3,st=INK){const p=path(s);if(f){x.fillStyle=f;x.fill(p)}if(lw){x.lineWidth=lw;x.strokeStyle=st;x.stroke(p)}}
function ov(a,b,r,r2,f,lw=3,st=INK){x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,r2),0,0,TAU);if(f){x.fillStyle=f;x.fill()}if(lw){x.lineWidth=lw;x.strokeStyle=st;x.stroke()}}
function rr(a,b,w,h,r,f,lw=3,st=INK){x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(lw){x.lineWidth=lw;x.strokeStyle=st;x.stroke()}}
function ln(a,b,c,d,lw,st=INK){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineWidth=lw;x.strokeStyle=st;x.stroke()}
function at(a,b,r,s,f){x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);x.lineCap=x.lineJoin='round';f();x.restore()}
const clip=(p,f)=>{x.save();x.clip(path(p));f();x.restore()};
const starP=(r,n=5,k=.45)=>{let s='';for(let i=0;i<n*2;i++){const q=i%2?r*k:r,a=i*Math.PI/n-Math.PI/2;s+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}return s+'Z'};
const star=(a,b,r,f,lw=2)=>at(a,b,0,1,()=>sh(starP(r),f,lw));
const heart=(a,b,s,f,lw=2.5)=>at(a,b,0,s,()=>sh('M0 9Q-13 0 -10 -7Q-5 -13 0 -6Q5 -13 10 -7Q13 0 0 9Z',f,lw/s));
function word(t,a,b,s,f,r=0){x.save();x.translate(a,b);x.rotate(r);if(mir)x.scale(-1,1);x.font=`${s}px "Titan One",Nunito,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=f;x.fillText(t,0,0);x.restore()}
function label(t,a,b,s,c='#fff',al='center'){x.font=`${s}px "Titan One",Nunito,sans-serif`;x.textAlign=al;x.lineJoin='round';x.lineWidth=s*.26;x.strokeStyle=INK;x.strokeText(t,a,b);x.fillStyle=c;x.fillText(t,a,b)}

/* ---------- tools: seen face-on, "up" is -y, handles point down. w is the half-width that blocks ---------- */
const DS={
 cushion(w){sh(`M-22 ${-w}Q0 ${-w+7} 20 ${-w}Q14 0 20 ${w}Q0 ${w-7} -22 ${w}Q-15 0 -22 ${-w}Z`,'#f28db2');sh(`M-15 ${-w+9}Q0 ${-w+13} 13 ${-w+9}Q9 0 13 ${w-9}Q0 ${w-13} -15 ${w-9}Q-10 0 -15 ${-w+9}Z`,0,2,'#c75585');sh('M-9 -9L-2 -2M7 -9L1 -2M-9 9L-2 2M7 9L1 2',0,2,'#c75585');ov(-1,0,4,4,'#fff1d6',2)},
 box(w){sh(`M-24 ${-w+6}L-14 ${-w-8}H26L18 ${-w+6}Z`,'#e0b071');sh(`M18 ${-w+6}L26 ${-w-8}V${w-10}L18 ${w}Z`,'#a87440');rr(-24,-w+6,42,w*2-6,1,'#cf9a58');rr(-7,-w+6,8,w*2-6,0,'#f0d9a8',0);sh(`M-18 ${w-8}V${w-22}M-23 ${w-17}L-18 ${w-23}L-13 ${w-17}M12 ${w-8}V${w-22}M7 ${w-17}L12 ${w-23}L17 ${w-17}`,0,2.5)},
 racket(w){rr(-4,w*.5,8,w*.95,3,'#35304f');sh(`M-9 ${w*.24}Q0 ${w*.75} 0 ${w*.6}Q0 ${w*.75} 9 ${w*.24}`,0,5,'#e2372f');x.save();x.beginPath();x.ellipse(0,-w*.3,19,w*.66,0,0,TAU);x.fillStyle='#ffffff55';x.fill();x.clip();for(let i=-18;i<=18;i+=6)ln(i,-w-5,i,w*.5,1.4,'#fff');for(let i=-w;i<w*.4;i+=6)ln(-20,i,20,i,1.4,'#fff');x.restore();ov(0,-w*.3,20,w*.68,0,8);ov(0,-w*.3,20,w*.68,0,4,'#e2372f')},
 pan(w){rr(-5.5,w*.5,11,w*1.15,5,'#8a5230');ov(0,w*1.52,2.2,2.2,INK,0);rr(-7,w*.46,14,9,2,'#8d98a8');ov(0,-6,w*.8,w*.82,'#3d414d');ov(0,-6,w*.64,w*.66,'#23252e',2.5,'#5d6373');x.beginPath();x.arc(0,-6,w*.5,3.5,4.5);x.lineWidth=4;x.strokeStyle='#6d7486';x.stroke();sh('M-9 -2Q-12 -14 0 -13Q12 -15 11 -3Q10 6 0 4Q-8 6 -9 -2Z','#fff',0);ov(1,-5,5.5,5,'#ffc933',0)},
 bat(w){sh(`M-9 ${-w+6}Q0 ${-w-8} 9 ${-w+6}Q9 ${-w*.1} 4 ${w*.6}V${w+8}H-4V${w*.6}Q-9 ${-w*.1} -9 ${-w+6}Z`,'#e0a860');for(let i=0;i<4;i++)ln(-4,w*.62+i*7,4,w*.56+i*7,3,'#35304f');rr(-7,w+6,14,6,3,'#c98a4b');sh(`M3 ${-w+8}Q4 ${-w*.3} 1 ${w*.2}`,0,2,'#f7d49a')},
 brolly(w){ln(12,0,-40,0,5);ln(12,0,-40,0,2,'#c5d0d8');sh('M-40 0H-46Q-54 0 -54 -7',0,8);sh('M-40 0H-46Q-54 0 -54 -7',0,4,'#a8653a');const p=`M-10 ${-w}Q28 ${-w*.8} 28 0Q28 ${w*.8} -10 ${w}Q0 ${w*.8} -5 ${w*.6}Q3 ${w*.4} -3 ${w*.2}Q3 0 -3 ${-w*.2}Q3 ${-w*.4} -5 ${-w*.6}Q0 ${-w*.8} -10 ${-w}Z`;sh(p,'#3b7ddd');clip(p,()=>{sh(`M-5 ${-w*.6}Q26 ${-w*.35} 28 0L-3 ${-w*.2}ZM-5 ${w*.6}Q26 ${w*.35} 28 0L-3 ${w*.2}Z`,'#fff1d6',2.5)});sh(p,0,3);ln(28,0,35,0,4)},
 board(w){for(const s of[-1,1]){rr(-17,s*w*.6-6,34,12,3,'#c5d0d8',2.5);ov(-17,s*w*.6,5,8,'#ffc933',2.5);ov(17,s*w*.6,5,8,'#ffc933',2.5)}rr(-13,-w,26,w*2,13,'#e2372f');rr(-9,-w+4,18,w*2-8,9,'#35304f',0);sh(`M2 ${-w*.35}L-6 2H0L-3 ${w*.35}L7 -4H1Z`,'#ffe25a',0);for(const s of[-1,1])for(const a of[-4,4])for(const b of[-4,4])ov(a,s*w*.6+b,1.4,1.4,'#fff',0)},
 lid(w){ov(0,0,w*.86,w*.92,'#a9b4bd');ov(0,0,w*.7,w*.76,'#c3cdd4',2,'#7d8992');ov(0,0,w*.48,w*.53,'#a9b4bd',2,'#7d8992');rr(-15,-7,30,14,6,'#6c7882');rr(-8,-2,16,4,2,'#35304f',0);sh(`M${-w*.55} ${-w*.3}Q${-w*.45} ${-w*.62} ${-w*.1} ${-w*.68}`,0,4,'#fff');sh(`M${w*.3} ${w*.35}l8 5l-3 6`,0,2.5,'#7d8992')},
 door(w){sh(`M-22 ${-w}H6L32 ${-w*.45}V${w*.5}L6 ${w}H-22Q-28 0 -22 ${-w}Z`,'#e2372f');sh(`M9 ${-w*.78}L27 ${-w*.4}V${w*.42}L9 ${w*.78}Z`,'#bfe9f5',2.5);sh(`M13 ${-w*.4}L23 ${-w*.1}M13 ${-w*.15}L20 ${w*.05}`,0,3,'#fff');ln(-9,-w+3,-9,w-3,2,'#a8232a');rr(-3,w*.35,8,18,3,'#dfe6ea',2);sh(`M6 ${-w}Q18 ${-w-10} 20 ${-w+2}L10 ${-w+8}Z`,'#35304f',2.5)},
 stop(w){rr(-4,w*.55,8,w*.95,2,'#a9b4bd');const r=w*.86,k=r*.414,o=`M${-k} ${-r}H${k}L${r} ${-k}V${k}L${k} ${r}H${-k}L${-r} ${k}V${-k}Z`;at(0,-4,0,1,()=>{sh(o,'#fff');x.save();x.scale(.88,.88);sh(o,'#d92b2b',0);x.restore();word('STOP',0,1,r*.62,'#fff')})},
 riot(w){rr(-21,-w,42,w*2,10,'#9fdcf0cc',4);rr(-15,-w+6,30,w*2-12,6,0,2,'#ffffffaa');rr(-21,-9,42,20,0,'#23252e',0);word('GUARD',0,1,11.5,'#fff');sh(`M-12 ${-w+14}L-4 ${-w+34}M-5 ${-w+12}L1 ${-w+27}`,0,3.5,'#fff');rr(-8,w*.35,16,7,3,'#35304f',2)},
 heater(w){const p=`M-32 ${-w}Q0 ${-w+9} 32 ${-w}V${-w*.1}Q30 ${w*.55} 0 ${w}Q-30 ${w*.55} -32 ${-w*.1}Z`;sh(p,'#2b56a8');clip(p,()=>{x.fillStyle='#e9d9b0';x.fillRect(0,-w,40,w*.85);x.fillRect(-40,-w*.15,40,w*1.3);rr(-5,-w-5,10,w*2+10,0,'#ffc933',2);rr(-40,-w*.22,80,10,0,'#ffc933',2)});sh(p,0,7);sh(p,0,3.5,'#c5d0d8');ov(0,-w*.12,7,7,'#c5d0d8',2.5)},
 manhole(w){ov(3,3,w*.86,w*.9,'#23252e');ov(0,0,w*.86,w*.9,'#6b6f7c');ov(0,0,w*.72,w*.76,'#4b4f5c',2.5);x.save();x.beginPath();x.ellipse(0,0,w*.68,w*.72,0,0,TAU);x.clip();for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)if((i+j)%2)rr(i*8-3,j*8-3,6,6,1.5,'#858a99',0);x.restore();ov(0,0,10,10,'#6b6f7c',2.5);word('B',0,1,12,'#23252e');for(const s of[-1,1])ov(0,s*w*.62,3,3,'#1c1a28',0)},
 blade(w){ln(0,-w,0,w*.45,22,'#ff4fa355');ln(0,-w,0,w*.45,12,'#ff4fa3');ln(0,-w,0,w*.45,5,'#fff');rr(-7,w*.45,14,w*.62,4,'#8d98a8');rr(-9,w*.42,18,8,2,'#35304f');for(let i=0;i<3;i++)ln(-6,w*.68+i*7,6,w*.68+i*7,3);ov(0,w*.6,3,3,'#e2372f',1.5)},
 vault(w){rr(-31,-w,60,w*2,7,'#8d98a8',4);rr(-24,-w+7,46,w*2-14,4,'#a9b4bd',2.5,'#5b6474');for(const a of[-27,25])for(let b=-w+9;b<w;b+=(w*2-18)/4)ov(a,b,2,2,'#4b5563',0);for(const s of[-1,1])rr(27,s*w*.6-8,9,16,2,'#5b6474',2.5);ov(-1,0,17,17,'#c5d0d8');for(let i=0;i<3;i++){const a=i*Math.PI/3+.3;ln(-1-Math.cos(a)*24,-Math.sin(a)*24,-1+Math.cos(a)*24,Math.sin(a)*24,7);ln(-1-Math.cos(a)*24,-Math.sin(a)*24,-1+Math.cos(a)*24,Math.sin(a)*24,3,'#ffc933')}ov(-1,0,8,8,'#ffc933',2.5);rr(-11,w*.55,20,11,2,'#35304f',2);word('07',-1,w*.55+6,9,'#7ff5e6')},
 glove(w){for(let i=0;i<3;i++)sh(`M${22+i*8} ${-w+i*14}Q${46+i*7} 0 ${22+i*8} ${w-i*14}`,0,4-i*.7,['#8b6bff','#b9a4ff','#e3d9ff'][i]);rr(-38,-17,22,34,5,'#35304f');sh('M-34 -10V10M-27 -10V10',0,3,'#7ff5e6');for(const b of[-15,-5,5,15])rr(2,b*1.05-4.5,24-Math.abs(b)*.35,9,4.5,'#8b6bff',2.5);rr(-20,-20,29,40,10,'#5a3fd1');sh('M-12 -18Q-10 -32 6 -30Q8 -23 -1 -19Z','#8b6bff',2.5);ov(-6,0,8,8,'#7ff5e6',2.5);ov(-6,0,3,3,'#fff',0)},
 field(w){rr(-34,-13,26,26,5,'#35304f');rr(-10,-7,9,14,3,'#8d98a8',2.5);ov(-22,0,6,6,'#5ff0b0',2.5);const p=`M4 ${-w}Q40 0 4 ${w}Q18 0 4 ${-w}Z`;sh(p,'#5ff0b066',4,'#5ff0b0');clip(p,()=>{for(let b=-w;b<w;b+=16)for(const a of[8,22,36])at(a,b+(a===22?8:0),0,1,()=>sh('M-7 0L-3.5 -7H3.5L7 0L3.5 7H-3.5Z',0,1.6,'#e6fff4'))});sh(`M-6 -6L10 ${-w*.5}M-6 6L10 ${w*.5}`,0,2,'#5ff0b0aa')},
 crystal(w){sh(`M0 ${-w}L26 ${-w*.55}L32 ${w*.1}L0 ${w}L-30 ${w*.1}L-24 ${-w*.55}Z`,'#4fc9e8');sh(`M0 ${-w}L26 ${-w*.55}L8 ${-w*.3}ZM32 ${w*.1}L0 ${w}L8 ${w*.2}Z`,'#2f9fd0',0);sh(`M0 ${-w}L-24 ${-w*.55}L-10 ${-w*.3}ZM-10 ${-w*.3}L8 ${-w*.3}L8 ${w*.2}L-10 ${w*.25}Z`,'#c9f6ff',0);sh(`M-24 ${-w*.55}L-10 ${-w*.3}L8 ${-w*.3}L26 ${-w*.55}M-10 ${-w*.3}V${w*.25}L0 ${w}L8 ${w*.2}V${-w*.3}M-10 ${w*.25}L-30 ${w*.1}M8 ${w*.2}L32 ${w*.1}`,0,2,'#1d6f96');sh(`M0 ${-w}L26 ${-w*.55}L32 ${w*.1}L0 ${w}L-30 ${w*.1}L-24 ${-w*.55}Z`,0,3.5);star(-14,-w*.45,6,'#fff',0)},
 hammer(w){sh(`M26 ${-w+4}Q56 ${-w+10} 62 ${-w+30}Q48 ${-w+22} 50 ${-w+44}Q38 ${-w+34} 26 ${-w+44}Z`,'#ff9d2e');rr(-5,-w+36,10,w*1.75,3,'#8a5230');for(let i=0;i<4;i++)ln(-5,w*.35+i*8,5,w*.28+i*8,3,'#35304f');rr(-30,-w,60,44,7,'#4b3f8f',4);rr(-36,-w+3,13,38,4,'#8b78e0');rr(23,-w+3,13,38,4,'#8b78e0');star(0,-w+23,13,'#ffe25a',2.5);ov(0,w*1.1,6,5,'#ffc933',2.5)},
 dragon(w){const p=`M0 ${-w*.92}Q36 ${-w*.86} 38 ${-w*.1}Q34 ${w*.62} 0 ${w}Q-34 ${w*.62} -38 ${-w*.1}Q-36 ${-w*.86} 0 ${-w*.92}Z`;sh(`M-22 ${-w*.7}Q-46 ${-w*.8} -42 ${-w*1.14}Q-26 ${-w*1.04} -10 ${-w*.86}ZM22 ${-w*.7}Q46 ${-w*.8} 42 ${-w*1.14}Q26 ${-w*1.04} 10 ${-w*.86}Z`,'#fff1d6');sh(p,'#2f9e5b');clip(p,()=>{for(let b=-w;b<w;b+=13)for(let a=-39;a<40;a+=13)sh(`M${a+(b/13&1?6:0)} ${b.toFixed(0)}q6.5 9 13 0`,0,1.8,'#1f7a43')});sh(p,0,7);sh(p,0,3.5,'#ffc933');
  for(const s of[-1,1]){sh(`M${s*8} -16L${s*28} -28Q${s*30} -10 ${s*14} -8Z`,'#ffe25a',2.5);ov(s*19,-17,2,6,INK,0)}sh('M-20 12Q0 -6 20 12Q24 34 0 38Q-24 34 -20 12Z','#55c47c');ov(-7,15,2.5,3.5,INK,0);ov(7,15,2.5,3.5,INK,0);sh('M-16 26Q0 34 16 26',0,3);sh('M-12 28L-9 36L-6 30ZM12 28L9 36L6 30Z','#fff',2)}};

/* ---------- attacks ---------- */
const DA={
 tomato(){ov(0,0,14,13,'#ef4433');sh('M-8 -3Q-6 -8 -1 -8',0,3,'#ffa08c');sh('M0 -10L-7 -13L-2 -14L0 -19L3 -14L8 -13Z','#4f9e3a',2)},
 punch(){sh('M-14 -11Q8 -20 18 -8Q23 4 13 13Q-2 19 -14 12Z','#e2372f');sh('M-2 -13Q10 -14 11 -4Q4 1 -3 -3',0,2.5);rr(-21,-11,9,23,3,'#fff1d6')},
 arrow(){ln(-30,0,8,0,4,'#a8653a');sh('M6 -7L20 0L6 7Z','#c5d0d8',2.5);sh('M-30 0L-38 -7H-28L-22 0L-28 7H-38Z','#ffc933',2)},
 brick(){rr(-19,-12,38,24,3,'#c9603d');sh('M-17 0H17M-6 -10V0M7 0V10',0,2,'#f3b08d')},
 bomb(a){ov(0,0,16,16,'#3b3550');ov(-6,-6,4,3,'#8d86ad',0);rr(-5,-21,10,7,2,'#6b6485',2.5);sh('M0 -21Q4 -31 12 -28',0,2.5,'#d8a45c');if(a){ov(12,-28,4+Math.sin(clock*40)*2,5,'#ffe25a',0);if(a.fuse<1&&Math.sin(clock*30)>0)ov(0,0,16,16,'#ff4a3acc',0)}},
 wasp(){const f=Math.sin(clock*60)*4;ov(-3,-13,7,9+f,'#ffffffcc',2);ov(6,-13,6,8+f,'#ffffffcc',2);ov(0,0,16,11,'#ffc933');ln(-5,-9,-5,9,5);ln(4,-9,4,9,5);ov(11,-2,3.5,3.5,'#fff',1.5);sh('M-16 0L-24 1L-15 4Z',INK,1);sh('M6 -8L14 -5',0,2.5)},
 anvil(){sh('M-26 -20H22Q26 -8 8 -3V6L17 18H-17L-8 6V-3Q-22 -4 -26 -20Z','#5b6474');ln(-20,-15,16,-15,3,'#a3adbf')},
 saw(){x.save();x.rotate(clock*14);sh(starP(25,12,.74),'#ccd6dd');ov(0,0,7,7,'#e2372f',2.5);ln(-14,0,-9,0,2.5);ln(9,0,14,0,2.5);x.restore()},
 rocket(){x.beginPath();x.moveTo(-18,-5);x.lineTo(-32-Math.random()*8,0);x.lineTo(-18,5);x.fillStyle='#ff9d2e';x.fill();sh('M-16 -9H4Q17 -7 22 0Q17 7 4 9H-16Z','#f4f4f4');sh('M6 -9Q17 -7 22 0Q17 7 6 9Z','#e2372f',2);sh('M-8 -9L-18 -17V-9ZM-8 9L-18 17V9Z','#3b7ddd',2);ov(-1,0,3.5,3.5,'#7ed0e8',2)},
 magnet(){sh('M20 -22H-4Q-26 -20 -26 0Q-26 20 -4 22H20V9H-3Q-12 8 -12 0Q-12 -8 -3 -9H20Z','#e2372f');sh('M20 -22H9V-9H20ZM20 22H9V9H20Z','#dfe6ea',2.5);for(const s of[-1,1]){ov(-14,s*13,5.5,5.5,'#fff',2);ov(-12.5,s*12,2.3,2.3,INK,0)}},
 laser(){rr(-16,-13,26,26,6,'#5b6474');rr(8,-7,12,14,3,'#ff4fa3');ov(-4,0,5,5,'#ffe25a',2)},
 meteor(){sh('M-10 -26Q-60 -14 -72 4Q-46 2 -54 16Q-30 14 -10 26Z','#ff9d2e',2.5);sh('M-6 -18Q-40 -6 -46 4Q-28 4 -6 18Z','#ffe25a',0);ov(0,0,28,27,'#7d4a3a');ov(-8,-8,7,6,'#5e3228',2);ov(10,6,5,5,'#5e3228',2);ov(6,-14,3,3,'#5e3228',0)},
 piano(){sh('M-38 -30H20Q42 -26 38 6V14H-38Z','#4a2f4f');sh('M-32 -24H16',0,3,'#8d6a93');rr(-42,12,84,13,3,'#fff1d6');for(let i=-34;i<40;i+=11)ln(i,13,i,20,4);ln(-32,26,-32,38,6);ln(32,26,32,38,6)}};
/* ---------- bosses ---------- */
let lookAt={x:0,y:0};
function eyes(a,b,o){const dx=clamp((lookAt.x-(o?.x||0))/40,-4,4);for(const s of[-9,9]){ov(a+s,b,8,8,'#fff',2.5);ov(a+s+dx,b+3,3,3,INK,0)}ln(a-18,b-13,a-4,b-7,4);ln(a+18,b-13,a+4,b-7,4)}
const DB=[
 b=>{sh('M-26 -64H22V-6Q58 -2 64 26V34H-30Z','#a8562a');sh('M-32 32H66V46H-32Z','#4a2a22');sh('M-28 -66H24V-50H-28Z','#f7c98a');ln(4,-34,24,-30,4,'#ffe25a');ln(4,-20,26,-16,4,'#ffe25a');eyes(-8,-24,b)},
 b=>{ov(-26,34,18,18,'#8b4a2b');ov(26,34,18,18,'#8b4a2b');sh('M-46 -30Q0 -56 46 -30L38 28Q0 44 -38 28Z','#3e4657');ov(0,18,20,18,'#1c1a28');sh('M-44 -36Q0 -84 44 -36Q0 -50 -44 -36Z','#e2372f');ov(0,-54,8,8,'#ffc933',2.5);eyes(0,-20,b)},
 b=>{sh('M-24 -78L-10 -78L-4 60L-10 60Z','#e2a14e');sh('M24 -78L10 -78L4 60L10 60Z','#e2a14e');ln(-21,-50,-9,-50,5,'#d63a34');ln(9,-50,21,-50,5,'#d63a34');ov(0,-22,34,24,'#f3bd72');sh('M-18 -4Q-9 -12 0 -5Q9 -12 18 -4Q9 4 0 -2Q-9 4 -18 -4Z',INK,1);eyes(0,-26,b);sh('M-22 -44H22L16 -76H-16Z','#35304f');ln(-32,-44,32,-44,7)},
 b=>{ov(0,-14,34,32,'#9ff0dc');ov(0,-14,14,17,'#7bc74d',2.5);eyes(0,-18,b);sh('M-70 10Q0 -26 70 10Q0 48 -70 10Z','#8b6bff');[-42,-14,14,42].forEach((a,i)=>ov(a,14-Math.abs(a)*.08,5.5,5.5,(clock*4+i|0)%2?'#ffe25a':'#ff4fa3',2.5))}];
/* ---------- gadgets, helpers, gems ---------- */
const DG={
 soup(){sh('M-9 -14Q-14 -20 -9 -26M4 -14Q-1 -20 4 -26',0,3,'#fff');ov(0,-6,24,7,'#f58b3c');sh('M-24 -6Q-22 20 0 20Q22 20 24 -6Q0 5 -24 -6Z','#3b7ddd');ov(-6,-7,4,2.5,'#7bc74d',0)},
 kit(){sh('M-9 -12V-20H9V-12',0,5);rr(-24,-13,48,33,6,'#fff');rr(-4.5,-8,9,23,1,'#e2372f',0);rr(-11.5,-1,23,9,1,'#e2372f',0)},
 tape(){ov(0,-2,21,21,'#a9b4bd');ov(0,-2,14,14,'#dfe6ea',2,'#7d8992');ov(0,-2,9,9,'#8a5230');ov(0,-2,6,6,'#f6c98c',2);sh('M10 16L28 13L26 17L29 21L10 20Z','#a9b4bd',2.5)},
 bubble(){ov(0,0,23,23,'#8fe3ff88');sh('M-14 -8Q-10 -16 -2 -17',0,4,'#fff')},
 clock(){ov(-14,-19,7,6,'#ffc933');ov(14,-19,7,6,'#ffc933');ov(0,0,21,21,'#e2372f');ov(0,0,15,15,'#fff1d6',2.5);sh('M0 -9V0H7',0,3.5)},
 giant(){sh('M-6 -20H6V-9Q19 -2 19 10Q18 23 0 23Q-18 23 -19 10Q-19 -2 -6 -9Z','#d9f7ff');sh('M-18 8Q-8 3 0 8Q9 13 18 8Q18 22 0 22Q-18 22 -18 8Z','#7bc74d',2);rr(-8,-26,16,7,3,'#a8653a',2.5);sh('M0 19V6M-6 12L0 5L6 12',0,3.5,'#fff')},
 gold(){ov(0,0,22,22,'#ffc933');ov(0,0,16,16,'#ffdf6b',2,'#c98a1a');word('x3',0,1,16,INK);star(17,-17,6,'#fff',1.5)},
 decoy(){rr(-19,-24,38,44,10,'#cf9a58');at(0,-2,0,.62,()=>doll(rest({only:1,hy:0})));sh('M-12 24L0 17L12 24',0,4)},
 hole(){x.save();x.rotate(-clock*3);for(let i=0;i<3;i++){x.beginPath();x.arc(0,0,22-i*5,i*2,i*2+4.4);x.lineWidth=5;x.strokeStyle=['#5a3fd1','#8b6bff','#c9b8ff'][i];x.stroke()}x.restore();ov(0,0,9,9,'#17102b',2.5)},
 angel(){heart(0,4,1.7,'#ff5d7a',3);ov(0,-20,13,4.5,0,5.5);ov(0,-20,13,4.5,0,2.5,'#ffe25a');for(const s of[-1,1])sh(`M${s*13} -2Q${s*27} -14 ${s*28} -1Q${s*24} 6 ${s*13} 7Z`,'#fff',2.2)},
 horn(){rr(-20,-2,20,26,5,'#e2372f');sh('M-12 -4V-12H0L22 -23V9L0 -4Z','#ffc933')}};
const N={goose:{x:60,cd:0,dir:1,bite:0},drone:{a:0,cd:0,x:0,y:0},turret:{cd:0,a:1.5,f:0},coil:{cd:0,f:0}};
const DH={
 goose(){const o=N.goose.bite>0?9:0;sh('M-2 22V32M8 22V32',0,4,'#f58b3c');sh('M-26 4Q-20 26 4 24Q22 22 20 4L22 -24Q22 -34 12 -33Q4 -32 6 -22L6 0Q-10 -4 -26 4Z','#fff');sh('M-14 8Q-2 18 10 8',0,3,'#c9d3da');sh(o?'M20 -31L45 -34L21 -25Z':'M20 -31L36 -29L21 -25Z','#f58b3c',2.5);sh(o?'M20 -26L43 -19L20 -22Z':'M20 -26L34 -23L20 -22Z','#f58b3c',2.5);ov(15,-28,2.5,2.5,INK,0);sh('M4 -14H23V-7H4Z','#3b7ddd',2.5)},
 drone(){ln(-16,-10,16,-10,4);const f=Math.cos(clock*50)*13;ov(-16,-14,Math.abs(f)+3,3,'#fff',2);ov(16,-14,Math.abs(f)+3,3,'#fff',2);ov(0,0,14,12,'#ffc933');ov(0,1,6,6,'#7ed0e8',2.5)},
 turret(){rr(-20,-26,40,12,4,'#5b6474');x.save();x.rotate(N.turret.a);rr(4,-6,28,12,4,'#8d98a8');x.restore();ov(0,0,15,15,'#e2372f');ov(0,0,5,5,'#ffe25a',2.5)},
 coil(){rr(-16,18,32,12,4,'#5b6474');for(let i=0;i<4;i++)rr(-9+i,10-i*9,18-i*2,8,4,'#f58b3c',2.5);ov(0,-26,12,11,N.coil.f>0?'#fff':'#9ff0ff')}};
const gem=()=>{sh('M-9 -7H9L14 -1L0 13L-14 -1Z','#4fd3f0',2.5);sh('M-9 -7L-4 -1L0 13L4 -1L9 -7M-14 -1H14',0,1.6,'#1d6f96');sh('M-7 -5H1L-3 -2Z','#fff',0)};

/* ---------- cosmetics ---------- */
const DT={ /* hats: origin is the top of the head */
 party(){sh('M-17 2L2 -38L17 1Z','#3b7ddd');sh('M-11 -11L12 -13M-5 -23L8 -24',0,4,'#ffc933');ov(2,-39,6,6,'#ff4fa3',2.5)},
 beanie(){sh('M-25 4Q-26 -26 0 -27Q26 -26 25 4Z','#e2372f');for(let i=-14;i<20;i+=9)ln(i,-20+Math.abs(i)*.3,i,-4,2.5,'#a8232a');rr(-27,-3,54,11,5,'#fff1d6');ov(0,-30,8,8,'#fff1d6')},
 cap(){sh('M-23 4Q-24 -22 0 -23Q23 -22 23 4Z','#2b56a8');sh('M14 0Q40 -2 46 8Q26 8 10 6Z','#1f3f80');star(-1,-8,8,'#ffc933',2);ov(0,-23,3,2.5,'#1f3f80',2)},
 cone(){sh('M-14 0L-4 -42H4L14 0Z','#ff7a1f');sh('M-11 -12H11L8.5 -22H-8.5Z','#fff',0);sh('M-14 0L-4 -42H4L14 0Z',0,3);rr(-25,-3,50,9,3,'#ff7a1f')},
 propel(){sh('M-23 4Q-24 -20 0 -21Q24 -20 23 4Z','#ffc933');sh('M-9 3Q-10 -14 0 -21Q10 -14 9 3Z','#e2372f',2.5);ln(0,-21,0,-30,4);const f=Math.abs(Math.cos(clock*12))*18+5;ov(-f/2,-31,f/2,4,'#3b7ddd',2.5);ov(f/2,-31,f/2,4,'#4fb04a',2.5)},
 chef(){sh('M-19 2V-14Q-34 -20 -24 -33Q-15 -42 -6 -36Q2 -46 12 -36Q26 -40 27 -27Q28 -17 20 -14V2Z','#fff');ln(-18,-6,19,-6,2.5,'#c9d3da')},
 flower(){sh('M-26 4Q0 -10 26 4',0,6,'#4f9e3a');[[-24,2,'#ff8fb8'],[-12,-4,'#fff'],[0,-6,'#ffc933'],[12,-4,'#ff8fb8'],[24,2,'#fff']].forEach(([a,b,c])=>{for(let i=0;i<5;i++)ov(a+Math.cos(i*1.257)*5,b+Math.sin(i*1.257)*5,4,4,c,1.8);ov(a,b,3,3,c==='#ffc933'?'#a8562a':'#ffb01f',0)})},
 hard(){sh('M-25 2Q-25 -26 0 -27Q25 -26 25 2Z','#ffc933');sh('M-5 -27Q-7 -12 -6 2H6Q7 -12 5 -27Z','#ffdf6b',2.5);rr(-31,-1,62,8,4,'#ffc933')},
 bucket(){sh('M-26 4L-19 -32H19L26 4Z','#8d98a8');sh('M-22 -16H22',0,3,'#c5d0d8');rr(-29,0,58,8,3,'#a9b4bd');sh('M-19 -30Q0 -52 19 -30',0,3)},
 cowboy(){sh('M-19 -4Q-18 -32 -7 -29Q0 -24 7 -29Q18 -32 19 -4Z','#a8653a');sh('M-44 -11Q-20 6 0 4Q20 6 44 -11Q34 10 0 10Q-34 10 -44 -11Z','#a8653a');ln(-18,-6,18,-6,5,'#e2372f')},
 top(){sh('M-19 0L-22 -42H22L19 0Z','#35304f');sh('M-20 -10H20L20.5 -18H-20.5Z','#e2372f',2);rr(-33,-3,66,9,4,'#35304f')},
 pirate(){sh('M-40 4Q-36 -14 -16 -20Q0 -46 16 -20Q36 -14 40 4Q0 -10 -40 4Z','#23252e');sh('M-36 0Q0 -14 36 0',0,2.5,'#ffc933');ov(0,-19,6,5.5,'#fff',1.5);rr(-3,-15,6,4,1,'#fff',1.5);ov(-2.3,-19,1.5,1.7,INK,0);ov(2.3,-19,1.5,1.7,INK,0);sh('M-9 -9L9 -15M9 -9L-9 -15',0,2.5,'#fff')},
 wizard(){sh('M-22 0Q-10 -30 -4 -50Q12 -56 22 -44Q8 -42 11 -28Q16 -12 22 0Z','#5a3fd1');ov(0,1,36,7,'#5a3fd1');star(-4,-14,6,'#ffe25a',1.5);star(6,-30,4,'#ffe25a',1.2);sh('M-20 -3Q0 4 20 -3',0,4,'#ffc933')},
 viking(){sh('M-20 -8Q-40 -12 -38 -34Q-28 -20 -15 -20ZM20 -8Q40 -12 38 -34Q28 -20 15 -20Z','#fff1d6');sh('M-25 2Q-25 -26 0 -27Q25 -26 25 2Z','#a9b4bd');rr(-27,-4,54,9,4,'#ffc933')},
 duck(){sh('M-20 -4Q-28 -14 -16 -14Q-4 -8 4 -14Q-2 -34 12 -35Q26 -34 22 -18Q26 -4 14 2Q-10 6 -20 -4Z','#ffd43b');sh('M22 -27L35 -24L22 -20Z','#f58b3c',2.5);ov(15,-27,2.5,2.5,INK,0);sh('M-10 -6Q-2 0 8 -6',0,2.5,'#d9a514')},
 crown(){sh('M-23 3L-26 -24L-11 -11L0 -31L11 -11L26 -24L23 3Z','#ffc933');ov(0,-6,4,4,'#e2372f',2);ov(-13,-4,3,3,'#3b7ddd',2);ov(13,-4,3,3,'#3b7ddd',2)},
 halo(){const b=-18+Math.sin(clock*3)*2;ov(0,b,25,8,0,9);ov(0,b,25,8,0,5,'#ffe25a')},
 astro(){ov(0,24,44,42,'#bfe9f533',7);ov(0,24,44,42,0,3.5,'#fff');sh('M-30 4Q-24 -8 -12 -12',0,5,'#fff');rr(-50,16,11,20,4,'#e2372f');rr(39,16,11,20,4,'#e2372f');ln(20,-13,28,-28,3);ov(28,-29,4,4,'#ff4fa3',2)}};
const lens=(r,f,lw=3)=>{for(const s of[-11,11])ov(s,0,r,r,f,lw);ln(-3,-1,3,-1,3)};
const DE={ /* glasses: origin is between the eyes */
 round(){lens(10.5,'#ffffff44');},nerd(){for(const s of[-11.5,11.5])rr(s-10,-9,20,17,4,'#ffffff44',4);rr(-3,-4,6,7,1,'#fff',1.5)},
 shades(){sh('M-23 -8H-1Q0 9 -11 9Q-22 9 -23 -8ZM23 -8H1Q0 9 11 9Q22 9 23 -8Z','#23252e');sh('M-19 -4L-13 4M5 -4L11 4',0,2.5,'#8d98a8');ln(-28,-7,28,-7,3.5)},
 three(){rr(-25,-10,50,19,3,'#fff');rr(-21,-6,18,11,2,'#e2372fcc',2);rr(3,-6,18,11,2,'#2f8fe0cc',2)},
 heart(){heart(-12,0,1.2,'#ff4f8fdd');heart(12,0,1.2,'#ff4f8fdd')},
 patch(){ln(-28,-18,28,-4,3.5);sh('M1 -10H22Q23 8 11 9Q0 8 1 -10Z','#23252e')},
 starry(){star(-12,0,14,'#ffc933dd',2.5);star(12,0,14,'#ffc933dd',2.5);ln(-3,-1,3,-1,3)},
 monocle(){ov(11,0,11,11,'#ffffff44',5);ov(11,0,11,11,0,2.5,'#ffc933');sh('M20 7Q30 20 22 34',0,2,'#ffc933')},
 goggles(){ln(-29,-2,29,-2,9);ln(-29,-2,29,-2,5,'#a8653a');for(const s of[-12,12]){ov(s,0,12.5,12.5,'#c98a4b');ov(s,0,8.5,8.5,'#8fe3ffbb',2.5);ln(s-4,-3,s-1,-5,2,'#fff')}},
 snorkel(){sh('M27 16V-34',0,9);sh('M27 16V-34',0,5,'#ff7a1f');sh('M27 14Q24 24 8 18',0,4);rr(-25,-12,50,23,9,'#8fe3ff88',5);rr(-25,-12,50,23,9,0,2.5,'#ffc933')},
 visor(){ln(-28,0,28,0,17);ln(-27,0,27,0,11,'#5a0f1a');ln(-22+Math.sin(clock*5)*8,0,-6+Math.sin(clock*5)*8+16,0,5,'#ff3b4f')}};
/* shirts: b body, s sleeve, l long sleeves, f extra drawing inside the torso */
const HS=(c,g=8,w=4)=>()=>{for(let b=-22;b<30;b+=g)ln(-26,b,26,b,w,c)};
const SHIRT={
 stripe:{b:'#fff',s:'#fff',f:HS('#2b56a8')},polka:{b:'#ff8fb8',s:'#ff8fb8',f(){for(let i=-2;i<3;i++)for(let j=-2;j<4;j++)ov(i*11+(j&1)*5,j*9,2.8,2.8,'#fff',0)}},
 jersey:{b:'#d92b2b',s:'#fff',f(){word('07',0,4,19,'#fff')}},tie:{b:'#ffe25a',s:'#4fc9e8',f(){[['#ff4fa3',26],['#ff9d2e',20],['#5ff0b0',14],['#4fc9e8',9],['#8b6bff',4]].forEach(([c,r])=>ov(2,4,r,r,c,0))}},
 overall:{b:'#fff1d6',s:'#fff1d6',f(){x.fillStyle='#3a62ad';x.fillRect(-26,6,52,30);rr(-11,-6,22,20,2,'#3a62ad',2.5);ln(-9,-5,-13,-22,5,'#3a62ad');ln(9,-5,13,-22,5,'#3a62ad');ov(-9,-4,2,2,'#ffc933',1);ov(9,-4,2,2,'#ffc933',1);rr(-6,1,12,7,1,0,1.5,'#ffc933')}},
 rain:{b:'#ffd43b',s:'#ffd43b',l:1,f(){ln(0,-22,0,28,2.5);for(const b of[-9,2,13])ov(5,b,2.3,2.3,INK,0)}},
 aloha:{b:'#1fa39a',s:'#1fa39a',f(){[[-11,-9],[10,-2],[-8,11],[11,16],[1,-16]].forEach(([a,b],k)=>{for(let i=0;i<5;i++)ov(a+Math.cos(i*1.257)*4,b+Math.sin(i*1.257)*4,3,3,k%2?'#ffe25a':'#ff7a5f',0)});ln(0,-22,0,28,2)}},
 flannel:{b:'#c43131',s:'#c43131',l:1,f(){for(let i=-20;i<26;i+=10){ln(i,-24,i,30,3.5,'#23252e88');ln(-26,i,26,i,3.5,'#23252e88')}ln(0,-24,0,30,1.5,'#ffe25a')}},
 lab:{b:'#fff',s:'#fff',l:1,f(){sh('M-9 -24L0 -4L9 -24Z','#4fc9e8',2.5);ln(0,-4,0,30,2.5);rr(6,2,9,8,1,0,1.8);ln(9,-2,9,4,2.5,'#e2372f')}},
 bones:{b:'#23252e',s:'#23252e',l:1,f(){ln(0,-16,0,18,4,'#fff');for(const b of[-12,-5,2])sh(`M-13 ${b+3}Q0 ${b-4} 13 ${b+3}`,0,3.2,'#fff');ov(-5,17,5,4,'#fff',0);ov(5,17,5,4,'#fff',0)}},
 leather:{b:'#2d2430',s:'#2d2430',l:1,f(){sh('M-8 -24L-1 -6V28H1L8 -24Z','#fff',1.5);sh('M-8 -22L-14 -10L-3 -2M8 -22L14 -10L3 -2',0,2.5,'#6d5f74');sh('M5 6L16 3',0,2.5,'#c5d0d8')}},
 tux:{b:'#23252e',s:'#23252e',l:1,f(){sh('M-11 -24L0 14L11 -24Z','#fff',2);ov(0,-1,1.7,1.7,INK,0);ov(0,6,1.7,1.7,INK,0);sh('M0 -13L-9 -18V-8ZM0 -13L9 -18V-8Z','#e2372f',2)}},
 prison:{b:'#fff',s:'#fff',l:1,f:HS('#23252e',10,5)},
 goldj:{b:'#ffc933',s:'#ffc933',l:1,f(){sh('M-8 -24L0 0L8 -24Z','#23252e',2);ln(0,0,0,30,2.5);[[-12,0],[12,6],[-9,15],[10,-9]].forEach(([a,b])=>star(a,b,4,'#fff7c9',0))}},
 galaxy:{b:'#2b2360',s:'#2b2360',l:1,f(){ov(-8,2,13,8,'#8b3fae88',0);ov(9,11,12,9,'#3b7ddd88',0);[[-10,-8],[7,-11],[12,3],[-4,9],[3,18],[-14,14]].forEach(([a,b],i)=>star(a,b,i%2?2.5:4,'#fff',0));sh('M-5 -20V-9M5 -20V-10',0,2,'#fff')}}};
/* gloves: wrist at the origin, fingers towards +x */
const mitt=(c,k)=>{ov(5,0,10,9,c);ov(1,-8,4.5,5,c,2.5);if(k)rr(-7,-7,7,14,3,k,2.5)};
const fing=(c,k)=>{for(const b of[-5,0,5])ov(12,b,5,3.3,c,2.3);ov(4,0,8.5,8.5,c);ov(0,-8,3.5,5,c,2.3);if(k)rr(-8,-7,7,14,3,k,2.5)};
const DV={mitten(){mitt('#e2372f','#fff')},rubber(){fing('#ffd43b','#ffe98f')},work(){fing('#c98a4b','#2b56a8')},oven(){at(0,0,0,1.25,()=>{mitt('#4fb04a','#fff');heart(6,0,.4,'#fff',0)})},boxing(){at(0,0,0,1.3,()=>mitt('#e2372f','#fff'))},
 bone(){ov(4,0,8.5,8.5,'#23252e');for(const b of[-5,0,5])ln(5,b*.6,15,b,2.6,'#fff');ov(3,0,3,3,'#fff',0)},
 foam(){rr(-4,-13,20,26,7,'#3b7ddd');rr(8,-11,28,10,5,'#3b7ddd');rr(9,-9,8,6,0,'#3b7ddd',0);word('1',5,2,14,'#fff',0)},
 claw(){ov(2,0,9,8,'#e2372f');sh('M4 -6Q14 -22 28 -9Q20 -9 14 -1ZM4 6Q14 20 26 7Q19 8 14 0Z','#e2372f')},
 spike(){fing('#23252e');rr(-10,-8,9,16,2,'#23252e');for(const b of[-8,0,8])sh(`M-9 ${b*.8-2}L-5.5 ${b*1.7}L-2 ${b*.8-2}Z`,'#c5d0d8',1.5)},
 goldg(){fing('#ffc933','#fff3b0');star(4,0,4,'#fff',0)}};
/* shoes: ankle at the origin, toe towards +x */
const DW={
 sneak(){sh('M-9 -7H4Q8 0 17 1Q20 8 16 9H-10Z','#e2372f');rr(-11,6,30,5,2,'#fff',2.5);ln(4,-3,8,0,2,'#fff')},
 sandal(){rr(-7,-12,13,14,4,'#fff',2.5);sh('M-9 -2H5Q15 0 16 6H-9Z','#fff',2.5);rr(-11,5,29,5,2,'#8a5230',2.5);ln(-3,-2,-3,5,4,'#8a5230');ln(7,0,7,5,4,'#8a5230')},
 wader(){sh('M-9 -20H7V-2Q18 -1 18 9H-9Z','#ffc933');rr(-10,-22,18,6,2,'#ffe08a',2.5);ln(-9,9,18,9,4)},
 bunny(){sh('M-10 -5H6Q20 -4 20 6Q20 10 14 10H-10Z','#fff');sh('M8 -6Q2 -22 9 -21Q14 -18 13 -6ZM14 -5Q16 -20 21 -17Q23 -12 18 -3Z','#fff',2.5);ov(15,1,1.6,1.6,INK,0);ov(20,4,2,1.6,'#ff8fb8',0)},
 clog(){sh('M-10 -5H2Q6 -7 12 -2Q18 0 23 -7Q24 9 12 10H-10Z','#e0a860');ov(-4,-5,7,3,'#8a5230',2.5);star(8,3,3.5,'#e2372f',0)},
 west(){sh('M-9 -21Q-2 -16 7 -21V-3Q20 -1 22 7H-1L-4 10H-9Z','#8a5230');sh('M-5 -13Q0 -6 4 -13M4 0Q10 0 14 3',0,2,'#ffc933')},
 flip(){sh('M-9 -5H5L36 4Q38 10 34 10H-9Z','#1fa39a');sh('M10 2L31 7M9 6L26 9',0,2,'#0f6b6b')},
 skate(){sh('M-9 -17H5V-4Q17 -3 17 5H-9Z','#fff');ln(3,-12,-3,-12,2.5,'#ff4fa3');ln(4,-7,-2,-7,2.5,'#ff4fa3');rr(-10,3,28,4,1,'#ff4fa3',2);ov(-5,10,4.5,4.5,'#ffc933',2.5);ov(12,10,4.5,4.5,'#ffc933',2.5)},
 moon(){rr(-12,-17,20,14,5,'#c5d0d8');sh('M-12 -6H8Q22 -5 22 10H-12Z','#eef3f6');ln(-12,9,22,9,5,'#7d8992');ln(-11,-10,7,-10,2.5,'#ff7a1f')},
 spring(){sh('M-9 -13H4Q8 -7 17 -6V0H-10Z','#8b6bff');sh('M-6 1L10 3L-6 6L10 8L-6 11L10 12',0,3.5);sh('M-6 1L10 3L-6 6L10 8L-6 11L10 12',0,1.5,'#c5d0d8')},
 jets(){const f=6+Math.random()*6;x.beginPath();x.moveTo(-8,9);x.lineTo(-3,9+f);x.lineTo(2,9);x.fillStyle='#ff9d2e';x.fill();sh('M-10 -18H6V-4Q20 -3 20 8H-10Z','#8d98a8');sh('M-10 -12H6',0,4,'#e2372f');sh('M-10 -8L-18 4H-10Z','#e2372f',2.5);ov(11,3,2,2,'#7ff5e6',0)}};
/* back: chest at the origin, drawn behind Buddy */
const DK={
 cape(){const s=Math.sin(clock*7)*5;x.beginPath();x.moveTo(-13,-19);x.quadraticCurveTo(-34,14,-38+s,44);x.quadraticCurveTo(-16,36+s,0,46);x.quadraticCurveTo(18,36-s,38+s,44);x.quadraticCurveTo(34,14,13,-19);x.closePath();x.fillStyle='#d92b2b';x.fill();x.lineWidth=3;x.strokeStyle=INK;x.stroke()},
 pack(){rr(-30,-18,60,44,12,'#ff7a1f');rr(-34,-2,68,22,7,'#e0610a',2.5);ln(-24,5,24,5,2.5,'#ffc933');sh('M-9 -18Q0 -32 9 -18',0,3.5)},
 shell(){ov(0,4,35,32,'#4f9e3a',3.5);ov(0,4,28,25,'#7bc74d',2.5);sh('M-8 -8H8L15 4L8 16H-8L-15 4ZM-8 -8L-13 -18M8 -8L13 -18M15 4H28M-15 4H-28M8 16L13 26M-8 16L-13 26',0,2.5,'#3d7d2c');sh('M-20 -14L-34 -20M20 -14L34 -20',0,3)},
 butter(){const f=.8+Math.sin(clock*9)*.2;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -4Q30 -52 56 -34Q62 -8 8 4Z','#ff8fb8');sh('M6 4Q44 4 42 28Q28 42 6 10Z','#ffc933');ov(40,-24,6,6,'#fff',2);ov(28,18,4,4,'#fff',2);x.restore()}},
 batw(){const f=.85+Math.sin(clock*8)*.15;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -6Q22 -44 60 -38Q50 -24 56 -6Q42 -12 38 4Q26 -4 8 10Z','#3b3550');sh('M10 -4L56 -34M12 0L36 0',0,2,'#6b6485');x.restore()}},
 key(){x.save();x.translate(-30,2);x.scale(1,.65+.35*Math.cos(clock*4));ln(0,0,24,0,7);ln(0,0,24,0,3,'#ffc933');ov(-9,-9,9,9,'#ffc933');ov(-9,9,9,9,'#ffc933');ov(-9,-9,3.5,3.5,INK,0);ov(-9,9,3.5,3.5,INK,0);x.restore()},
 angel(){const f=.9+Math.sin(clock*6)*.1;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -6Q20 -46 52 -44Q62 -36 54 -26Q56 -16 46 -12Q44 -2 34 0Q24 12 8 10Z','#fff');sh('M22 -18Q38 -28 52 -27M20 -8Q34 -16 46 -13',0,2.5,'#b9c9d6');x.restore()}},
 jetp(){for(const s of[-1,1]){const f=16+Math.random()*12;x.beginPath();x.moveTo(s*28-7,24);x.lineTo(s*28,24+f);x.lineTo(s*28+7,24);x.fillStyle='#ff9d2e';x.fill();rr(s*28-10,-22,20,42,9,'#c5d0d8');sh(`M${s*28-10} -12Q${s*28} -38 ${s*28+10} -12Z`,'#e2372f',2.5);rr(s*28-6,19,12,7,2,'#5b6474',2.5)}}};
/* fabric: base, shade, patch */
const FAB={sky:['#83c1ee','#5c9dd1','#ff8a70'],mint:['#8fe0bd','#62bb95','#ffb648'],rose:['#f5a3bd','#d97a9b','#8b6bff'],coal:['#6b6f7c','#4d505c','#e2372f'],zebra:['#fbfbfb','#d5d9e0','#ff4fa3'],leo:['#f0bd6a','#cf9845','#e2372f'],denim:['#5b82c4','#40629d','#ffc933'],melon:['#ff6f7d','#dc4c60','#4fb04a'],cosmic:['#4a3a9c','#33267a','#ff4fa3'],golden:['#ffd24a','#dba220','#fff']};
const SPOT=[[-19,-12],[-7,-20],[8,-14],[20,-7],[-22,6],[17,12],[-9,16],[5,20],[-13,-2],[12,2]];
const PAT={zebra(){SPOT.forEach(([a,b],i)=>sh(`M${a-9} ${b}q7 -5 13 1q-7 1 -13 -1Z`,'#23252e',0))},leo(){SPOT.forEach(([a,b])=>{ov(a,b,4.2,3.5,'#a8562a',1.8,'#5e3228')})},melon(){SPOT.forEach(([a,b])=>ov(a,b,1.7,2.8,'#23252e',0))},cosmic(){SPOT.forEach(([a,b],i)=>star(a,b,i%3?2.2:4.5,'#fff',0))},golden(){SPOT.forEach(([a,b],i)=>i%2&&star(a,b,3.5,'#fff7c9',0))},denim(){for(let i=-30;i<34;i+=7)ln(i,-30,i-7,32,1.2,'#a9c3ee66')}};

/* ---------- Buddy, the patchwork ragdoll ---------- */
const HEAD='M-30 0Q-31 -26 0 -27Q31 -26 30 0Q28 24 0 25Q-28 24 -30 0Z',TORSO='M-14 -19Q0 -23 14 -19Q22 -6 20 12Q19 25 0 26Q-19 25 -20 12Q-22 -6 -14 -19Z';
const stitch=(a,b,c,d,col=INK,n=4)=>{const l=hyp(c-a,d-b)||1,nx=-(d-b)/l*3,ny=(c-a)/l*3;ln(a,b,c,d,1.6,col);for(let i=0;i<n;i++){const k=(i+.5)/n,p=a+(c-a)*k,q=b+(d-b)*k;ln(p-nx,q-ny,p+nx,q+ny,1.6,col)}};
const fluff=(a,b,s=1)=>{for(const[p,q,r]of[[-5,1,4.5],[4,2,4.5],[0,-3,5],[0,4,3.5]])ov(a+p*s,b+q*s,r*s,r*s,'#fff',1.8,'#b9a7a0');for(const[p,q,r]of[[-4,1,3.5],[3,1,3.5],[0,-2,4]])ov(a+p*s,b+q*s,r*s,r*s,'#fff',0)};
const MARK={ /* damage that stays on him until he is healed */
 splat(){sh('M-9 0Q-13 -9 -3 -8Q2 -14 6 -7Q15 -7 10 1Q14 9 5 8Q3 15 -2 9Q-12 11 -9 0Z','#e23b2ccc',0);ov(-1,-1,1.5,1.5,'#ffe08a',0);ov(4,3,1.3,1.3,'#ffe08a',0);sh('M2 8V16',0,3.5,'#e23b2ccc')},
 bruise(){ov(0,0,10,8,'#6f3f9c77',0);ov(1,1,6,5,'#5a2f8a77',0);ov(-3,-2,2,2,'#c79be0aa',0)},
 bump(){sh('M-9 4Q-8 -12 0 -13Q8 -12 9 4Z','#ff7f78',2.5);sh('M-4 -7Q-2 -10 1 -9',0,2,'#ffd0cc');sh('M-14 -9L-18 -13M0 -18V-23M14 -9L18 -13',0,2,'#fff')},
 tear(){sh('M-11 -1Q-4 -7 3 -4Q9 -6 12 1Q5 6 -1 5Q-7 7 -11 -1Z','#5e2a35',2.2);fluff(1,0,.85);ln(-13,-4,-9,0,1.8);ln(12,-3,9,1,1.8)},
 gash(){sh('M-17 -7L-8 -4L-3 -6L4 1L10 1L17 8L6 9L-2 6L-8 5Z','#5e2a35',2.2);fluff(-5,0,.9);fluff(6,4,.8)},
 soot(){ov(0,0,13,10,'#23191f66',0);ov(-3,1,8,7,'#23191f77',0);ov(6,-5,4,3,'#23191f66',0);sh('M-10 -7L-14 -11M9 -8L13 -12M11 5L16 7',0,2,'#23191f77')},
 scorch(){ov(0,0,10,7,'#23191faa',0);ov(0,0,6,4,'#ff7a1f',0);ov(0,0,3,2,'#ffe25a',0);const s=Math.sin(clock*4)*3;x.beginPath();x.moveTo(0,-7);x.quadraticCurveTo(5+s,-14,-s,-22);x.lineWidth=3;x.strokeStyle='#ffffff77';x.stroke()},
 arrow(){ln(0,0,27,0,5.5);ln(0,0,27,0,2.6,'#a8653a');sh('M20 0L26 -6H34L29 0L34 6H26Z','#ffc933',2);ov(0,0,3.5,3.5,'#5e2a35',0)},
 key(){rr(-3,-20,7,24,1.5,'#fff1d6',2.2);ov(0,3,4,3,'#5e2a35',0)}};
const rest=(o={})=>({x:0,y:0,a:0,hx:0,hy:-41,ha:0,ear:[.35,-.35],el:[[-27,2],[27,2]],hn:[[-34,17],[34,17]],kn:[[-11,34],[11,34]],ft:[[-12,48],[12,48]],hp:100,marks:[],wear:{},dir:1,joy:1,...o});
function doll(o){const F=FAB[o.wear.fab]||FAB.sky,ptn=PAT[o.wear.fab],S1=SHIRT[o.wear.shirt],ar=o.ar,ca=Math.cos(o.a),sa=Math.sin(o.a),J=(a,b)=>[o.x+a*ca-b*sa,o.y+a*sa+b*ca],hp=o.hp,hs=[J(-14,-12),J(14,-12)],hi=[J(-9,19),J(9,19)];
 x.lineCap=x.lineJoin='round';
 const limb=(p,q,r,w,c)=>{x.beginPath();x.moveTo(...p);x.lineTo(...q);if(r)x.lineTo(...r);x.lineWidth=w+6;x.strokeStyle=INK;x.stroke();x.lineWidth=w;x.strokeStyle=c;x.stroke()};
 if(!o.only){if(o.wear.back)at(o.x,o.y,o.a,1.3,DK[o.wear.back]);
 /* legs */
 const pants=o.wear.shirt==='overall'?'#3a62ad':ar==='mech'?'#4b3f8f':ar==='knight'?'#a9b4bd':0;
 [0,1].forEach(i=>{limb(hi[i],o.kn[i],o.ft[i],9,pants||(i?F[2]:F[0]));const k=o.kn[i];if(!pants){ln(k[0]-5,k[1],k[0]+5,k[1],1.6);if(hp<45&&i)fluff(k[0],k[1],.75)}
  const f=o.ft[i],sg=Math.abs(o.a)>.9?0:0;at(f[0],f[1]-4,sg,1,()=>{x.scale(o.dir,1);o.wear.shoe?DW[o.wear.shoe]():(sh('M-9 -5Q-2 -9 5 -5Q15 -3 15 4Q15 9 9 9H-6Q-11 8 -9 -5Z',i?F[0]:F[2]),ln(9,2,9,8,1.6))})});
 /* torso */
 at(o.x,o.y,o.a,1,()=>{sh(TORSO,F[0],0);clip(TORSO,()=>{sh('M-30 32V8Q0 26 30 -2V32Z',F[1],0);if(ptn)ptn();
   if(S1){x.fillStyle=S1.b;x.fillRect(-30,-30,60,64);S1.f()}else{rr(-9,3,19,15,3,F[2],2);for(const[a,b]of[[-6,6],[7,6],[-6,15],[7,15]])ln(a-2,b,a+2,b,1.5);for(let b=-17;b<0;b+=5)ln(-2.5,b,2.5,b,1.5);ln(0,-19,0,1,1.5)}
   armorArt(ar);if(o.wear.jacket)jacket(o.wear.jacket)});sh(TORSO,0,3.2);
  if(hp<60){at(-13,14,.4,1,MARK.tear)}if(hp<30){at(9,-6,-.5,1.15,MARK.gash)}
  for(const m of o.marks)if(m.p==='t')at(m.x,m.y,m.r,.95,MARK[m.k])});
 /* arms */
 [0,1].forEach(i=>{const e=o.el[i],h=o.hn[i];limb(hs[i],e,h,8.5,i?F[0]:F[2]);const JK=o.wear.jacket&&JACK[o.wear.jacket],Sv=JK?.s?{s:JK.s,l:1}:S1?.s?S1:null;if(Sv){const S1=Sv,m=S1.l?.8:.62;limb(hs[i],S1.l?e:[hs[i][0]+(e[0]-hs[i][0])*m,hs[i][1]+(e[1]-hs[i][1])*m],S1.l?[e[0]+(h[0]-e[0])*.55,e[1]+(h[1]-e[1])*.55]:0,10,S1.s)}else ln(e[0]-4,e[1],e[0]+4,e[1],1.6);
  if(hp<40&&!i)fluff(e[0],e[1],.8);
  if(ar&&ar!=='sweater'){const c={pads:'#fff1d6',knight:'#c9d3da',mech:'#6b5ac2',star:'#ffe98f'}[ar];ov(hs[i][0],hs[i][1],9.5,8.5,c)}
  at(h[0],h[1],Math.atan2(h[1]-e[1],h[0]-e[0]),1,()=>{if(i)x.scale(1,-1);o.wear.glove?DV[o.wear.glove]():(ov(4,0,8,7.5,i?F[2]:F[0]),ov(1,-7,3.5,4,i?F[2]:F[0],2.3))})});
 }
 /* head */
 at(o.hx,o.hy,o.ha,1,()=>{
  [-1,1].forEach((s,i)=>{const cut=hp<50&&s>0;at(s*21,-18,o.ear[i],1,()=>{x.scale(s,1);const p=cut?'M-6 -4Q10 -8 18 4L20 16L14 13L9 19L4 14L0 18Q-6 8 -6 -4Z':'M-6 -4Q10 -10 19 6Q27 28 17 40Q6 44 3 30Q0 14 -6 -4Z';sh(p,i?F[2]:F[0]);if(cut)fluff(10,17,.7);else sh('M7 6Q16 18 13 31',0,2,i?'#0000002e':F[1])})});
  sh(HEAD,F[0],0);clip(HEAD,()=>{sh('M-34 28V8Q0 28 34 -4V28Z',F[1],0);if(ptn)ptn();sh('M-34 -30H-3Q3 -14 -3 6Q-16 14 -34 8Z',F[2],2);for(const[a,b,c,d]of[[-6,-24,2,-25],[-3,-15,5,-15],[-3,-5,5,-5],[-7,5,-3,11],[-16,8,-15,15],[-25,7,-26,14]])ln(a,b,c,d,1.6);if(hp<75)ov(12,-2,14,12,'#6f3f9c66',0);if(hp<25)ov(-14,12,12,8,'#23191f55',0)});sh(HEAD,0,3.4);
  if(o.wear.hat!=='astro'||1){sh('M-4 -26Q-9 -36 -14 -33M0 -27Q-1 -39 5 -37M4 -26Q10 -35 14 -31',0,4.5);sh('M-4 -26Q-9 -36 -14 -33M0 -27Q-1 -39 5 -37M4 -26Q10 -35 14 -31',0,2,'#ffc933')}
  const lx=(o.lx||0),ly=(o.ly||0),dead=hp<18&&!o.ko; /* below 18 one eye is just a stitched X */
  if(o.ko)for(const s of[-11,11])sh(`M${s-5} -8l10 10m0 -10l-10 10`,0,3.5);
  else if(o.hurt)sh('M-18 -9L-6 -3L-18 3M18 -9L6 -3L18 3',0,3.5);
  else if(o.blink)sh('M-17 -2H-6M6 -2H17',0,3.5);
  else if(o.joy&&!o.fear&&hp>35)sh('M-18 0Q-12 -10 -5 0M5 0Q12 -10 18 0',0,3.5);
  else for(const s of[-1,1]){const a=s*11.5,q=(o.fear?10:8.5)-(s>0?1:0);if(dead&&s<0){sh('M-17 -8l11 11m0 -11l-11 11',0,3.2);continue}ov(a,-3,q,q+1,'#fff',2.6);const p=o.fear?2.5:4;ov(a+lx*(q-p-1.5),-3+ly*(q-p-1),p,p,INK,0);if(hp<75&&s>0){sh(`M${a-10} -4Q${a} -9 ${a+10} -4L${a+9} -12H${a-9}Z`,F[1],2.2)}}
  if(o.fear&&!o.hurt&&!o.ko)sh('M-20 -17L-7 -20M20 -17L7 -20',0,3);
  if(o.ko)(sh('M-7 13Q0 8 7 13',0,3),sh('M0 11Q1 20 6 19Q9 17 6 11Z','#ff8fa0',2));
  else if(o.hurt||o.fear){const m=o.hurt?7:5+Math.sin(clock*22)*1.5;ov(0,13,8,m,'#7a1f30',2.6);ov(0,13+m*.5,4.5,m*.4,'#ff8fa0',0)}
  else if(hp<35){sh('M-9 14Q-5 9 0 13Q5 17 9 12',0,3)}
  else if(o.joy)sh('M-10 8Q0 23 10 8Z','#7a1f30',2.6);else{sh('M-9 10Q0 17 9 10',0,3);sh('M-9 8V12M9 8V12',0,2)}
  if(hp<88)at(-20,13,-.4,.85,()=>{rr(-10,-4,20,8,4,'#f3c08c',2);rr(-3.5,-3,7,6,1,'#ffe5c4',0)});
  if(hp<65)stitch(17,8,25,17,INK,3);
  for(const m of o.marks)if(m.p==='h')at(m.x,m.y,m.r,1,MARK[m.k]);
  if(hp<40&&o.wear.hat!=='astro'){sh('M-31 -7Q0 -23 31 -9L30 -17Q0 -31 -30 -15Z','#fff',2.5);sh('M-22 -17L-14 -12M4 -22L12 -15',0,1.6,'#c9b9a8');ov(17,-15,4.5,3.5,'#e2574acc',0)}
  if(o.wear.eye)at(0,-2,0,1,DE[o.wear.eye]);
  if(o.wear.hat)at(0,-22,0,1,DT[o.wear.hat])});
 if((hp<30||o.ko)&&!o.still)for(let i=0;i<3;i++){const a=clock*3.5+i*2.094;star(o.hx+Math.cos(a)*36,o.hy-34+Math.sin(a)*9,6,'#ffe25a',2)}}
function armorArt(k){
 if(k==='sweater'){x.fillStyle='#2f9e5b';x.fillRect(-30,-30,60,64);for(let b=-10;b<26;b+=13)for(let i=-24;i<26;i+=10)sh(`M${i} ${b}l5 -5l5 5`,0,3,'#fff1d6')}
 if(k==='pads'){sh('M-15 -22H15V6Q0 14 -15 6Z','#3b7ddd',2.5);ln(-15,-4,15,-4,5,'#fff')}
 if(k==='knight'){sh('M-17 -22H17V8Q0 20 -17 8Z','#c5d0d8',2.5);sh('M0 -20V14M-15 -6Q0 2 15 -6',0,2.2,'#66727d');for(const s of[-1,1])ov(s*11,-14,1.7,1.7,'#66727d',0)}
 if(k==='mech'){sh('M-17 -22H17V8Q0 20 -17 8Z','#4b3f8f',2.5);ov(0,-5,7.5,7.5,'#7ff5e6',2.5);ov(0,-5,3,3,'#fff',0)}
 if(k==='star'){sh('M-17 -22H17V8Q0 20 -17 8Z','#ffe98f',2.5);star(0,-5,10,'#fff',2)}}

/* ---------- pictures for shop cards ---------- */
function icon(el,fn){const c=el.getContext('2d'),o=x,m=mir;mir=false;el.width=el.height=128;x=c;x.lineCap=x.lineJoin='round';x.translate(64,64);fn();x=o;mir=m}
const toolIcon=t=>()=>at(0,t.id==='pan'||t.id==='racket'||t.id==='stop'||t.id==='hammer'?-6:0,['brolly','glove','field'].includes(t.id)?-.5:.45,Math.min(1.5,46/(t.w+(['pan','racket','stop'].includes(t.id)?16:4))),()=>DS[t.id](t.w));
const styleIcon=(slot,id)=>()=>{
 if(slot==='hat')at(0,id==='astro'?0:['flame','plunger','shark','ice','cake'].includes(id)?38:30,0,id==='sombrero'?.98:id==='astro'?1.05:['flame','plunger','shark'].includes(id)?.95:1.12,()=>doll(rest({only:1,hy:0,wear:{hat:id}})));
 else if(slot==='eye')at(0,4,0,1.45,()=>doll(rest({only:1,hy:0,joy:0,wear:{eye:id}})));
 else if(slot==='shirt')at(0,-2,0,1.75,()=>doll(rest({hy:-400,kn:[[-9,60],[9,60]],ft:[[0,900],[0,900]],wear:{shirt:id}})));
 else if(slot==='jacket')at(0,-2,0,1.75,()=>doll(rest({hy:-400,kn:[[-9,60],[9,60]],ft:[[0,900],[0,900]],wear:{shirt:'tank',jacket:id}})));
 else if(slot==='glove')at(-8,0,-.5,2.3,DV[id]);
 else if(slot==='shoe')at(id==='flip'?-24:-10,4,0,id==='flip'?1.9:2.3,DW[id]);
 else if(slot==='back')at(id==='key'?24:0,id==='cape'?-14:0,0,id==='key'?2:['guitar','surf','balloon','sword'].includes(id)?.95:id==='shell'||id==='pack'?1.45:.98,DK[id]);
 else at(0,11,0,.86,()=>doll(rest({wear:{fab:id}})))};

/* The second half of the wardrobe. Each block adds the shop entries and the drawings for one kind of clothing. */
const addStyle=(slot,items,art,into)=>{if(!STYLE[slot])STYLE[slot]=['',[]];STYLE[slot][1].push(...items.map(([id,n,c,gem])=>({id,n,c,gem,slot})));Object.assign(into,art)};
const zig=(a,b,w,h,n)=>{let s=`M${a} ${b}`;for(let i=1;i<=n;i++)s+=`L${(a+w*i/n).toFixed(1)} ${b+(i%2?-h:0)}`;return s};

/* ---- hats: origin is the top of the head ---- */
addStyle('hat',[['headph','Headphones',150],['bow','Big bow',90],['bandana','Bandana',110],['beret','Beret',130],['fedora','Fedora',260],['cat','Cat ears',220],['antenna','Alien antennae',180],['grad','Graduation cap',320],['sailor','Sailor hat',210],['trapper','Trapper hat',340],['santa','Santa hat',250],['sombrero','Sombrero',480],['jester','Jester hat',560],['mush','Mushroom cap',430],['frog','Frog hat',520],['pancake','Pancake stack',640],['plunger','Plunger',290],['foil','Tinfoil hat',170],['fire','Fire helmet',700],['lamp','Lampshade',360],['cheese','Cheese wedge',410],['mohawk','Mohawk',540],['shark','Shark bite',980],['cake','Birthday cake',860],['flame','Blazing hair',0,6],['ice','Ice crown',0,7]],{
 headph(){sh('M-31 18Q-36 -30 0 -31Q36 -30 31 18',0,9);sh('M-31 18Q-36 -30 0 -31Q36 -30 31 18',0,4.5,'#3b7ddd');for(const s of[-1,1])rr(s*31-7,10,14,24,6,'#3b7ddd')},
 bow(){for(const s of[-1,1])sh(`M0 -14Q${s*16} -36 ${s*32} -28Q${s*36} -12 ${s*30} -2Q${s*14} 0 0 -10Z`,'#ff4fa3');for(const s of[-1,1])ln(s*8,-14,s*20,-18,2,'#c72d7c');rr(-6,-20,12,15,5,'#ff8fc4')},
 bandana(){sh('M-29 10Q-28 -24 0 -25Q28 -24 29 10Q0 -4 -29 10Z','#e2372f');for(const[a,b]of[[-16,-6],[-4,-15],[9,-8],[19,-1],[1,-4]])ov(a,b,2,2,'#fff',0);sh('M27 6L42 2L38 12L45 20L27 12Z','#e2372f',2.5)},
 beret(){sh('M-27 2Q-38 -22 -8 -27Q32 -32 38 -12Q40 0 26 2Q0 -6 -27 2Z','#23252e');ln(0,-28,2,-35,4);sh('M-22 -12Q-10 -22 6 -22',0,2.5,'#5d6373')},
 fedora(){sh('M-21 0Q-24 -32 -10 -31Q0 -25 10 -31Q24 -32 21 0Z','#6d5548');ln(-20,-6,20,-6,8,'#23252e');sh('M-40 3Q0 -8 40 3Q20 12 0 9Q-20 12 -40 3Z','#6d5548')},
 cat(){for(const s of[-1,1]){sh(`M${s*8} -5L${s*24} -30L${s*30} 6Z`,'#35304f');sh(`M${s*14} -5L${s*23} -20L${s*26} 1Z`,'#ff8fb8',0)}sh('M-29 8Q0 -14 29 8',0,4)},
 antenna(){sh('M-10 -3Q-14 -26 -24 -32M10 -3Q14 -26 24 -32',0,6);sh('M-10 -3Q-14 -26 -24 -32M10 -3Q14 -26 24 -32',0,2.5,'#7bc74d');const q=Math.sin(clock*5)*2;ov(-25,-34+q,7,7,'#b6f07f');ov(25,-34-q,7,7,'#b6f07f')},
 grad(){sh('M-22 4V-12H22V4Q0 12 -22 4Z','#23252e');sh('M0 -32L42 -17L0 -3L-42 -17Z','#35304f');sh('M0 -17L30 -14V4',0,2.5,'#ffc933');sh('M26 4H34L35 15H25Z','#ffc933',2)},
 sailor(){sh('M-21 -6Q-20 -24 0 -25Q20 -24 21 -6Z','#fff');sh('M-29 4Q-33 -13 -25 -12Q0 -3 25 -12Q33 -13 29 4Q0 12 -29 4Z','#fff');ln(-24,3,24,3,2.5,'#3b7ddd')},
 trapper(){for(const s of[-1,1])sh(`M${s*23} -4H${s*36}V26Q${s*29} 34 ${s*23} 26Z`,'#c98a4b');sh('M-27 2Q-27 -29 0 -30Q27 -29 27 2Z','#8a5230');sh('M-29 5Q-32 -13 -23 -14Q0 -20 23 -14Q32 -13 29 5Q0 -4 -29 5Z','#e8c79a')},
 santa(){sh('M-25 2Q-20 -32 10 -39Q34 -34 38 -10Q26 -22 20 -16Q24 -8 25 2Z','#e2372f');ov(38,-6,8,8,'#fff');rr(-29,-4,58,12,6,'#fff')},
 sombrero(){ov(0,1,54,12,'#e8b64f');sh('M-46 3Q0 14 46 3',0,3,'#e2372f');sh('M-19 -1Q-16 -42 0 -42Q16 -42 19 -1Q0 5 -19 -1Z','#e8b64f');sh(zig(-17,-9,34,7,8),0,3.5,'#2f9e5b')},
 jester(){sh('M-25 4Q-30 -22 -44 -16Q-38 -40 -4 -26L0 4Z','#8b2fae');sh('M25 4Q30 -22 44 -16Q38 -40 4 -26L0 4Z','#ffc933');sh('M-11 4Q-10 -30 0 -46Q10 -30 11 4Z','#e2372f');for(const[a,b]of[[-45,-12],[45,-12],[0,-48]])ov(a,b,5,5,'#ffe25a',2.5)},
 mush(){sh('M-14 4L-12 -8H12L14 4Z','#fff1d6');sh('M-37 -5Q-34 -41 0 -42Q34 -41 37 -5Q0 5 -37 -5Z','#e2372f');for(const[a,b,r]of[[-18,-18,6],[4,-29,7],[21,-13,5],[-2,-9,3.5]])ov(a,b,r,r*.85,'#fff',2)},
 frog(){sh('M-29 6Q-32 -24 0 -24Q32 -24 29 6Q0 -4 -29 6Z','#6fbf4a');for(const s of[-15,15]){ov(s,-25,10,10,'#6fbf4a');ov(s,-26,6,6,'#fff',2);ov(s,-25,2.8,2.8,INK,0)}sh('M-15 -8Q0 -1 15 -8',0,2.5)},
 pancake(){for(const b of[0,-9,-18])rr(-28+(b===-9?3:0),b-6,56,11,6,'#e0a050',2.8);sh('M-22 -22Q0 -30 22 -22Q24 -12 18 -10Q15 -18 9 -14Q7 -2 1 -9Q-4 -17 -9 -14Q-14 -7 -17 -14Q-24 -16 -22 -22Z','#8a4a1c',2);rr(-6,-32,13,8,2,'#ffe25a',2.5)},
 plunger(){ln(0,-14,0,-56,8);ln(0,-14,0,-56,4,'#e0a860');sh('M-22 3Q-22 -18 -7 -18H7Q22 -18 22 3Z','#d8433a');rr(-25,-1,50,7,3,'#d8433a',2.5)},
 foil(){sh('M-26 4L-20 -14L-10 -20L-3 -40L6 -22L18 -17L26 4L12 0L0 6L-12 0Z','#cfd8de');sh('M-10 -20L-6 -4L4 -12M6 -22L10 -8M-20 -14L-14 -4',0,2,'#8d99a3');sh('M-2 -34L2 -24',0,2.5,'#fff')},
 fire(){sh('M-36 5Q-26 -4 -25 -10Q-22 -32 0 -33Q22 -32 25 -10Q28 0 42 9Q0 -3 -36 5Z','#d92b2b');ln(0,-33,0,-20,5,'#ffc933');sh('M-10 -20H10V-7Q8 1 0 4Q-8 1 -10 -7Z','#ffc933',2.5);word('1',0,-9,13,INK)},
 lamp(){sh('M-16 -40H16L33 5H-33Z','#ffe9a6');for(const a of[-1,0,1])ln(a*9,-38,a*19,3,2,'#d9b45c');sh('M-33 5H33M-16 -40H16',0,4);ln(24,5,24,17,2);ov(24,19,3,3,'#e2372f',1.5)},
 cheese(){sh('M-32 4L24 -26Q34 -14 32 4Z','#ffd23f');sh('M-32 4V-1L24 -31V-26',0,3);for(const[a,b,r]of[[14,-10,5],[-4,-3,4],[23,-4,3]])ov(a,b,r,r,'#dba21a',2)},
 mohawk(){sh('M-13 6L-20 -13L-10 -10L-13 -32L-2 -20L2 -43L10 -22L20 -34L17 -12L25 -16L14 6Z','#ff4fa3');sh('M-8 2L-9 -14M1 0L1 -24M9 2L12 -16',0,2.5,'#ffc2de')},
 shark(){sh('M-33 14Q-40 -30 0 -40Q40 -30 33 14Q0 -10 -33 14Z','#7f97a8');sh('M-6 -38Q2 -60 16 -58Q8 -48 14 -36Z','#7f97a8');sh('M-32 13L-25 3L-19 11L-11 -1L-4 6L4 6L11 -1L19 11L25 3L32 13',0,6);sh('M-31 11L-25 3L-19 10L-11 -1L-4 5L4 5L11 -1L19 10L25 3L31 11Q0 -14 -31 11Z','#fff',2);ov(-18,-16,3,3,INK,0);ov(18,-16,3,3,INK,0)},
 cake(){rr(-27,-17,54,21,4,'#ff9fc4');rr(-18,-33,36,17,4,'#fff1d6');sh('M-27 -13Q-20 -4 -14 -13Q-7 -4 0 -13Q7 -4 14 -13Q20 -4 27 -13',0,3.5,'#fff');for(const a of[-9,0,9]){ln(a,-33,a,-44,4,'#4fc9e8');ov(a,-48+Math.sin(clock*11+a),2.6,4,'#ffb01f',1.5)}},
 flame(){const q=Math.sin(clock*9)*4,p=Math.cos(clock*7)*4;x.beginPath();x.moveTo(-26,8);x.quadraticCurveTo(-36,-16,-20+q,-32);x.quadraticCurveTo(-14,-18,-8,-24);x.quadraticCurveTo(-10,-46,4+p,-60);x.quadraticCurveTo(6,-38,15,-28);x.quadraticCurveTo(20,-34,22-q,-42);x.quadraticCurveTo(38,-14,26,8);x.quadraticCurveTo(0,-8,-26,8);x.fillStyle='#ff7a1f';x.fill();x.lineWidth=3;x.strokeStyle=INK;x.stroke();sh('M-16 2Q-20 -14 -11 -20Q-4 -14 2 -34Q8 -18 15 -14Q20 -8 16 2Q0 -7 -16 2Z','#ffe25a',0)},
 ice(){sh('M-26 5L-31 -20L-19 -9L-13 -36L-5 -13L0 -50L6 -13L14 -36L19 -9L31 -20L26 5Q0 -4 -26 5Z','#9fe6ff');sh('M0 -44V-8M-13 -30L-10 -7M14 -30L11 -7',0,2,'#fff');star(0,-3,4,'#fff',0)}},DT);

/* ---- glasses: origin is between the eyes ---- */
addStyle('eye',[['cateye','Cat-eye glasses',110],['pixel','Pixel shades',260],['swirl','Hypno glasses',300],['ski','Ski goggles',380],['mask','Party mask',340],['aviator','Aviators',210],['tiny','Tiny tints',130],['nose','Disguise glasses',290],['vr','VR headset',720],['shutter','Shutter shades',190],['gem','Diamond glasses',0,5]],{
 cateye(){for(const s of[-1,1])sh(`M${s*2} -5Q${s*14} -10 ${s*27} -13Q${s*24} 9 ${s*11} 9Q${s*2} 8 ${s*2} -5Z`,'#ffb3d966',3.5,'#c72d7c')},
 pixel(){x.fillStyle='#111';x.fillRect(-28,-8,56,5);for(const s of[-24,3]){x.fillRect(s,-3,21,5);x.fillRect(s+4,2,13,4)}x.fillStyle='#fff';for(const s of[-20,7]){x.fillRect(s,-4,4,4);x.fillRect(s+4,0,4,4)}},
 swirl(){for(const s of[-12,12]){ov(s,0,12,12,'#fff');x.beginPath();for(let i=0;i<30;i++){const a=i*.55+clock*3,r=i*.36;x.lineTo(s+Math.cos(a)*r,Math.sin(a)*r)}x.lineWidth=2.4;x.strokeStyle='#8b2fae';x.stroke()}},
 ski(){ln(-30,-1,30,-1,10,'#35304f');sh('M-25 -11H25Q30 11 14 11Q5 11 0 5Q-5 11 -14 11Q-30 11 -25 -11Z','#ff9d2e',4);sh('M-18 -6L-8 6M-10 -7L0 3',0,3,'#ffe0b0')},
 mask(){sh('M0 -8Q18 -22 34 -14Q32 10 12 11Q4 10 0 3Q-4 10 -12 11Q-32 10 -34 -14Q-18 -22 0 -8Z','#5a3fd1');for(const s of[-12,12])ov(s,-2,7,6,'#fff',2.5);for(const s of[-12,12])ov(s,-1,2.6,2.6,INK,0);sh('M0 -10L-6 -28L0 -22L6 -28Z','#ffc933',2)},
 aviator(){for(const s of[-1,1])sh(`M${s*2} -7H${s*23}Q${s*25} 11 ${s*11} 12Q${s*1} 9 ${s*2} -7Z`,'#8a6a2fcc',2.8,'#d9a92c');ln(-6,-10,6,-10,2.5,'#d9a92c')},
 tiny(){ln(-26,-2,26,-2,2.5);ov(-11,1,7,7,'#e2372fcc',2.5);ov(11,1,7,7,'#e2372fcc',2.5)},
 nose(){lens(10,'#ffffff33',4);sh('M-5 0Q-9 15 0 16Q9 15 5 0Z','#f0b48c',2.5);sh('M0 17Q-10 14 -19 22Q-8 26 0 21Q8 26 19 22Q10 14 0 17Z','#35221c',2);sh('M-19 -15L-5 -13M19 -15L5 -13',0,5,'#35221c')},
 vr(){ln(-31,-2,31,-2,9,'#5d6373');rr(-26,-14,52,28,9,'#f2f4f7');rr(-20,-8,40,16,6,'#23252e',2);ln(-13,0,13,0,3,Math.sin(clock*4)>0?'#7ff5e6':'#4fc9e8')},
 shutter(){for(const s of[-12,12]){rr(s-11,-9,22,18,5,'#ff4fa3');for(const b of[-4,0,4])ln(s-8,b,s+8,b,1.8)}},
 gem(){for(const s of[-12,12])at(s,0,0,1,()=>{sh('M-8 -9H8L13 -1L0 13L-13 -1Z','#8be9ffcc',2.5);sh('M-8 -9L-4 -1L0 13L4 -1L8 -9M-13 -1H13',0,1.4,'#2b8fb8')});star(-20+Math.sin(clock*3)*3,-9,4,'#fff',0)}},DE);

/* ---- shirts ---- */
addStyle('shirt',[['love','Heart tee',70],['smile','Smiley tee',80],['camo','Camo tee',150],['rainbow','Rainbow shirt',220],['check','Checkerboard',170],['argyle','Argyle vest',260],['bee','Bee stripes',190],['tank','Tank top',50],['pj','Star pajamas',240],['pump','Pumpkin shirt',310],['circuit','Circuit shirt',0,4]],{
 love:{b:'#fff',s:'#fff',f(){heart(0,4,1.1,'#e2372f')}},smile:{b:'#ffd43b',s:'#ffd43b',f(){ln(-6,-3,-6,3,3.5);ln(6,-3,6,3,3.5);sh('M-10 8Q0 20 10 8',0,3)}},
 camo:{b:'#7a8f4a',s:'#7a8f4a',l:1,f(){[[-10,-10,9,6,'#4f6130'],[9,-4,8,7,'#c2b27a'],[-7,8,10,5,'#c2b27a'],[11,14,9,6,'#4f6130'],[-13,20,8,5,'#4f6130'],[2,1,5,4,'#33401f']].forEach(([a,b,c,d,e])=>ov(a,b,c,d,e,0))}},
 rainbow:{b:'#fff',s:'#e2372f',f(){['#e2372f','#ff9d2e','#ffe25a','#4fb04a','#3b7ddd','#8b2fae'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(-26,-22+i*8,52,8.5)})}},
 check:{b:'#fff',s:'#23252e',f(){x.fillStyle='#23252e';for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)if((i+j)&1)x.fillRect(i*8-4,j*8,8,8)}},
 argyle:{b:'#2f6b57',s:'#fff1d6',l:1,f(){for(const[a,b]of[[-12,-6],[0,8],[12,-6],[-12,22],[12,22]])sh(`M${a} ${b-12}L${a+9} ${b}L${a} ${b+12}L${a-9} ${b}Z`,'#e8c25a',0);sh('M-24 8L0 -20L24 8M-24 -20L0 8L24 -20M-24 36L0 8L24 36',0,1.3,'#fff')}},
 bee:{b:'#ffc933',s:'#ffc933',f:HS('#23252e',13,6)},tank:{b:'#fff',s:0,f(){ln(-8,-4,-8,24,1.3,'#c9d3da');ln(0,-4,0,24,1.3,'#c9d3da');ln(8,-4,8,24,1.3,'#c9d3da')}},
 pj:{b:'#7f9fe0',s:'#7f9fe0',l:1,f(){[[-10,-8],[11,-2],[-7,9],[9,17]].forEach(([a,b],i)=>i%2?ov(a,b,3.5,3.5,'#fff3b0',0):star(a,b,5,'#fff3b0',0));ln(0,-22,0,28,2);for(const b of[-8,2,12])ov(0,b,2.2,2.2,'#fff',1.2)}},
 pump:{b:'#ff8a1f',s:'#ff8a1f',f(){sh('M-13 -5L-3 -5L-8 -13ZM13 -5L3 -5L8 -13Z',INK,1);sh('M-14 4L-8 9L-3 5L2 10L7 5L14 4Q10 18 0 18Q-10 18 -14 4Z',INK,1)}},
 circuit:{b:'#0f3d3a',s:'#0f3d3a',l:1,f(){const c=Math.sin(clock*4)>0?'#7ff5e6':'#3fcabb';sh('M-16 -14H-6V0H6V-12M-14 12H0V22M8 6H16V20M-6 0V12',0,2.2,c);for(const[a,b]of[[-16,-14],[6,-12],[-14,12],[0,22],[16,20],[8,6]])ov(a,b,2.6,2.6,c,0)}}},SHIRT);

/* ---- jackets: worn open over a shirt. b body, s sleeve (0 = no sleeves), f extra drawing on the panels ---- */
const JACK={};
STYLE.jacket=['Jackets',[]];
const zip=c=>{for(const s of[-1,1])ln(s*6,-22,s*3,28,2.2,c)},cuffs=c=>ln(-26,21,26,21,7,c);
addStyle('jacket',[['jean','Denim jacket',180],['bomber','Bomber jacket',260],['varsity','Varsity jacket',320],['puffer','Puffer jacket',360],['trench','Trench coat',480],['blazer','Blazer',300],['hivis','Hi-vis vest',120],['fur','Fluffy coat',620],['biker','Biker jacket',560],['wind','Windbreaker',200],['fringe','Fringe jacket',420],['parka','Parka',390],['captain','Captain\'s coat',880],['cardi','Cardigan',140],['safari','Explorer vest',240],['zebraj','Zebra jacket',700],['neon','Neon jacket',0,5],['royal','Royal robe',0,8],['nebula','Nebula coat',0,7]],{
 jean:{b:'#4a73b8',s:'#4a73b8',f(){zip('#e8b64f');for(const s of[-1,1])rr(s*14-5,-8,10,9,1.5,0,1.8,'#e8b64f')}},
 bomber:{b:'#5a6b45',s:'#5a6b45',f(){zip('#c5d0d8');cuffs('#38442b')}},
 varsity:{b:'#b3262e',s:'#fff1d6',f(){zip('#fff');cuffs('#fff1d6');word('B',-13,-4,14,'#ffe25a')}},
 puffer:{b:'#ff7a1f',s:'#ff7a1f',f(){for(const b of[-12,-2,8,18])ln(-26,b,26,b,2.6,'#c9540a');zip('#fff')}},
 trench:{b:'#c9a56b',s:'#c9a56b',f(){sh('M-8 -22L-17 -8L-5 0M8 -22L17 -8L5 0',0,2.4,'#8a6a38');ln(-26,9,26,9,5,'#8a6a38');for(const s of[-9,9])ov(s,2,1.8,1.8,INK,0)}},
 blazer:{b:'#2b3a67',s:'#2b3a67',f(){sh('M-8 -22L-14 -8L-4 8M8 -22L14 -8L4 8',0,2.6,'#6f86c9');ov(-7,14,2,2,'#ffc933',1);rr(8,-6,8,4,0,'#fff',1.2)}},
 hivis:{b:'#d8f02a',s:0,f(){ln(-26,4,26,4,6,'#c5d0d8');ln(-14,-24,-14,30,5,'#c5d0d8');ln(14,-24,14,30,5,'#c5d0d8')}},
 fur:{b:'#f3d9ea',s:'#f3d9ea',f(){for(let i=-22;i<24;i+=8)for(let j=-20;j<28;j+=8)sh(`M${i} ${j}q3 5 6 0`,0,1.8,'#c99ab8')}},
 biker:{b:'#a3201f',s:'#a3201f',f(){sh('M-7 -22L-16 -12L-5 -3M7 -22L16 -12L5 -3',0,2.6,'#ff7f70');ln(-19,8,-9,4,2.2,'#dfe6ea');ln(19,8,9,4,2.2,'#dfe6ea');zip('#dfe6ea')}},
 wind:{b:'#1fa39a',s:'#ff4fa3',f(){sh('M-30 2L-3 -8V-30H-30ZM30 2L3 -8V-30H30Z','#8b2fae',2);zip('#ffe25a')}},
 fringe:{b:'#a8653a',s:'#a8653a',f(){for(const s of[-1,1])for(let i=0;i<5;i++)ln(s*(7+i*4),1,s*(7+i*4),10,2,'#6f3f20');ln(-26,1,26,1,2.5,'#6f3f20')}},
 parka:{b:'#3f5a4a',s:'#3f5a4a',f(){sh('M-9 -24Q-16 -14 -7 -6M9 -24Q16 -14 7 -6',0,7,'#e8d3b0');zip('#e8b64f');for(const s of[-1,1])rr(s*14-5,8,10,9,2,0,2)}},
 captain:{b:'#1f3f80',s:'#1f3f80',f(){for(const b of[-10,-2,6,14])for(const s of[-1,1])ov(s*9,b,2.2,2.2,'#ffc933',1);for(const s of[-1,1]){rr(s*17-6,-21,12,6,2,'#ffc933',2);for(let i=-1;i<2;i++)ln(s*17+i*4,-14,s*17+i*4,-10,2,'#ffc933')}}},
 cardi:{b:'#d9a441',s:'#d9a441',f(){for(let b=-18;b<26;b+=6)sh(zig(-26,b,52,3,16),0,1.3,'#a87722');for(const b of[-4,5,14])ov(-7,b,2.2,2.2,'#6f3f20',1)}},
 safari:{b:'#b89a63',s:0,f(){for(const s of[-1,1])for(const b of[-9,7]){rr(s*14-6,b,12,11,2,'#a08247',2);ln(s*14-6,b+4,s*14+6,b+4,1.6)}}},
 zebraj:{b:'#fff',s:'#fff',f(){for(let i=0;i<7;i++)for(const s of[-1,1])sh(`M${s*26} ${-20+i*8}Q${s*14} ${-24+i*8} ${s*6} ${-15+i*8}Q${s*14} ${-20+i*8} ${s*26} ${-15+i*8}Z`,'#23252e',0)}},
 neon:{b:'#17141f',s:'#17141f',f(){const c=['#ff4fa3','#7ff5e6','#ffe25a'][clock*2%3|0];sh('M-8 -22L-14 -6V24M8 -22L14 -6V24',0,3,c);ln(-26,20,26,20,3,c)}},
 royal:{b:'#8b1e4b',s:'#8b1e4b',f(){for(const s of[-1,1]){ln(s*6,-24,s*4,30,8,'#fff');for(const b of[-14,-2,10,22])ov(s*5,b,1.5,2.5,INK,0)}for(const[a,b]of[[-16,-6],[16,-6],[-16,10],[16,10]])star(a,b,3.6,'#ffc933',0)}},
 nebula:{b:'#1c1747',s:'#1c1747',f(){ov(-14,4,9,14,'#8b3fae99',0);ov(15,-4,8,13,'#2f8fe099',0);[[-12,-12],[-17,3],[-11,16],[13,-13],[17,2],[12,15]].forEach(([a,b],i)=>star(a,b,2.5+Math.abs(Math.sin(clock*2+i))*2.5,'#fff',0))}}},JACK);
const LAPEL='M-30 -32H-6.5L-3.5 30H-30Z',LAPER='M30 -32H6.5L3.5 30H30Z';
function jacket(id){const j=JACK[id];if(!j)return;x.save();const p=new Path2D();p.addPath(path(LAPEL));p.addPath(path(LAPER));x.clip(p);x.fillStyle=j.b;x.fillRect(-30,-32,60,64);j.f();x.restore();ln(-6.5,-24,-3.5,30,2.6);ln(6.5,-24,3.5,30,2.6)}

/* ---- gloves: wrist at the origin, fingers towards +x ---- */
const bareHand=()=>{const F=FAB[S?.wear?.fab]||FAB.sky;ov(4,0,8,7.5,F[0]);ov(1,-7,3.5,4,F[0],2.3)};
addStyle('glove',[['cutoff','Fingerless gloves',90],['garden','Garden gloves',100],['snow','Snow gloves',140],['beads','Bead bracelets',70],['paw','Paw gloves',260],['magic','Magician gloves',230],['robo','Robot hands',640],['hook','Pirate hooks',580],['fireg','Fire fists',0,5],['iceg','Ice fists',0,5]],{
 cutoff(){for(const b of[-5,0,5])ov(12,b,5,3.3,'#f3d3a6',2.3);ov(3,0,8.5,8.5,'#23252e');ln(-3,-4,-3,4,2,'#8d98a8')},garden(){fing('#7bc74d','#ff8fb8');for(let i=0;i<5;i++)ov(4+Math.cos(i*1.257)*3,Math.sin(i*1.257)*3,2,2,'#fff',0);ov(4,0,1.6,1.6,'#ffc933',0)},
 snow(){at(0,0,0,1.15,()=>mitt('#3b7ddd','#dfe6ea'));ln(3,-5,9,1,2,'#fff');ln(9,-5,3,1,2,'#fff')},beads(){bareHand();['#e2372f','#ffc933','#4fb04a','#3b7ddd','#ff4fa3'].forEach((c,i)=>ov(-5,-8+i*4,2.8,2.8,c,1.5))},
 paw(){ov(5,0,12,11,'#c98a4b');ov(5,1,5,4.5,'#ff8fb8',0);for(const b of[-6,0,6])ov(13,b,2.6,2.2,'#ff8fb8',0)},magic(){fing('#fff','#fff');for(const b of[-3,0,3])ln(-1,b,5,b,1.5,'#8d98a8')},
 robo(){rr(-7,-7,8,14,2,'#5b6474');rr(0,-9,11,18,4,'#c5d0d8');for(const b of[-6,0,6])rr(10,b-2.4,10,4.8,2,'#8d98a8',2);ov(5,0,3,3,'#ff4fa3',1.5)},hook(){rr(-8,-8,12,16,4,'#23252e');sh('M4 0H11Q22 0 22 -8Q22 -17 13 -16',0,7);sh('M4 0H11Q22 0 22 -8Q22 -17 13 -16',0,3.2,'#dfe6ea')},
 fireg(){const q=Math.sin(clock*13)*2;sh('M-6 -9Q6 -22 16 -14Q14 -9 24 -7Q18 0 25 7Q14 9 15 15Q4 20 -6 9Z','#ff7a1f');ov(5+q*.5,0,8,7,'#ffe25a',0)},iceg(){sh('M-6 -8L6 -17L9 -8L22 -11L15 0L23 9L9 8L6 17L-6 8Z','#9fe6ff');sh('M-1 -5L8 0L-1 5',0,2,'#fff')}},DV);

/* ---- shoes: ankle at the origin, toe towards +x ---- */
addStyle('shoe',[['high','High-tops',120],['dress','Dress shoes',210],['hike','Hiking boots',180],['skates','Ice skates',430],['duckf','Duck feet',290],['elf','Elf shoes',330],['light','Light-up sneakers',520],['pawsl','Monster slippers',270],['armor','Knight boots',690],['ballet','Ballet slippers',160],['lava','Lava boots',0,5]],{
 high(){sh('M-9 -19H6V-4Q16 -3 18 8H-9Z','#2b56a8');rr(-11,5,31,6,3,'#fff',2.5);ov(-2,-9,4.5,4.5,'#fff',1.8);star(-2,-9,3,'#e2372f',0);ln(4,-14,8,-12,1.8,'#fff')},dress(){sh('M-9 -7H4Q9 0 21 3Q23 9 20 9H-10Z','#23252e');ln(-10,9,-3,9,5);sh('M8 1Q12 -1 15 3',0,2,'#8d98a8')},
 hike(){sh('M-9 -17H6V-4Q18 -4 19 7H-9Z','#a8653a');sh('M-11 6H20V11H15V9H10V11H5V9H0V11H-5V9H-11Z','#35304f',2);for(const b of[-13,-8,-3])ln(1,b,7,b+1,2,'#ffc933')},skates(){sh('M-9 -18H5V-4Q17 -4 17 5H-9Z','#fff');ln(1,-13,6,-12,2,'#3b7ddd');ln(1,-7,6,-6,2,'#3b7ddd');ln(-5,5,-5,11,3);ln(10,5,10,11,3);sh('M-12 11H19Q22 11 22 8',0,3.5,'#8fb8cc')},
 duckf(){sh('M-7 -10H4L9 -2L30 1L25 5L31 9H-8Z','#ff9d2e');ln(8,3,24,3,2,'#c9660a')},elf(){sh('M-9 -10H5Q10 1 21 1Q30 0 28 -10Q37 0 30 7Q24 10 -9 10Z','#2f9e5b');ov(28,-12,3.6,3.6,'#ffc933',2);sh(zig(-10,-6,16,6,6),0,3,'#e2372f')},
 light(){sh('M-9 -8H4Q8 0 18 1Q21 8 17 9H-10Z','#8b6bff');const c=['#ff4fa3','#7ff5e6','#ffe25a'][clock*5%3|0];rr(-11,6,31,6,3,c,2.5);ln(3,-4,8,0,2,'#fff')},pawsl(){sh('M-10 -7H4Q22 -8 22 4Q22 10 15 10H-10Z','#7bc74d');for(const a of[9,15,21])sh(`M${a-3} 9L${a+2} 13L${a+2} 6Z`,'#fff',1.6);ov(1,-1,3,3,'#4f9e3a',0)},
 armor(){rr(-10,-20,17,14,3,'#c5d0d8');sh('M-10 -7H7L15 -3L25 7V10H-10Z','#a9b4bd');sh('M5 -7L3 9M13 -4L11 9',0,2)},ballet(){sh('M-9 -3Q-2 -7 4 -2Q14 -2 19 5Q18 9 12 9H-8Z','#ffb3d1');sh('M-6 -4L5 -14M4 -4L-7 -14',0,3.5,'#ff8fb8')},
 lava(){sh('M-10 -18H7V-4Q20 -4 20 9H-10Z','#3b2530');sh('M-8 -10L-1 -6L-3 0L5 2L4 8M7 -3L13 3',0,3,Math.sin(clock*6)>0?'#ff7a1f':'#ffb01f')}},DW);

/* ---- back: chest at the origin ---- */
addStyle('back',[['balloon','Balloons',240],['guitar','Guitar',520],['sword','Sword',460],['quiver','Quiver',300],['surf','Surfboard',560],['fairy','Fairy wings',640],['dragw','Dragon wings',0,8],['phoenix','Phoenix wings',0,9]],{
 balloon(){const q=Math.sin(clock*2)*3;for(const[a,b,c]of[[-34,-46,'#e2372f'],[-20,-60,'#ffc933'],[34,-50,'#3b7ddd']]){ln(0,0,a+q,b+12,1.6);ov(a+q,b,11,13,c,2.5);sh2l(a+q-4,b-5)}},guitar(){at(0,2,.75,1,()=>{rr(-4,-62,8,50,2,'#6f3f20');rr(-6,-70,12,12,3,'#35221c',2.5);ov(0,4,17,15,'#d9822b');ov(0,22,22,18,'#d9822b');ov(0,10,6,6,'#35221c',2)})},
 sword(){at(0,0,.7,1,()=>{sh('M-6 -34V34L0 46L6 34V-34Z','#dfe6ea');rr(-17,-38,34,7,3,'#ffc933',2.5);rr(-4,-56,8,19,3,'#8a5230',2.5);ov(0,-58,5,5,'#ffc933',2.5)})},quiver(){at(-4,0,-.5,1,()=>{for(const a of[-6,0,6]){ln(a,-24,a,-42,3,'#a8653a');sh(`M${a} -38L${a-5} -50H${a+5}Z`,a?'#e2372f':'#ffc933',2)}rr(-11,-28,22,60,7,'#8a5230');ln(-11,-16,11,-16,4,'#ffc933')})},
 surf(){at(0,-4,.35,1,()=>{sh('M0 -66Q24 -30 20 14Q16 48 0 52Q-16 48 -20 14Q-24 -30 0 -66Z','#ffe25a');ln(0,-60,0,48,3,'#ff7a5f');sh('M-20 2Q0 14 20 2',0,6,'#1fa39a')})},fairy(){const f=.85+Math.sin(clock*12)*.15;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -4Q26 -50 46 -36Q50 -14 8 2Z','#c9f6ffcc',2.5);sh('M6 2Q38 4 36 24Q22 32 6 8Z','#e8d3ffcc',2.5);star(34,-26,4,'#fff',0);x.restore()}},
 dragw(){const f=.9+Math.sin(clock*7)*.1;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -4Q18 -54 62 -50L52 -28L58 -10L42 -8L38 10L24 2L8 12Z','#c2342b');sh('M8 -2L58 -46M10 2L52 -12M10 6L34 6',0,2.4,'#7a1f1a');x.restore()}},phoenix(){const f=.9+Math.sin(clock*6)*.1;for(const s of[-1,1]){x.save();x.scale(s*f,1);sh('M6 -6Q16 -58 64 -56Q50 -46 60 -34Q48 -30 54 -16Q40 -16 42 0Q24 0 8 12Z','#ff7a1f');sh('M12 -8Q22 -38 46 -42Q38 -26 40 -16Q26 -14 12 2Z','#ffe25a',0);x.restore()}}},DK);
function sh2l(a,b){ln(a,b,a+2,b-3,2.5,'#fff')}

/* ---- fabric ---- */
Object.assign(FAB,{lime:['#c3e65a','#9cc136','#ff4fa3'],lilac:['#c7a6f2','#a27fd6','#ffe25a'],peach:['#ffc3a0','#ec9c74','#4fc9e8'],dots:['#fff','#dfe3ea','#e2372f'],plaid:['#d8544a','#b03b33','#ffe9a6'],tiger:['#ff9d2e','#dd7a12','#fff'],cow:['#fff','#dcdfe6','#ff9fb8'],aurora:['#1d5c6b','#12404e','#b6f07f']});
STYLE.fab[1].push(...[['lime','Lime felt',120],['lilac','Lilac felt',120],['peach','Peach felt',120],['dots','Polka dots',300],['plaid','Plaid',420],['tiger','Tiger print',520],['cow','Cow print',480],['aurora','Aurora cloth',0,7]].map(([id,n,c,gem])=>({id,n,c,gem,slot:'fab'})));
Object.assign(PAT,{dots(){SPOT.forEach(([a,b])=>ov(a,b,3.6,3.6,'#3b7ddd',0))},plaid(){for(let i=-30;i<34;i+=12){ln(i,-32,i,32,4,'#7a1f2a77');ln(-34,i,34,i,4,'#7a1f2a77')}},tiger(){SPOT.forEach(([a,b])=>sh(`M${a-8} ${b}q8 -6 13 0q-6 -1 -13 0Z`,'#4a2415',0))},cow(){SPOT.forEach(([a,b],i)=>i%2&&ov(a,b,8,6,'#35304f',0))},aurora(){for(let i=0;i<3;i++)sh(`M-34 ${-12+i*13}Q-12 ${-26+i*13} 6 ${-10+i*13}Q20 ${i*13} 36 ${-16+i*13}`,0,5,['#5ff0b0aa','#7ff5e6aa','#b18bffaa'][i])}});
STYLE.shirt[1].find(i=>i.id==='galaxy').n='Galaxy hoodie';
/* shop order */
{const order=['hat','jacket','shirt','eye','glove','shoe','back','fab'],o={...STYLE};for(const k in STYLE)delete STYLE[k];for(const k of order)STYLE[k]=o[k]}

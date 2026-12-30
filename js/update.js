/* The Menu: checks GitHub for a newer version, downloads it, and moves saves between devices. */
{
const FROM='https://raw.githubusercontent.com/ChasePlank/protect-the-buddy/main/',hosted=!!self.claude;
const hash=u=>{let a=0x811c9dc5,b=0x1000193;for(const c of u){a=Math.imul(a^c,16777619);b=Math.imul(b^c,2246822519)+(b>>>13)|0}return(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')};
const U={state:'idle',news:null,msg:''};
const get=async(p,t)=>{const r=await fetch(FROM+p+'?b='+t,{cache:'no-store'});if(!r.ok)throw Error('GitHub answered '+r.status);return new Uint8Array(await r.arrayBuffer())};
const text=u=>new TextDecoder().decode(u);
const dataUrl=(u,type)=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(new Blob([u],{type}))});
/* choices kept apart from the save: auto = download without asking, checked = last daily check, seen = newest version whose notes were shown */
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem('buddy-'+k);localStorage.setItem('buddy-'+k,v)}catch(e){return null}},DAY=864e5;
const auto=()=>mem('auto')==='yes';
const notesSince=(log,b)=>(log||[]).filter(l=>l.build>b).flatMap(l=>l.notes);
const list=n=>`<ul>${n.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
function daily(){const age=Date.now()-Number(mem('checked')||0);if(!(age>=0&&age<DAY)&&G.mode==='shop'&&U.state!=='ready')check(true)}
function popup(title,body,buttons){$('poph').textContent=title;$('popb').innerHTML=body;$('popbs').innerHTML=buttons.map((b,i)=>`<button data-i="${i}">${b[0]}</button>`).join('');$('pop').hidden=false;$('popbs').onclick=e=>{const i=e.target.dataset?.i;if(i===undefined)return;$('pop').hidden=true;buttons[i][1]?.()}}
async function check(quiet){if(hosted||['loading','ready'].includes(U.state))return;U.state='checking';U.msg='';show();
 try{const m=JSON.parse(text(await get('version.json',Date.now())));U.news=m.build>BUDDY.build?m:null;U.state=U.news?'found':'latest';mem('checked',Date.now());if(U.news&&auto()){download();return}}
 catch(e){U.state='idle';if(!quiet)U.msg='Couldn\'t reach GitHub. Check your connection and try again.'}show()}
async function download(){const m=U.news;U.state='loading';U.msg='';U.pc=0;show();
 try{const b={build:m.build,scripts:m.scripts,log:m.log,text:{},media:{}},l=Object.entries(m.files);let n=0;
  for(const[p,h]of l){const u=await get(p,m.build);if(hash(u)!==h)throw Error('mismatch');
   if(/\.(mp3|wav|ogg)$/i.test(p))b.media[p]=await dataUrl(u,/wav$/i.test(p)?'audio/wav':/ogg$/i.test(p)?'audio/ogg':'audio/mpeg');else b.text[p]=text(u);U.pc=Math.round(++n/l.length*100);show()}
  await BOOT.put(b);U.state='ready'}
 catch(e){U.state='found';U.msg=e.message==='mismatch'?'GitHub is still publishing this update. Try again in a few minutes.':'The download didn\'t finish. Nothing was changed, so you can try again.'}show()}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function show(){const hot=['found','ready'].includes(U.state);$('menu').classList.toggle('new',hot);$('menu').textContent=U.state==='ready'?'Restart':U.state==='found'?'Update':'Menu';if($('sheet').hidden)return;
 $('ver').textContent='Version '+BUDDY.build;
 $('upd').innerHTML=(hosted?'<p>This copy is updated for you. The downloadable app checks for updates here.</p>'
  :U.state==='ready'?'<p>The update is downloaded. Restart to play it. Your progress stays.</p><button data-u="restart">Restart now</button>'
  :U.state==='loading'?`<p>Downloading… ${U.pc}%</p><i class="load"><u style="width:${U.pc}%"></u></i>`
  :U.state==='found'?`<p>Version ${esc(U.news.build)} is out:</p>${list(notesSince(U.news.log,BUDDY.build))}<button data-u="get">Download update</button>`
  :`<p>${U.state==='checking'?'Checking…':U.state==='latest'?'You have the newest version.':BOOT.failed?'The last update wouldn\'t start, so the game went back to the version before it.':'Look for a newer version on GitHub.'}</p><button data-u="check" ${U.state==='checking'?'disabled':''}>Check for updates</button>`)
  +(U.msg?`<p class="warn">${esc(U.msg)}</p>`:'')+(hosted?'':`<label><input type="checkbox" id="auto" ${auto()?'checked':''}> Download updates automatically</label>`)}
$('menu').onclick=()=>{$('sheet').hidden=false;$('code').value='';$('smsg').textContent='';show()};
$('shut').onclick=()=>{$('sheet').hidden=true};
$('upd').onchange=e=>{if(e.target.id==='auto'){mem('auto',e.target.checked?'yes':'no');if(e.target.checked&&U.state==='found')download()}};
$('upd').onclick=e=>{const u=e.target.dataset?.u;if(u==='check')check();if(u==='get')download();if(u==='restart'){save();location.reload()}};
/* a save as text, to carry progress from one device or copy to another */
$('scopy').onclick=async()=>{const c='BUDDY1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('code').value=c;try{await navigator.clipboard.writeText(c);$('smsg').textContent='Save code copied. Paste it into the other copy of the game.'}catch(e){$('code').select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}$('smsg').textContent=ok?'Save code copied.':'Copy the code in the box.'}};
let armed='';
$('sload').onclick=()=>{const m=$('smsg'),c=$('code').value.trim();let d;try{if(!c.startsWith('BUDDY1.'))throw 0;d=JSON.parse(decodeURIComponent(escape(atob(c.slice(7)))));if(!(d.w>=1)||typeof d.inv!=='object')throw 0}catch(e){m.textContent='That isn\'t a save code. Paste the whole code, starting with BUDDY1.';return}
 if(armed!==c){armed=c;m.textContent=`This replaces your progress here (wave ${S.w}) with a save at wave ${Number(d.w)}. Tap Load again to do it.`;return}
 armed='';merge(d);if(!(S.hp>0))S.hp=100;S.marks=(S.marks||[]).filter(k=>MARK[k.k]);G.room=Math.floor((S.w-1)/5);save();ui();m.textContent='Loaded.'};
show();
if(!hosted){
 const seen=mem('seen'),news=seen===null?[]:notesSince(BUDDY.log,Number(seen));mem('seen',BUDDY.build);
 const ask=()=>{if(mem('auto')===null)popup('Keep the game updated?','<p>The game can check GitHub once a day and download new versions by itself. They start the next time you open it, and your progress stays.</p>',[['Yes, automatically',()=>{mem('auto','yes');U.state==='found'?download():show()}],['Ask me each time',()=>{mem('auto','no');show()}]])};
 if(news.length)popup("What's new",list(news),[['Let\'s go',ask]]);else ask();
 setTimeout(daily,1500);setInterval(daily,6e5);addEventListener('visibilitychange',()=>{if(!document.hidden)daily()})}
}

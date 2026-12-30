/* Starts the game. If a newer version was downloaded from inside the game, that one runs; otherwise the files that came with the app do.
   Downloaded versions live in IndexedDB, apart from the save, so updating never touches progress. */
(async()=>{
 const own=self.BUDDY,TRY='buddy-update-try';
 const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('buddy-updates',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const run=async(mode,f)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('kv',mode),q=f(t.objectStore('kv'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
 const flag=v=>{try{if(v===undefined)return localStorage.getItem(TRY);v===null?localStorage.removeItem(TRY):localStorage.setItem(TRY,v)}catch(e){return null}};
 self.BOOT={put:b=>run('readwrite',s=>s.put(b,'bundle')),drop:()=>run('readwrite',s=>s.delete('bundle')),ok:()=>flag(null),failed:false,media:{}};
 let b=null;
 try{b=await Promise.race([run('readonly',s=>s.get('bundle')),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 if(b&&b.build<=own.build){BOOT.drop().catch(()=>{});b=null}
 if(b&&flag()===String(b.build)){BOOT.failed=true;BOOT.drop().catch(()=>{});flag(null);b=null} /* it never got as far as the first frame last time: go back */
 if(!b){for(const s of own.scripts){const e=document.createElement('script');e.src=s;e.async=false;document.body.append(e)}return}
 flag(String(b.build));self.BUDDY={build:b.build,scripts:b.scripts,log:b.log};BOOT.media=b.media;
 const page=new DOMParser().parseFromString(b.text['index.html'],'text/html');page.querySelectorAll('script').forEach(s=>s.remove());
 const css=document.createElement('style');css.textContent=b.text['style.css'];document.querySelector('link[href="style.css"]')?.replaceWith(css);
 document.title=page.title;document.body.innerHTML=page.body.innerHTML;
 for(const s of b.scripts){const e=document.createElement('script');e.textContent=b.text[s]+'\n//# sourceURL='+s;document.body.append(e)}
})();

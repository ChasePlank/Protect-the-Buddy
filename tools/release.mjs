// Works out whether the game files changed and, if so, raises the version number.
// The game compares this number with version.json on GitHub to know there is an update.
// Runs by itself on every push (see .github/workflows/version.yml), or by hand: node tools/release.mjs
import fs from 'node:fs';
const hash=u=>{let a=0x811c9dc5,b=0x1000193;for(const c of u){a=Math.imul(a^c,16777619);b=Math.imul(b^c,2246822519)+(b>>>13)|0}return(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')};
const scripts=['js/data.js','js/art.js','js/wardrobe.js','js/game.js','js/update.js'];
const voice=fs.readdirSync('voice').filter(f=>/\.(mp3|wav|ogg)$/i.test(f)).sort().map(f=>'voice/'+f);
const files=Object.fromEntries(['index.html','style.css',...scripts,...voice].map(p=>[p,hash(fs.readFileSync(p))]));
const notes=fs.readFileSync('whatsnew.txt','utf8').split('\n').map(s=>s.trim()).filter(Boolean);
let old={build:0};try{old=JSON.parse(fs.readFileSync('version.json','utf8'))}catch{}
const changed=JSON.stringify(old.files)!==JSON.stringify(files);
const build=old.build+(changed?1:0);
// keep the last 20 versions' notes, so someone who skipped a few still sees everything new
const log=[{build,notes},...(old.log||[]).filter(l=>l.build!==build)].slice(0,20);
fs.writeFileSync('version.json',JSON.stringify({build,log,scripts,files},null,1)+'\n');
fs.writeFileSync('js/version.js',`/* Written by tools/release.mjs. Don't edit. */\nself.BUDDY=${JSON.stringify({build,scripts,log})};\n`);
console.log(changed?`New version: ${build}`:`No game changes, still version ${build}`);

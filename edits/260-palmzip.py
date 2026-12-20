# Keep the codec in the same script as the game, including the offline copy.
# Tree-shake the installed dependency; no CDN, eval, worker or second runtime.
import subprocess
pzcode260=subprocess.run(['node_modules/.bin/esbuild','--bundle','--platform=browser','--format=iife','--global-name=codec260','--minify'],input="export {deflateSync,inflateSync,zipSync} from 'fflate'",capture_output=True,text=True,check=True).stdout
before(666,'/* fflate\n'+Path('node_modules/fflate/LICENSE').read_text()+'*/\n'+pzcode260+part('storage260.js'))
# Only the value of world slots changes. Keep their IDs, the synchronous
# save on exit and the original single-pending-snapshot autosave semantics.
edit(667,'return memory.has(k)?memory.get(k):localStorage.getItem(k)','return openSlot260(memory.has(k)?memory.get(k):localStorage.getItem(k))')
edit(668,'if(v.length>32768)',"if(v.length>32768||v.startsWith(prefix260))")
edit(1095,'const ok=store.set(slot,body);', 'const ok=store.set(slot,slotValue260(body));')
edit(1095,'''  idle(()=>{
   if(ready())commit147(AUTO,body);
   if(task===pending147)pending147=null
  })''','''  idle(async()=>{
   try{
    if(!ready())return;
    const value=await autoslot260(body);
    if(ready())commit147(AUTO,value)
   }finally{if(task===pending147)pending147=null}
  })''')
edit(1555,"if(e.key===null)slotBrief242.clear();else slotBrief242.delete(e.key)","if(e.key===null)slotBrief242.clear();else{slotBrief242.delete(e.key);if(!slotKeys260(e.key))memory.delete(e.key)}")
# A damaged value is not an empty slot. Keep the confirmation on replace,
# but don't let it prevent a backup of the remaining games.
edit(1555,'const v=store.json(k);if(!v)return null;', 'const v=store.json(k);if(!validSave181(v)){slotBrief242.set(k,null);return null}')
edit(1555,'const b={name:text(f?.name,', 'const b={size260:footprint260(k),name:text(f?.name,')
edit(1555,'${money(v.bank)} bank</span>', '${money(v.bank)} bank</span>${v.size260?`<small class="volume260">${v.size260}</small>`:\'\'}')
edit(1558,'if(store.get(k))slots.push', 'if(stored260(k))slots.push')
edit(1560,"occupied=!!r,desc=r?slotLine242(r,k):'Empty slot'", "occupied=!!r||stored260(k),desc=r?slotLine242(r,k):occupied?'<span class=\"alert242\">Unreadable · Restore a backup</span>':'Empty slot'")
edit(1563,'load?!occupied:', 'load?!r:')
edit(1563,'${occupied?download181(k,n)+btn',"${r?download181(k,n):''}${occupied?btn")
edit(1563,'store.del(k);back()', 'if(k===AUTO)cancel147();store.del(k);back()')
# Continue to use the v1 reader and transactional commit for older exports.
section(1567,'const download181=', ' const meta=x?.format===format181?',part('archive260.js')+"\nfunction parse181(raw){\n const x=typeof raw==='string'?json260(raw):raw;\n")
edit(1567,"find(([k])=>!store.get(k))","find(([k])=>!stored260(k))")
line(1567,src[1567-1].split('function import181(o){')[0]+part('restore260.js')+'\n'+part('backups260.js'))
edit(1476,'Export or import game saves and settings as JSON','Export or import PalmZip backups')
edit(1536,'Export JSON','Export PalmZip')
edit(1536,'Export all settings and game saves, or import a JSON file.','Pack games and preferences, or restore a PalmZip file.')
edit(1536,'Export or import JSON','Export or import PalmZip')
edit(1536,'save backup download settings profiles','save backup download settings profiles zip palmzip json identity')
edit(1565,'Import JSON','Import PalmZip')
edit(1565,'Export JSON','Export PalmZip')
edit(1565,'Use the download icon for one save, or Export PalmZip for your entire profile, including settings. Saves are stored in this browser.', 'Saves stay in this browser. Download one slot or pack several games and settings into a .palmzip file.')
edit(1550,'<h2>Workbench</h2>', '<h2>PalmZip backups</h2><p>Backups on the title screen and Save game use the same slots. Export a full profile or choose parts to download one compressed .palmzip file. Each slot, current session, preference set and named profile is a separate .identity inside it. Import the archive or select individual files. Older JSON saves still work. Review destinations before replacing a slot.</p><h2>Workbench</h2>')
edit(286,'</style>',part('backups260.css')+'\n</style>')
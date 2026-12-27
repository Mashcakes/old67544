# Beacon's on-demand library is independent of ticketed shoots and the
# station clock. b and n keys and the original household watch data stay put.
edit(1580,'function program43(key){',part('vault189.js')+'\n'+part('library189.js')+'''\nfunction program43(key){
 if(key[0]==='a')return archive189(key);''')
edit(1580,'function programKey56(k){',"function programKey56(k){\n if(typeof k!=='string')return false;\n if(k[0]==='a')return validArchive189(k);")
edit(1580,'if(f.lines)return cast69(f);', 'if(f.vault189!=null)return company189(f);\n if(f.lines)return cast69(f);')
edit(1580,'function next69(f){', '''function next69(f){
 if(f.vault189!=null)return nextArchive189(f);
 if(!f.lines&&f.series&&f.ep===3&&f.week<week69())return takeKey43(f.id,0,f.week+1);''')
edit(1580,"const pilot57=key=>key.replace(/_1_[123]$/,'_1_0');", "const pilot57=key=>key[0]==='b'?key.replace(/_([125])_[123]$/,'_$1_0'):key;")
edit(1580,"if(f.lines&&!released69(G,f.key)||playRestriction43(o)","if(!available189(f.key)||playRestriction43(o)")
edit(1580,"if(o.device==='tv')return !p.lot||!closestFixture(o.tuner82?screenKeys82:smart82)?'Use a working smart TV.':'';", "if(o.device==='tv')return !p.lot||!closestFixture(o.tuner82?screenKeys82:smart82)?'Use a working smart TV.':fault114('tv')||'';")
# Library profiles are opt-in. Existing homes use the shared profile, even
# when changing playable character. Never select a profile on their behalf.
section(1580,' const progress={},endings={};\n for(const k of Object.keys(x.progress','return {fruit:cloud', ''' const rooms189={};
 for(const [id,t] of Object.entries(x.rooms189||{}).slice(0,12))if(/^[a-zA-Z0-9_-]{1,32}$/.test(id)&&id!=='__proto__'&&t&&typeof t==='object')rooms189[id]=viewerData189(t);''')
edit(1580,'watch:list(x.watch,16).filter(programKey56),progress,endings,subtitles:x.subtitles!==false', "...viewerData189(x),rooms189,viewer189:text(x.viewer189,'',32)")
section(1580,'function checkGuide69(g){','function episode69(key,g=G){', '''function checkGuide69(g){
 const w=g.modern.web;
 if(!g.house.includes(w.viewer189))w.viewer189='';
 for(const s of [w,...Object.values(w.rooms189)]){
  s.watch=s.watch.filter(k=>available189(k,g));s.likes189=s.likes189.filter(k=>available189(k,g));
  for(const k of Object.keys(s.progress))if(!available189(k,g)){delete s.progress[k];delete s.endings[k]}
 }
}''')
edit(1580,'const keep=new Set([...w.watch,...Object.keys(w.progress).filter(k=>w.progress[k]>0&&w.progress[k]<.999)].map(pilot57));', '''const keep=new Set([w,...Object.values(w.rooms189||{})].flatMap(s=>[...s.watch,...Object.keys(s.progress).filter(k=>s.progress[k]>0&&s.progress[k]<.999)]).map(pilot57));''')
edit(1580,' const progress=web43().progress;', ' const progress=viewer189().progress;')
edit(1580,'const w=web43(),pos=w.progress[f.key]', 'const w=viewer189(),pos=w.progress[f.key]')
edit(1580,'const m=q.live.beacon,w=web43();', 'const m=q.live.beacon,w=viewer189();')
edit(1580,'web43().endings[f.key]', 'viewer189().endings[f.key]')
edit(1580,'web43().endings[m.key]', 'viewer189().endings[m.key]')
edit(1580,"else if(k==='e')web43().subtitles=!web43().subtitles;", "else if(k==='e'){viewer189().subtitles=!viewer189().subtitles;saveTimer=38}")
edit(1580,'const c=cue43(m),cc=web43().subtitles,record=', 'const c=cue43(m),cc=viewer189().subtitles,record=')
edit(1580,'delete web43().progress[f.key];delete viewer189().endings[f.key];', 'for(const s of [web43(),...Object.values(web43().rooms189||{})]){delete s.progress[f.key];delete s.endings[f.key]}')

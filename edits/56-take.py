# A Founders shoot uses the Beacon player, not a second copy of a film.
# Only the cast and three small direction choices outlive the live action.
after(1096,'if(isBroadcast43()){settleTime56(p.q[0]);if(G.over)return false}')
edit(1580,'paid:int(entry.paid,0,0,1000)','paid:int(entry.paid,0,0,1000),picks:readPicks56(entry.picks)')
edit(1580,'function fileRole54(f,fee){\n if(production54(f.key))return null;\n const faces=printCast54(G,f.key,p.id),paid=pay(fee','''function fileRole54(f,fee,take=null){
 if(production54(f.key)||!validReelKey54(f.key,G.day))return null;
 const picks=readPicks56(take?.picks);
 if(take&&(!picks||take.at<1||take.key!==f.key||!validTake56(take)))return null;
 const faces=take?.faces||printCast54(G,f.key,p.id),paid=pay(fee''')
edit(1580,'const role={key:f.key,owner:p.id,faces,day:G.day,paid};','const role={key:f.key,owner:p.id,faces,day:G.day,paid,picks};')
edit(1580,"(t.day?' · Filmed day '+t.day:' · Earlier save')", "(t.day?' · Filmed day '+t.day:' · Earlier save')+(t.picks?' · Ending '+(t.picks[2]?'B':'A'):'')")
edit(1580,'function cast54(f){\n const faces=production54(f.key)?.faces||printCast54(G,f.key);','function cast54(f,faces=production54(f.key)?.faces||printCast54(G,f.key)){')
edit(1580,'look:f.id===5?60:f.id===3?0:f.id===1?16:i?62:1','look:[[16,49],[40,52],[28,1],[41,66],[69,35],[60,59]][f.id][i]')
edit(1580,'const role=fileRole54(f,payday);','const role=fileRole54(f,payday,data.beacon);')
edit(1580,"skill(data.answer?'social':'art',.43);msg('Beacon TV','Look for your performance in '+f.title+'.');saveTimer=38;show('program43',{key:f.key})", """skill(role.picks[1]?'social':'art',.43);
   msg('Beacon TV','You earned '+money(role.paid)+' for '+f.title+'. Your scene is now on Beacon.');
   saveTimer=38;delete web43().progress[f.key];delete web43().endings[f.key];
   broadcastHUD43();show('program43',{key:f.key,wrapped:true})""")
section(1580,'function performance55(f){','function castingDesk43(){',part('take56.js'))
# The audience can sample the other ending without re-cutting the original.
section(1580,'const progress={};for(const [k,v] of Object.entries(x.progress','return {fruit:cloud(','''const progress={},endings={};
 for(const k of Object.keys(x.progress||{}).filter(programKey56).slice(-40)){
  progress[k]=num(x.progress[k],0,0,1);
  if(progress[k]>0&&progress[k]<.999&&typeof x.endings?.[k]==='boolean')endings[k]=x.endings[k]
 }''')
edit(1580,'watch:list(x.watch,16),progress,subtitles:', 'watch:list(x.watch,16).filter(programKey56),progress,endings,subtitles:')
edit(1580,'start,at:start,angle:false,alternate:!!(f.seed%2),', 'start,at:start,angle:false,picks:production54(f.key)?.picks,alternate:ending56(f,start),')
edit(1580,'w.progress[f.key]=1;changeNeed','w.progress[f.key]=1;delete w.endings[f.key];broadcastHUD43();changeNeed')
edit(1580,'w.progress[o.key]=0;redraw(true)','w.progress[o.key]=0;delete w.endings[o.key];redraw(true)')
edit(1580,'const m=q.live.beacon,w=web43();m.at=m.start+', '''const m=q.live.beacon,w=web43();
 // Put a resumed program first in Continue watching on every device.
 if(!m.listed){delete w.progress[m.key];m.listed=true}
 m.at=m.start+''')
edit(1580,'if(Object.keys(w.progress).length>40)delete w.progress[Object.keys(w.progress).find(k=>k!==m.key)];', '''if(Object.keys(w.progress).length>40){const old=Object.keys(w.progress).find(k=>k!==m.key);delete w.progress[old];delete w.endings[old]}''')
edit(1580,'if(G.heat||G.accident||p.ward||scene?.target){p.q.shift();hudTimer=0}', 'if(G.heat||G.accident||p.ward||scene?.target)stopScreen56()')
edit(1580,'!watching&&playing&&!!p?.q[0]?.elapsed&&p.q[0].live?.beacon','!watching&&playing&&(p?.q[0]?.elapsed||p?.q[0]?.live?.beacon?.filming)&&p.q[0].live?.beacon')
# Direct both the recorded scene and the stream through the same cues.
section(1580,'function screenKey43(k){','function renderFilm43(q){',part('monitor56.js')+'\n'+part('set56.js'))
section(1580,'function renderFilm43(q){',' tr();flat(0,-.04,1,100,80', '''function renderFilm43(q){
 const m=q.live.beacon,t=m.at,c=cue43(m),id=m.id,r=rng(m.seed),day=id===2||id===3||id===5,coast=id===1,diner=id===2,concert=id===4,sport=id===5;
 const marks=filmMarks56(m,c),approach=easeBody(portion(t,0,.19));
 filmCamera56(m,c,marks);filmLight56(m,day);markers=[];''')
edit(1580,'for(let i=-11;i<12;i++){\n  const z=-r(20,28)','if(!coast&&id!==3)for(let i=-11;i<12;i++){\n  const z=-r(20,28)')
edit(1580,"const carA={...makeCar(-6,id===3?16:18,3.9-(id===3?2.1:1.4)*approach,-3.21,-PI/2,id===3?'#b63530':'#edac56'),showroom:true,displaySize:1};vehicle(carA,false)","pictureCar56(id,approach)")
section(1580,' for(let i=0;i<2;i++){\n  const departing=!!m.alternate',' tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)',' tr();dressSet56(m);performCast56(m,c,marks);')
edit(2554,"if(act==='round53')clubHands53(side,elbow,hand,bob,wide);", "if(act==='round53')clubHands53(side,elbow,hand,bob,wide);if(f.onScreen56)screenArms56(f.onScreen56,side,elbow,hand,bob,wide);")
edit(2554,' const face=[.04,.56,-.19', ' if(f.onScreen56){e=f.onScreen56.emotion;force=f.onScreen56.force}\n const face=[.04,.56,-.19')
edit(2554,"const talk=['speak','talk','laugh','dial','call'].includes(act)","const talk=f.onScreen56?.speaking||['speak','talk','laugh','dial','call'].includes(act)")
edit(1654,'if(v.beacon)watchProgress43(q,progress);','if(v.beacon?.filming)return roll56(q);if(v.beacon){watchProgress43(q,progress);if(p.q[0]!==q)return}')
# The last tick of a film has already advanced the clock in the action queue.
after(2958,'const onScreen56=!!isBroadcast43();')
edit(2987,'if(!cheats.clock&&(!p.q[0]?.elapsed', 'if(!onScreen56&&!cheats.clock&&(!p.q[0]?.elapsed')
edit(2965,'if(move>.12&&!liveMatch()&&!bout53())','if(move>.12&&!liveMatch()&&!bout53()&&!isBroadcast43())')
edit(3107,'if(ui.length||!playing||exchange||G.surrender)return;', 'if(ui.length||!playing||isBroadcast43()||exchange||G.surrender)return;')
edit(1580,'<div class="picture43"><i></i>', '<div class="picture43">${printArt55(f)}')
edit(1580,'style="--color:${featured.d[4]}"><small>PALMERA', 'style="--color:${featured.d[4]}">${printArt55(featured)}<small>PALMERA')
edit(1580,'style="--color:${tone}"><small>${genre}', 'style="--color:${tone}">${printArt55(f)}<small>${genre}')
edit(1580,'if(pct>0)body+=bar(pct>=.999?', 'if(o.wrapped&&production54(o.key)?.owner===p.id)body=wrapSlip56(production54(o.key))+body;\n if(pct>0)body+=bar(pct>=.999?')
edit(1580,'o.key=takeKey43(f.id,i,f.week);redraw()', 'o.wrapped=false;o.key=takeKey43(f.id,i,f.week);redraw()')
edit(1580,"btn('Casting calls',()=>show('roles43')", "btn('Casting calls',()=>show('roles43',{device:o.device})")
edit(1580,"if(!c&&!wrapped&&today&&G.h>17)body+=", "body+=filmography56(o.device);\n if(!c&&!wrapped&&today&&G.h>17)body+=")
edit(1580,'<p class="syn55">${f.d[5]}</p>', '<p class="syn55">${f.d[5]}</p>${walk?\'<p class="instructions55">Choose three lines on camera or simulate the rest. Only a finished scene earns the credit and fee.</p>\':\'\'}')
edit(1551,'The separate screen test still pays once a day.</p>', 'The separate screen test still pays once a day.</p><p>Choose three lines on set. The third directs the ending. Pick a line with E or R, use V for a close-up, Space to simulate remaining lines, or X to leave without a fee or credit. Completed performances appear under Acting → My performances. The audience can try another ending without changing your recording.</p>')
edit(286,'</style>',part('take56.css')+'\n</style>')
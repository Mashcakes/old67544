# Give water a location. The old listener used the same mono generator for
# every room, rain, rail and surf. Its address check started a block inland.
# Keep the train on its existing clock. Never run a second flow simulation.
section(700,'let air119=null;','function foley119(k){',part('water459.js')+'\n')
edit(719,'tick,cue440,sole458,transport211','tick,cue440,sole458,fixture459,transport211')
edit(719,'reset(){clear441();','reset(){reset459();clear441();')
edit(1889,'function routineCue123(q,u,v){','function routineCue123(q,u,v,a){')
edit(1889,'if(a===p&&dt>0)routineCue123(q,prev/q.total,q.elapsed/q.total);', 'if(dt>0&&(a===p||a.lot&&a.lot===p.lot&&q.station))routineCue123(q,prev/q.total,q.elapsed/q.total,a);')
section(1889,' const cue=cue334(q,p);if(cue&&(crossed(cue.off)', '\n}', ''' const cue=cue334(q,a);
 if(cue&&(crossed(cue.off)||crossed(cue.on)))Sound.fixture459(a,q,'cloth');
 if(q.kind==='toilet'){
  if(crossed(q.flow331?.windows[0]?.[0]??.721))Sound.fixture459(a,q,'flush')
 }else if(q.flow331?.windows.some(([i,j])=>crossed(i)||crossed(j))){
  Sound.fixture459(a,q,q.flow331.windows.some(([i])=>crossed(i))?'on':'off')
 }else if(q.wash123&&(crossed(.133)||crossed(.427)))Sound.fixture459(a,q,'jar')''')
# Wind, shore birds and a breaking wave must agree on where the beach is.
# Keep inland foliage out of the bass band used by the surf.
edit(700,'coast=cl((seaward(q)-366)/74,0,1)', 'coast=l?0:coast459(q)')
edit(700,'273+wind*307+152*gust,window*(.026+coast*.057+leaf*.119)*gust,sin(t*.46)*.46,.155', '697+wind*423+68*gust,window*(.007+coast*.015+leaf*.039)*gust,cl(sin(.48-e.yaw)*.47,-.47,.47),.185')
edit(700,'const x=r(-.82,.82),v=window*r(.009,.022);', 'const x=coast>.39?shorePan459(q):r(-.82,.82),v=window*r(.009,.022);')
edit(700,'const pos=furnPos(f),phase=phase184(v),g=level*cl(1-dist(p,pos)/11,0,1),a=pan(pos);','const pos=furnPos(f),phase=phase184(v),room=position458(pos),g=level*Math.sqrt(room.gain),a=room.pan;')
edit(700," const side=eating?.183:r(-.89,.89),loud=eating?.044:.022,f=r(1900,3010);", " const source=eating?activity.station&&!activity.annex?furnPos(activity.station):p:guests.find(a=>!a.gone&&!a.down&&a.role!=='Staff');\n  if(!source)return;const room=position458(source);\n  const side=room.pan,loud=room.gain*(eating?.044:.022),f=r(1900,3010);")
# Take the first sip after filling the glass.
edit(700,"if(eating&&activity.kind==='drink'){", "if(eating&&activity.kind==='drink'){\n  if(activity.flow331&&activity.elapsed/activity.total<.38)return;")

# RECOVERED, not the author's original scripts. Stages 334-336 were built into
# "Latest Build (standalone)/asstra beta a4-1.html" but their numbered edits were
# never saved. This file is the exact net difference between the stage-333
# palmera.html (edits 1-333) and that build, written as ordinary edit() calls.
#
# What is reliable
# - Applied in order to the stage-333 text, these 57 edits reproduce the latest
#   palmera.html byte for byte. Every "old" string occurs exactly once at the
#   moment it is applied, so no edit can touch a second place.
# - Slot numbers: with the original HTML restored, python3 edits/assemble.py
#   runs every edit here through its own assert and writes a palmera.html
#   byte-identical to the latest build's (fflate 0.8.2, esbuild 0.28.2).
#
# What could not be recovered
# - The three stages as separate steps. Later stages rewrote lines of earlier
#   ones, so only the combined result exists. Do not split this file by guess.
# - Stage titles, estimates, checks run and next steps. See Memory/HANDOFF.md.
#
# Identifiers by the stage number they carry
#   334  layers334 cue334 baseAt334 changed334 base334 core334 try334 laid334
#        heel334 stow334 fold334 after334 pose334
#   335  setAside335 sample335
#   336  setChange336 segment336 cut336 from336 handoff336 hand336 foldArms336
#        bagBase336
# Removed by these stages: folded245, changeLayers245, and the spa123 / dry304
# render flags.

# --- slot 790 · Body climate: clothes that are set aside neither insulate nor stay damp on the body
edit(790,r''' const felt=q.feel+layer.warmth,hot=cl((felt-26)/7,0,1.93),chill=cl((18-felt)/8,0,1.76);''',
 r''' const folded=setAside335(a),felt=q.feel+(folded?0:layer.warmth),hot=cl((felt-26)/7,0,1.93),chill=cl((18-felt)/8,0,1.76);''')
edit(790,r''' if(!swim){''',
 r''' if(folded)b.wet=Math.max(0,b.wet-h*15.4*q.evap*layer.speed);
 else if(!swim){''')
edit(790,r''' const damp=b.wet*.01,wetCold=damp*cl((26-felt)/8,0,1.51);''',
 r''' const damp=folded?0:b.wet*.01,wetCold=damp*cl((26-felt)/8,0,1.51);''')
edit(790,r''' logMemory(name+' · '+l.n,'inspired');saveTimer=39''',
 r''' logMemory(name+' · '+l.n,'inspired');saveTimer=39
}
function setAside335(a){
 let q=a===p?a.q?.[0]:residentSteps.get(a);
 if(!q?.elapsed)return false;
 if(q.cut336)q=segment336(q);
 const cue=cue334(q,a);if(cue?.zone!==2)return false;
 // Sample the interval being metered, not the last rendered frame. Outside
 // advance(), use the exact same phase as the body and the camera.
 return baseAt334(cue,q.flow331?.sample335??q.elapsed/q.total)''')

# --- slot 1169 · Daily hygiene: no outfit soil while it is set aside
edit(1169,r''' b.soil+=h;''',
 r''' if(!setAside335(a))b.soil+=h;''')

# --- slot 1535 · Wardrobe: route outfit changes through setChange336; draw finish from the incoming copy (try334)
edit(1535,r''' if(p.q[0])p.q[0].changing=f''',
 r''' if(p.q[0])setChange336(p.q[0],f)''')
edit(1535,r''' const t=b?.model97===f?b.finish97:preview&&current()?.id==='look'?match96(f,'look'):piece97(faceActors.get(f));''',
 r''' const t=b?.model97===f?b.finish97:preview&&current()?.id==='look'?match96(f,'look'):f.try334!==undefined?f.try334:piece97(faceActors.get(f));''')

# --- slot 1551 · City guide text
edit(1551,r''', including in mirrors. Only a temporary, opaque base layer is used while washing. It clears when they finish dressing. Choose a quick rinse, ''',
 r''', including in mirrors. The camera filter comes on before clothes come off and fades once you’re dressed. Your clothes can dry while set aside and won’t collect sweat. Lay out a dry outfit for afterward or put your own clothes back on. Changing only shoes or accessories leaves your outfit on. Cancelling keeps the original outfit. Choose a quick rinse, ''')

# --- slot 1741 · Laundry wear, stains and soil follow the same set-aside rule; salon restyle uses setChange336
edit(1741,r'''function stale183(a){return G?.flags?.motives&&a?.f?soilLevel183(a.linen79?.pieces?.[worn96(a)]):0}''',
 r'''function stale183(a){return G?.flags?.motives&&a?.f&&!setAside335(a)?soilLevel183(a.linen79?.pieces?.[worn96(a)]):0}''')
edit(1741,r''' const a=faceActors.get(f);if(!a||a.f.look!==f.look||!washPiece79(a,worn96(a))?.spot)return;''',
 r''' const a=faceActors.get(f);if(!a)return;
 const id=f.try334!==undefined?f.try334?.id:a.f.look===f.look?worn96(a):null;
 if(id==null||!washPiece79(a,id)?.spot)return;''')
edit(1741,r'''   if(a!==p||!cheats.fresh218)soil183(a,item,dt,sleep===a);else{item.use=0;item.odor183=0}''',
 r'''   if(a===p&&cheats.fresh218){item.use=0;item.odor183=0}else if(!setAside335(a))soil183(a,item,dt,sleep===a)''')
edit(1741,r'''  if(v.exposure+1e-6<delay||item.spot)continue;''',
 r'''  if(v.exposure+1e-6<delay||item.spot||setAside335(a))continue;''')
edit(1741,r''' if(p.q[0]?.kind==='styleUp')p.q[0].changing=next''',
 r''' if(p.q[0]?.kind==='styleUp')setChange336(p.q[0],next)''')

# --- slot 1889 · Action clock, privacy cue table (layers334), render copy (dress123/adjust245), body core, hand-off and bag props
edit(1889,r'''// Only rooms that are actually partitioned, including a pocket door,''',
 r'''// Everything here is evaluated in pose time, including on a paused frame.
// A folded shirt changes hands at waist height, not on the character mesh.
function setChange336(q,next){
 q.changing=next;
 if(!changed334(p,next))return;
 const seconds=4.25;
 if(q.kind==='vanity'){
  // A salon visit can include rewearing an owned outfit. The cut finishes
  // in the chair; only the standing change that follows needs the mosaic.
  const styled={...p.f,pal:{...p.f.pal,hair:next.pal.hair}};
  for(const k of ['hair','beard','streak','scalp241'])styled[k]=next[k];
  q.cut336={at:q.total,styled};q.total+=seconds
 }else if(q.kind==='styleUp')q.total=Math.max(q.total,seconds)
}
// A local clock for the two poses, not a second queued action or purchase.
function segment336(q){
 const {at,styled}=q.cut336;
 return q.elapsed<at?{...q,cut336:null,total:at,changing:styled}:
  {...q,cut336:null,kind:'styleUp',elapsed:q.elapsed-at,total:q.total-at,from336:styled}
}
const bagBase336={trail:-.016,pack:.052,mini:.16,roller:.081,sling:.153,duffel:-.19,satchel:-.117,tote:-.13,belt:.018};
function handoff336(a,m,q){
 const c=m.cue334,u=m.u,bath=c===layers334.bath,fold=m.stow334;
 if(!bath){
  const give=u<.45,lift=give?1-easeBody(portion(u,.19,.45)):easeBody(portion(u,.45,c.on));
  const carry=give?easeBody(portion(u,c.off,.24))*easeBody(1-portion(u,.346,.45)):
   easeBody(portion(u,.45,.541))*easeBody(1-portion(u,.644,c.on));
  m.hand336={lift,carry,reach:m.ease,pal:(give?a.f:q.changing).pal}
 }else{
  const t=u<.5?u/c.off:(1-u)/(1-c.on);
  if(t<1.13)m.hand336={lift:easeBody(1-abs(t-.79)),carry:0,reach:easeBody(Math.min(t,1.13-t)*3)}
 }
 if(!fold||bath&&!m.f)return;
 const kit=a===p?G.carry:bag322(a.f,m.kind),wear=kit?.wear;
 const b=bath?furnPos(m.f):a,angle=bath?m.f.r*PI/2:a.a;
 const x=bath?m.f.k==='shower2'?-.751:-.433:.416,z=bath?m.f.k==='shower2'?.787:.719:-.235;
 // Meet the moving rig at either end of the transfer. In between, these
 // items stay anchored to the dry floor even while the actor steps away.
 const moveTo=(v,k,h=1)=>tr(mix(m.x,v.x,k),mix(m.z,v.z,k),m.a+ad(m.a,angle)*k,0,h);
 if(m.base334){
  const shoes=bath||u<.45?a.f:q.changing,pair=shoes.pal.shoes;
  const k=easeBody(Math.min(u-c.off,c.on-u)/.043);
  moveTo(b,k);
  for(const s of [-1,1]){
   const side=mix(.118*s*frameWidth(a.f),x+.092*s,k),depth=mix(-.053,z+.039,k),h=shoes.shoes===3?.145:.085;
   box(side,.04,depth,.132,.026,.251,tint(pair,.54));
   tapered(side,.063,depth,.129,h,.237,.11,.161,pair,0,0,.024)
  }
 }
 tr(b.x,b.z,angle);
 if(bath){
  box(x,.576,z,.394,.039,.263,'#956446');
  for(const s of [-1,1])box(x+.139*s,.041,z,.035,.537,.121,'#554441')
 }
 // Fold the last outfit under the fresh one. For bathing both copies stay
 // on the dry side and the clean one is only lifted when getting dressed.
 const stackZ=bath?z:z-.237;
 let y=bath?.615:.045;
 const pile=(shirt,pants,accent,amount)=>{
  if(amount<.002)return;
  box(x,y,stackZ,.328,.045*amount,.218,pants);
  box(x,y+.042*amount,stackZ,.318,.045*amount,.213,shirt);
  box(x,y+.087*amount,stackZ,.289,.01*amount,.036,accent);y+=.097*amount
 };
 const old=a.f.pal,wet=1-(a.bio?.wet||0)*.0037;
 pile(tint(old.shirt,wet),tint(old.pants,wet),old.accent,fold*(bath?1:easeBody(portion(u,.346,.45))));
 if(!bath||m.laid334){
  const colors=bath?m.laid334.colors:colors96(q.changing,'look');
  pile(...colors,fold*(bath?1:1-easeBody(portion(u,.45,.541))))
 }
 if(wear&&wear!=='none'){
  // Lower the same model and straps instead of deleting the equipped bag.
  const bottom=bagBase336[wear]??0;
  const side=['tote','duffel','satchel'].includes(wear),front=wear==='sling'||wear==='belt';
  const pos=localPoint(a,(bath?.391:-.393)+(side?.293:0),side?.084:front?-.183:.227);
  const height=a.f.height,hip=mix(.815+m.heel334*.01/height,(.044-bottom)/height,fold);
  moveTo(pos,fold,height);
  carriedBag(a.f,mix(frameWidth(a.f),.87,fold),hip,hip+mix(.545,side?.254:.391,fold),0,a===p?null:kit)
 }
 tr()
}
function foldArms336(m,s,e,h,bob,w){
 const {lift,carry,reach,pal}=m.hand336;
 const span=.118+.092*lift,y=.924+.405*lift+bob,z=-.421+.176*lift;
 const elbow=[s*w*(.301+.065*lift),1.017+bob+.191*lift,-.178+.112*lift];
 const hand=[s*span,y,z];
 for(let i=0;i<3;i++){e[i]=mix(e[i],elbow[i],reach);h[i]=mix(h[i],hand[i],reach)}
 if(s>0&&carry>.01){
  const drape=(.106+.173*lift)*carry;
  tapered(0,y-drape,z,2*span+.012,drape,.066,2*span,.054,pal.shirt,0,0,.025);
  box(0,y-drape+.008,z-.034,span*1.89,.018*carry,.014,pal.accent);
  for(const side of [-1,1])link([side*span,y,z],[side*span*.963,y-drape,z-.032],.014*carry,tint(pal.shirt,.76),.017*carry,5)
 }
 return true
}
// Only rooms that are actually partitioned, including a pocket door,''')
edit(1889,r''' const v=q.flow331,goal=cl(q.elapsed/q.total,0,1),clock=v.clock&&q.duration>0;''',
 r''' const v=q.flow331,goal=cl(q.elapsed/q.total,0,1),clock=v.clock&&q.duration>0;
 const change=clock&&bath123(q.kind)?layers334.bath:null;''')
edit(1889,r'''   u=Math.min(goal,v.u+Math.max(.000002,step)/q.duration)''',
 r'''   u=Math.min(goal,v.u+Math.max(.000002,step)/q.duration);
   if(change)u=Math.min(u,v.u<change.off?change.off:v.u<change.on?change.on:1)''')
edit(1889,r'''  v.u=u;
  if(clock&&h>1e-6){advance(h);if(G.over||a.q[0]!==q)return ''}''',
 r'''  const mid=(v.u+u)*.5;v.u=u;
  if(clock&&h>1e-6){
   if(change){v.sample335=mid;try{advance(h)}finally{v.sample335=null}}
   else advance(h);
   if(G.over||a.q[0]!==q)return ''
  }''')
edit(1889,r''' if(u<.094)return deep&&u>=.047?'Fill bath':'Set clothes aside';''',
 r''' if(u<layers334.bath.off)return deep&&u>=.047?'Fill bath':'Set clothes aside';''')
edit(1889,r''' if(u>.921)return 'Get dressed';if(u>.839)return 'Dry off';''',
 r''' if(u>=layers334.bath.on)return 'Get dressed';if(u>.839)return 'Dry off';''')
edit(1889,r'''let veil304=0;''',
 r'''let veil304=0;
// All cameras sample the action clock. No wardrobe ID, saved actor flag or
// render-pass counter represents a temporary body. Zone 1 is lap only.
const layers334={
 bath:{zone:2,start:.031,off:.103,on:.922,end:.987},
 change:{zone:2,start:.064,off:.17,on:.707,end:.932},
 adjust:{zone:1,start:.038,off:.116,on:.878,end:.951}
};
const baseAt334=(cue,u)=>u>=cue.off&&u<cue.on;
function changed334(a,next){
 // The store doesn't issue the ID for a new size or dye until checkout.
 // A second physical copy can also have the same cut, fit AND colors.
 const was=a.f;
 return next.look!==was.look||(next.copy96??next.look)!==worn96(a)||
  (next.wear110??targetSize110(next))!==(was.wear110??targetSize110(was))||
  colorSlots96.look.some(k=>next.pal[k]!==was.pal[k])
}
function cue334(q,a){
 if(bath123(q.kind))return layers334.bath;
 if(q.kind==='toilet')return layers334.adjust;
 if(q.kind==='styleUp'&&q.changing&&changed334(a,q.changing))return layers334.change
}''')
edit(1889,r''' const change=q.kind==='styleUp'&&q.changing&&(q.changing.copy96??q.changing.look)!==worn96(a);
 const span=bath123(q.kind)?[.048,.976,2]:q.kind==='toilet'?[.038,.951,1]:change?[.064,.932,2]:null;
 if(!span)return 0;
 const [begin,end,part]=span;
 m.privacy304=easeBody(Math.min(m.u-begin,end-m.u)/.043);
 return m.privacy304>0?part:0''',
 r''' const cue=!m.other&&cue334(q,a),u=m.u;
 if(q.changing&&!m.other){
  m.after334=u>=(cue?cue.on:.52);
  if(!cue&&q.kind==='styleUp'&&q.changing.shoes!==a.f.shoes){
   m.heel334=heelGain(m.after334?q.changing:a.f)*easeBody(abs(u-.52)/.145)
  }
 }
 if(!cue)return 0;
 const {zone,start,off,on,end}=cue,fade=.043;
 // Both switches fall inside the fully pixelated part of the sequence.
 // The game can skip frames or repeat a pose in a mirror without toggles.
 m.privacy304=easeBody(Math.min(u-start,end-u)/fade);
 m.base334=m.privacy304===1&&baseAt334(cue,u)?zone:0;
 if(zone===2){
  m.cue334=cue;
  m.stow334=easeBody(Math.min((u-start)/(off-start),(end-u)/(end-on)));
  m.heel334=heelGain(m.after334?q.changing:a.f)*(1-m.stow334);
  // Ease the color of the last/first fabric samples under the filter, not
  // the opacity of the character. Never draw two overlapping body meshes.
  if(!m.base334&&m.privacy304===1){
   const gap=u<off?off-u:u-on,span=u<off?off-start-fade:end-on-fade;
   m.fold334=easeBody(1-gap/Math.min(span,.067))
  }
 }
 return m.privacy304>0?zone:0
}
function dress123(a,f,m,q){
 const bath=bath123(q.kind),wc=q.kind==='toilet';
 if(f===a.f||!m.cue334&&!wc&&!q.wash123)return;
 f.private123=!!(m.stow334||wc||q.wash123);
 if(wc){f.shoes=a.f.shoes;return adjust245(a,f,m)}
 if(!m.cue334)return;
 if(bath&&a===p&&q.extra?.out245!=null&&q.extra.out245!==worn96(a)&&loose245()){
  const next=piece97(a,q.extra.out245)||q.extra.robe245;
  if(!blocked245(next)&&(atShelf()||bagLimit(G.carry.wear,{...a.f,look:next.model})>=Math.min(bagLimit(),usedSpace(G.inv))))m.laid334=next
 }
 if(m.base334===2){
  // Fit without garment ease. Preserve the actor, rig, medical supports
  // and pose; the renderer bypasses the outfit rather than equipping one.
  f.wear110=null;f.jewel=f.wrist=f.frames=0;f.shades=false;
  if(f.hair===5)f.hair=4;
  if(bath)f.makeup=0;
  return
 }
 if(bath){
  for(const k of ['hair','frames','shades','wrist','jewel','shoes'])f[k]=a.f[k];
  if(m.laid334&&m.u>=m.cue334.on){
   f.pal={...f.pal};paintItem96(f,'look',m.laid334)
  }
 }
 // Render wear, stains and tailoring from the incoming copy during the
 // last pose. The queued completion still owns the only wardrobe write.
 if(m.u>=m.cue334.on&&changed334(a,f)){
  f.try334=m.laid334||(a===p&&a.rack96&&match96(f,'look'))||null
 }
 if(m.fold334){
  f.pal={...f.pal};
  for(const k of colorSlots96.look)f.pal[k]=blend(f.pal[k],f.pal.skin,m.fold334)
 }
}
// Preserve the real top and shoes during a bathroom visit. Trouser folds
// are anchored at the knees, not simulated by switching into shorts.
function adjust245(a,f,m){
 if(m.base334!==1||!seatedVisit(a)||[5,7,9,12,13,19,27,29,36,37,42,44,48,50,55,58,64,75,robe245].includes(f.look))return;
 const k=easeBody(portion(m.u,.088,.192))*easeBody(portion(1-m.u,.088,.16));
 f.cuff245={k,c:a.f.pal.pants,short:[15,24,30,31,61,67,70,71,72,73,77].includes(f.look)}
}
// A closed, featureless low-poly core. Use the same vertex transform as the
// joints, including frame width, posture, body depth and the mirror plane.
// It is emitted ONLY inside the fully tagged part of the privacy pass.
function core334(hip,w,waist,shoulder,should,skin,whole){
 let last;
 const ring=(y,rx,rz)=>{
  const row=[];
  for(let j=0;j<10;j++){
   const a=TAU*(j+.5)/10;
   row.push(pt(rx*sin(a),y,-rz*cos(a)))
  }
  if(last)for(let j=0;j<10;j++){
   const k=(j+1)%10;quad(last[j],last[k],row[k],row[j],skin,.89+.085*sin((j+1)*TAU/10))
  }else polygon(row,skin,.84);
  last=row
 };
 ring(hip-.035,.182*w,.113);ring(hip+.046,.221*w,.145);ring(hip+.138,waist,.143);
 if(whole){
  bodyFit48.top148=true;
  ring(hip+.232,mix(waist,shoulder,.37),.145);ring(should-.108,shoulder*.943,.151);
  ring(should-.008,shoulder,.133);ring(should+.055,.113,.1)
 }
 polygon(last,skin)''')
edit(1889,r''' if(ui.length||rate>2||v>=1||q.live)return;''',
 r''' if(ui.length||rate>2||v>=1||q.live)return;
 if(q.cut336){
  const prev=u*q.total-q.cut336.at;q=segment336(q);
  if(q.kind!=='styleUp')return;
  u=prev/q.total;v=q.elapsed/q.total
 }''')
edit(1889,r''' if(bath123(q.kind)&&(crossed(.114)||crossed(.91)))Sound.play('cloth123');''',
 r''' const cue=cue334(q,p);if(cue&&(crossed(cue.off)||crossed(cue.on)))Sound.play('cloth123');''')
edit(1889,r'''}
function dress123(a,f,m,q){
 const wc=q.kind==='toilet',bath=bath123(q.kind);
 if(!wc&&!bath&&!q.wash123)return;
 // Only drawStep's render copy is touched. Interruption and fast-forward
 // cannot equip temporary textiles, recolor a purchased outfit or lose gear.
 if(f===a.f)return;
 const u=m.u;f.private123=true;f.pal={...f.pal};
 if(wc)return adjust245(a,f,m);
 if(bath&&u>.915&&q.extra?.out245!=null){
  const t=piece97(a,q.extra.out245)||q.extra.robe245;
  if(t&&!damp183(washPiece79(a,t.id)))paintItem96(f,'look',t)
 }''',
 r'''}''')
edit(1889,r'''
 if(!bath)return;
 if(u<.094||u>.923){
  for(const k of ['hair','frames','shades','wrist','jewel','shoes'])f[k]=a.f[k];
  return
 }
 f.look=31;f.shoes=5;f.spa123=true;f.wear110=targetSize110(f);f.dry304=u>.796;f.wrist=f.jewel=f.makeup=f.frames=0;f.shades=false;
 const dry=f.dry304,cloth=dry?'#f2d6ae':'#adaeaf';f.pal.shirt=f.pal.pants=cloth;f.pal.accent=dry?'#a86657':'#529397';
 if(a.f.hair===5)f.hair=4
}''',
 r'''''')
edit(1889,r'''// Visible outer garments move over an opaque lounge base. Use joint-relative
// folds so the cuffs follow the actor even on a rotated, seated pose.
function adjust245(a,f,m){
 const u=m.u;f.shoes=a.f.shoes;
 const k=mix(0,1,easeBody(portion(u,.03,.177))*easeBody(portion(1-u,.03,.155)));
 if(k<.08)return;
 const skirt=[5,7,9,12,13,19,27,29,36,37,42,44,48,50,55,58,64,75,robe245].includes(f.look);
 if(skirt){if(seatedVisit(a)&&k>.45)f.look=7;return}
 const jacket=[0,2,3,6,8,14,20,21,23,25,34,38,43,46,47,49,52,74,76].includes(f.look);
 if(jacket&&k>.24){f.look=1;f.pal.shirt=a.f.pal.accent}
 if(!seatedVisit(a))return;
 const short=[15,24,30,31,61,67,71,73,77].includes(a.f.look);
 f.cuff245={k,c:a.f.pal.pants,short};f.look=15;f.pal.pants='#303647'
}''',
 r'''''')
edit(1889,r'''function folded245(f,m,bath){
 const t=m.f,b=furnPos(t);tr(b.x,b.z,t.r*PI/2);
 const x=bath?m.f.k==='shower2'?-.751:-.433:.394,z=bath?(m.f.k==='shower2'?.787:.719):.602,y=bath?.615:.036;
 if(bath){
  box(x,y-.039,z,.394,.039,.263,'#956446');
  for(const side of [-1,1]){
   box(x+.139*side,.041,z,.035,y-.078,.121,'#554441');
   box(x+.094*side,.053,z+.048,.115,.093,.238,f.pal.shoes||'#3d4146')
  }
 }
 box(x,y,z,.332,.051,.227,f.pal.pants);box(x,y+.048,z,.315,.058,.214,f.pal.shirt);
 box(x,y+.106,z,.285,.012,.038,f.pal.accent);tr()
}
function changeLayers245(a,f,m,q){
 const u=m.u;if(u<=.107||u>=.88)return;
 f.pal={...f.pal};f.private123=true;
 if(u>.214&&u<.72){f.look=31;f.spa123=true;f.jewel=f.wrist=0;f.shoes=5;f.pal.pants='#303647';f.pal.shirt='#cad4d1';f.pal.accent='#599895'}
 else if(u<.214)f.look=1;
 if(m.f)folded245(u<.47?q.changing:a.f,m,false)
}''',
 r'''''')
edit(1889,r''' if(kind==='styleUp')roll=.047*sin(u*PI*4)*sit;''',
 r''' if(kind==='styleUp'){roll=.047*sin(u*PI*4)*sit;tilt=.117*easeBody(1-abs(u-.448)/.224)*sit}''')
edit(1889,r''' if(!q.elapsed)return (q.station&&!q.annex?'Walking · ':'')+q.label;''',
 r''' if(!q.elapsed)return (q.station&&!q.annex?'Walking · ':'')+q.label;
 if(q.cut336)q=segment336(q);''')
edit(1889,r'''kind==='styleUp')return q.changing&&q.changing.copy96!==worn96(p)?v<.17?'Remove outerwear':v<.41?'Fold clothes':v<.63?'Base layers':v<.86?'Get dressed':'C''',
 r'''kind==='styleUp')return cue334(q,p)?v<layers334.change.off?'Remove outerwear':v<.45?'Fold clothes':v<.63?'Unfold outfit':v<.86?'Get dressed':'C''')
edit(1889,r'''function routinePoseAt(a,q,other=false){''',
 r'''function routinePoseAt(a,q,other=false){
 if(q.cut336)q=segment336(q);''')
edit(1889,r'''h123(q.kind)?Math.min(u-.103,.922-u)*7.7:q.seat244&&q.liv''',
 r'''h123(q.kind)?Math.min(u-layers334.bath.off,layers334.bath.on-u)*7.7:q.seat244&&q.liv''')
edit(1889,r''' return {...mid,cycle330:q.extra?.cycle330,y,a:a.a+ad(a.a,yaw)*ease,drop,bend,tilt,roll,move,eyesShut,kind,u,t,beat,ease,f,other,action:q.live?.plant259?'plant259':q.kind,sipTime,sit}''',
 r''' const pose334={...mid,cycle330:q.extra?.cycle330,y,a:a.a+ad(a.a,yaw)*ease,drop,bend,tilt,roll,move,eyesShut,kind,u,t,beat,ease,f,other,action:q.live?.plant259?'plant259':q.kind,sipTime,sit};
 pose334.cover285=coverage285(q,pose334,a);return pose334''')
edit(1889,r'''function routineArm(m,f,act,s,e,h,bob,w){''',
 r'''function routineArm(m,f,act,s,e,h,bob,w){
 if(m?.hand336)return foldArms336(m,s,e,h,bob,w);''')
edit(1889,r'''function drawStep(a,q,other=false){''',
 r'''function drawStep(a,q,other=false){
 if(q.cut336)q=segment336(q);''')
edit(1889,r''' const styl=q.changing&&m.u>.52?q.changing:a.f,relax=quiet||q.kind==='toilet'||q.wash123||['bed','bed2','bike','yoga','exercise','weights','groomLeg','footRest'].includes(q.kind);const f=rememberActor(a,q.live?.custody?{...styl,pal:{...styl.pal}}:relax||tieBack||q.changing?{...styl}:styl);if(relax)f.shoes=5;''',
 r''' const styl=m.after334?q.changing:q.from336||a.f,relax=quiet||q.kind==='toilet'||q.wash123||['bed','bed2','bike','yoga','exercise','weights','groomLeg','footRest'].includes(q.kind);const f=rememberActor(a,q.live?.custody?{...styl,pal:{...styl.pal}}:relax||tieBack||q.changing?{...styl}:styl);if(relax&&!(q.kind==='vanity'&&q.changing))f.shoes=5;''')
edit(1889,r''' dress123(a,f,m,q);
 m.cover285=coverage285(q,m,a);
 if(!other&&q.kind==='styleUp'&&m.cover285)changeLayers245(a,f,m,q);
 else if(!other&&washing&&bath123(q.kind)&&m.f&&m.u>.094&&m.u<.923)folded245(a.f,m,true);''',
 r''' dress123(a,f,m,q);if(m.cue334)handoff336(a,m,q);
''')
edit(1889,r'''// Public sites without a mapped bathroom share this private, fully clothed''',
 r'''// Public sites without a mapped bathroom share this private, camera-filtered''')
edit(1889,r''' if(camMode!==1)drawStep(p,q);renderMeshes([finishMesh(true)]);develop328()''',
 r''' bodyEye108=camMode===1;
 try{drawStep(p,q)}finally{bodyEye108=false}
 renderMeshes([finishMesh(true)]);develop328()''')

# --- slot 2554 · Character mesh: draw the body core instead of the outfit while base334 is set
edit(2554,r''' const rain183=act==='preview'||f.spa123?0:cl((faceActors.get(f)?.bio?.wet||0)*.0037,0,.37);
 const skin=f.pal.skin,shirt=rain183?tint(f.pal.shirt,1-rain183):f.pal.shirt,pants=rain183?tint(f.pal.pants,1-rain183*.91):f.pal.pants,hair=f.pal.hair,accent=f.pal.accent||'#ed9a58',shoe=f.pal.shoes||'#252738',fem=f.gender==='woman',wide=frameWidth(f),lk=f.look,has=(...x)=>x.inc''',
 r''' const base334=pose?.privacy304===1&&pose.cover285===pose.base334?pose.base334:0,whole=base334===2;
 const rain183=act==='preview'||whole||f.try334!==undefined?0:cl((faceActors.get(f)?.bio?.wet||0)*.0037,0,.37);
 const skin=f.pal.skin,shirt=rain183?tint(f.pal.shirt,1-rain183):f.pal.shirt,pants=rain183?tint(f.pal.pants,1-rain183*.91):f.pal.pants,hair=f.pal.hair,accent=f.pal.accent||'#ed9a58',shoe=f.pal.shoes||'#252738',fem=f.gender==='woman',wide=frameWidth(f),lk=whole?null:f.look,has=(...x)=>x.inc''')
edit(2554,r''' const gait=walkProfile(f),demo=preview?current()?.arg?.pose:'',tread=heelGain(f),poseLift=tread/100/f.height*(swim||fallen?0:1);''',
 r''' const gait=walkProfile(f),demo=preview?current()?.arg?.pose:'',tread=pose?.heel334??heelGain(f),poseLift=tread/100/f.height*(swim||fallen?0:1);''')
edit(2554,r'''7,42,48,53,61,67,70,71);''',
 r'''7,42,48,53,61,67,70,71);
 if(base334){skirt=false;bare=whole||bare||!!f.cuff245;if(whole)sleeveless=true}''')
edit(2554,r''' const boot=f.shoes===3,high=boot||f.shoes===2,flatShoe=f.shoes===5,shorts=has(15,24,30,31,61,67,70,71,72,73,77);''',
 r''' const boot=f.shoes===3,high=boot||f.shoes===2,flatShoe=f.shoes===5,shorts=!base334&&has(15,24,30,31,61,67,70,71,72,73,77);''')
edit(2554,r'''20?.loss&&(skirt||shorts)&&!simple&&!swim)limbHair(f,knee,foot,side,true,wide,skirt&&!seated?hem:hip);let thick=(has(17,18,22,25,43,47,51''',
 r'''20?.loss&&(skirt||shorts||base334&&bare)&&!simple&&!swim)limbHair(f,knee,foot,side,true,wide,skirt&&!seated?hem:hip);let thick=(!base334&&has(17,18,22,25,43,47,51''')
edit(2554,r'''   link(start,knee,(bare?.096:.116)*wide*thick,skirt&&seated?(dress?shirt:pants):bare?skin:pants,(bare?.072:.097)*wide*thick,7);''',
 r'''   if(base334)link(start,knee,.096*wide*thick,skin,.072*wide*thick,7);
   else link(start,knee,(bare?.096:.116)*wide*thick,skirt&&seated?(dress?shirt:pants):bare?skin:pants,(bare?.072:.097)*wide*thick,7);''')
edit(2554,r'''   if(has(15,25))box(x0*1.77,knee[1]+.088,knee[2]*.58,.064,.147,.16,tint(pants,.81));''',
 r'''   if(!base334&&has(15,25))box(x0*1.77,knee[1]+.088,knee[2]*.58,.064,.147,.16,tint(pants,.81));''')
edit(2554,r'''  if(!simple&&!region120?.loss&&(shorts||skirt&&hem>knee[1])&&!f.pulse128){''',
 r'''  if(!simple&&!region120?.loss&&(shorts||base334&&bare||skirt&&hem>knee[1])&&!f.pulse128){''')
edit(2554,r'''  if(f.spa123){oval(foot[0],foot[1]-.05,foot[2]-.058,.092*wide,.061,.153,skin,8);continue}''',
 r'''  if(whole){oval(foot[0],foot[1]-.05,foot[2]-.058,.092*wide,.061,.153,skin,8);continue}''')
edit(2554,r''' if(skirt&&seated)lapFabric(hip,wide,dress?shirt:pants,pose?.bend??1);else if(!skirt)tapered(0,hip-.014,0,.453*wide,.184,.286,waistW*2.12,.295,pants);''',
 r''' if(base334)core334(hip,wide,waistW,shoulder,should,skin,whole);
 else if(skirt&&seated)lapFabric(hip,wide,dress?shirt:pants,pose?.bend??1);else if(!skirt)tapered(0,hip-.014,0,.453*wide,.184,.286,waistW*2.12,.295,pants);''')
edit(2554,r''' form.top148=true;const front=-.17,topColor=lk===17?'#e1dbc9':lk===21?pants:lk===22?pants:shirt;''',
 r''' form.top148=true;const front=-.17,topColor=whole?skin:lk===17?'#e1dbc9':lk===21?pants:lk===22?pants:shirt;
 if(!whole){''')
edit(2554,r''' if(lk===2){tapered(0,hip-.23,.012,.63*wide,.384,.432,waistW*2.12,.341,shirt);box(0,hip-.19,-.198,.012,.34,.013,tint(shirt,.56))}
 if(has(0,1,3,8,11,14,16,23,''',
 r''' if(!base334&&lk===2){tapered(0,hip-.23,.012,.63*wide,.384,.432,waistW*2.12,.341,shirt);box(0,hip-.19,-.198,.012,.34,.013,tint(shirt,.56))}
 if(!base334&&has(0,1,3,8,11,14,16,23,''')
edit(2554,r''' if(!f.spa123&&!simple&&!seated&&!swim)fabricMark79(f,hip,wide,skirt);
 if(!f.spa123&&!simple&&!swim)finish97(f,hip,waist,should,shoulder,wide,preview);
 if(lk>=74)top148(f,should,waist,waistW,shoulder,wide,simple);else if(lk>=70)swimKit(f,wide,should,hip);else if(lk>=60)hometownKit(f,wide,waist,should,shoulder,hip,hem,seated,simple);else if(lk>=54)seasonClothes(f,wide,waist,should,shoulder,hip,hem,seated,simple);else if(lk>=42)fashionMesh(f,wide,waist,should,shoulder,hip,hem,seated,simple,sw);else if(lk>=33)tailor3(f,wide,hip,waist,should,shoulder,simple||seated&&lk===36);if(!f.spa123&&lk>=30&&lk<=32){for(let s of [-1,1]){link([s*.2,should+.04,-.11],[s*.028,should-.141,-.177],.016,accent,.021,5);if(lk===31||lk===32)link([s*.22,should-.024,-.13],[s*.17,waist+.05,-.091],.023,accent,.018,4)}if(lk===32)box(0,waist,-.173,.028,.367,.016,'#202639')}if(lk===17){box(0,hip-.007,0,.444*wide,.232,.318,pants);box(0,waist,-.153,.31*wide,.305,.044,pants);for(let side of [-1,1])link([side*.138,should+.037,-.076],[side*.112,waist+.228,-.18],.037,pants,.036,4)}''',
 r''' if(!base334){
 if(!simple&&!seated&&!swim)fabricMark79(f,hip,wide,skirt);
 if(!simple&&!swim)finish97(f,hip,waist,should,shoulder,wide,preview);
 if(lk>=74)top148(f,should,waist,waistW,shoulder,wide,simple);else if(lk>=70)swimKit(f,wide,should,hip);else if(lk>=60)hometownKit(f,wide,waist,should,shoulder,hip,hem,seated,simple);else if(lk>=54)seasonClothes(f,wide,waist,should,shoulder,hip,hem,seated,simple);else if(lk>=42)fashionMesh(f,wide,waist,should,shoulder,hip,hem,seated,simple,sw);else if(lk>=33)tailor3(f,wide,hip,waist,should,shoulder,simple||seated&&lk===36);if(lk>=30&&lk<=32){for(let s of [-1,1]){link([s*.2,should+.04,-.11],[s*.028,should-.141,-.177],.016,accent,.021,5);if(lk===31||lk===32)link([s*.22,should-.024,-.13],[s*.17,waist+.05,-.091],.023,accent,.018,4)}if(lk===32)box(0,waist,-.173,.028,.367,.016,'#202639')}if(lk===17){box(0,hip-.007,0,.444*wide,.232,.318,pants);box(0,waist,-.153,.31*wide,.305,.044,pants);for(let side of [-1,1])link([side*.138,should+.037,-.076],[side*.112,waist+.228,-.18],.037,pants,.036,4)}
 }''')
edit(2554,r''' if(has(11,23,24,26))for(let i=0;i<(lk===26?5:2);i++)box(0,should-.119-i*.064,0,shoulder*1.96,.034,.33,accent);''',
 r''' if(has(11,23,24,26))for(let i=0;i<(lk===26?5:2);i++)box(0,should-.119-i*.064,0,shoulder*1.96,.034,.33,accent);
 }''')
edit(2554,r'''  if(!simple&&!f.private123)jewelry148(f,should)''',
 r'''  if(!simple&&(!f.private123||pose?.action==='toilet'))jewelry148(f,should)''')
edit(2554,r'''===2)veil304=mask304;if(f.dry304||lk===robe245)wrap123(f,hip,waist,wide,should,shoulder,seated||lk===robe245);
 if(lk===robe245&&!simple)ro''',
 r'''===2)veil304=mask304;if(!base334&&lk===robe245)wrap123(f,hip,waist,wide,should,shoulder,seated||lk===robe245);
 if(!base334&&lk===robe245&&!simple)ro''')
edit(2554,r'''=p.f||f.pal===p.f.pal||preview&&current()?.id===''',
 r'''=p.f||f.pal===p.f.pal||patient120===p&&(pose?.cue334||pose?.action==='styleUp')||preview&&current()?.id===''')

# --- slot 2743 · First-person eye height uses the pose heel value
edit(2743,r''' const y=m?.kind==='rest'?1.08:cl((1.59-.177*lower52)*p.f.height+heelGain(p.f)*.01+(m?(m.y||0)+(m.drop||0)-.14*abs(m.tilt||0):0),.66,2.24);''',
 r''' const y=m?.kind==='rest'?1.08:cl((1.59-.177*lower52)*p.f.height+(m?.heel334??heelGain(p.f))*.01+(m?(m.y||0)+(m.drop||0)-.14*abs(m.tilt||0):0),.66,2.24);''')

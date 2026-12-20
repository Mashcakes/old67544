// Crouch is local to the controlled person. Changing a camera or opening a
// menu never spends energy, advances an errand or selects an interaction.
let quiet52=false,lower52=0,cart52=null,step52=0;
function resetQuiet52(){quiet52=false;lower52=step52=0;cart52=null}
function canQuiet52(){
 return playing&&p&&!p.ride&&!p.armed&&!exchange&&!p.ward&&!inFacility()&&!G.rideJob&&!G.surrender&&!deciding()&&!G.over&&!inSurf()&&!surf.rescue&&!laps&&!jump&&!jumpV&&!dialogue&&!needsCrutches(p)&&(!p.q.length||p.q[0]?.live?.quiet52)
}
function toggleQuiet52(){
 if(!canQuiet52())return;
 quiet52=!quiet52;step52=0;hudTimer=0;stepTimer=0;
 if(quiet52&&incoming)forgetHello();quietButton52();Sound.play('move')
}
function quietButton52(){
 const b=$('sneak52');b.hidden=!canQuiet52()||!!p.q[0]?.elapsed;
 b.setAttribute('aria-pressed',String(quiet52));if(b.hidden)return;
 const k=printedKey(boundTo('x'));
 if(b.lastKey!==k){b.lastKey=k;b.querySelector('kbd').textContent=k;b.title='Sneak / stand up · '+k}
 b.classList.toggle('walking',quiet52&&step52>.05)
}
function quietTick52(dt){
 if(!canQuiet52())quiet52=false;
 lower52=mix(lower52,quiet52&&!p.q[0]?.elapsed?1:0,1-Math.exp(-dt*12));
 if(lower52<.003||p.ride||p.armed||p.q[0]?.elapsed)lower52=0;
 step52=Math.max(0,step52-dt);
 if(cart52&&(p.lot!==cart52.site||p.id!==cart52.owner||G.day!==cart52.day||!serviceOpen(L[p.lot])||G.heat||p.ward||G.surrender||G.task||p.q[0]&&!p.q[0].live?.cart52))endCart52()
}
function footfall52(distance){
 if(distance<.001)return;
 step52=.23;
 if(cart52&&!quiet52){
  const old=cart52.noise;cart52.noise+=distance;
  if(old<=1.6&&cart52.noise>1.6)toast('A reader looks up. Try quieter steps on the next book.')
 }
}
function quietHelp52(){
 if(cart52)return 'Returns · '+(cart52.index+1)+'/3 · '+(cart52.noise>1.6?'Too loud':quiet52?'Soft steps':'Tap Sneak for quiet steps')+' · '+money(cart52.tips)+' bonus';
 if(quiet52&&opt.tips)return (step52>0?'Soft steps':'Sneaking')+' · '+(touchMode()?'Tap Sneak to stand':'<kbd>X</kbd> Stand · <kbd>Shift</kbd> Run')+(freeLook?' · Mouse look':'');
 return ''
}
const isStacks52=l=>l?.id==='library'||l?.id==='stacks';
const cartDay52=()=>G.cool['stacks52_'+p.id]===G.day;
const cartOpen52=()=>isStacks52(L[p.lot])&&!cartDay52()&&!cart52&&!G.task&&!G.access?.forced&&floorReady(L[p.lot],1);
function quietVenue52(l,inside,open){
 if(!inside||!open)return '';
 if(isStacks52(l))return tile('book','Quiet stacks',cart52?'Returns in progress':cartDay52()?'All returns shelved today':'Reshelve three books · $30 plus a quiet bonus',()=>show('cart52'),'',!!cart52||cartDay52());
 return repairLink52(l)
}
function quietPrompts52(a){
 if(!canQuiet52()||p.q.length||G.heat||p.lot===homeId())return;
 if(cart52){a.unshift(['b','Shelve · '+cart52.books[cart52.index],shelve52],['8','End errand',endCart52]);return}
 if(isStacks52(L[p.lot])&&cartOpen52()){a.push(['b','Quiet stacks',()=>show('cart52')]);return}
 if(!quiet52||!streetReady52())return;
 const store=L[p.lot];
 if(isRetail52(store))a.unshift(['b','Shelf choices',()=>show('shelf52',{id:p.lot})]);
 else {const v=passer52();if(v)a.unshift(['b','Nearby · '+shortName(v),()=>show('near52',{key:personKey(v)})])}
}
V.cart52=()=>panel('Quiet stacks',L[p.lot]?.n||'Book returns',`<div class="job-letter"><small>Library assistant · one round per day</small><strong>$30 + up to $18</strong><span>Three returns · allow an hour</span></div><p>Bring each book to the marked shelf. Tap its label or press <kbd>${keyHint('b')}</kbd> to walk over and file it. Walk there yourself if you prefer.</p><p>Use Sneak to keep your steps soft. Each quiet return adds $6. Finish all three before leaving to collect your pay.</p>${cartOpen52()?'':'<p class="gold">Finish other work first. You need an hour before closing.</p>'}`,btn('Back',back)+btn('Take the cart',beginCart52,'grow primary',!cartOpen52(),'book'),'narrow','book');
function beginCart52(){
 if(!cartOpen52())return;
 const shelves=roomFurniture().filter(f=>f.k==='shelf'&&stationAvailable(f)&&!reserved(f)&&routeStep(p,{kind:'packUp',station:f}));
 if(shelves.length<3)return toast('The stacks are in use. Try again shortly.');
 guardTime(.85,()=>takeCart52(shelves))
}
function takeCart52(shelves){
 if(!cartOpen52())return;
 const r=rng(G.seed+G.day*3121),targets=[],books=['Local history','Arts','Fiction'];r();
 shelves.sort((a,b)=>a.i-b.i||a.j-b.j);
 for(const fraction of [.16,.84,.5])targets.push(shelves.splice(Math.floor(shelves.length*cl(fraction+r(-.1,.1),0,.99)),1)[0]);
 cart52={owner:p.id,site:p.lot,day:G.day,index:0,noise:0,tips:0,targets,books};
 closeAll();if(!quiet52)toggleQuiet52();hudTimer=0;walkTarget=null
}
function cartLabel52(){
 const s=cart52;if(!s||s.site!==p.lot||p.q.length||watching)return;
 const f=s.targets[s.index],z=furnPos(f);screenLabel(z,objectHeight(f)+.19,s.books[s.index],'#86efca','Return '+(s.index+1)+' / 3',shelve52,54,true)
}
function shelve52(){
 const s=cart52;if(!s||p.q.length||s.site!==p.lot||s.day!==G.day)return;
 const n=s.index,f=s.targets[n];
 if(reserved(f))return toast('A reader is at this shelf. Give them a moment.');
 livedStep('packUp','Reshelve · '+s.books[n],.13,0,f,{quiet52:true,cart52:true,title:'Book returns',seconds:3.8,parts:['Read the spine','Match the section','File the book'],motions:['reading','packUp','packUp']},()=>{
  if(cart52!==s||s.index!==n||s.site!==p.lot||s.day!==G.day||!serviceOpen(L[p.lot]))return;
  if(s.noise<=1.6)s.tips+=6;
  s.noise=0;Sound.play('move');s.index++;if(s.index<3)return;
  cart52=null;G.cool['stacks52_'+p.id]=G.day;
  skill('logic',.22);practice51(p,0,.76);const paid=pay(30+s.tips,'Library book returns');
  if(s.tips===18)moodlet('calm','Every book back on the shelf. Nobody disturbed.',4,35,p,true);
  banner('Returns complete',money(paid)+' earned · '+s.tips/6+' quiet returns');saveTimer=38
 })
}
function endCart52(){if(!cart52)return;cart52=null;if(p.q[0]?.live?.cart52)p.q.shift();hudTimer=0;toast('Library errand ended · no payment.')}
function urgent444(k,n){return ['bladder','food','energy','water'].includes(k)&&n<12}
const cues444={food:'Hungry',water:'Thirsty',energy:'Tired',bladder:'Bathroom soon',hygiene:'Need a wash',social:'Need company',comfort:'Uncomfortable',room:'Unpleasant',fun:'Bored',stress:'High stress'};
const now444={food:'Need food',water:'Need water',energy:'Need sleep',bladder:'Restroom now'};
function fold444(){
 if(!playing||!p||ui.length||$('hud').hidden)return;
 opt.compact443=!opt.compact443;putSettings();readGauges443();hudTimer=0
}
function signals444(deck){
 const wrap=$('radar-wrap'),panel=$('needs443'),fold=$('size443'),compact=opt.compact443;
 // An old character's level is never the start of this character's trend.
 const changed=deck.person!==p||worldTime<deck.last;
 const reset=changed||G.flags.motives!==deck.decay||G.flags.biology!==deck.body;
 if(changed||deck.swap){wrap.classList.toggle('change443',changed);deck.swap=changed}
 if(deck.compact!==compact){
  deck.compact=compact;wrap.classList.toggle('small443',compact);
  fold.setAttribute('aria-pressed',String(compact));fold.title=compact?'Show needs with labels':'Compact needs HUD';
  $('fold443').innerHTML=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${compact?'M4 6 8 2l4 4M4 10l4 4 4-4':'M4 2l4 4 4-4M4 14l4-4 4 4'}"/></svg>`
 }
 deck.person=p;deck.decay=G.flags.motives;deck.body=G.flags.biology;deck.last=worldTime;
 let worst=0,lowest=101,caption='',urgent=0;
 for(const g of deck.daily){
  const stress=g.k==='stress',raw=cl(num(stress?p.bio.stress:p.need[g.k]),0,100),reserve=stress?100-raw:raw,active=stress?deck.body:deck.decay;
  const a=!active?0:urgent444(g.k,raw)?3:reserve<25?2:reserve<48?1:0;
  // Only mark observed changes, not an estimated time to empty. Ordinary
  // slow decay, pause and idle frames shouldn't create a field of arrows.
  if(reset||!active){g.ref=raw;g.at=worldTime;if(g.until)delete g.el.dataset.move;g.until=0}
  else if(abs(raw-g.ref)>=2){
   g.el.dataset.move=raw>g.ref?'up':'down';g.until=worldTime+2.75;g.ref=raw;g.at=worldTime
  }else if(worldTime-g.at>1.4){g.ref=raw;g.at=worldTime}
  if(g.until&&worldTime>=g.until){delete g.el.dataset.move;g.until=0}
  level443(g,raw,a);
  if(a===3)urgent++;
  if(a&&(a>worst||a===worst&&reserve<lowest)){
   worst=a;lowest=reserve;
   caption=a===3?now444[g.k]:cues444[g.k]||g.name
  }
 }
 if(!worst&&!deck.decay)caption='Decay off';
 if(!worst&&deck.decay&&G.house.length>1)caption=shortName(p);
 if(urgent>1)caption=urgent+' urgent';
 if(worst<2&&(p.hp<30||p.bio.stamina<15)){
  worst=2;caption=p.hp<30?'Low health':'Winded'
 }
 if(panel.dataset.level!==String(worst))panel.dataset.level=worst;
 label147('sense443',caption)
}
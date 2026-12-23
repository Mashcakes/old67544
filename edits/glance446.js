// The existing heading doubles as a readout. No new panel, action or
// game-time delay. A touch ends in real time even when the clock is still.
const feel446={
 hp:['Healthy','Hurt','Low health'],stamina:['Fresh','Tiring','Winded'],armor:['Good','Worn','Damaged'],
 food:['Satisfied','Peckish','Hungry','Need food'],water:['Hydrated','Thirsty','Need a drink','Drink now'],
 energy:['Rested','Tired','Sleepy','Exhausted'],hygiene:['Clean','Freshen up','Need a wash'],
 bladder:['At ease','Go soon','Need a toilet','Go now'],social:['Connected','Miss company','Lonely'],
 fun:['Engaged','Restless','Bored'],comfort:['At ease','Uneasy','Uncomfortable'],
 room:['Pleasant','Dull','Unpleasant'],stress:['Low','Elevated','High']
};
let glance446=null,release446=0;
function clear446(){
 if(!glance446)return;
 clearTimeout(release446);glance446.el.removeAttribute('data-reading');glance446=null;
 $('glance446').hidden=true
}
function explain446(g){
 const out=$('glance446'),k=g.k;
 if(g!==glance446){
  clear446();glance446=g;out.hidden=false;out.firstElementChild.textContent=g.name;
  g.el.setAttribute('data-reading','')
 }
 const inactive=k==='stress'?!G.flags.biology:own(NEEDS,k)&&!G.flags.motives;
 const level=g.alert||(k==='hp'||k==='armor'||k==='stamina'?g.n<30?2:g.n<55?1:0:0);
 const text=inactive?(k==='stress'?'Biology off':'Decay off'):feel446[k]?.[level]||g.n+'%';
 if(out.lastElementChild.textContent!==text)out.lastElementChild.textContent=text
}
function watch446(g){
 const peek=e=>{
  if(!playing||ui.length||document.pointerLockElement||g.el.hidden)return;
  explain446(g);clearTimeout(release446);
  if(e.pointerType!=='mouse')release446=setTimeout(clear446,2500)
 };
 g.el.onpointerenter=e=>{if(e.pointerType==='mouse'&&!e.buttons)peek(e)};
 g.el.onpointerdown=e=>{if(!e.button)peek(e)};
 g.el.onpointerleave=e=>{if(e.pointerType==='mouse'&&glance446===g)clear446()};
 g.el.onpointercancel=()=>{if(glance446===g)clear446()}
}
let interview531=null;
const later531=e=>!!(e?.physical530&&e.resolved&&e.reported&&!e.player&&e.target===p.id&&!e.statement531&&now()-e.at<=24);
function file531(e,here){
 if(!later531(e))return;
 if(!e.playerReport){
  e.playerReport=true;G.local.reported++;
  const spare=e.statements.findLastIndex(w=>!w.filed);
  if(e.statements.length>=16&&spare>=0)e.statements.splice(spare,1);
  if(e.statements.length<16)e.statements.push({id:p.id,name:p.f.name,call:true,filed:true,person:true,vehicle:false,unit:false});
  const d=G.civic.cases.find(v=>v.event===e.id&&v.key===e.actorKey);
  if(d&&d.stage==='transit')d.basis=Math.min(6,d.basis+1)
 }
 e.statement531=true;recordCase('Victim statement',e.kind,e.area+(e.defended530?' · Broke away':'')+(here?' · At the scene':' · By phone'));
 useHands(here?'talk':'dial',2.4);toast(here?'Officer: “Thank you. Take care getting home.”':'Your statement was added to the case.','var(--green)');
 hudTimer=0;saveTimer=38;if(ui.length)redraw(true)
}
function canHear531(v){
 return v.city===G&&v.owner===p&&worldTime<v.until&&v.t.c.booking===v.t.d.id&&tripsToStation.get(v.t.d.id)===v.t&&later531(v.e)&&!v.o.down&&!p.lot&&!p.ride&&!p.down&&!p.ward&&!p.q.length&&!G.heat&&!p.armed&&!exchange&&!dialogue&&!inFacility()&&dist(v.o,p)<9&&clearLine(v.o,p,.15)
}
function offer531(e){
 const t=localUnit&&tripsToStation.get(localUnit.booking),o=responseWalker;
 if(!o||!t||t.d.event!==e.id||interview531)return;
 const v={city:G,owner:p,e,t,o,until:worldTime+14};if(!canHear531(v))return;
 if(incoming)forgetHello();interview531=v;t.staff384=o;t.c.vacant=true;
 o.order=0;o.motion=0;o.a=angle(o,p);hudTimer=0
}
function answer531(v,yes){
 if(interview531!==v)return;
 const {t,e}=v;interview531=null;
 if(!t.approach384){t.staff384=null;t.c.vacant=false}
 if(lastHello===v){$('incoming').hidden=true;lastHello=null}
 if(yes&&canHear531(v))file531(e,true);
 hudTimer=0
}
function wait531(t){
 if(canHear531(interview531)){const o=t.staff384;o.a=angle(o,p);return true}
 answer531(interview531,false);return false
}
const answers531=v=>[['e','Give statement',()=>answer531(v,true)],['8','Not now',()=>answer531(v,false)]];
function present531(){
 const v=interview531;if(!canHear531(v)){answer531(v,false);return false}
 const box=$('incoming');if(lastHello===v&&!box.hidden)return true;
 lastHello=v;box.className='glass exchange112';box.hidden=false;
 box.innerHTML=`${portrait(v.o)}<div class="grow"><header><b>Officer</b><small>${esc(v.e.kind)} · #${v.e.id}</small></header><p>“We have them in custody. Are you okay? Can you tell me what happened?”</p><div class="answers112">${answers531(v).map(([k,n])=>`<button class="reply" data-key="${k}">${touchMode()?'':'<kbd>'+keyHint(k)+'</kbd>'}${n}</button>`).join('')}</div></div>`;
 return true
}

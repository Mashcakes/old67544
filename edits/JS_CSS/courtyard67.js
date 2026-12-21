// A landing is another room of its existing parcel, not an independent
// destination or a second deed. Only the primary ground floor is editable.
const estates67=[];
const isEstate67=l=>l.extra&&(l.j===-9&&l.i===5||l.i===-9&&l.j===-6);
const floorPlans67=[
 'bed2@0,0 lamp@2,0 vanity@0,3 divider@3,0 divider@3,1 divider@3,2 shower2@9,0 toilet@8,0 sink@7,0 divider@6,1 divider@6,2 plant@4,0 sofa@1,5 tv@0,7 piano@8,4 lamp@10,4 rug@7,5 shelf@10,7',
 'desk@0,0 shelf@2,0 aquarium@4,0 bed2@9,0 lamp@8,0 divider@7,1 divider@7,2 easel@0,3 lamp@0,4 rug@3,3 chess@4,2 vanity@8,4 mirror@10,4 bench@2,6 shower@10,7,2 toilet@9,7,2 plant@0,7',
 'stereo@2,0 sofa@1,3,2 tv@0,0 rug@1,1 plant@4,0 bed2@7,0 lamp@9,0 divider@6,1 divider@6,2 shelf@10,0 table@8,4 chess@7,5 lamp@10,5 desk@0,6 easel@3,7 vanity@9,7,2',
 'shower2@0,0 toilet@2,0 sink@0,2 divider@3,1 divider@3,2 bike@0,4 yoga@2,6 bed2@8,5,2 lamp@10,6 rug@6,1 weights@8,0 stereo@10,0 vanity@5,0 plant@4,7 shelf@0,7'
];
function upperRoom67(l){
 const id=l.up67=l.id+'Up',r=mod(l.seq,4);
 L[id]={...l,id,parent67:l.id,up67:'',layout67:floorPlans67[r],n:l.n+' · Upstairs',template:'loft',villa:null,short:'Upstairs',private:true}
}
function estate67(l,h){
 const rural=l.j===-9,group=rural?'Citrus Crest':'Arroyo Gates',i=estates67.length%4,b=l.bounds;
 const name=(rural?['The Belvedere','Orange Blossom','Ridgeline','Magnolia House']:['Desert Pearl','Westwind','Casa Dorada','The Canyons'])[i];
 const pool={x:b.x,z:center(l.j)+4.02*l.v,w:6.48,d:2.39,n:name+' pool',yard67:l.id};
 const gate={x:l.apron?.x??b.x+6.9,z:center(l.j)+l.v*46.19,cs:1,sn:0,w:2.96,l:.19};
 const price=(rural?42800:35200)+[8000,2100,4300,5700][i];
 Object.assign(l,{villa:{name,group,pool,gate,price,rural,i},n:group+' · '+name,short:name,desc:'Gated estate · Upper suite, private pool & garden',countyStyle:rural?'Hillside mansion':'Desert villa',col:rural?'#93dcbb':'#eab479',symbol:'H'});
 estates67.push(l);localStops67.push(l);upperRoom67(l);
 l.layout67=rural?'sofa@1,2,2 tv@1,0 lamp@0,0 plant@4,0 desk@0,6 fridge@7,0 stove@8,0 sink@9,0 coffeemaker@10,0 table@7,3 rug@7,4 piano@8,7,2 aquarium@0,4 shelf@3,6':
 'fridge@0,0 stove@1,0 sink@2,0 table@1,3 coffeemaker@3,0 stereo@4,0 piano@0,6 sofa@7,3,2 rug@7,1 tv@8,0 lamp@10,0 plant@6,0 desk@8,6 plant@10,7';
 estateMesh67(l,h)
}
function floorLink67(){
 const l=L[p.lot];if(!l||!l.parent67&&(!l.up67||!hasAccess(l)))return '';
 return tile('home',l.parent67?'Downstairs':'Upstairs',l.parent67?'Main floor · Street exit':'Second floor · Private suite',stairs67,'',!!p.q.length)
}
function stairs67(){
 const l=L[p.lot],id=l?.up67||l?.parent67;
 if(!id||!l.parent67&&!hasAccess(l)||G.heat||p.q.length||G.rideJob||G.access?.forced)return;
 const title=l.up67?'Upstairs':'Downstairs';
 livedStep('listen',title,.016,0,null,{stairs67:true,title,seconds:1.35,category:'solo',parts:['To the stairs',title,'Landing']},()=>{
  if(p.lot!==l.id||!L[id]||l.up67&&!hasAccess(l))return;
  p.lot=id;G.access={...G.access,id};guests=[];residentSteps.clear();Object.assign(p,door);camYaw=p.a=0;walkTarget=null;jump=jumpV=0;
  syncPerspective();populateRoom();syncNPCs(true);hudTimer=0;saveTimer=38;toast(title+' · '+(L[l.parent67||l.id].short||l.n))
 })
}
const canTour67=l=>!ownership(l)&&G.h>=10&&G.h<18&&!p.ride&&!p.lot&&!G.heat&&!G.rideJob&&!p.q.length&&distanceToLot(p,l)<9;
function villaPanel67(l,short=false){
 const t=l.villa,at=p.lot===l.id||L[p.lot]?.parent67===l.id,here=!p.lot&&distanceToLot(outside(),l)<9,party=yardParty67(l);
 let html=`<article class="estate67 ${t.rural?'grove':''}"><small>${t.group} · ${l.countyStyle}</small><strong>${t.name}</strong><span>2 floors　•　Private pool　•　Gated drive</span></article>`;
 if(short)return html;
 if(!at&&here&&!ownership(l))html+=btn('Tour both floors · 2 hours',()=>{if(canTour67(l))enterLot(l.id,false,true)},'fill',!canTour67(l),'home')+'<p>Open house · Start 10 AM–6 PM on foot.</p>';
 if(!at&&(ownerKey(l)||party))html+=tile('water',party?'Backyard pool party':'Backyard pool','Take the path beside the house',()=>party?show('afterHours',{id:l.id}):pinLocation({...poolDeck67(t.pool),n:t.name+' · Backyard'}));
 return html
}
// Independent of the household party budget. At most one host can open an
// unsold garden on a weekend; rain and changes of ownership cancel access.
function weekendHome67(day){
 if(!G?.flags.socialEvents||!estates67.length||mod(day-1,7)<5||day===G.day&&G.weather==='Rain')return null;
 const id=mod(G.seed+13*day+term66(day)*3,estates67.length),l=estates67[id];return !ownership(l)?l:null
}
function cookout67(data,day){
 const l=weekendHome67(day);if(!l)return data;
 const i=mod(G.seed+day,3);data.push({id:l.id,at:14.5,end:18.5,backyard:true,name:['Courtyard cookout','The garden set','Splash social'][i],genre:'Pool party · '+['Patio picnic','Acoustic afternoon','Friends & neighbors'][i],station:[5,1,8][i],like:['Cooking','Music','Sports'][i],ice:ice66[i],host:['mina','theo','zuri'][i]});return data
}
// Give friends staggered visits. A date, household activity, shift, or the
// resident's own prior commitment still takes precedence over a party.
function cookoutInvite67(a,d){
 if(watching||!d.student||G.h<14.5||G.h>=18.5||!G.flags.lifeSimSchedules||!G.flags.autonomy||!G.flags.socialEvents||mod(G.day-1,7)<5)return '';
 const l=weekendHome67(G.day);if(!l||a.bio.ill>2||a.need.energy<20||a.bio.battery<14||!openSlot(a,now(),.25))return '';
 const host=['mina','theo','zuri'][mod(G.seed+G.day,3)],r=G.rels[[a.id,host].sort().join(':')];
 const k=mod(d.i*3+G.day+G.seed,5);
 if(r?.muted||r?.tension>30||r?.trust<0||r?.giveSpace>now()||k===4&&!(r?.trust>=25))return '';
 return G.h>=14.5+k*.18&&G.h<18.45-.19*mod(k+3,4)?l.id:''
}
const yardParty67=l=>!!l?.villa&&G.h>=14.5&&G.h<18.5&&weekendHome67(G.day)===l;
const poolDeck67=t=>({x:t.x+t.w+1.56,z:t.z});
function privatePool67(q){for(const l of estates67){const t=l.villa.pool;if(abs(q.z-t.z)<t.d&&abs(q.x-t.x)<t.w)return t}return null}
const byPool67=l=>!p.ride&&!p.lot&&!G.heat&&!G.rideJob&&!inFacility()&&!inSurf()&&abs(p.x-l.villa.pool.x)<15.6&&abs(p.z-l.villa.pool.z)<3.57;
function yardGuest67(l,d){
 const t=l.villa.pool,i=mod(d.i*3,8);
 return freeFoot({x:t.x+(i<4?-1:1)*(7.88+1.85*(i%2)),z:t.z+[-1.96,-1.13,1.24,2][i%4]})
}
function yardPrompt67(a){
 if(p.x>-1480&&p.z>-1480)return;
 const l=estates67.find(byPool67);if(!l)return;const t=l.villa.pool;
 if(yardParty67(l))a.unshift(['r','Pool party',()=>show('afterHours',{id:l.id})]);
 if(openPool(t)&&fieldReady()&&!needsCrutches(p)&&p.bio.stamina>=4){
  a.unshift(['e','Swim in the pool',()=>{if(!byPool67(l)||!openPool(t)||p.q.length)return;const s=p.x<t.x?-1:1;
   closeAll();if(dialogue)endDialogue();forgetHello();resetKeys();walkTarget=null;Object.assign(p,{x:t.x+s*(t.w-.94),z:t.z,a:-s*PI/2});camYaw=p.a;camPitch=.24;poolStep(0);glideLap()
  }])
 }
}
function opens67(l,c){
 if(!c)return false;const g=l.villa.gate;
 return ownerKey(l)||yardParty67(l)||!ownership(l)&&G.h>=10&&G.h<18||(c.z-g.z)*l.v<0||abs(c.z-g.z)<CAR[c.type].l*.55
}
function yardEdge67(q,x,z,ex,ez){
 for(const l of estates67){const v=l.villa,t=v.pool,g=v.gate;
  if(abs(x-t.x)<t.w+ex&&abs(z-t.z)<t.d+ez){const u=overlap(q,{x:t.x,z:t.z,cs:1,sn:0,w:t.w,l:t.d});if(u)return {...u,environment:true}}
  if(abs(x-g.x)<g.w+ex&&abs(z-g.z)<g.l+ez&&!opens67(l,car())){const e=overlap(q,g);if(e)return {...e,environment:true}}
 }return null
}
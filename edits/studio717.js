function editions717(id){
 const c={type:id},a=[{name:'Standard',cost:0}];if(isOpenRide(c))return a;
 const l=limits717(c),vintage=CAR[id].used;
 a.push({name:l.truck?'Backcountry':l.sport?'Apex Club':vintage?'Cruise Edition':electric(c)?'Aero Line':'Boulevard',wheel:l.truck?11:l.sport?3:vintage?6:9,design:l.truck?13:vintage?10:l.sport?1:6,drop:l.truck?-16:10,accent:'#202836',cost:620});
 if(touring715[id])a.push({name:'Touring '+(touring715[id].box.length-1)+'A',gear:'auto',wheel:12,design:11,drop:5,accent:'#e8ce9d',cost:touring715[id].fee+410});
 if(kits562[id])a.push({name:'Sport '+(kits562[id].box.length-1)+'M',gear:'manual',wheel:7,design:5,drop:11,accent:'#f1f0e6',cost:kits562[id].fee+480});
 if(a.length===2)a.push({name:'Nightfall',wheel:14,design:12,drop:5,accent:'#232535',cost:730});return a
}
function outfit717(c,t){
 if(!t?.cost)return c;const b=rig(c);b.wheel=1;b.chassis=1;
 b.look717=read717(c,t);if(t.gear==='manual')b.swap562=true;if(t.gear==='auto')b.auto715=true;
 return c
}
function editionArt717(o,id,trim,trims){
 if(trims.length===1)return rideArt(id,o.col);
 const demo=outfit717({type:id,build:readBuild(),col:o.col,hp:100,km:0},trim);
 o.art717=demo;
 return `<div class="cut717" id="trim717">${rideArt(id,o.col)}<canvas hidden></canvas></div>`+select('Dealer package',trims.indexOf(trim),trims.map(v=>v.name+(v.cost?' · +'+money(v.cost):'')),v=>{o.trim717=+v;redraw(true)})+`<small>${boxName562(demo)}${trim.cost?' · '+rims717[trim.wheel]+' · '+height717(trim.drop):''}</small>`
}
function bind717(o){
 const art=$('trim717'),el=art?.querySelector('canvas');if(!el||!o.art717)return;
 const refresh=()=>{if(!el.isConnected)return;inspectFrame437(el.getContext('2d'),o.art717,o.yaw717??.78)};
 refresh();if(el.hidden)requestAnimationFrame(refresh);
 let start;
 art.onpointerdown=e=>{start=e.clientX;art.setPointerCapture(e.pointerId)};
 art.onpointermove=e=>{if(start==null)return;o.yaw717=(o.yaw717??.78)-(e.clientX-start)*.014;start=e.clientX;refresh()};
 art.onpointerup=art.onpointercancel=()=>start=null
}
const studioTile717=(c,group,cheat=false)=>{const [label,sub,icon]=styles717[group];return tile(icon,label,sub,()=>show('studio717',{id:c.id,group,cheat}))};
const studioLinks717=(c,cheat)=>Object.keys(styles717).map(k=>studioTile717(c,k,cheat)).join('');
function links717(c,debug){
 if(debug)return group371('Remote mod shop','Preview and fit custom parts anywhere. Park before applying changes.',action371(...Object.entries(styles717).map(([group,[n]])=>btn(n,()=>show('studio717',{id:c.id,group,cheat:true}),'small',false,'tool'))));
 return tile('car','Custom studio','Paint, wheels & stance · browse or book at a shop',()=>show('studio717',{id:c.id,group:'skin717'}))
}
const price717=(c,k,v)=>garagePrice(k==='skin717'?95+v.finish*21+(v.design?188:0):k==='rim717'?96+(v.wheel?210+v.wheel*8:0)+abs(v.plus)*87:118+(v.drop?(c.build?.chassis>=2?88:327):0)+Math.max(abs(v.front),abs(v.rear))*4);
function choose717(label,value,list,fn){return select(label,value,Object.fromEntries(list),v=>{fn(+v);redraw(true)})}
function align717(d,min,max,step,name){const out=[];for(let x=min;x<=max;x+=step)out.push([x,name(x)]);return out}
function options717(k,v,t){
 const sel=(label,key,rows)=>choose717(label,v[key],rows,n=>v[key]=n);
 if(k==='skin717'){
  const palette=(key,label)=>`<label class="paint717"><span>${label}</span><input type="color" aria-label="Custom ${label}" value="${v[key]}" ${change(a=>{if(isColor(a))v[key]=a;redraw(true)})}/><b>${v[key].toUpperCase()}</b></label><div class="inks717">${colors717.map(a=>`<button type="button" aria-label="${label} ${a}" aria-pressed="${a===v[key]}" style="--ink:${a}" ${action(()=>{v[key]=a;redraw(true)})}></button>`).join('')}</div>`;
  return `<div class="twins717">${sel('Finish','finish',finishes717.map((x,i)=>[i,x]))}${sel('Design','design',patterns717.map((x,i)=>[i,x]))}</div>`+palette('base','Body color')+palette('accent','Graphic color')
 }
 if(k==='rim717')return sel('Wheel design','wheel',t.catalog.map(i=>[i,rims717[i]]))+`<div class="twins717">${sel('Rim diameter','plus',align717(v,-1,t.plus,1,x=>t.stock+x+' in'+(x===0?' · OE':'')))}${sel('Finish','rim',['Silver','Graphite','Gold','Ivory','Red'].map((x,i)=>[i,x]))}</div><p>Matched tires keep the rolling diameter. Larger wheels mean less sidewall and more wear.</p>`;
 return sel('Ride height','drop',align717(v,-t.raise,t.drop,2,height717))+`<div class="twins717">${sel('Front camber','front',align717(v,-t.cam,5,5,angle717))}${sel('Rear camber','rear',align717(v,-t.cam,5,5,angle717))}</div><p>${v.drop?'Includes springs or coilover adjustment and alignment. ':''}${Math.min(v.front,v.rear)<-20?'Strong negative camber costs straight-line grip and increases tire wear.':'Mild negative camber helps under cornering load.'}</p>`
}
V.studio717=o=>{
 const c=G.cars.find(v=>v.id===o.id);if(!c||isOpenRide(c))return V.vehicles();
 const k=o.group,d=CAR[c.type],v=o.draft??=read717(c,c.build?.look717),t=limits717(c),b=read717(c,c.build?.look717);
 const edited=groups717[k].some(n=>v[n]!==b[n]),fee=o.cheat?0:price717(c,k,v),why=o.cheat?why688(c):!shop647(c)?'Bring this car into an open bay to book the work.':'';
 const showCar=o.art717={...c,col:v.base,build:{...rig(c),wheel:v.rim,look717:{...v},decal:!v.design&&rig(c).decal}};
 const restore=()=>{o.draft=read717(c,rig(c).look717);redraw(true)};
 const changeTab=g=>{o.group=g;restore()};
 const submit=()=>{
  if(!edited||why||!valid717(v))return;
  if(o.cheat){if(!why688(c)){install717(c,k,v);sync688(c);toast('Parts fitted');restore()}return}
  job479(c,o,styles717[k][0],fee,[k,{...v}],sheet717(showCar).map(x=>x.name).join(' · '))
 };
 const chips=tabs({skin717:'Paint',rim717:'Wheels',stance717:'Stance'},k,changeTab);
 return panel(styles717[k][0],esc(d.n)+' · '+(o.cheat?'Debug':t.lug+' fitment'),`<section class="body717"><div class="cut717" id="trim717" aria-label="Vehicle preview · drag to rotate">${rideArt(c.type,v.base)}<canvas hidden></canvas></div><div class="angles717">${[['Front',0],['Side',1.57],['Rear',3.14],['3/4',.78]].map(([name,angle])=>btn(name,()=>{o.yaw717=angle;bind717(o)},'small')).join('')}</div>${chips}${options717(k,v,t)}${why?'<p class="note">'+why+'</p>':''}</section>`,btn('Back',back)+btn('Reset',restore,'small',!edited)+(!o.cheat&&!shop647(c)?btn('Find shop',()=>show('clubs716',{}),'primary'):btn(o.cheat?'Fit free':'Estimate · '+money(fee),submit,'primary grow',!!why||!edited||fee>purse607())), 'narrow studio717','car')
};

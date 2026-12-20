const here267=f=>!!f&&residing246(p.lot)&&roomFurniture().includes(f);
const floor267=f=>f&&address262().find(id=>roomFurniture(id).includes(f));
const label267=id=>address262().length>1?' · '+((L[id]?.level246||0)+1)+'F':'';
const surfaces267=()=>address262().flatMap(id=>roomFurniture(id).filter(surface228));
const symbol267=f=>f.k==='fridge'?'food':f.k==='divider'?'pin':'desktop';
function shelf267(c){
 for(const id of address262()){
  const stock=id===homeId()?G.room.stock:G.property.fitted262?.[id]?.stock;
  const item=stock?.find(t=>t.jot228===c.board);if(item)return {id,item,stock}
 }
}
function stored267({id,item,stock}){
 const open=()=>show('plumb262',{floor262:id,tool:'shop',product:'@'+stock.indexOf(item)});
 return tile('build','Place '+item228(item)+label267(id),'Stored upstairs · Select a tile in Plumbline',()=>{
  if(!residing246(p.lot))return openMap(homeId());if(p.lot===id)return open();climb246(id,open)
 },'',!!p.q.length)
}
function upper267(c){
 if(!c.board)return false;
 const id=floor267(board228(c))||shelf267(c)?.id;return id&&id!==homeId()
}
function collect267(){
 // Upstairs fittings stay with the address. Papers travel with the family.
 for(const c of G.paper228.cards)if(upper267(c))c.board=c.slot=0
}
function stairsPaper267(f,note,slot,source){
 const dest=floor267(f),who=p,c=note&&jot228(note);
 const free=()=>p===who&&floor267(f)===dest&&(!note||c===jot228(note)&&!papers228(f).some(t=>t.slot===slot));
 if(!free()||p.q.length||G.heat||G.access?.forced||G.rideJob)return toast('Check the board and stairs first.');
 const carry=()=>climb246(dest,()=>{if(free())visitBoard228(f,note,slot);else toast('The board changed. Check Jotpad.')});
 if(!source)return carry();
 if(!c||board228(c)!==source||!atPaper228(source))return toast('Pick this up at the board first.');
 livedStep('notes','Pick up · '+label228(c).slice(0,22),1/60,0,source,{category:'solo',title:'Carry a note',seconds:1.85,paper228:true,parts:['Peel off','Put away'],motions:['reach','notes']},()=>{
  if(!free()||board228(c)!==source||!atPaper228(source))return;
  c.board=c.slot=0;jotSave228();carry()
 })
}
function face267(f,s){
 const a=fixturePoint(f,0,TILE*s);
 if(indoorBlocked(a.x,a.z,.32))return null;
 return roomPath(p,f,{i:Math.round(a.x/TILE+5),j:Math.round(a.z/TILE+3.5)})
}
function side267(f){
 const options=[1,-1].filter(s=>face267(f,s));
 return options.sort((a,b)=>dist(p,fixturePoint(f,0,a*TILE))-dist(p,fixturePoint(f,0,b*TILE)))[0]
}
function install267(f){
 const who=p,site=p.lot,ready=()=>p===who&&p.lot===site&&here267(f)&&f.k==='divider'&&!f.jot228&&f.condition>0&&G.cash>=12&&!G.heat;
 if(!ready()||!side267(f)||p.q.length)return toast('Use a clear, undamaged divider and bring $12.');
 confirmBox('Hang a pinboard?','A cork panel and six pins cost $12. Allow 10 minutes to mount it at '+coord262(tile262(f))+'. It moves with the divider.',()=>{
  back();if(!ready()||p.q.length)return;
  const s=side267(f);if(!s)return toast('Clear a working space first.');
  livedStep('packUp','Hang pinboard',1/6,12,f,{category:'solo',title:'Pinboard',paper228:true,side267:s,seconds:3.95,parts:['Measure','Fit hooks','Hang panel'],motions:['notes','bench124','reach']},()=>{
   if(!ready()||!atPaper228(f)||!spend(12,'Pinboard · cork and fittings'))return;
   f.jot228=++G.paper228.serial;f.side267=s;buildUndo=[];buildRedo=[];
   if(L[p.lot].level246)keepFixture246(f);jotSave228();show('jots228',{f})
  })
 },'Install · $12')
}
function installLink267(f){
 const problem=f.condition<=0?'Repair this divider first':!side267(f)?'Make space on one side first':'';
 return tile('pin','Divider · '+coord262(tile262(f)),problem||'Hang a pinboard · $12 · 10 min',()=>install267(f),'',!!problem||!!p.q.length||G.cash<12)
}
function installChoices267(){
 if(!residing246(p.lot))return '';
 const fs=roomFurniture().filter(f=>!f.prop&&f.k==='divider'&&!f.jot228);
 return `<details class="install267"><summary>${ic('pin',16)} Add a pinboard${label267(p.lot)}</summary><p>Cork, six pins and two hooks. Leave one side of the divider open.</p>${fs.length?fs.map(installLink267).join(''):btn('Place a divider',()=>open262(p.lot),'fill',false,'build')}</details>`
}
function cork267(f){
 const s=f.side267===-1?-1:1;
 box(0,.797,.133*s,1.077,.839,.077,'#77412a');box(0,.838,.178*s,.998,.756,.021,'#c38b57');
 for(const x of [-.471,.471])box(x,1.548,.191*s,.024,.023,.012,'#dfc7a4');
 drawPaper228(f,.19*s)
}
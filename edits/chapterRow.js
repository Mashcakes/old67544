// These houses surround the original Northgate fountain. The Union remains
// the shared venue for every chapter and the home of Omega Harbor.
const quadRow=[['tide',-28,-29,'#b36d65'],['cedar',28,-29,'#b69c80'],['bay',-28,29,'#b67655'],['star',28,29,'#ca9271']];
const chapterAddress=k=>k==='commons'?'commons':k+'House';
const chapterVenue=k=>p.lot==='commons'||p.lot===chapterAddress(k);
for(const [k,u,v,brick] of quadRow){
 const id=chapterAddress(k),[mark,short,kind,mission,,,col]=housesOfWestgate[k],side=-Math.sign(v);
 spot(id,short+' House',2,-1,u,v+side*11.68,'life',mark,kind+' · '+mission,true);
 const l=L[id];Object.assign(l,{chapter:k,short,col,brick,template:'chapter',campus:true,v:side,hours:[9,23]});campusLots.push(l)
}
const chapterInteriors={
 tideHouse:'piano@0,0 lamp@3,0 stereo@5,0 easel@8,0 sink@10,0 sofa@0,3 table@7,3 disco@3,2 plant@10,5 bed2@0,6 shelf@8,7 desk@9,7,2',
 cedarHouse:'tv@0,0 shelf@2,0 speakers@5,0 fridge@8,0 sink@9,0 table@8,2 sofa@0,3,2 rug@3,2 weights@0,6 yoga@8,5 plant@10,7 phone@3,7',
 bayHouse:'fridge@0,0 stove@1,0 sink@2,0 counter@4,1 stereo@9,0 speakers@7,0 sofa@1,4 table@8,3 desk@0,7,2 plant@3,6 shelf@9,6 coffeemaker@10,5',
 starHouse:'desk@0,0 desk@2,0 lamp@4,0 shelf@6,0 stereo@8,0 sink@10,0 sofa@1,3 table@8,3 chess@0,5 disco@4,2 bed2@8,6 plant@10,6 phone@0,7'
};
function chapterTrees(x,z){
 let n=-1;return ()=>{n++;if(n<8)return [x+(n%2?44:-44),z+[-33,-13,14,33][Math.floor(n/2)]];
 if(n<14)return [x+[-38,-29,-19,19,29,38][n-8],z-44];return [x+[-37,-18,-8,8,34][n-14],z+44]}
}
function buildChapterRow(){
 const x=center(2),z=center(-1),r=rng(194718),trim='#f9e9cb';tr();
 for(const [k,u,v] of quadRow){
  const l=L[chapterAddress(k)],side=l.v,front=z+v+side*10;
  building(x+u,z+v,22,20,9.39,'R',r,side,l);tr(x+u,front,side===1?0:PI);
  flat(0,.067,9.46,3.24,19.05,'#cdb399');flat(0,.08,1.81,12.12,3.73,'#e4d4b7');
  for(const n of [-1,1]){
   for(const w of [2.36,5.45]){const offset=n*w;propBounds(offset,2.47,.41,.41,4.55);cylinder(offset,.04,2.47,.22,4.13,trim,8);box(offset,.03,2.47,.62,.35,.62,'#cdc2ac');box(offset,3.91,2.47,.64,.29,.64,trim)}
   box(n*7.85,3.61,.19,1.56,4.6,.13,l.col);for(const h of [3.9,7.76])box(n*7.85,h,.279,1.56,.11,.03,trim);
   facadeType(n*7.85,6.2,.275,l.short[0],.99,1.01,trim,.42);
   planted(n*8.07,2.3,4.41,'#a15241',true)
  }
  box(0,4.14,1.45,12.8,.45,3.48,trim);tapered(0,4.57,1.46,13.12,2.18,3.51,.19,3.35,l.col);
  box(0,3.43,2.98,9.3,1.12,.37,'#223048');facadeType(0,4.01,3.186,l.short.toUpperCase(),7.76,.69,'#ffefb6',.75);
  for(const i of [-1,1]){box(i*1.39,2.38,.26,.2,.4,.23,'#ffe697',.95);box(i*1.39,2.79,.26,.32,.056,.34,'#433437')}
 }
 tr();flat(x+12.73,.046,z-39,5.42,22,'#535763');flat(x+9,.047,z-32,12.42,7.44,'#515564');driveMouth(x+12.73,z-50,true,'Visitor lot entrance',5.8);
 for(const s of [-1,1]){tr(x+9*s,z+32);planted(0,0,8.4,'#bfb7a3',true)}
 tr();chunks.push({x,z,m:finishMesh()})
}
function chapterDirections(k){
 const dest=L[chapterAddress(k)];if(p.lot===dest.id)return tag('In the house','good');
 return `<div class="actions">${btn(dest.n,()=>openMap(dest.id),'grow small',false,'pin')}${inCampusBounds()&&!p.ride?btn('Walk · '+campusMinutes(dest)+' min',()=>crossCampus(dest.id),'small',!canTravel()):''}</div>`
}
function houseServices(l){
 if(!enrolled())return '';
 const k=l.chapter,member=G.uni.society.chapter===k,can=chapterAccess(k)&&(!G.uni.society.chapter||member);
 const title=member?'Chapter life':!can?'Guest visit':G.uni.society.visited.includes(k)?'View your invitation':'Attend an open house';
 const row=tile('people',title,can?housesOfWestgate[k][1]+' · '+chapterRule(k):'Events welcome everyone · membership by chapter',()=>show('chapters'));
 return row+nightService(l)+tile('book','Work on class notes','Study at the house · 1 hour',studyCourse,'',G.uni.prep>=97||G.h>22||!!p.q.length)
}
function chapterVisitors(l,r){
 const event=partyAt(l),count=event?6:3;
 for(let i=0;i<count;i++){
  const member=i<3,gender=member?(chapterRule(l.chapter)==='Women'?'woman':'man'):(r()>.5?'woman':'man'),source=l.id+':'+G.day+':'+i;
  const f=profile({name:pickSeed(r,firstNames[gender])+' '+pickSeed(r,familyNames),gender,age:Math.floor(r(19,26)),body:gender==='woman'?1:0,shades:false,hair:pickSeed(r,[1,4,6,9,12,18,20]),look:pickSeed(r,[39,45,54,61,68,69,70,71]),height:r(.91,1.05),likes:[...interests].sort(()=>r()-.5).slice(0,3),personality:Array.from({length:5},()=>Math.floor(r(1,10))),pal:{skin:pickSeed(r,swatches.skin),hair:pickSeed(r,swatches.hair),shirt:member?l.col:pickSeed(r,swatches.shirt),pants:pickSeed(r,swatches.pants),accent:'#fff0bf'}});
  if(G.intros.some(a=>a.source===source))continue;
  const role=member?'Chapter member':'Student',a={f,...guestPosition(role,r(-4.2,4.2),r(-3,3),l.id),source,role,lot:l.id,a:PI,ph:r(0,6),rest:r(1,4),moving:0};if(registerVisitor(a))guests.push(a)
 }
}

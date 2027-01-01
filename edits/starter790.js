// Only called on first issue to a new life. Choose real catalog stock,
// not outfit presets: each spare can be dyed, packed or washed independently.
const newChapter790=new WeakSet();
function starter790(s){
 const f=p.f,h=p.origin756?.history||f.background,roll=mix69(G.seed,790,hash652(p.id)),woman=f.gender==='woman';
 const groups=[
  ['repair shipping fleet756 recovery780 stage780 early780 horticulture', [47,17,74], ['heavy778','carpenter778','work','chore778','dock778']],
  ['lifeguard cycling team recreation coast756', [77,11,23], ['dry778','track778','ankle','wind778','compression778']],
  ['finance realty publicOffice advocacy accounts756 retail780 broadcast organizer756', [woman?43:4,woman?75:16,68], ['oxford','trouser','blazer','tie','polo']],
  ['doctor780 ems780 carer animalCare support public780', [56,11,59], ['polo','chino','zip','high','shell']],
  ['service kitchen market780 barista housekeeping counter756 lodging', [woman?75:16,26,8], ['polo','chino','check','heavy778','braid']],
  ['courier transit rider routes756 dispatch', [40,39,49], ['heavy778','cargo','thermal','shell','beanie']],
  ['maker stage tailor756 alterations backstage', [69,49,woman?18:33], ['linen778','wide778','truckerJ','rib','kerchief']],
  ['study library outreach', [68,69,26], ['oxford','chino','cardigan','raglan','bucket']]
 ];
 const [,looks,layers]=groups.find(([names])=>names.split(' ').includes(h))||['',[26,8,11],['raglan','chino','zip','shell']];
 const rack=rack96(),owned=ownPieces().look,allowed=outfitsFor(f.gender),small=G.mode!=='free'||['returning','oldhand'].includes(h);
 const target=small?5:6+(roll%2),tones=['#384f69','#ae6549','#6d806d','#d7c7ad','#7b5366','#416e75'];
 for(const model of [3,...looks,roll%2?11:23,59,8,26,39,68]){
  if(rack.look.length>=target)break;
  if(owned.includes(model)||!allowed.includes(model))continue;
  const t=tagPiece96({...f,look:model,wear110:targetSize110(f,model)},'look',model,'owned');
  t.colors=[tones[(roll+rack.look.length)%tones.length],['#343c4b','#445467','#615850'][(roll+model)%3],'#e6ddce'];
  owned.push(model);rack.look.push(t)
 }
 const existing=new Set(s.objs.filter(q=>q.own===p.id&&layer727(q)).map(q=>q.k));
 const add=(k,c=cuts727[k].c)=>{const q=make727(k,shelve711(cuts727[k].space),c);add652(q);existing.add(k)};
 for(const k of [...layers,'lounge778','tee','hood','web','tank'])if(!existing.has(k))add(k);
 const basics=woman?['shortie','highrise','seamless','brief778']:['boxers','trunks','briefs','short778'];
 for(let i=0;i<(small?3:6);i++){
  const c=colors727[[0,1,7,6,4,9][(i+roll)%6]];
  add(basics[i%4],c);add(['crew','lin','ankle','stripe778'][i%4],c);
  if(i%2===0)add(i===2?'tank':'undershirt',i?c:'#313540')
 }
}

// A small snapshot of the actor as filmed, without identity preferences,
// gear, memories or references to live residents. Playback supplies costumes.
function printFace54(face){
 const f=profile(face),out={};
 for(const k of [...styleKeys,'name','age','gender','lean','shadow','forearms','calves','expressive','personality'])out[k]=f[k];
 return out
}
function validReelKey54(key,day){
 if(typeof key!=='string'||!/^b(0|[1-9]\d{0,8})_\d_0$/.test(key))return false;
 const [week,id]=key.slice(1).split('_').map(Number);
 return week<=Math.floor((day-1)/7)&&!!channels43[id]
}
function printCast54(g,key,actor){
 const valid=Object.values(g.people).filter(a=>!g.house.includes(a.id)&&a.id!==actor&&!a.dead&&a.f.age>=18);
 const [week,id]=key.slice(1).split('_').map(Number),r=rng((g.seed+Math.imul(week+3,39521)+id*7901)>>>0);r();
 const lead=actor?g.people[actor]:pickSeed(r,valid),other=pickSeed(r,valid.filter(a=>a!==lead));
 return [printFace54(lead?.f||{name:'Morgan Reyes'}),printFace54(other?.f||{name:'Elliot Lee',hair:3})]
}
function trimReel54(g,list){
 // Recent credits plus saved or paused titles remain playable across weeks.
 const w=g.modern.web;
 return list.filter((v,i)=>i<32||w.watch.includes(v.key)||w.progress[v.key]>0&&w.progress[v.key]<.999)
}
function readStudio54(g,v,old){
 const counts={},reel=[],seen=new Set(),min={};
 // Older saves recorded only a shared count and twelve keys. Attribute them
 // to the original character once, without generating a new wage or date.
 const legacy=!v&&old,rows=legacy?arr(old.takes).slice(0,12).map(key=>({key,owner:'me'})):arr(v?.reel).slice(0,88);
 for(const entry of rows){
  const key=entry?.key,owner=entry?.owner;
  if(typeof owner!=='string'||!validReelKey54(key,g.day)||seen.has(key)||!own(g.people,owner))continue;
  seen.add(key);min[owner]=(min[owner]||0)+1;
  const faces=arr(entry.faces).length===2&&entry.faces.every(v=>typeof v?.name==='string')?entry.faces.map(printFace54):printCast54(g,key,owner);
  reel.push({key,owner,faces,day:int(entry.day,0,0,g.day),paid:int(entry.paid,0,0,1000)})
 }
 for(const id of Object.keys(g.people)){
  const count=legacy&&id==='me'?old.credits:v?.counts?.[id];
  const total=Math.max(min[id]||0,int(count,0,0,999));if(total)counts[id]=total
 }
 return {counts,reel:trimReel54(g,reel)}
}
const screenCount54=()=>G.studio.counts[p.id]||0;
const production54=key=>G.studio.reel.find(t=>t.key===key);
function addCredit54(){G.studio.counts[p.id]=Math.min(999,screenCount54()+1)}
function fileRole54(f,fee){
 if(production54(f.key))return null;
 const faces=printCast54(G,f.key,p.id),paid=pay(fee,'Beacon cast fee');
 const role={key:f.key,owner:p.id,faces,day:G.day,paid};
 G.studio.reel=trimReel54(G,[role,...G.studio.reel]);addCredit54();
 return role
}
function billing54(key){
 const t=production54(key);if(!t)return '';
 return '<div class="bill54">'+ic('camera',16)+'<div><b>Featuring '+esc(t.faces[0].name)+'</b><small>With '+esc(t.faces[1].name)+(t.day?' · Filmed day '+t.day:' · Earlier save')+'</small></div></div>'
}
function cast54(f){
 const faces=production54(f.key)?.faces||printCast54(G,f.key);
 return faces.map((a,i)=>({...profile(a),look:f.id===5?60:f.id===3?0:f.id===1?16:i?62:1,shades:false,pal:{...a.pal,shirt:i?'#eee1ca':f.d[4],pants:i?'#3c485e':'#263346'}}))
}
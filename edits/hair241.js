// Lengths in mm along the strand. Styling can change apparent length
// without increasing the natural length (coils, braids, ties and extensions).
const lengths241=[5,77,425,310,97,75,113,331,64,135,25,212,167,385,205,91,294,61,151,350,365,92,88,327,197,180,376,24,225,160,71,236,201,196];
const nominal241=id=>id===-1?0:lengths241[id]??75;
const daily241=f=>({off:0,light:.24,steady:.35,fast:.45})[f.rate241||'steady']??.35;
const mm241=n=>Math.round(n*100)/100;
const length241=n=>n<10?mm241(n)+' mm':(n/10).toFixed(1)+' cm';
function readHead241(f,pal){
 const out={},h=f.scalp241;
 if(['light','steady','fast','off'].includes(f.rate241))out.rate241=f.rate241;
 if(!h||typeof h!=='object')return out;
 const mm=num(h.mm,nominal241(f.hair),0,920);
 out.scalp241={mm,grown:num(h.grown,0,0,mm),tone:isColor(h.tone)?h.tone:pal.hair,roots:num(h.roots,0,0,mm),added:num(h.added,0,0,500),last:int(h.last,0,0,100000)};
 return out
}
const head241=f=>f.scalp241||{mm:nominal241(f.hair),grown:0,tone:f.pal.hair,roots:0,added:0,last:0};
function grow241(a){
 const f=a.f,d=daily241(f);if(!d)return;
 const h=f.scalp241??=head241(f),cut=h.mm-h.grown;
 h.mm=Math.min(920,mm241(h.mm+d));h.grown=mm241(h.mm-cut);
 if(!G.house.includes(a.id)&&!a.ward&&!detained(a)&&f.growthCare!=='natural'&&h.grown>=(f.growthCare==='smooth'?4:13)){
  h.mm=mm241(cut);h.grown=0;h.last=G.day
 }
 if(h.tone!==f.pal.hair){
  h.roots=Math.min(h.mm,mm241(h.roots+d));
  if(h.roots>=h.mm&&!h.added){f.pal.hair=h.tone;h.roots=0}
 }
}
function service241(f){
 const base=p.f,style=f.hair!==base.hair,dye=f.pal.hair!==base.pal.hair,finish=f.streak!==base.streak;
 const h={...head241(base)},touch=f.touch241&&!!(h.grown||h.roots),redo=!!(touch&&h.roots);
 if(!style&&!dye&&!finish&&!touch&&f.beard===base.beard)return;
 const target=nominal241(f.hair),extra=style&&f.hair!==5?Math.max(0,mm241(target-h.mm)):0;
 const extend=extra>15;
 if(style||touch){
  if(style&&f.hair!==5){h.mm=Math.min(h.mm,target);h.added=extend?extra:0}
  else if(touch)h.mm=mm241(h.mm-h.grown);
  h.grown=0;h.roots=Math.min(h.mm,h.roots)
 }
 if(dye||redo)h.roots=0;
 if(style||dye||redo||touch||finish)h.last=G.day;
 const label=extend?'Style & extensions':style?'Cut & style':redo?'Trim & roots':touch?'Maintenance trim':dye||finish?'Color & finish':'Beard shaping';
 const fee=(extend?96:style?40:touch?22:finish?32:dye?0:15)+(dye||redo?34:0);
 const mins=(extend?75:style?25:touch?17:finish?22:dye?0:13)+(dye||redo?32:0);
 return {label,fee,mins,state:h,extra,extend}
}
function look241(f){const v=service241(f);return v?{...f,scalp241:v.state}:f}
// These are cut-dependent hairline and nape meshes, also drawn on the seated
// head at the same local scale. Never alter the hat or helmet shell.
function roots241(f,y,simple,cabin=false){
 const h=f.scalp241;if(!h||f.hair===5||h.grown<.8&&h.roots<.8)return;
 const grown=Math.min(h.grown,46),r=cl(h.roots/17,0,1),c=h.roots>.8?h.tone:f.pal.hair;
 const shaved=f.hair===-1,crop=shaved||[0,8,10,27,30].includes(f.hair);
 if(shaved&&grown>.9){
  const shade=blend(f.pal.skin,c,cl(grown/4,.33,1));
  tapered(0,y+.1,-.009,.314,.066+grown*.0011,.316,.275,.268,shade);
  tapered(0,y-.049,.1,.301,.175,.142,.32,.148,shade)
 }
 if(simple)return;
 if(grown>2){
  const len=(crop?.036:.013)+grown*.0018;
  tapered(0,y-.046-len,.132,.289,len+.047,.075,.324,.104,tint(c,.84));
  for(const s of [-1,1])link([s*.158,y+.098,-.044],[s*.158,y+.046-len,-.069],.021,c,.011,5)
 }
 if(r>.04&&!shaved){
  for(const s of [-1,1]){
   tapered(.151*s,y+.008,-.049,.032,.067+.043*r,.132,.04,.155,c);
   link([s*.13,y+.122,-.152],[s*.168,y+.112,-.11],.009+.011*r,c,.011,5)
  }
  if(!cabin&&!crop&&[1,2,7,11,24,32].includes(f.hair))link([.025,y+.226,-.112],[.036,y+.228,.074],.008+.011*r,c,.012,6)
 }
}

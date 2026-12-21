function readPiece183(t){
 const x={odor183:num(t.odor183,Math.max(0,(t.use||0)-6)*1.8,0,100)};
 if(t.damp183>0){x.damp183=num(t.damp183,0,0,100);x.track183=valid(t.track183,['line','rack','vent'],'rack');x.notify183=!!t.notify183}
 return x
}
const damp183=t=>!!t&&(t.damp183>0||t.until>now());
const soilLevel183=t=>!t?0:cl(Math.max(((t.use||0)-13)/26,((t.odor183||0)-25)/52),0,1);
function stale183(a){return G?.flags?.motives&&a?.f?soilLevel183(a.linen79?.pieces?.[worn96(a)]):0}
function closeWear183(a){return a&&!a.ride&&p.lot===a.lot&&dist(a,p)<4.5?stale183(p):0}
function pieceGuide183(k){const m=layer182(p,k);return `${m.name} · ${m.care}.`}
function soil183(a,item,h,sleep){
 const wet=cl(a.bio.wet,0,100)*.01,fit=fitCost110(a),layer=layer182(a),was=item.use;
 const active=a===p&&a.q?.[0]?.kind,work=cl((a.bio.load-22)/60,0,1)+(a===p&&runAnim>.72?.57:0)+(['exercise','weights','bike','dance','yoga'].includes(active)?.65:0);
 const pace=sleep?.27:1+work*.74+wet*.5+Math.max(0,54-a.need.hygiene)*.007;
 item.use=Math.min(96,was+h*pace);
 item.odor183=cl((item.odor183||0)+h*layer.odor*(sleep?.33:1.33+work*1.36+wet*1.64+Math.max(0,60-a.need.hygiene)*.023),0,100);
 if(was<24&&item.use>=24&&a===p)toast('This outfit could use a wash.');
 if(Math.floor(item.use/8)>Math.floor(was/8))wearDown97(a,1+Number(fit>1));
 const dirty=soilLevel183(item),irritation=(dirty*(1+wet*.38))*(sleep?.62:1);
 if(dirty>.26)a.freshLookUntil=0;
 if(fit||dirty||item.spot)changeNeed({hygiene:-h*irritation*2.48,comfort:-h*(fit+irritation*3.26+(item.spot?.55:0)),social:-h*irritation*.52,energy:-h*irritation*.57,fun:-h*irritation*.39},a);
 if(G.flags.biology&&dirty>.42)stress(h*irritation*.83,a)
}
function rackRate183(a,k,where){
 const layer=layer182(a,k);
 if(where==='vent')return 40*layer.speed;
 const q=where==='line'?outdoor182(now(),G.weather,homeLot()):room182();
 return layer.speed*(where==='line'?31:26)*q.evap*(1-q.rain)-q.rain*layer.uptake*72
}
function hang183(a,k,moisture,where='rack',notify=true){
 const t=linen79(a).pieces[k]??={use:0};
 t.track183=where;t.damp183=cl(moisture,.1,100);t.notify183=notify;
 t.until=now()+Math.min(24,t.damp183/Math.max(.12,rackRate183(a,k,where)))
}
function hangOld183(a){
 if(a.bio.wet>.5)hang183(a,worn96(a),a.bio.wet,'rack',a.bio.wet>15);
 a.bio.wet=0
}
function tickRack183(a,h){
 const v=a.linen79;if(!v)return;
 let ready=0,evaporated=0;
 for(const id in v.pieces){
  const t=v.pieces[id];if(!t.damp183||+id===worn96(a))continue;
  const speed=rackRate183(a,+id,t.track183),initial=t.damp183;
  t.damp183=cl(initial-speed*h,0,100);
  if(t.track183==='rack')evaporated+=initial-t.damp183;
  if(t.damp183>.01){
   if(t.damp183>33&&G.flags.motives)t.odor183=cl((t.odor183||0)+h*(t.damp183>68?1.6:.49),0,100);
   t.until=now()+Math.min(24,t.damp183/Math.max(.12,speed));continue
  }
  if(t.notify183)ready++;delete t.track183;delete t.damp183;delete t.notify183;t.until=0
 }
 if(evaporated>0)air182().rh=cl(air182().rh+evaporated*.026,19,96);
 if(ready&&a===p){msg('Laundry',ready===1?'Your outfit is dry and ready to wear.':ready+' outfits are dry and ready to wear.');saveTimer=38}
}
function freshLook183(a){
 const t=washPiece79(a,worn96(a));
 if(worn79(t)){a.freshLookUntil=0;if(a===p&&soilLevel183(t)>.36)toast('This outfit still needs a wash.');return}
 a.freshLookUntil=now()+8;changeNeed({comfort:5},a);moodlet('confident','A fresh change of clothes.',4,29,a)
}

let fresh726=null;
function unavailable726(){
 if(p.down||p.ward||p.hp<=0||careOf(p)?.stay||p.inCustody)return 'Wait for your care team.';
 if(p.armed||p.q.length||exchange||rolling710()||G.surrender||haul652()||swimming()||jump>0||p.seated&&!car())return 'Finish what you’re doing first.';
 if(car()&&atWheel()&&abs(car().s)>.36)return 'Stop the vehicle first.';
 if(handMotion?.actor726===p&&realTime<handMotion.start+handMotion.duration)return 'Finish this dressing first.';
 return ''
}
function wrap659(i){
 const v=recordOf(p)?.body120?.parts[i];
 if(!v||v.loss||v.pain<=4||v.dress>now()||!(G.inv.bandage>0)||!take('bandage'))return false;
 v.dress=now()+24;v.pain=Math.max(0,v.pain-3);p.hp=cl(p.hp+5,0,100);hudTimer=0;saveTimer=39;
 if(fresh726?.part===v)fresh726=null;
 return true
}
function show726(parts){
 if(ui.length)closeAll();
 useHands('dress726',parts.length*2.86);Object.assign(handMotion,{actor726:p,parts});
 Sound.play('action');toast('Applying bandage · '+parts.map(i=>areas120[i]).join(' & ')+' · '+(G.inv.bandage||0)+' left');
}
function apply726(i){
 if(i<0)return toast('Nothing needs a bandage.');
 const why=unavailable726();if(why)return toast(why);
 if(!wrap659(i))return toast(G.inv.bandage?'Check your body map.':'No bandage on you.');
 show726([i]);return true
}
// Never draw supplies from a shelf or vehicle, including after an actor
// switch. Don't interrupt a fight, a call or a driver still in motion.
function check726(){
 const r=fresh726;
 if(r.actor!==p||r.until<worldTime||r.at!==r.part.at||r.part.dress>now()||r.part.loss||!(G.inv.bandage>0)||p.ward||p.down||p.hp<=0){fresh726=null;return}
 if(ui.length||dialogue||runAnim>.12||G.heat||G.accident||currentHands()||unavailable726())return;
 fresh726=null;apply726(r.area)
}
function pose726(seat){
 const h=handMotion;
 if(!h||h.actor726!==p||!h.parts||p.down||p.armed||p.ward)return null;
 const t=(realTime-h.start)/h.duration;if(t<0||t>=1)return null;
 const total=t*h.parts.length,index=Math.floor(total),u=total-index,i=h.parts[index],side=i===2||i===4?-1:1;
 const lift=easeBody(portion(u,0,.26))*(1-easeBody(portion(u,.77,1))),pass=portion(u,.26,.76)*TAU*1.7;
 const leg=i>=4,arm=i===2||i===3;
 const reach=calm95.matches?.66:1;
 return {u,i,index,parts:h.parts,seat,side,arm,leg,lift,pass,sink:seat||!leg?0:.167*lift*reach,
  lean:(leg?seat?.144:.594:arm?.112:i===0?.046:.103)*lift*reach,tilt:side*(leg?.057:.026)*lift*reach}
}
function visible726(part,w,i){
 if(!part||part.loss||!(part.dress>now())||part.pain<=.1)return false;
 if(!w)return true;
 const n=w.parts.indexOf(i);return n<0||n<w.index||n===w.index&&w.u>.62
}
function arms726(w,s,e,h,b,width,shoulder,simple){
 const k=w.side,turn=calm95.matches?0:sin(w.pass),up=calm95.matches?0:cos(w.pass),active=w.arm?s!==k:w.leg?s===k:s===1;
 if(w.seat&&!active&&!w.arm)return;
 const x=k*width;
 let target;
 if(w.leg){
  target=w.seat?[x*.157,.991+b+.026*up,-.315+.029*turn]:[x*(active?.183+.051*turn:.053),.837+b+.035*up,-.487+(active?.033*turn:.12)]
 }else if(w.arm){
  target=active?[x*(.127+.043*turn),1.132+b+.053*up,-.327+.024*turn]:[-x*.094,1.069+b,-.348]
 }else if(w.i===0){
  target=active?[.092+.048*turn,1.655+b+.015*up,-.212]:[-.105,1.422+b,-.184]
 }else target=active?[.069+.063*turn,1.147+b+.031*up,-.264]:[-.083,1.12+b,-.247];
 const shoulderX=shoulder*.89*s,shoulderY=1.352+b;
 const delta=[target[0]-shoulderX,target[1]-shoulderY,target[2]],distance=Math.hypot(...delta),scale=Math.min(1,.683/distance);
 target=[shoulderX+delta[0]*scale,shoulderY+delta[1]*scale,delta[2]*scale];
 const bow=Math.sqrt(Math.max(.004,.344**2-distance*distance*scale*scale*.25));
 const joint=[mix(shoulderX,target[0],.48)+s*bow*.69,mix(shoulderY,target[1],.51)-bow*(w.leg?.16:.65),target[2]*.46+bow*(w.i===0?-.91:.39)];
 for(let j=0;j<3;j++){e[j]=mix(e[j],joint[j],w.lift);h[j]=mix(h[j],target[j],w.lift)}
 if(active&&!simple&&w.u>.066&&w.u<.821){
  const x=h[0]+s*.049,y=h[1]+.012,z=h[2]-.027;
  link([x-.044,y,z],[x+.044,y,z],.045,'#efe9db',.045,9);link([x-.015,y,z],[x+.012,y,z],.047,'#98b7b2',.047,8);
  if(w.u>.24)link([x,y,z],[h[0]-s*.044,y+.017,h[2]+.067],.025,'#f6f2e9',.026,5)
 }
}
function grip726(dash){
 const w=pose726(true);
 if(!w&&!dash.wrapping726)return;
 dash.wrapping726=!!w;
 for(const [index,node] of Array.from($('dashwheel').children).entries()){
  const s=index?1:-1,hand=w&&(w.arm?-w.side:w.leg?w.side:1);
  if(hand===s){const l=w.lift;node.style.translate=(-s*(w.arm?89:25)*l)+'px '+((w.leg?48:w.i===0?-22:12)*l)+'px';node.style.rotate=(-s*l*55)+'deg'}
  else{node.style.translate='';node.style.rotate=''}
 }
}
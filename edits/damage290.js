// The contact normal points out of the other object. Resolve it in each
// vehicle's own frame so a rear-end shunt marks two different panels.
function dent290(c,prior,speed,hit,other){
 if(isOpenRide(c)||c.type===18||c.response||prior<=c.hp)return;
 const k=other?1:-1,sn=sin(c.a),cs=cos(c.a);
 const front=hit?k*(hit.nx*sn-hit.nz*cs):c.s<0?-1:1,side=hit?k*(hit.nx*cs+hit.nz*sn):0;
 const part=abs(front)>=abs(side)?front>=0?0:1:side<0?2:3;
 if(prior===100||!c.panels290)c.panels290=[0,0,0,0];
 const value=c.panels290;value[part]=cl(value[part]+prior-c.hp,0,100);
 if(!c.hp&&G.flags.accidents&&!G.fire289?.call&&speed>=16&&c===car()&&!G.rideJob&&!c.deck88&&!c.loan&&!lessonFor(c)&&!c.flooded&&!inSalt(c)&&!cheats.condition){
  c.s=0;c.hazards=true;raise289('car',c,street286(c)+' · '+district(c.x,c.z),{car:c.id})
 }
}
function repair290(c,amount){
 const loss=100-c.hp;c.hp=cl(c.hp+amount,0,100);
 if(c.hp===100)delete c.panels290;
 else if(c.panels290&&loss>0)c.panels290=c.panels290.map(x=>x*(100-c.hp)/loss);
 saveTimer=38;hudTimer=0
}
function brokenLight290(c,back,s){
 if(!c.panels290||c.hp>=100)return false;
 const d=c.panels290[back?1:0];return d>=(s===-1?22:42)
}
function condition290(c){
 if(!c.panels290||c.hp>=100)return '';
 const d=c.panels290,names=['Front','Rear','Left side','Right side'];
 const rows=d.map((v,i)=>v>0?names[i]+(v<7?' scuffed':v<22?' dented':' crushed'):'').filter(Boolean);
 if(d[0]>=22)rows.push((d[0]>=42?'Headlights':'Left headlight')+' out');
 if(d[1]>=22)rows.push((d[1]>=42?'Brake lights':'Left brake light')+' out');
 if(!rows.length)return '';
 const detail=unsafe289(c)?'Fire scene · Wait for release':!c.hp?'Disabled · Repair or tow':d[0]>21?'Power reduced · Repair at a garage':'Collision damage';
 return `<div class="note"><strong>${detail}</strong><br><small>${rows.join(' · ')}</small></div>`
}
function bodyDamage290(c,w,l,simple){
 const d=c.panels290,steel='#32313a';
 for(const sign of [-1,1]){
  const rear=sign>0,end=d[Number(rear)],severity=cl(end/38,0,1),z=sign*l*.497;
  if(end<6)box(0,.32,z,w*.92,.13,.11,steel);
  else{
   for(const s of [-1,1]){
    const drop=severity*(s<0?.144:.038);
    link([s*.445*w,.37-drop,z+sign*.105*severity],[0,.38,z-sign*.048*severity],.084,steel,.069,5)
   }
   if(!simple)for(let j=0;j<5;j++){
    const x=w*(j-2)*.135;
    tapered(x,.46+.06*(j%2),z+sign*.036,.29*severity,.18*severity,.061,.095,.037,j%2?tint(c.col,.6):'#47424a',0,.096*severity)
   }
  }
  if(!simple){
   const side=cl(d[sign>0?3:2]/26,0,1);
   if(side)for(let n=0;n<4;n++){
    const x=w*.504*sign,y=.45+.048*n,at=-.7+.16*n;
    link([x,y,at],[x,y+.04,at+side*(n%2?.91:1.31)],.017,n%2?'#c6c0ad':'#37363e',.007,4)
   }
  }
 }
 if(!simple&&d[0]>16&&c.hp<21&&!unsafe289(c)&&!c.flooded){
  const t=calm95.matches?.17:worldTime;
  for(let j=0;j<4;j++){
   const u=mod(t*.44+j/4,1),r=.077+.125*u;
   oval(.21+.16*sin(j+t),.86+u*1.17,-l*.374+u*.39,r,r*1.24,r,c.hp?'#979498':'#635f61',6)
  }
 }
}
function scorch290(w,d){
 for(let j=0;j<5;j++){
  const x=sin(j*2.39)*w*.34;
  box(x,.23+j*.116,d*.5,.128+j*.034,.16,.032,j%2?'#493e3c':'#393337')
 }
}

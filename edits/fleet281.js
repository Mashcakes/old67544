// Timetable coordinates, not a second wall clock. When the city skips time
// or resumes an old trip, the same consist is in the same block of track.
const stop281=h=>(lines134[h.key].rail?lift280:hub134)(leg134(h).from);
const bases281={A:401,C:501,L:601};
function number281(h){
 const r=lines134[h.key],turn=Math.round((h.dep-leg134(h).start-r.offset-h.unit*r.interval)/r.loop);
 return bases281[r.id]+2*h.unit+mod(turn+Number(r.reverse),2)
}
const trainName281=h=>'#'+number281(h);
const carriage281=(h,i)=>1+(lines134[h.key].reverse?2-i:i);
function train281(line,number,t=sec134()){
 const out=lines134[line],back=lines134[line+'r'],index=number-bases281[line];
 if(!out?.rail||!back||!Number.isInteger(index)||index<0||index>=2*out.count)return;
 const unit=index>>1,start=out.offset+out.interval*unit+(index%2)*out.loop;
 // From first door opening until the return operator takes over. The two
 // directions have different dispatch offsets and recovery allowances.
 const origin=start+2*out.loop*Math.floor((t+out.dwell-start)/(2*out.loop));
 const change=origin+out.loop+(back.offset-out.offset),reverse=t>=change-back.dwell;
 const r=reverse?back:out,first=reverse?change:origin,elapsed=t-first;
 const l=r.links.find(k=>elapsed<k.start+k.seconds)||r.links.at(-1);
 const b=pos134({key:r.key,index:l.index,unit,dep:first+l.start},t);
 b.number281=number;b.turn281=elapsed>=l.start+l.seconds;b.return281=reverse?origin+2*out.loop:change;
 if(b.turn281)b.door*=1-easeBody(portion(b.age-l.seconds,9.4,10.8));
 b.track281=r.reverse?2:1;b.cars281=[0,1,2].map(i=>({number:number+'-'+carriage281(b,i),offset:(i-1)*14.66,load:load281(b,i)}));
 return b
}
function fleet281(r,t=sec134()){
 return Array.from({length:r.count*2},(_,i)=>train281(r.id,bases281[r.id]+i,t))
}
// Seats change at stations, not while crossing the tunnel. Two through
// passengers stay on; the same train and car have the same manifest on load.
function carSeed281(h,i,stop=h.index){
 const l=leg134(h);return mix69(G.seed,number281(h),Math.round(h.dep-l.start),carriage281(h,i),stop)
}
function load281(h,i){
 const l=leg134(h);
 if(h.age>=l.seconds+3&&!follow134(h))return 0;
 const change=h.age< -7?Math.max(0,h.index-1):h.age>=l.seconds+4?h.index+1:h.index;
 return 2+carSeed281(h,i,change)%5
}
function lineDistance281(r,from,to){
 let d=0;for(let i=from;i<to;i++)d+=r.links[i].length;
 return d
}
// Signed longitudinal distance of a passing train in the player's tunnel.
function passing281(b,r,index,metres){
 const other=lines134[b.key];if(other.reverse===r.reverse)return;
 const j=r.links.length-b.index-1;
 return metres-(j<index?-lineDistance281(r,j,index):lineDistance281(r,index,j))-(leg134(b).length-b.metres)
}
function railStatus281(b){
 if(b.turn281)return b.door>.2?'End of line':'Changing ends';
 if(b.age<0)return b.door>.25?'Doors open':b.age>-2?'Closing doors':'At station';
 return speedNumber(b.speed*3.6)+' '+speedUnit()
}
function railMarkers281(r){
 return fleet281(r).map(b=>{
  const l=leg134(b),[x,y]=track135[l.from],[u,v]=track135[l.to],t=cl(b.metres/l.length,.08,.92);
  return `<g transform="translate(${mix(x,u,t)} ${mix(y,v,t)}) rotate(${Math.atan2(v-y,u-x)*180/PI})"><path d="m8 0-13 5 2-5-2-5Z" fill="${r.color}" stroke="#0b1529" stroke-width="2"/></g>`
 }).join('')
}
function railMap281(c,X,m){
 const pins=m.rail281=[],s=cl(m.w/670,.88,2.2);c.save();c.textAlign='center';c.textBaseline='middle';
 for(const id of Object.keys(bases281)){
  const r=lines134[id];for(const b of fleet281(r)){
   const [x,y]=X(b.x,b.z);if(x<0||y<0||x>m.w||y>m.w)continue;
   c.save();c.translate(x,y);c.rotate(b.a);c.scale(s,s);c.fillStyle=r.color;c.strokeStyle='#0e1e35';c.lineWidth=2;
   c.beginPath();c.moveTo(0,-11);c.lineTo(7,7);c.lineTo(0,4);c.lineTo(-7,7);c.closePath();c.fill();c.stroke();c.restore();
   if(mapZoom>2)pins.push({x,y,d:15*s,b,id})
  }
 }
 if(mapZoom>=3.1)for(const l of subways280){
  const bus=hub134(l.metro280),[x,y]=X(l.x,l.z);
  if(x<-60||x>m.w+60||y<-60||y>m.w+60)continue;
  for(const a of [l,bus]){
   const [dx,dz]=X(a.x,a.z),k=(l.v||1)*(a===l?-1:1),px=dx+k*34*s,py=dz-30*s;
   c.strokeStyle='#132333';c.lineWidth=3*s;c.beginPath();c.moveTo(dx,dz);c.lineTo(px,py);c.stroke();
   c.fillStyle=a===l?'#77dfcf':'#ffc077';c.beginPath();c.roundRect(px-18*s,py-15*s,36*s,30*s,8*s);c.fill();c.stroke();
   c.fillStyle='#122237';c.font='bold '+(18*s)+'px Arial';c.fillText(a===l?'M':'B',px,py+s);
   pins.unshift({x:px,y:py,d:23*s,stop:a})
  }
 }
 c.restore()
}
function pickTrain281(m,q){
 if(!m.rail281||mapGroup!=='transit135')return false;
 const x=(q.x-m.cx)*m.s+m.w/2,y=(q.z-m.cz)*m.s+m.w/2;
 const pin=m.rail281.find(v=>Math.hypot(x-v.x,y-v.y)<v.d);if(!pin)return false;
 if(pin.stop){mapPick=pin.stop;current().arg.search='';redraw(true);revealChoice()}
 else show('train281',{line:pin.id,number:pin.b.number281});
 return true
}
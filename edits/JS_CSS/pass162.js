// The offset and its tangent both reach zero at the ends. This keeps
// steering, roof height, collision sweeps and the radar on the same path.
function shift162(m,s){return m.side*(easeBody((s-m.out)/m.run)-easeBody((s-m.merge)/m.run))}
function roadSample(g,s){
 const q=spine162(g,s),m=g.pass162;
 if(!m||s<=m.out||s>=m.end)return q;
 const k=shift162(m,s);q.x+=cos(q.a)*k;q.z+=sin(q.a)*k;
 q.a+=Math.atan((shift162(m,s+.12)-shift162(m,s-.12))/.24);
 return q
}
function indicator162(m,s,v){
 const side=Math.sign(m.side);
 return s<m.out+m.run*.83?side:s>m.merge-Math.max(3,v*.73)?-side:0
}
function unattended162(c){
 return !!c&&!c.removed&&!c.pilot&&!c.booking&&!c.serviceRide&&!c.response&&!c.pursuit&&!c.stand&&c!==car()&&!G.house.some(id=>G.people[id]?.ride===c.id)&&(!occupiedCar(c)||c.hp<=0)&&abs(c.s)<.25
}
function pass162(c,g,b,goal,speed){
 if(g.pass162||b.removed||b.response||b.pursuit||b.serviceRide||b.booking||b.stand||b.turnTo||b.s<-.1||goal<3.6||G.weather==='Haze'||crossingGap(c)<45||c.deck88!==b.deck88&&!!(c.deck88||b.deck88))return false;
 const m=CAR[c.type],r=CAR[b.type],moving=b.s>.64,deck=!!c.deck88;
 // A queued vehicle at a light or a pedestrian crossing is not abandoned.
 if(!moving&&!unattended162(b)||moving&&(!b.ai||b.braking||b.s>goal*.61||blinking(b)||abs(ad(c.a,b.a))>.37||G.weather==='Rain'))return false;
 const sn=sin(c.a),cs=cos(c.a),forward=(b.x-c.x)*sn-(b.z-c.z)*cs;
 const f=roadFrame(c),leg=!deck&&legAt(c,f.d);
 if(forward<9||!deck&&(!leg||f.cut143||f.curve||frontage88.has(leg.key)||onMotorLane(c)||wood127(c)||lotAround(c)||abs(ad(f.a,c.a))>.12||f.along<14))return false;
 const lane=deck?'express':streetType89(Math.min(leg.i,leg.I),Math.min(leg.j,leg.J),!leg.dx);
 if(!deck&&(lane==='green'||moving&&lane!=='avenue'))return false;
 const at=g.at,lead=spine162(g,at+forward),off=(b.x-lead.x)*cos(lead.a)+(b.z-lead.z)*sin(lead.a);
 const width=(m.w+r.w)*.5+.66,half=(m.l+r.l)*.5+.65;
 const limit=moving?goal:Math.min(goal,deck?14.5:7.8),run=cl(limit*(deck?1.37:1.24),8.2,28);
 if(moving&&speed<Math.max(4,b.s+1.1))return false;
 const approach=cl(forward-half-run,0,Math.max(1,speed*.82));
 if(forward+approach*(moving?b.s/Math.max(speed,1):0)-half-approach<run*.82)return false;
 const out=at+approach,returnAt=(forward+half+Math.max(3.4,limit*.57))/(1-Math.max(0,b.s)/limit);
 const merge=at+Math.max(returnAt,approach+run+half*1.55),end=merge+run;
 if(end+1.45>g.phase||!deck&&alongLeg(leg,c)+end-at>SPAN-15.5||deck&&end-at>164)return false;
 const side=deck?(f.offset>4?-3.676:3.676):off>=1.11?off-width:off+width;
 if(abs(side)<.64||!deck&&(f.offset+side<m.w*.5+.37||f.offset+side+m.w*.5>7.15))return false;
 const close=[],path={points:g.points,idx:g.idx,pass162:{side,run,out,merge,end,limit,moving}};
 for(const list of [G.cars,police])for(const v of list){
  if(v.removed||v===c||abs(v.x-c.x)>end-at+41||abs(v.z-c.z)>end-at+41)continue;
  if(v!==b&&deck&&v.deck88!==c.deck88)continue;
  close.push(v);if(v===b)continue;
  const dx=v.x-c.x,dz=v.z-c.z,near=dx*sn-dz*cs,lateral=dx*cs+dz*sn;
  if(near<0&&near>-Math.max(10,v.s*1.6)&&abs(lateral-side)<3.2||near>=0&&near<end-at+8&&abs(lateral-side)<2.57)return false
 }
 // Check the full sweep before signalling. Live checks continue every tick.
 const foot=deck?[]:[...walkers,...people(),...(G.officers||[])].filter(a=>a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&dist(a,c)<end-at+6);
 for(let d=.45;d<end-at+1;d+=.77){
  const q=roadSample(path,at+d);q.type=c.type;
  if(q.back||deck&&(!q.deck88||roadFrame(q).along<149)||!deck&&(q.deck88||nearbyStripe(q)||cycleZone152(q)||hitsCoach136(c,q.x,q.z,q.a)||foot.some(a=>inCarBounds(q,a.x,a.z,.95))))return false;
  if(blockedAt(c,q.x,q.z,q.a,close,true,q.deck88))return false
 }
 g.pass162=path.pass162;g.wait=0;return true
}
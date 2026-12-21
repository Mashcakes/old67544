// A controlled-access west bypass with two at-grade portals. Distances in
// the road graph, drawn lanes and the collision envelope all use this line.
const west74=WORLD_MIN-224,gateX74=road(EDGE)-9.25,track74=[],lookup74=new Map();
const gates74=['arroyo74','mill74'];
let length74=0;
function make74(){
 const N=road(-7),S=road(7),A=WORLD_MIN-49,R=84;
 const add=(x,z)=>{
  const b=track74.at(-1);if(b)length74+=dist({x,z},b);
  track74.push({x,z,s:length74})
 };
 for(let k=0;k<8;k++)add(mix(gateX74,A,k/8),N);
 for(let i=0;i<24;i++){let t=i*PI/48;add(A-R*sin(t),N+R-R*cos(t))}
 const nodes=[[0,0],[.16,25],[.343,-34],[.441,-18],[.605,-18],[.78,35],[.942,0],[1,0]];
 for(let j=1;j<nodes.length;j++){
  const [u,x]=nodes[j-1],[v,y]=nodes[j],steps=Math.ceil((S-N-2*R)*(v-u)/7.12);
  for(let i=0;i<steps;i++)add(A-R+mix(x,y,.5-.5*cos(PI*i/steps)),mix(N+R,S-R,mix(u,v,i/steps)))
 }
 for(let i=0;i<24;i++){let t=i*PI/48;add(A-R*cos(t),S-R+R*sin(t))}
 for(let k=0;k<=8;k++)add(mix(A,gateX74,k/8),S);
 for(let i=0;i<track74.length;i++){
  const a=track74[i],b=track74[i+1];a.a=angle(track74[i-1]||a,b||a);
  if(!b)break;
  for(let n=Math.floor((a.z-18)/22);n<=Math.floor((b.z+18)/22);n++){
   if(!lookup74.has(n))lookup74.set(n,[]);lookup74.get(n).push(i)
  }
 }
}
make74();
const edge74=s=>Math.min(s,length74-s);
const bridgeHere74=s=>abs(s-length74*.516)<106;
const lanesWide74=s=>easeBody(portion(edge74(s),18,114));
const width74=s=>7.25+lanesWide74(s)*3.46;
const side74=(q,r)=>({x:q.x+r*cos(q.a),z:q.z+r*sin(q.a)});
function on74(q){
 if(!q||q.x>gateX74+.28||q.x<west74||q.z<road(-7)-14||q.z>road(7)+14)return null;
 let best=240,at=0,t;
 const list=lookup74.get(Math.floor(q.z/22));if(!list)return null;
 for(const i of list){
  const a=track74[i],b=track74[i+1],dx=b.x-a.x,dz=b.z-a.z;
  if(abs(q.x-a.x)>23)continue;
  const u=cl(((q.x-a.x)*dx+(q.z-a.z)*dz)/(dx*dx+dz*dz),0,1),d=(q.x-a.x-dx*u)**2+(q.z-a.z-dz*u)**2;
  if(d<best){best=d;at=i;t=u}
 }
 if(t==null)return null;
 const p=track74[at],n=track74[at+1],a=p.a+ad(p.a,n.a)*t,s=mix(p.s,n.s,t);
 const x=mix(p.x,n.x,t),z=mix(p.z,n.z,t),r=(q.x-x)*cos(a)+(q.z-z)*sin(a),near=edge74(s);
 return {x,z,a,r,s,limit:near<62?48.3:near<213?64.4:88.5}
}
function rail74(x,z,r,b=null){
 const q=on74({x,z});
 if(!q)return {nx:1,nz:0,depth:.1,environment:true};
 const cs=cos(q.a),sn=sin(q.a),ex=b?b.w*abs(cs*b.cs+sn*b.sn)+b.l*abs(cs*b.sn-sn*b.cs):r;
 const center=abs(q.r),wall=width74(q.s),median=edge74(q.s)>31;
 const hit=center+ex>wall,inside=median&&center<.38+ex;
 if(!hit&&!inside)return null;
 const side=(q.r<0?-1:1)*(hit?-1:1);
 return {nx:cs*side,nz:sn*side,depth:Math.max(.002,hit?center+ex-wall:.38+ex-center),environment:true}
}
function linePos74(pos,flow=1,outer=false){
 const q=track74;let i=0,j=q.length-1;
 while(i+1<j){const m=(i+j)>>1;if(q[m].s>pos)j=m;else i=m}
 const a=q[i],b=q[j],u=cl((pos-a.s)/(b.s-a.s),0,1),v={x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),a:a.a+ad(a.a,b.a)*u};
 const r=3.25+(outer?3.6:-.245)*lanesWide74(pos);
 return {...side74(v,r*flow),a:v.a+(flow===1?0:PI),s:pos,cap:edge74(pos)<60?11.6:edge74(pos)<208?17.5:25}
}
const lanes74=Object.fromEntries([1,-1].map(d=>[d,(d===1?track74:track74.slice().reverse()).map(k=>linePos74(k.s,d))]));
function info74(a){
 const q=on74(a);if(!q)return 'Canyon Freeway · SR 18 west entrance';
 if(!car())return 'Freeway shoulder · stay clear of traffic';
 const heading=cos(a.a-q.a)>0,n=heading?'Millhaven':'Arroyo Heights';
 if((q.r>0)!==heading&&abs(q.r)>1.6&&abs(car().s)>1)return 'Wrong way · stop and turn around';
 return 'SR 18 · '+n+' exit in '+usDistance44(Math.round(heading?length74-q.s:q.s))+(edge74(q.s)<215?' · Watch for merging traffic':'')
}
const bypassTile74=()=>tile('car','SR 18 · Canyon Freeway','Arroyo Heights to Millhaven · '+usDistance44(Math.round(length74)),()=>show('bypass74'));
V.bypass74=o=>{
 const l=L[o.id],u=outside(),near=l?.ramp74?l:gates74.map(k=>L[k]).sort((x,y)=>dist(x,u)-dist(y,u))[0];
 let h=`<div class="area-banner" style="--ink:#16434c;--local:#8ce7d1"><span>Palmera County · SR 18</span><b>Canyon Freeway</b><small>${usDistance44(Math.round(length74))} · Two lanes each way</small></div><p>Head west at either entrance. The road curves over Canyon Bridge and rejoins local streets at the other end. The maximum is ${speedText(88.5)}. Slow to ${speedText(48.3)} on the approaches. No parking.</p>`;
 for(const id of gates74){const gate=L[id];h+=`<div class="box"><div class="between"><strong>${gate.ramp74}</strong>${tag(gate===near?'Near end':'Far end')}</div><p>${gate.n} · ${usDistance44(Math.round(routeLen(u,gate)))} by road</p><div class="flex">${btn('View map',()=>openMap(id),'grow',false,'map')}${btn('Set GPS',()=>pinLocation(gate),'primary grow',false,'pin')}</div></div>`}
 return panel('SR 18','Regional roads',h,btn('Back',back,'fill'),'narrow','car')
};
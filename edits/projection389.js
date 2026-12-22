// Project only when this player actually has the wheel. A phone session
// ending must restore even a paused camera's original north / orbit mode.
const project389=c=>mapUnit160()?.project389!==false&&!lessonFor(c)&&!G.surrender&&!G.accident&&!G.heat&&!playerStop()&&!motorRun&&!laps&&!washJob&&!parkAssist;
function mount389(canvas,on){
 canvas.project389=on;canvas.next389=0;radar139.next=0;
 $('hud').classList.toggle('linked389',on);
 $('maneuver389').hidden=$('trip389').hidden=!on;
 canvas.width=on?576:360;canvas.height=360;
 if(!on){$('radar-btn').setAttribute('aria-label','City map');$('radar-wrap').removeAttribute('data-os');$('radar-wrap').classList.remove('sun389')}
}
const tile389={};
function streets389(ctx,c,scale,w,light,arc){
 // Rasterize an overscanned plate only when the road section or palette
 // changes. Rotate underneath the position puck, not around the screen.
 const s=tile389,size=Math.ceil(w*1.85),pad=w*.16/scale;
 if(s.light!==light||s.arc!==arc||s.w!==w||s.scale!==scale||s.seed!==G.seed||abs(c.x-s.x)>pad||abs(c.z-s.z)>pad){
  const cache=s.cache??=document.createElement('canvas');
  if(cache.width!==size)cache.width=cache.height=size;
  const b=cache.getContext('2d'),wide=size/scale;
  b.setTransform(scale,0,0,scale,size/2-c.x*scale,size/2-c.z*scale);
  b.fillStyle=light?'#8fcdef':'#122c46';b.fillRect(c.x-wide/2,c.z-wide/2,wide,wide);
  b.fillStyle=light?arc?'#e1e9df':'#e8e8e5':arc?'#172827':'#1a2232';b.fillRect(WORLD_MIN,WORLD_MIN,sandLine-WORLD_MIN,sandLine-WORLD_MIN);
  const near=(x,z)=>abs(x-c.x)<wide/2+SPAN&&abs(z-c.z)<wide/2+SPAN;
  for(let i=EDGE;i<9;i++)for(let j=EDGE;j<9;j++){
   const x=road(i),z=road(j);if(!near(x,z))continue;
   const k=zoneCode(i,j);
   if(k==='P'||k==='B'||k==='I'||k==='R'){
    b.fillStyle=k==='P'?(light?'#b6dca5':'#204a41'):k==='B'?(light?'#f5e7ba':'#48413b'):k==='I'?(light?'#d1d5e0':'#2c2c40'):(light?'#dce6d3':'#22323b');b.fillRect(x+7,z+7,SPAN-14,SPAN-14)
   }
  }
  b.fillStyle=light?'#a6acb848':'#6c889f27';
  for(const l of entrances){const h=l.bounds;if(h&&!l.parent67&&near(h.x,h.z))b.fillRect(h.x-h.w/2,h.z-h.d/2,h.w,h.d)}
  b.save();mapRiver87(b,scale,false,c.x,c.z,wide);b.restore();
  b.lineJoin=b.lineCap='round';const a=ink311();
  const roads=[[a.mews,4],[a.local,9],[a.links,10],[a.cuts,11],[a.avenues,14.5]];
  for(const outline of [true,false])for(const [path,d] of roads){
   b.strokeStyle=outline?(light?'#c6cfcf':'#121f2d'):d>11?(light?'#fff9e9':'#687785'):(light?'#ffffff':'#455568');b.lineWidth=d+(outline?2:0);b.stroke(path)
  }
  b.strokeStyle=light?'#c5cdd2':'#434c59';b.lineWidth=.7;b.stroke(a.avenues);
  for(const {x,z} of islands89.values()){b.beginPath();b.arc(x,z,3.3,0,TAU);b.fillStyle=light?'#9ace96':'#225846';b.fill()}
  b.save();mapBelt88(b,scale,false,c.x,c.z,wide);b.restore();
  Object.assign(s,{w,x:c.x,z:c.z,scale,seed:G.seed,light,arc})
 }
 ctx.drawImage(s.cache,s.x-size/(scale*2),s.z-size/(scale*2),size/scale,size/scale)
}
function panel389(u,c,n,light,arc){
 const wrap=$('radar-wrap'),head=$('maneuver389'),power=Math.floor(u.data.charge),turn=n?.turn||name287(u);
 if(wrap.dataset.os!==u.model.os){wrap.dataset.os=u.model.os;head.setAttribute('aria-label','Open '+name287(u));$('radar-btn').setAttribute('aria-label','City map')}
 wrap.classList.toggle('sun389',light);
 const road=n?.road||n?.title||street286(c),main=n&&n.next>2?meters286(n.next):turn;
 const icon=n?arrow286(n):ic('car',21);
 paint147('maneuver389',icon+`<span><b>${esc(main)}</b><small>${esc(road)}</small></span>${ic('right',12)}`);
 const msg=turn+' · '+(main===turn?'':main+' · ')+road;
 if(head.title!==msg)head.title=msg;
 const summary=n?`<b>${eta287(n)}</b><span>${meters286(n.total)}</span>`:`<b>${arc?'Arc':'Maps'}</b><span>${u.data.mount?ic('bolt',12):ic('signal',12)} ${power}%</span>`;
 paint147('trip389',`<span class="pace389 ${abs(c.s)*3.6>localLimit(c)+.3?'over389':''}"><b>${speedText(abs(c.s)*3.6)}</b><span>${speedNumber(localLimit(c))}</span></span><span class="status389">${summary}</span>`)
}
function screen389(canvas,c,glass){
 const time=performance.now(),u=handUnit(),arc=u.model.os==='droid',light=day361(u),key=[u.id,light,!!opt.mapNorthUp,c.id,!!G.modern.miles].join(':');
 if(!glass&&canvas.draw389===key&&canvas.pin389===G.pin&&time<canvas.next389)return;
 canvas.next389=time+47;canvas.pin389=G.pin;canvas.draw389=key;
 const n=course286();if(!glass)panel389(u,c,n,light,arc);
 const b=canvas.getContext('2d'),w=canvas.width,h=canvas.height,a=opt.mapNorthUp?0:c.a;
 const distance=glass?344:abs(c.s)>20?345:240,scale=w/distance,px=w*.5,py=h*(opt.mapNorthUp?.5:.676);
 const hue=arc?(light?'#087973':'#53ddbd'):(light?'#1669f5':'#68baff');
 const xy=q=>[px+scale*(cos(a)*(q.x-c.x)+sin(a)*(q.z-c.z)),py+scale*(-sin(a)*(q.x-c.x)+cos(a)*(q.z-c.z))];
 b.save();b.translate(px,py);b.rotate(-a);b.scale(scale,scale);b.translate(-c.x,-c.z);
 streets389(b,c,scale,w,light,arc);
 if(n){
  b.lineJoin=b.lineCap='round';b.beginPath();b.moveTo(c.x,c.z);
  const route=n.route,foot=n.walk>1.8&&route.at(-1)===n.g;
  for(let i=0;i<route.length-Number(foot);i++)b.lineTo(route[i].x,route[i].z);
  b.strokeStyle=light?'#ffffff':'#072034';b.lineWidth=9.4;b.stroke();b.strokeStyle=n.g.quest286?'#e58224':hue;b.lineWidth=5.9;b.stroke();
  if(foot){b.setLineDash([.18,4.1]);b.beginPath();b.moveTo(n.last.x,n.last.z);b.lineTo(n.g.x,n.g.z);b.lineWidth=2.8;b.stroke()}
 }
 b.restore();
 // Project sign and traffic-light positions from the same intersections as
 // the lights and car controller. No label where the driver or pin sits.
 const labels=[];
 if(n){const [x,y]=xy(n.g);if(x>=0&&y>=0&&x<w&&y<h){b.save();b.translate(x,y);b.scale(1.45,1.45);radarPin286(b,0,0,false,false,0,n.g);b.restore();labels.push([x,y])}}
 for(let d=0;d<6;d++){
  const horiz=d%2===1,step=Math.floor(d/2)-1,I=horiz?idx(c.x):street(c.x)+step,J=horiz?street(c.z)+step:idx(c.z);
  if(I>9||I<EDGE||J>9||J<EDGE)continue;
  const l=roadLeg(I,J,horiz?1:2);if(!l)continue;
  const q=lanePoint(l,SPAN/2,0);
  const [x,y]=xy(q);if(x<82||x>w-85||y<30||y>h-25||Math.hypot(px-x,py-y)<93||labels.some(([u,v])=>abs(u-x)<148&&abs(v-y)<46))continue;
  if(n&&n.route.some((v,i)=>i%3===0&&dist(q,v)<36))continue;
  const text=streetName153(I,J,!horiz);labels.push([x,y]);
  b.save();b.translate(x,y);let r=q.a-PI/2-a;b.rotate(r+PI*Number(cos(r)<0));b.textAlign='center';b.textBaseline='middle';b.font='bold '+(glass?19:23)+'px Arial';b.lineWidth=5;b.strokeStyle=light?'#ffffffef':'#1b2b39';b.strokeText(text,0,0,154);b.fillStyle=light?'#536171':'#f1f6ff';b.fillText(text,0,0,154);b.restore()
 }
 const i=street(c.x),j=street(c.z);
 for(let m=i-1;m<=i+1;m++)for(let k=j-1;k<=j+1;k++)if(signals147.has(m*64+k)){
  const [x,y]=xy({x:road(m),z:road(k)});if(y<22||y>py-34||abs(x-px)>48)continue;
  const f=signalColor(m,k,Math.round(c.a/(PI/2))&1);if(f<0)continue;
  b.beginPath();b.arc(x+24,y,10,0,TAU);b.fillStyle=['#f24549','#ffbf43','#15b876'][f];b.fill();b.strokeStyle='#1b2a39';b.lineWidth=5;b.stroke()
 }
 b.save();b.translate(px,py);b.rotate(c.a-a);
 b.fillStyle=light?'#5396fa38':'#74def92b';b.beginPath();b.arc(0,0,48,0,TAU);b.fill();b.fillStyle=hue;
 b.shadowColor='#16345966';b.shadowBlur=10;b.lineJoin='round';b.beginPath();b.moveTo(0,-33);b.lineTo(25,23);b.lineTo(0,14);b.lineTo(-25,23);b.closePath();b.lineWidth=6;b.strokeStyle='#fff';b.fill();b.stroke();b.restore();
 b.save();b.translate(w-(glass?54:76),glass?65:85);b.fillStyle='#142034ed';b.beginPath();b.arc(0,0,29,0,TAU);b.fill();b.rotate(-a);b.beginPath();b.moveTo(0,-21);b.lineTo(-10,0);b.lineTo(10,0);b.closePath();b.fillStyle='#ff7368';b.fill();b.rotate(PI);b.beginPath();b.moveTo(0,-21);b.lineTo(-10,0);b.lineTo(10,0);b.closePath();b.fillStyle='#e9f2fe';b.fill();b.restore()
}
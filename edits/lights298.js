// Decorations are attached above the walking surface. The indoor walls
// obey the same camera cutaway as furniture; no footprint changes on load.
function strand298(h,style,span,y,z,count=16,drop=.22){
 const [base,a,b]=palettes297[h.palette],leaf=style===2;
 const hue=[a,'#ffdc86',b,'#fff3bb'];
 const spot=t=>[(t-.5)*span,y-drop*abs(sin(PI*t*2)),z];let last=spot(0);
 for(let j=1;j<=count;j++){
  const to=spot(j/count),[x,t]=to,c=hue[j%4];
  link(last,to,leaf?.056:.014,leaf?'#226348':'#503d3c',leaf?.056:.014,5);
  if(style===1){const x1=last[0]+.029,x2=x-.029;
   quad(pt(x1,last[1],z),pt(x2,t,z),pt((x2+x1)*.5+.015,t-.264,z+.017),pt((x2+x1)*.5-.015,t-.264,z+.017),j%3?c:base,.98,.26)
  }else if(j<count){
   box(x,t-.061,z,.04,.057,.044,'#604637');box(x,t-(leaf?.189:.147),z,leaf?.154:.104,leaf?.176:.12,leaf?.143:.094,c,.96);
   if(leaf&&j%3===0)box(x,t-.245,z,.18,.031,.16,'#f3bd5b',.39)
  }
  last=to
 }
}
function festoon298(w,d){
 const h=decorated298();if(!h)return;const i=book297().style;
 for(const s of [-1,1]){
  if(wall104(s)){tr(0,s*(d*.5-.169),s>0?PI:0);strand298(h,i,w-.6,2.898,0,32,.291)}
  if(camMode===1||CAM.eye[0]*s<(camMode===0?w*.5-.17:1.6)){tr(s*(w*.5-.17),0,s*PI/2);strand298(h,i,d-.67,2.896,0,22,.26)}
 }
 tr()
}
function porch298(h){
 const l=homeLot(),b=l.bounds;if(!b||!l.entry||dist(p,l.entry)>52||!visible(l.entry,7))return;
 const vertical=abs(l.entry.x-b.x)>abs(l.entry.z-b.z),s=vertical?Math.sign(l.entry.x-b.x):Math.sign(l.entry.z-b.z);
 if(!s)return;
 const x=vertical?b.x+s*(b.w/2+.34):l.entry.x,z=vertical?l.entry.z:b.z+s*(b.d/2+.34);
 tr(x,z,vertical?-s*PI/2:s>0?0:PI);
 strand298(h,book297().style,Math.min(8.4,(vertical?b.d:b.w)*.87),2.835,0,20,.214);
 for(const side of [-1,1]){
  box(side*1.17,1.847,.032,.174,.373,.177,'#ffce82',.86);
  box(side*1.17,2.22,.032,.236,.051,.241,'#714831');box(side*1.17,1.816,.032,.228,.041,.227,'#654738')
 }tr()
}
function stage298(h){
 const l=L[h.id],a=h.id==='beach'?PI/2:0;
 return {...localPoint({...l,a},0,h.id==='park'?2.25:h.id==='pavilion'?5.27:5.5),a}
}
function view298(q){
 const s=q.live.fair297;
 if(!q.elapsed||p.lot||!s.shutter&&(camMode!==0||freeLook||!opt.cuts145||camHold>.24||finder121()||calm95.matches||q.manualCam))return false;
 const h=occasion297(s.day,s.site),loc=q.live.pos,u=q.elapsed/q.total;
 if(s.shutter){
  const burst=h.style==='fireworks';
  camera({x:loc.x,z:loc.z,y:burst?3.38:h.id==='pavilion'?2.74:1.8},loc.a,burst?-.1:.05,11.8,cl(W/H*1.36,.67,1.46));return true
 }
 const look=angle(p,loc),v=mix(s.begin,1,u),bright=h.style==='fireworks'&&v>.68;
 const shot=bright?easeBody(portion(v,.68,.8)):0,depth=cl(dist(p,loc),3,9);
 const x=mix(p.x,loc.x,.29),z=mix(p.z,loc.z,.29);
 camera({x,y:1.29+1.32*shot,z},look+cos(u*PI)*.154,mix(.149,-.146,shot),Math.max(4.3,depth*.72+2.43,4.3*H/W),cl(W/H*1.48,.8,1.48));return true
}
// Same two image layers as Camera: never store HUD text or controls. Only
// compose the frame once, on the player's explicit choice at the finale.
function photo298(h,s){
 const u=handUnit(),album=net36().album;
 if(!ready292()||u.data.charge<2||album.length>=room121()||!live297(h)||!here297(h))return false;
 const shot=document.createElement('canvas'),ctx=shot.getContext('2d');
 if(!ctx)return false;
 const ratio=cl(W/H,.77,1.78),place=L[h.id].n;
 shot.width=Math.round(490*Math.min(ratio,1));shot.height=Math.round(shot.width/ratio);
 try{
  s.shutter=true;shot95=null;drawWorld();
  for(const layer of [sky,renderCanvas()]){
   const w=Math.min(layer.width,layer.height*ratio),d=w/ratio;
   ctx.drawImage(layer,(layer.width-w)/2,(layer.height-d)/2,w,d,0,0,shot.width,shot.height)
  }
  for(const quality of [.86,.72,.55]){
   const photo=shot.toDataURL('image/jpeg',quality);if(photo.length>=66000||!photo.startsWith('data:image/jpeg;'))continue;
   const caption=h.name+' · '+short227(h.day,true)+' · '+shortName(p);
   album.unshift({photo,caption,shot237:{day:h.day,h:G.h,place,device:u.id,view:'Festival',lens:'1.0×',seat:''}});
   useCharge(u,1.23);skill('art',.04);Sound.play('shutter');saveTimer=38;return true
  }
 }finally{delete s.shutter;shot95=null}
 return false
}
function finale298(q){
 if(calm95.matches)return;
 tr(q.x,q.z,q.a);
 for(let j=0;j<3;j++){
  const a=mod(worldTime*.48+j*.36,1),t=1-(1-a)**2,r=t*(3+j*.39),y=9.8+j*2.12-2.6*a*a,x=(j-1)*7.1,z=-15-j*2;
  for(let i=0;i<17;i++){
   const k=TAU*i/17+j,dx=cos(k)*r,dy=sin(k)*r,col=['#ff9a7d','#fff3a9','#80dfff'][j];
   link([x+dx*.77,y+dy*.77,z],[x+dx,y+dy,z-.1],.045*(1-a),col,.089*(1-a),4,1)
  }
 }tr()
}
function fairMesh298(h){
 const l=L[h.id];if(dist(p,l)>81||!visible(l,16))return;
 const q=stage298(h),park=h.id==='park',stage=h.id==='pavilion',quiet=h.style==='tribute',y=stage?1.213:0,progress=(G.h-h.at)/(h.end-h.at);
 const [base,accent,lit]=palettes297[h.palette],cream='#fff3ce',dark='#162537';
 tr(q.x,q.z,q.a);
 for(const x of [-4.6,4.6]){
  box(x,0,0,.12,y+4.18,.12,dark);box(x,y+4.18,0,.195,.188,.194,cream,.91);
  box(x*.929,y+1.12,0,.553,2.107,.073,accent,.15);
  box(x*.929,y+1.222,.038,.071,1.847,.045,lit,.65)
 }
 box(0,y+3.22,0,9.326,.799,.085,base,.29);box(0,y+3.19,0,9.318,.059,.105,accent,.57);
 facadeType(0,y+3.64,.057,h.name.toUpperCase(),7.63,.42,cream,.93);
 strand298(h,quiet?0:h.style==='pine'?2:1,9.21,y+3.184,0,20,.226);
 if(h.style==='pine'){
  const x=2.42;
  box(x,y,-.05,.28,.6,.24,'#795836');for(let k=0;k<3;k++){
   const w=1.64-.341*k;tapered(x,y+.381+k*.556,-.13,w,1.041,w,.09,.09,'#176448');
   for(let j=-2;j<=2;j++)box(x+w*j*.173,y+.462+k*.556+.068*sin(j),w*.489-.13,.096,.114,.086,[cream,accent,lit][mod(k+j,3)],progress>.65?1:.37)
  }box(x,y+2.44,-.13,.21,.21,.21,'#ffcf68',1)
 }
 if(h.style==='pumpkin')for(const side of [-1,1])for(let j=0;j<3;j++){
  const x=side*(3.31+.32*j),z=.38+.39*j;
  oval(x,.211,z,.271,.222,.24,'#ef7529',8);box(x,.402,z,.062,.144,.062,'#406348');
  for(const s of [-1,1])box(x+s*.084,.212,z+.231,.061,.067,.045,'#fff197',1);box(x,.133,z+.223,.146,.038,.055,'#ffe368',1)
 }
 if(!park){
  box(-.36,y,-.45,2.024,.91,.78,base);box(-.36,y+.91,-.45,2.106,.074,.838,accent);box(-.36,y+.699,-.036,1.9,.104,.033,lit,.75)
 }
 if(G.h<h.at||G.h>=h.end){tr();return}
 if(dist(p,l)<44){
  for(let j=0;j<10;j++){
   const isHost=!j&&!park,x=isHost?-.32:(j%2?1:-1)*(1.9+.771*mod(j,3)),z=isHost?-.995:2.69+(j%4)*.965;
   const b=localPoint(q,x,-z);if(dist(b,p)<.77||!isHost&&!canStand(b,.33))continue;
   if(people().some(a=>a!==p&&!a.lot&&!a.ride&&!a.gone&&dist(a,b)<.64))continue;
   const act=isHost?'talk':quiet?'listen':progress>.32&&j%3===1?'dance':j%2?'wave':'listen';
   humanoid(extra136(1+mod(h.day+7*j,36)),b.x,b.z,isHost?q.a+PI:angle(b,q),worldTime*3+j,0,isHost?y:walkHeight126(b.x,b.z),1,act,true)
  }
 }
 if(h.style==='fireworks'&&progress>=.67)finale298(q);
 tr()
}
function outdoors298(){
 const h=decorated298();if(h)porch298(h);
 if(!G.flags.socialEvents)return;
 const fair=today297();if(fair&&G.h>=fair.at-1&&G.h<fair.end+.5)fairMesh298(fair)
}

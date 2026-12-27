# Widen the approaches only, not the entire raised freeway or adjacent
# parcels. Both directions on a frontage block share a single alignment.
edit(2179,'const width88=t=>4.38+extra88(t)*3.54;', 'const width88=t=>5.08+extra88(t)*2.84;')
edit(2179,'2.274+extra88(t)*(outer?3.49:-.187)', '2.69+extra88(t)*(outer?3.073:-.603)')
edit(2179,'function arrivalLane88(c){', '''function relief161(u){
 return 6.83-.58*(1-easeBody(portion(u,9,23)))-3.58*easeBody(portion(u,74,105))
}
function local161(l,t){
 const direct=junctions88.has(l.i*64+l.j),u=direct?t:SPAN-t;
 const r=relief161(u),slope=(relief161(u+.45)-relief161(u-.45))/.9;
 return {x:l.x+t*l.dx-r*l.dz,z:l.z+t*l.dz+r*l.dx,a:l.a+Math.atan(direct?slope:-slope),cap:u>70?9.4:11.2}
}
function arrivalLane88(c){''')
edit(2179,'+d)?5.85:travelLane', '+d)&&junctions88.has(c.ix*64+c.iz)?6.25:travelLane')
edit(2899,'offset>1.03&&offset<3.89','offset>1.12&&offset<4.31')
edit(2899,'c.taking88?2.34:', 'c.taking88?2.69:')
edit(2423,'if(r===travelLane&&frontage88.has(l.key))r=5.85;', 'if(r===travelLane&&frontage88.has(l.key))return local161(l,t);')
edit(2423,'function trace94(l,a,to,add){', '''function trace94(l,a,to,add){
 if(frontage88.has(l.key)){for(let t=alongLeg(l,a)+2.51;t<to-.33;t+=2.51)add(local161(l,t));return}''')
edit(2423,'r=run94(Math.min(i,c.ix),Math.min(j,c.iz),!v[0]);if(!r)return;', '''r=run94(Math.min(i,c.ix),Math.min(j,c.iz),!v[0]);
 if(!r){
  if(!c.taking88&&frontage88.has(i+':'+j+':'+d)){
   const edge=roadLeg(i,j,d);return local161(edge,cl(alongLeg(edge,c)+5.54,0,SPAN))
  }return
 }''')
edit(2423,'}else if(!turn)add(exit,12.5);', '''}else if(!turn&&(frontage88.has(l.key)||frontage88.has(next.key)||l.span88||next.span88)){
   append(guideCurve(points.at(-1),exit,9.52));
   if(next.span88||frontage88.has(next.key)&&junctions88.has(next.i*64+next.j))turns.push({start,end:length,side:next.span88?-1:1,text:next.span88?'Keep left · SR '+next.sr:'Keep right · Local'})
  }else if(!turn)add(exit,12.5);''')
# Cut the abutment back where there's sufficient vertical clearance and let
# through traffic converge on the next surface intersection underneath.
edit(2435,'box(-2.22,-.08,0,.147,y+1.4', 'box(-lane88(nearEnd88(e,at)),-.08,0,.147,y+1.4')
edit(2435,'for(const t of [57,L-57]){', 'for(const t of [43.5,L-43.5]){')
edit(2435,'e.dx?83:8.55,e.dx?8.55:83,4.54', 'e.dx?57:9.97,e.dx?9.97:57,5.44')
edit(2435,"for(let k=-40;k<=40;k+=2){const [X,Z]=roadPoint(t+k,0),h=rise88(nearEnd88(e,t+k));tr(X,Z,e.a);box(0,-.086,0,8.65,Math.max(.1,h-.57),2.012,'#888281')}", """for(let k=-27.5;k<=27.5;k++){
   const [X,Z]=roadPoint(t+k,0),h=rise88(nearEnd88(e,t+k));tr(X,Z,e.a);
   box(0,-.086,0,10.01,Math.max(.1,h-.51),1,k%7===.5?'#8a8580':'#96918b')
  }
  for(const side of [-1,1]){const [X,Z]=roadPoint(t<L/2?14:L-14,5*side);tr(X,Z,e.a);
   box(0,-.04,0,.305,.71,1.95,'#eca947');for(let k=0;k<3;k++)box(0,.093+k*.191,0,.32,.073,1.966,'#262b31')
  }""")
edit(2435,'if(m>142&&i%3===0)', 'if(m>119&&i%3===0)')
# Only cut a viaduct that actually occludes the player. The old test hid
# the whole approach while still in the intersection or on a parallel lane.
edit(2435,'const e=belt88[f.sky];return abs(acrossLeg(e,p))<11.7&&nearEnd88(e,at88(e,p.x,p.z))>0', '''const e=belt88[f.sky],x=CAM.eye[0],z=CAM.eye[2];
 if(abs(acrossLeg(e,p))>38||nearEnd88(e,at88(e,p.x,p.z))<0)return false;
 const t0=at88(e,p.x,p.z),t1=at88(e,x,z),across=acrossLeg(e,p),dx=(z-p.z)*e.dx-(x-p.x)*e.dz;
 for(let i=0;i<=12;i++){
  const u=i/12,t=mix(t0,t1,u),d=nearEnd88(e,t);if(d<40)continue;
  const y=rise88(d)-mix(1,CAM.eye[1],u);
  if(y>-.81&&y<1.1&&abs(across+dx*u-bend88(e,t))<width88(d)+.22)return true
 }return false''')
# Prevent parking paint and a speed sign being placed in the slip lane.
edit(2423,"if(r&&type!=='bus')return;", "if((r||frontage88.has(i+':'+j+':'+(horizontal?1:2)))&&type!=='bus')return;")
edit(2453,'x:hx+7.96+shift94(', "x:hx+(frontage88.has(i+':'+j+':2')?8.76:7.96)+shift94(")
edit(2508,'xs+8.4+shift94',"xs+(frontage88.has(i+':'+j+':2')?8.77:8.4)+shift94")
edit(2508,'zs+8.4+shift94',"zs+(frontage88.has(i+':'+j+':1')?8.77:8.4)+shift94")
before(2435,part('frontage161.js'))
edit(2453,"if(type==='cross'||type==='front')return;", "if(type==='front')return surface161(i,j,v);if(type==='cross')return;")
edit(2435,'  if(big&&s>.36){const {x,z}=expressPoint88', '''  if(big&&s>1.48)for(const v of [e,edges88[e.deck88*2-1]]){
   ctx.strokeStyle='#e9e5d9';ctx.lineWidth=.97;
   for(const side of [-1,1]){ctx.beginPath();for(let t=10;t<107;t+=3){const b=side*relief161(t);ctx.lineTo(v.x+t*v.dx-b*v.dz,v.z+t*v.dz+b*v.dx)}ctx.stroke()}
  }
  if(big&&s>.36){const {x,z}=expressPoint88''')
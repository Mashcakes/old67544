// Distances are local to the west county line, not indices in cityBlocks.
const gate553=(i,west)=>west&&(i===-8||i===-4);
function westLimit553(z){
 const v=z-NORTH553;
 if(v< -32||v>560)return WORLD_MIN;
 return road(EDGE)-Math.min(495,336+Math.min(v+32,560-v)*.83+6*sin(v*.045))
}
const valley553=q=>q&&!q.lot&&q.x<WORLD_MIN&&q.x>=westLimit553(q.z)-1;
const local553=(d,v)=>({x:road(EDGE)-d,z:NORTH553+v});
const marks553=[{...COURT553,desc:'Motor court · West meet lot'},{...local553(88,19),n:'Juniper Cut',id:'',desc:'County scenic byway'},{...local553(222,398),n:'Coyote Bend',id:'',desc:'Juniper Cut · south approach'}];
const spine553=[];
// Hermite spans keep the two ends at street grade and tangent to the old grid.
function survey553(){
 if(spine553.length)return;
 const control=[[0,0],[32,0],[88,19],[137,35],[182,23],[223,9],[265,14],[295,53],[289,104],[298,145],[331,174],[370,201],[382,232],[382,264],[382,306],[369,346],[331,375],[267,374],[222,398],[205,444],[171,476],[129,489],[78,519],[36,528],[0,528]];
 const push=q=>{const last=spine553.at(-1);q.s=last?last.s+dist(last,q):0;spine553.push(q)};
 for(let i=0;i<control.length-1;i++){
  const a=control[Math.max(0,i-1)],b=control[i],c=control[i+1],d=control[Math.min(i+2,control.length-1)];
  const n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/3.5);
  for(let j=0;j<n;j++){
   const u=j/n,v=1-u,k=axis=>mix(b[axis],c[axis],u*u*(3-2*u))+.5*u*v*((c[axis]-a[axis])*v-(d[axis]-b[axis])*u);
   push(local553(k(0),k(1)))
  }
 }
 push(local553(0,528));
 for(let j=0;j<spine553.length;j++){
  const q=spine553[j];q.a=angle(spine553[j-1]||q,spine553[j+1]||q)
 }
}
const off553=(q,d)=>({x:q.x+cos(q.a)*d,z:q.z+sin(q.a)*d});
function closest553(q){
 let d=1e12,k=0;
 for(let i=0;i<spine553.length;i++){
  const t=spine553[i],r=(q.x-t.x)**2+(q.z-t.z)**2;
  if(r<d){k=i;d=r}
 }return k
}
function route553(a,b){
 const from=valley553(a),to=valley553(b);if(!from&&!to)return null;
 if(dist(a,b)<26&&clearLine(a,b,.65))return [b];
 survey553();const i=from?closest553(a):0,j=to?closest553(b):0;
 // Always enter the lot through its central driveway, not through the
 // parked cars or service building on either side.
 const entrance=q=>q.x<COURT553.x+35&&abs(q.z-COURT553.z)<40;
 const mid=closest553(COURT553),entry=entrance(a)?mid:i,exit=entrance(b)?mid:j;
 const lane=(x,y)=>{const list=[],step=Math.sign(y-x)||1;for(let n=x;n!==y;n+=step)list.push(coords(spine553[n]));list.push(coords(spine553[y]));return list};
 const lot=local553(408,264),out=entrance(a)&&dist(a,lot)>5?[lot]:[],end=entrance(b)&&dist(b,lot)>5?[lot,b]:[b];
 if(from&&to)return [...out,...lane(entry,exit),...end];
 let cost=Infinity,result;
 for(const k of [0,spine553.length-1]){
  const q=spine553[k],grid=from?gridRoute74(q,b):gridRoute74(a,q);
  const n=abs(q.s-spine553[from?entry:exit].s)+routeLen(from?q:a,from?b:q,grid);
  if(n<cost){cost=n;result=from?[...out,...lane(entry,k),...grid]:[...grid,...lane(k,exit),...end]}
 }
 return result
}
function sign553(q,dir,text,sub){
 tr(q.x,q.z,dir);for(const x of [-1.51,1.51])box(x,0,0,.099,3.42,.09,'#a3adb0');
 box(0,1.96,0,4.04,1.43,.11,'#f3ead6');box(0,1.999,.007,3.96,1.351,.129,'#1d584c');
 facadeType(0,3.19,.083,text,3.52,.41,'#fffbeb',.36);facadeType(0,2.55,.086,sub,3.42,.29,'#fee6a7',.42);
 tr();addSolid(q.x,q.z,.55,.55,3.5,'scenery')
}
function build553(){
 survey553();const r=rng(663782);
 const store=q=>{tr();chunks.push({x:q.x,z:q.z,m:finishMesh()})};
 // West valley floor: different grades of scrub, a broken sandstone rim
 // and a sheltered court. Cull it in blocks like the rest of the scenery.
 const h0=road(EDGE),h1=COURT553.x;
 for(let z=-64;z<600;z+=96)for(let d=10;d<670;d+=96){
  const center=local553(d+48,z+48);tr();flat(center.x,-.128,center.z,96.1,96.1,'#888d5d');
  for(let k=0;k<11;k++){
   const u=d+r(1,95),v=z+r(1,95),q=local553(u,v),{x,z:Z}=q,margin=westLimit553(Z)-x;
   if(v< -35||v>563||dist(q,spine553[closest553(q)])<14||abs(x-h1)<48&&abs(Z-COURT553.z)<45)continue;
   if(margin>-3){
    const w=r(19,58),a=r(13,43),h=r(9,43)+cl(margin*.22,0,45);
    tapered(x,-.28,Z,w,h,a,w*.32,a*.35,pickSeed(r,['#885d4b','#b08358','#87573e','#a97654','#8d7859']));continue
   }
   if(margin< -18){
    const tall=r(4.2,11),juniper=k%3!==1,crown=juniper?'#3d6246':'#727849';
    cylinder(x,-.14,Z,.18,tall*.59,'#624339',6,.104);
    for(let i=0;i<3;i++)cylinder(x,tall*(.266+i*.18),Z,tall*(.25-i*.044),tall*.39,i===2?'#789358':crown,7,.19);
    addSolid(x,Z,.38,.38,tall*.58,'scenery')
   }
  }
  store(center)
 }
 for(const north of [true,false])for(let i=0;i<4;i++){
  tr();for(let j=0;j<18;j++){
   const q=local553(16+i*98+j*5.44,(north?-44:572)+r(-4,4)),h=r(7,26);
   tapered(q.x,-.38,q.z,19,h,18,9,8,j%2?'#9d684a':'#855943')
  }store(local553(65+i*98,north?-42:570))
 }
 for(let j=0;j+1<spine553.length;j++){
  const a=spine553[j],b=spine553[j+1],v=(a.z+b.z)/2,d=(a.x+b.x)/2;
  tr();const corner=(q,n,y)=>{const t=off553(q,n);return [t.x,y,t.z]};
  const stripe=(u,n,y,c,light=0)=>quad(corner(a,u,y),corner(b,u,y),corner(b,n,y),corner(a,n,y),c,1,light);
  stripe(-6.09,6.09,-.081,'#af9878');stripe(-4.46,4.46,-.028,'#454553');
  for(const k of [-1,1]){
   const lot=k===1&&abs(v-COURT553.z)<9.3&&d<h1+60;
   if(!lot)stripe(k*4.01,k*4.136,.003,'#f9efe0',.17);
   if(d<h0-9)stripe(k*.066,k*.151,.006,'#e6b657',.12);
   if(j%4===2&&!lot&&d<h0-25){const q=off553(a,k*5.87);box(q.x,-.081,q.z,.127,.884,.119,'#705643');box(q.x,.788,q.z,.13,.15,.122,'#ffe3a1',.75)}
  }
  if(j%24===23||j===spine553.length-2)store(spine553[Math.max(0,j-11)])
 }
 for(const i of [6,spine553.length-7]){
  const a=spine553[i],dir=i===6?a.a:a.a+PI;sign553(off553(a,i===6?6.74:-6.74),dir,'JUNIPER CUT','MOTOR COURT   ↑')
 }
 for(const s of [-1,1]){
  const q=local553(382+6.82*s,264-s*32);sign553(q,s===1?PI:0,'MOTOR COURT',s===1?'NEXT RIGHT':'NEXT LEFT')
 }
 store(COURT553);court553();store(COURT553)
}
function court553(){
 const {x,z}=COURT553;tr();
 flat(x,-.062,z,73,79,'#a58c6a');flat(x,-.034,z,69,75,'#565461');flat(x+37,-.018,z,19,14,'#585762');
 for(const s of [-1,1]){
  // North and south parking rows are separate from the show lane.
  for(let i=-5;i<=5;i++)flat(x+i*4,.013,z+22*s,.089,6.37,'#e8d7b6');
  for(let i=-5;i<5;i++)box(x+(i+.5)*4,.01,z+24.84*s,2.14,.091,.29,'#bdafa4');
  for(let i=-3;i<=3;i++){
   const X=x+i*9.5,Z=z+36.71*s;
   box(X,.006,Z,9.5,.21,.42,'#b7ac92');addSolid(X,Z,9.46,.43,.34,'scenery');
   if(i%3===0){cylinder(X,0,Z,.118,7.5,'#242932',7);box(X,7.45,Z-s*.55,.19,.137,1.29,'#353541');box(X,7.37,Z-s*1.04,.67,.13,.66,'#fdf1c7',.79)}
  }
  for(const X of [-23,23]){
   tr(x+X,z+30*s,s===1?0:PI);streetBench(0,0,3.42,.75);tr()
  }
 }
 flat(x,.004,z,17,12,'#43414b');for(const k of [-1,1]){flat(x+8.5*k,.014,z,.11,12.2,'#e8b15b');flat(x,.014,z+6*k,17,.12,'#e8b15b')}
 tr(x-28,z,PI*1.5);box(0,-.13,0,28,5.86,9,'#b85d3d');box(0,5.67,0,29,.395,10,'#292b38');
 for(let i=-1;i<=1;i++){
  box(8.6*i,.002,4.51,7.81,3.84,.11,'#262936');for(let j=0;j<13;j++)box(8.6*i,.13+.261*j,4.58,7.36,.244,.065,'#42505b');
  box(8.6*i,3.89,4.6,6.98,.101,.165,'#ffedba',.76)
 }
 box(0,4.22,4.63,25,1.46,.23,'#24353d');facadeType(0,5.43,4.78,'JUNIPER    MOTOR    COURT',22,.94,'#ffda8b',.69);
 tr();addSolid(x-28,z,9.42,28.1,6.1,'scenery');
 for(let i=0;i<4;i++){
  const Z=z+(i<2?1:-1)*(12+4*(i%2));tr(x+29,Z);cylinder(0,.024,0,.072,8.52,'#434852',7);box(0,4.04,0,1.33,4.35,.066,i%2?'#1a6c71':'#ca6436');
  for(let j=0;j<3;j++)box(0,7.76+j*.25,0,1.39,.148,.08,'#fff2d7');tr();addSolid(x+29,Z,.22,.22,7.4,'scenery')
 }
}
function map553(g,s,big,x,z,span){
 if(x-span*.8>road(EDGE)||Math.abs(z-COURT553.z)>span*.8+326||!spine553.length)return;
 g.save();g.beginPath();g.moveTo(WORLD_MIN,NORTH553-32);
 for(let v=-32;v<=560;v+=8)g.lineTo(westLimit553(NORTH553+v),NORTH553+v);
 g.lineTo(WORLD_MIN,NORTH553+560);g.closePath();g.fillStyle=big?'#425947':'#344c40';g.fill();
 g.beginPath();for(const q of spine553)g.lineTo(q.x,q.z);
 g.moveTo(COURT553.x,COURT553.z);g.lineTo(COURT553.x+46,COURT553.z);
 g.strokeStyle='#283239';g.lineWidth=Math.max(11,4/s);g.stroke();g.strokeStyle=big?'#e6d4aa':'#c7b490';g.lineWidth=Math.max(7,1.8/s);g.stroke();
 const {x:X,z:Z}=COURT553;g.fillStyle='#706c66';g.fillRect(X-34,Z-37,68,74);g.fillStyle='#ea944b';g.beginPath();g.arc(X,Z,Math.max(4,4.5/s),0,TAU);g.fill();
 if(big&&mapGroup==='all'){
  g.font='bold '+Math.max(10,11.5/s)+'px City,system-ui';g.textAlign='left';g.fillStyle='#fff3dc';g.strokeStyle='#193727';g.lineWidth=3/s;g.lineJoin='round';
  for(const a of marks553){if(s<.53&&a!==marks553[0])continue;const name=a===marks553[0]?'Motor Court':a.n;g.strokeText(name,a.x+8/s,a.z+4/s);g.fillText(name,a.x+8/s,a.z+4/s)}
 }g.restore()
}
function pick553(m,q){
 if(mapGroup!=='all'||q.x>road(EDGE)+10)return false;
 const found=marks553.find(t=>dist(t,q)<Math.max(13,12/m.s)||q.x>t.x&&q.x<t.x+73/m.s&&abs(q.z-t.z)<10/m.s);if(!found)return false;
 mapPick=found;redraw(true);revealChoice();return true
}
function debug553(){
 return group371('Juniper Valley','Two road connections west of the old county boundary. Select a destination to set your GPS.',timeFact('Scenic road',usDistance44(spine553.at(-1)?.s||0))+timeFact('Motor court',usDistance44(dist(outside(),COURT553)))+marks553.map(t=>tile('pin',t.n,t.desc,()=>pinLocation(t))).join(''))
}

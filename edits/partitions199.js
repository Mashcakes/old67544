function lamp199(f){
 const outage=!!fault114('lamp');
 return `<div class="box light122"><strong>Reading light</strong>${outage?'<p>Power interrupted · setting saved.</p>':''}<div>${lamps122.map(([title,color],i)=>`<button aria-pressed="${(f.light122??1)===i}" ${action(()=>{f.light122=i;saveTimer=38;Sound.play('action');redraw(true)})}><i style="background:${color}"></i>${title}</button>`).join('')}</div></div>`
}
function lightHome199(){
 const sky=solar85(),day=cl(Math.min(G.h-sky.rise,sky.set-G.h)+.38,0,1),power=outage114()!==1;
 const warm=power?.76+.22*day:.46+.45*day;
 lit=[warm,warm*.944,Math.max(.63,warm*.926)];
 if(!power)return;
 for(const f of G.room.fs)if(f.k==='lamp'&&f.condition>0&&(f.light122??1)){
  const hue=rgb(light122(f)[1]),falloff=cl(1.1-dist(p,furnPos(f))*.127,.07,1);
  lit=lit.map((v,j)=>Math.min(1.16,v+falloff*hue[j]**2*(.27-.19*day)))
 }
}
function cabinet199(f,p0,k,w,d){
 const a=f.r*PI/2,back=Math.abs(p0.x*sin(a)-p0.z*cos(a)),onEdge=back>((f.r%2?COLS:ROWS)*TILE*.5-.84);
 if(!onEdge)return;
 const x=Math.round(-sin(a)),z=Math.round(cos(a));
 if((x&&camMode!==1&&CAM.eye[0]*x>1.6)||z&&!wall104(z))return;
 const top=k==='fridge'?2.16:1.62,wood=['#776052','#f0dabe','#8d735d','#506463','#ead8bd','#794f42','#4e595d','#884b41'][G.room.wall]||'#826555';
 if(k!=='fridge'){
  box(0,.96,-d*.49,TILE,.677,.041,'#b0aba1');
  for(let j=0;j<4;j++)for(let i=0;i<5;i++)box((i-2)*.256,.973+j*.156,-d*.465,.244,.144,.016,(i+2*j)%5?'#ece2ce':'#e0d7c3')
 }
 box(0,top,-.416,TILE,2.49-top,.403,wood);box(0,2.49,-.4,TILE,.057,.461,tint(wood,1.15));
 for(const s of [-1,1]){
  box(s*.321,top+.015,-.206,.625,2.45-top,.041,tint(wood,1.18));box(s*.32,top+.078,-.18,.497,2.32-top,.014,wood);
  box(s*.072,top+.091,-.14,.024,.16,.027,'#d5b78b')
 }
}
function partition199(f,pos){
 const v=f.r%2,hi=camMode===1||camMode===0&&((v?CAM.eye[0]-pos.x:CAM.eye[2]-pos.z)*(v?p.x-pos.x:p.z-pos.z)>=0),h=hi?3.035:camMode===3?.67:.36;
 const coat=f.col||walls[p.lot===homeId()?G.room.wall:L[p.lot].room199?.[0]||0],trim='#e9ded1',wood='#8b5d45';
 if(f.k==='wall'){
  box(0,.01,0,TILE,h,.156,coat);box(0,.017,0,TILE,.158,.201,trim);box(0,h-.055,0,TILE,.089,.207,trim);
  // The last stud at a corner reaches through to the return wall.
  for(const s of [-1,1]){
   const other=roomFurniture().find(t=>t.k==='wall'&&t.i===f.i+(v?0:s)&&t.j===f.j+(v?s:0)&&!!(t.r%2)!==!!v);
   if(other){box(s*.93,.014,0,.596,h,.156,coat);box(s*.93,.02,0,.596,.158,.201,trim);box(s*.93,h-.055,0,.596,.089,.207,trim)}
  }return
 }
 // Pocket doors never swing into the aisle. Use distance, not a real-time
 // animation, so a mirror, time skip and movement in either direction agree.
 let distance=dist(p,pos);
 for(const a of [...guests,...people()])if(!a.gone&&a.lot===p.lot&&!a.ride)distance=Math.min(distance,dist(a,pos));
 const shut=easeBody((distance-.86)/1.2),span=.566*shut;
 flat(0,.025,0,TILE,.26,'#c09670');
 for(const s of [-1,1]){
  box(s*.604,.022,0,.092,Math.min(h,2.338),.198,trim);
  if(span>.012){const a=s*(.561-span*.5),height=Math.min(2.242,h-.03);
   box(a,.032,0,span,height,.066,wood);
   for(const side of [-1,1]){
    if(span>.06){box(a,.117,side*.037,span-.051,height-.18,.025,tint(wood,1.21));box(s*(.579-span),Math.min(h*.61,1.048),side*.065,.035,.166,.038,'#eccd8b')}
   }
  }
 }
 if(hi){box(0,2.319,0,TILE,.717,.147,coat);box(0,2.265,0,TILE,.088,.205,trim);box(0,2.975,0,TILE,.088,.209,trim)}
}
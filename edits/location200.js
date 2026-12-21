// Coverage follows the actual speakers. Positive X is screen right; the
// conversational axis never flips between singles and reaction shots.
function cut200(m,c){
 const n=m.beats69||6,[a,b]=m.cut189||[m.lines?m.at69-2:2,m.lines?n-2:4],beat=beat192(m);
 const act=c.beat<a?0:c.beat<b?1:2,begin=act===0?0:act===1?a:b,end=act===0?a:act===1?b:n;
 return {act,first:c.beat===begin,final:c.beat===n-1,u:beat-c.beat,v:cl((beat-begin)/(end-begin),0,1),t:m.at*(m.seconds191||5.3*n)}
}
function coverage200(m,c,marks,s,place={}){
 const a=marks[0],b=marks[1],w=W/H,portrait=w<.8,slow=calm95.matches,idx=mod(m.seed+c.beat+3*s.act,7),sw=slow?0:sin(s.v*PI);
 const reverse=!s.first&&!s.final&&idx===4&&s.u>.735&&s.u<1&&!m.angle;
 const lead=reverse?1-c.i:c.i,d=marks[lead],other=marks[1-lead],side=lead?1:-1;
 const x=(a.x+b.x)/2,z=(a.z+b.z)/2,h=Math.max(a.height,b.height),base=place.y||0;
 const spin=place.yaw||0;
 const lens=(X,Y,Z,yaw,pitch,len,focal)=>{
  const aim=rotate200(place,X,Z);camera({...aim,y:Y+base},spin+yaw,pitch,len,focal);
  m.zoom=len<2.74?1:0;m.lastFrame=realTime
 };
 // Opening masters lead into a tighter two shot, then shots over each
 // listener's shoulder. In portrait keep the conversation within the frame.
 const both=!m.angle&&(s.first||s.final&&idx!==2||idx===1&&!portrait);
 if(both){
  const sign=(s.act===1?-1:1)*(m.seed%2?-1:1),turn=sign*(portrait?.32:s.first?.235:.405)+.086*sw;
  const depth=place.inner?Math.max(1.85,4.74-(place.z||0)-z):7.55;
  const len=Math.min(depth,Math.max(place.booth?2.98:s.first?3.78:3.03,(abs(b.x-a.x)+.92)/w*.92))-.18*sw;
  const f=cl(len*w*1.87/(abs(b.x-a.x)+.85),.91,s.first?1.88:2.13);
  return lens(x,cl(h*.55-(H<480?.121:.035),.78,1.13),z,turn,s.first?.162-.104*sw:.064,len,f)
 }
 const over=!m.angle&&!reverse&&!portrait&&(idx===2||idx===3||idx===6)&&!place.mic;
 if(over){
  const space=abs(other.x-d.x),dx=space+.58,dz=.97+other.z-d.z+.049*sw;
  const len=Math.hypot(dx,dz);
  // The near person's shoulder occupies one side of frame, not the speaker.
  return lens(d.x-side*.124,d.height*.698,d.z,side*(Math.atan2(dx,dz)-.058),.105,len,2.39)
 }
 const tight=reverse||m.angle||idx===5||c.beat===m.at69;
 const len=Math.max(tight?1.27:1.7,.88/w)-.094*sw,fac=tight?2.16:2.04;
 const yaw=side*(place.mic?.327:m.angle?.59:tight?.752:.895)+.041*sw;
 const head=d.height-.058;
 lens(d.x-side*cl(w*.14,.05,.19),head-len*(H<481?.261:tight?.322:.317),d.z,yaw,tight?.058:.071,len,fac)
}
function rotate200(place,x,z){
 const yaw=place.yaw||0,ca=cos(yaw),sa=sin(yaw);
 return {x:(place.x||0)+ca*x-sa*z,z:(place.z||0)+sa*x+ca*z}
}
function filmSite200(m,s){
 const k=s.act,live=m.vault189==null&&!m.lines,city=(id,x=0,z=0,yaw=0,y=0)=>({x:L[id].x+x,z:L[id].z+z,yaw,y,id});
 const inside=(id,z=0,x=0,yaw=0)=>({inner:true,x,z,id,yaw}),front=(id,delta=0)=>{
  const l=L[id],q=l.entry,s=Math.sign(q.z-l.bounds.z);return {x:q.x+delta,z:q.z+s*1.59,yaw:s>0?0:PI,id}
 };
 const shore=()=>city('beach',4.17,-2.73,-1.877),pier=()=>city('pier',k===2?17.9:9.53,.04,k===2?1.46:-1.656,.163);
 if(live){
  if(m.id===0)return k===1?inside('depot',-.27,.71):city('bus1',k?1.64:-.86,1.67,.038);
  if(m.id===1)return k===1?(m.ep===1?inside('freight',-.27):inside('library',.17)):pier();
  if(m.id===2)return k===1?{...inside('diner',.25,-.54),booth:true}:inside('diner',k?-.88:.53,k?.54:-1.23);
  if(m.id===3)return k===1?inside('walt',.09):front('gasPort',k?-3.6:.98);
  if(m.id===4)return k===1?inside('airwave',-.118):null;
  if(m.id===5)return k===1?inside('fieldhouse',-.17):city('stadium',3.28,2.5,-1.67,.024)
 }
 if(m.vault189===0){if(k===1)return inside('airwave',.01,-.53);return null}
 if(m.vault189===1)return k===1?inside('boathouse',.34,-1.44):k?pier():shore();
 if(m.vault189===2)return k===1?inside('motel',.153):front('motel',k?-2.84:1.93);
 if(m.vault189!=null)return null;
 if(m.id===1)return k===1?inside('theater',-.48,-2.71):null;
 if(m.id===2)return k===1?{...inside('diner',-.38),booth:true}:inside('cafe',.492,.335);
 if(m.id===3)return k===1?inside('crest',.25):front('crest',k?-3.21:2.45);
 if(m.id===4)return k===1?inside('freight',.03):null;
 if(m.id===5)return k===1?inside('boathouse',.15,-1.35):shore();
 return null
}
// Each establishing view is anchored to an actual address. It is a shot,
// not a map transition: no guest creation, registration, or movement of p.
function outside200(m,q,s,opening){
 const l=L[q.id],t=s.t,dusk=['pier','airwave','bus1','crest'].includes(q.id);
 if(opening){
  const e=l.entry,b=l.bounds,side=Math.sign(e.z-b.z),swing=calm95.matches?0:.094*s.u;
  camera({x:e.x,y:2.676,z:e.z-side*1.84},(side>0?0:PI)-.29+swing,.093,Math.max(12,Math.min(17,12*H/W)),1.82)
 }
 filmLight56({id:q.id==='pier'?1:q.id==='gasPort'?3:dusk?0:2},!dusk);
 farPlane=glReady?183:89;
 if(dusk){lit=[.88,.927,1.12];night=.43;fog=[.19,.19,.32]}
 else{lit=[1.14,.994,.895];night=.04;fog=[.94,.754,.613]}
 const assets=[];markers=[];tr();
 for(const chunk of chunks)if(chunk.always||inFrame58(chunk))assets.push(chunk.m);
 neighborhood185();tr();
 if(q.id==='pier'||q.id==='beach'){
  flat(526,-.021,q.z,148,217,dusk?'#163256':'#317f8c');
  for(let i=0;i<64;i++){
   const x=455+mod(i*8.46-t*.9,52),z=q.z+sin(i*127)*41;
   flat(x,.028+.014*sin(i+t),z,.072+.043*sin(i+t),1.23+.66*sin(29*i+t),dusk?'#5d789a':'#c1e7df',.33)
  }
 }
 if(opening){
  const e=l.entry,side=Math.sign(e.z-l.bounds.z);
  for(let i=0;i<3;i++){
   const x=e.x+(i-1)*5.72+t*(i===2?-1:1);
   if(!solid(x,e.z+side*1.97,.32))humanoid(extra136(5+i),x,e.z+side*1.97,i===2?-PI/2:PI/2,t*7+i,.54,.018,1,'',true)
  }
 }else if(q.id==='stadium'){
  for(let i=0;i<6;i++)humanoid(extra136(17+i),q.x-6-i*.77,q.z+mod(t*(1.19+i*.119)+i*8.91,26)-13,PI,t*8+i,.9,.031,1,'',true)
 }else if(q.id==='bus1'){
  const x=q.x-7.5+mod(t*1.07,13),z=q.z-2.2;
  if(abs(x-q.x)>3&&!solid(x,z,.36))humanoid(extra136(16),x,z,PI/2,t*6,.51,.011,1,'',true)
 }
 tr();return assets
}
function room200(q,m,s){
 const l=L[q.id],nightRoom=['airwave','theater','depot','freight','crest','library'].includes(q.id),cafe=q.id==='diner'||q.id==='cafe';
 const accent=l.col||'#c0a680',wood=cafe?'#8d5035':'#54474d',trim=nightRoom?'#30344b':'#9b715a';
 const wall=({motel:'#527f79',crest:'#625171',diner:'#7b9691',cafe:'#b7865f',theater:'#723947',airwave:'#4f5268',freight:'#57697c',boathouse:'#57938e'})[q.id]||(nightRoom?'#535069':'#ac876a');
 const glow=nightRoom?'#e3a4a1':'#ffe8b5',w=COLS*TILE,d=ROWS*TILE,t=s.t;
 filmLight56({id:2},!nightRoom);markers=[];lit=nightRoom?[.978,.917,1.19]:[1.125,1.018,.942];night=nightRoom?.24:.01;farPlane=47;tr();
 flat(0,-.018,0,w,d,wood);box(0,3.27,0,w,.19,d,nightRoom?'#36374a':'#ede0cb');
 for(let j=0;j<16;j++)for(let i=0;i<22;i++)flat((i-10.5)*.65,.001,(j-7.5)*.65,.646,.646,cafe?((i+j)%2?'#ad9985':'#eee2ce'):tint(wood,.93+.03*mod(j*11+i*2,7)));
 for(let b=0;b<4;b++){
  const len=b%2?d:w,z=-(b%2?w:d)/2;
  tr(0,0,b*PI/2);box(0,0,z,len,3.35,.19,wall);
  box(0,.01,z+.126,len,.995,.086,trim);box(0,1,z+.137,len,.073,.141,wood);box(0,3.02,z+.124,len,.155,.147,trim);
  if(b===2){box(0,0,z+.172,1.61,2.57,.077,trim);box(0,.02,z+.225,1.435,2.44,.076,wood);box(.51,1,z+.277,.157,.057,.075,'#e0c899')}
  if(b===1||b===3){
   for(const x of [-2.9,0,2.9]){
    box(x,1.083,z+.162,2.62,1.724,.064,wood);box(x,1.156,z+.2,2.504,1.573,.022,nightRoom?'#1c3052':'#e9b78b',.45);
    for(let i=-4;i<=4;i++){
     const h=.192+.48*abs(sin(i*1.86+x));box(x+i*.276,1.157,z+.219,.275,h,.017,nightRoom?'#152039':'#876e75');
     if(nightRoom)box(x+i*.276,1.24,z+.23,.07,.047,.009,glow,1)
    }
    for(const u of [-1,1])box(x+u*.475,1.145,z+.242,.051,1.63,.06,wood);
    box(x,2.432,z+.24,2.54,.053,.06,wood);box(x,1.079,z+.196,2.69,.087,.29,trim)
   }
  }
 }
 tr();const fs=roomFurniture(q.id);
 for(const f of fs)furniture3({...f},l);
 tr();
 if(q.id!=='theater'){
  const fascia=cafe?'#983d3d':nightRoom?'#19263a':'#27554d';
  box(0,2.199,-4.971,5.34,.798,.142,fascia);box(0,2.162,-4.889,5.31,.037,.054,accent,.65);
  facadeType(0,2.586,-4.863,l.n.toUpperCase(),4.913,.361,glow,.939)
 }
 for(const x of [-4,0,4])for(const z of [-2.47,2.456]){
  if(cafe){cylinder(x,2.67,z,.024,.629,wood,6);cylinder(x,2.489,z,.321,.26,'#bb6d39',12,.111);cylinder(x,2.47,z,.248,.044,'#ffe7bd',12,.21,.96)}
  else{box(x,3.166,z,.546,.112,1.32,trim);box(x,3.138,z,.419,.03,1.24,glow,.84)}
 }
 if(cafe){
  const spots=fs.filter(f=>f.prop==='booth'||f.prop==='seat');
  for(let i=0;i<spots.length;i++){
   const pos=furnPos(spots[i]);if(abs(pos.x)<2)continue;
   humanoid(extra136(4+i),pos.x,pos.z-.475,PI+.21*sin(t+i),t*3+i,0,0,1,'seat',true);
   tr();cylinder(pos.x+.21,.821,pos.z+.14,.093,.184,i%2?'#be5548':'#fcf5e4',9);disc(pos.x-.253,.825,pos.z,.161,.161,'#f4d9b1')
  }
  humanoid(extra136(2),-1.12+.863*sin(.78*t),-3.98,PI+.26*cos(t),t*4,.253,0,1,'talk',true)
  if(q.booth){
   tr(q.x,q.z,0);
   box(0,.03,0,.123,.683,.163,'#473839');box(0,.702,0,.94,.085,1.05,'#f0d8ba');
   for(const d of [-1,1]){
    box(d*.838,.085,0,.604,.317,1.08,'#832e27');box(d*.838,.401,0,.613,.109,1.08,'#da6150');box(d*1.113,.072,0,.143,.955,1.08,'#a13527');
    disc(d*.252,.795,.052,.149,.149,'#fff0cb');cylinder(d*.35,.793,-.261,.076,.147,'#80b3ae',9);
   }
   box(0,.788,-.305,.092,.19,.106,'#df5943');cylinder(0,.97,-.305,.038,.051,'#ece0cf',7)
  }
 }
 if(q.id==='airwave'){
  tr();box(-.48,1.65,-3.206,1.52,.439,.098,'#961e32',.46);facadeType(-.48,1.857,-3.132,'ON AIR',1.19,.216,'#fff0d2',1);
  for(let i=0;i<11;i++)box(2+i*.073,1.164,-4.92,.051,.06+.324*abs(sin(i+t*4)),.06,accent,.93)
 }
 tr()
}
function booth200(m,t){
 tr();const metal='#272234',rust='#704045';
 box(0,3.658,.6,10,.146,8.95,metal);box(0,.01,4.934,10,3.65,.218,rust);
 for(const side of [-1,1]){
  box(4.7*side,.01,.61,.2,3.689,8.89,rust);
  for(let i=-5;i<8;i++)box(4.55*side,.018,i*.424,.084,3.56,.383,i%2?'#463347':'#38293b');
  for(const z of [-1.75,1.75]){box(4.47*side,2.02,z,.096,.036,2.34,'#ed6753',.86);box(3.57*side,3.518,z,.365,.105,1.23,'#e3968f',.53)}
 }
}
function location200(m){
 const c=cue43(m),s=cut200(m,c),q=filmSite200(m,s);
 const exterior=s.act===0&&s.first&&s.u<.327&&!m.angle&&(q?.inner||m.vault189===0);
 if(exterior){
  const site=q||{id:'airwave'},loc=L[site.id];
  if(loc?.bounds&&loc.entry){const meshes=outside200(m,site,s,true);renderMeshes([...meshes,finishMesh(true)]);ink2.clearRect(0,0,W,H);return true}
 }
 if(!q)return false;
 const marks=filmMarks56(m,c);block111(m,c,marks);
 for(const [i,a] of marks.entries()){
  const sign=i?1:-1,walk=s.act===0&&i?1-easeBody(s.v*3.15):s.act===1&&!i?1-easeBody(s.v*3):0;
  a.x=sign*(.807+.323*walk-.151*Number(s.act===2)*s.v)+.026*sin(s.t*1.4+i);
  a.z=(i?-.128:.102)-walk*.34+.05*sin(s.t*.572+i);
  a.turn=-sign*(2.019+.134*walk+.07*sin(s.t*.571+i)+(c.i===i?.073:0));a.moving=Math.sin(PI*walk)*.474;a.phase193=s.t*6.6+i;
  a.reaction=c.emotion==='happy'?'happy':c.emotion==='sad'?'worried':'listen';
  if(q.booth){a.x=.84*sign;a.z=.016;a.turn=-sign*(1.63+.11*sin(s.t+i));a.height-=.354;a.sit200=true;a.moving=0;delete a.prop111}
  if(m.vault189!=null){delete a.prop111;
   const prop=m.vault189===0?'paper':m.vault189===1?s.act===1?'jar193':'key':m.ep===1?'linen193':m.ep===2?'cake':'key';
   if(!i)a.prop111={prop,hold:.47+.163*sin(s.u*PI),u:s.u}
  }
 }
 coverage200(m,c,marks,s,q);
 let assets=[];if(q.inner)room200(q,m,s);else assets=outside200(m,q,s,false);
 for(const a of marks){Object.assign(a,rotate200(q,a.x,a.z));a.turn+=q.yaw;a.y200=q.y||0}
 tr();performCast56(m,c,marks);tr();assets.push(finishMesh(true));renderMeshes(assets);ink2.clearRect(0,0,W,H);return true
}
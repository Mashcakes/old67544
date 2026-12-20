// A submerged camera uses the player's actual X/Z, tide and depth. The
// terrain, schools and observations always share world coordinates.
function reefActors86(){
 const rows=[],e=eastSide(p),t=worldTime,v=bay86(),level=alongCoast(p);
 for(let i=Math.floor((level-27)/14);i<=Math.ceil((level+27)/14);i++)for(let j=0;j<4;j++){
  const seed=i*4+j,n=hash86(seed,37),a=n*TAU+t*(.18+n*.1),site=mod(i,3);
  const kind=j===0?0:j===1&&v.grass>.51&&n<.25?4:j===1?1+site%2:j===2?n>.48?3:5:mod(i,4);
  if(j===3&&n>v.fish||j===2&&v.fish<.25&&n>.57)continue;
  const q=toSea(e,14*i+(j%2)*5.4+cos(a)*3.7,shoreAt(14*i)+[10,19,28,38][j]+sin(a)*2.56+2*hash86(i,36));
  const depth=kind===3?8.14:kind===5?7.6:kind===4?4.21:2.35+1.96*n;
  if(dist(q,p)<26)rows.push({...q,kind,depth:depth+.73*cos(a*2),a:e?a+PI/2:-a,r:n})
 }
 return rows
}
function fish86(v,t){
 const k=v.kind,color=species86[k][2],n=k<3?Math.ceil(1+bay86().fish*4):1;
 for(let i=0;i<n;i++){
  const a=v.a+.1*sin(t+i),r=Math.sqrt(i)*.73;
  tr(v.x+r*cos(2.4*i),v.z+r*sin(i*2.4),a,-v.depth+sin(t+i)*.13,.84+v.r*.55);
  if(k===3){
   oval(0,0,0,.39,.082,.71,color,7);for(const s of [-1,1])polygon([pt(0,0,-.66),pt(1.05*s,sin(t*2.41)*.28,0),pt(0,0,.61)],color,1,.26);link([0,0,.3],[0,.19,1.65],.026,'#495466',.011,4)
  }else if(k===4){
   oval(0,0,0,.48,.21,.69,'#537355',9);oval(0,.09,-.69,.165,.15,.21,color,8);
   for(const s of [-1,1]){link([s*.23,0,-.32],[s*.86,sin(t*2.28)*.26,-.09],.079,color,.151,6);oval(.26*s,0,.59,.15,.042,.21,color,6)}
   for(const x of [-.18,.18])for(const z of [-.21,.21])disc(x,.198,z,.126,.143,'#a3ae65',6)
  }else{
   const z=.29,x=sin(t*7.1+i)*.086;
   oval(0,0,0,.098,k?.18:.096,z,color,6);for(const s of [-1,1])box(.072*s,.055,-.162,.022,.031,.039,'#0c363f');
   polygon([pt(0,0,.174),pt(x,.14,.457),pt(x,-.14,.457)],k===1?'#ffc633':color,1,.33);
   polygon([pt(0,.11,-.09),pt(x,.211,.095),pt(0,.1,.21)],color,.86,.19);
   if(k===5)for(const z of [-.09,.043])oval(0,0,z,.101,.17,.035,'#27384d',6)
  }
 }
}
function diveRender86(){
 const t=worldTime,d=surf.depth,f=cl(d/8,0,1),dark=1-lightState().day,clarity=cl(1-bay86().waste*.59-airMix72()[2]*.31,.25,1);
 camera({x:p.x,y:-d+.02,z:p.z},camYaw,cl(camPitch-.099,-.2,.66),camMode===1?.08:3.42*camZoom,1.59);
 const g=sky.getContext('2d');g.setTransform(sky.width/W,0,0,sky.height/H,0,0);
 fog=blend(blend('#138d9a','#125274',f),'#071d3d',dark*.76);lit=blend('#98e7eb','#416787',f*.69+dark*.29);night=.12+dark*.25;farPlane=18+clarity*18;
 const skyFill=g.createLinearGradient(0,0,0,H);skyFill.addColorStop(0,cssRGB(blend(fog,'#85efdf',.51*(1-dark))));skyFill.addColorStop(.52,cssRGB(fog));skyFill.addColorStop(1,cssRGB(blend(fog,'#0a2644',.71)));
 g.fillStyle=skyFill;g.fillRect(0,0,W,H);tr();
 const centerX=Math.floor(p.x/3.4),centerZ=Math.floor(p.z/3.4);
 for(let i=centerX-8;i<=centerX+8;i++)for(let j=centerZ-8;j<=centerZ+8;j++){
  const x=i*3.4,z=j*3.4,seed=i*371+j,r=hash86(seed,13),n=hash86(seed,21);
  if(!visible({x,z},5))continue;
  tr(x,z);flat(0,-10.14,0,3.403,3.403,tint('#7fa882',.98+.045*sin(z*.343+x*.21)));
  tr(x+(n-.5)*3,z+3*(hash86(seed,15)-.5),n*TAU);
  if(r<.35){const w=1.18+2.36*n;
   tapered(0,-10.18,0,w,.34+r*3.39,1+w*.68,w*.59,.81,blend('#527976','#457b68',r*2),0,r*2,-.29);
   if(n>.42)tapered(w*.48,-10.18,.21,1.37,.23+n*.62,2.4,.98,1.05,'#5a8874')
  }
  if(n>1-bay86().grass*.86){for(let k=0;k<5;k++){
   const off=k*.184-.925,base=n-.5;
   polygon([pt(off,-10.14,base),pt(off+.17,-10.14,base+.12),pt(off+.24+.39*sin(t*1.41+r*6),-9.66+1.24*n+.37*cos(k*2+r),base+.29)],k%2?'#58b882':'#42876a',1,.16)
  }}
  if(r<.148){for(let k=0;k<3;k++){
   const x=-.78+.35*k,z=-.73+.29*sin(seed+k),y=-9.09+.51*sin(k+seed),c=r<.073?'#ff9071':'#ae71b6';
   link([x,-10.16,z],[x+.11,y,z],.083,c,.062,5);
   for(const side of [-1,1])link([x+.084,y-.56,z],[x+.13+side*.243,y+.115,z+.165],.054,c,.042,5)
  }}
  if(d<5){const w=sin((x+z)*2.1+t*1.69);flat(.71,.013+.063*w,0,1.7+.94*w,.071,'#c4f9ea',.54)}
 }
 for(const v of reefActors86())if(visible(v,2.8))fish86(v,t);
 if(camMode!==1){
  const tank=surf.kit==='tank';humanoid(tank?{...p.f,look:32}:p.f,p.x,p.z,p.a,t*1.27,.66,-d-1.06*p.f.height,1,'dive86');
  tr(p.x,p.z,p.a,-d);
  for(let i=0;i<6;i++){const a=mod(t*.61+i*.18,1);oval(.18*sin(i+t),a*1.92+.23,-.68+.14*sin(t+i),.034,.041,.032,'#99deda',5,.51)}
 }
 tr();markers=[];renderMeshes([finishMesh(true)]);
 const h=ink2;h.setTransform(ink.width/W,0,0,ink.height/H,0,0);h.clearRect(0,0,W,H);h.save();
 for(let i=0;i<9;i++){const x=mod(i*277+sin(t*.34+i)*92-camYaw*158,W+390)-260;
  const glow=h.createLinearGradient(x,0,x+226,H*.85);glow.addColorStop(0,'#c0fff318');glow.addColorStop(1,'#94ffe000');h.fillStyle=glow;h.beginPath();h.moveTo(x,0);h.lineTo(x+9+i*2,0);h.lineTo(x+371,H);h.lineTo(x+249,H);h.fill()}
 h.fillStyle='#c6fff55f';for(let i=0;i<73;i++)h.fillRect(mod(22.64*i*i+t*8+cos(t+i)*7-camYaw*80,W),mod(i*57-t*(8+i%17),H),i%3+1,1.32);
 const k=speciesHere86();if(k){const x=project(k.x,-k.depth+.71,k.z);if(x&&x.x>50&&x.x<W-50&&x.y>90&&x.y<H-80){h.font='bold 12px Inter, sans-serif';h.textAlign='center';h.fillStyle='#062435af';h.beginPath();h.roundRect(x.x-48,x.y-15,96,23,9);h.fill();h.fillStyle='#eefef5';h.fillText(species86[k.kind][0],x.x,x.y)}}
 h.restore();bayGauge86(h)
}
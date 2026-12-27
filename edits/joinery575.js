// From the house the stair has a transom looking out over the district.
// From the cutaway side it has a framed landscape on the inside wall.
function transom575(f,level,outside,wood,brass){
 const glass=outside,evening=glass?cl(night,0,1):0,wet=glass&&G.weather==='Rain';
 const bay=f.type===3||f.type===1,seed=f.v+level*13;
 const ivory=blend('#fff1d3',f.sash,.19),mount=tint(wood,.64);
 const sky=glass?blend(wet?'#8da8ba':'#87cdda','#233558',evening):['#8bb4b4','#e9a477','#9ea4bc','#81bfc5','#e29c68','#8db1af'][f.type];
 const near=blend(bay?'#356278':'#46685f','#1b2536',evening);
 const land=blend(bay?'#6997a3':'#92a673','#293b52',evening),glow=glass?.27:.04;
 box(0,-.066,.006,1.51,1.206,.052,mount);box(0,-.033,.035,1.45,1.146,.027,glass?f.sash:brass);
 box(0,0,.054,1.392,1.08,.02,ivory);
 const sheet=(x,y,z,w,h,c,light=glow)=>panel185(x,y,z,w,h,c,light);
 sheet(0,.076,.068,1.25,.928,sky);
 if(!wet){
  const x=seed%2?.31:-.31,y=.787;
  for(let j=0;j<12;j++){
   const edge=i=>[x+cos(i*PI/6)*.121,y+sin(i*PI/6)*.121];
   const a=edge(j),b=edge(j+1);
   quad(pt(x,y,.074),pt(a[0],a[1],.074),pt(b[0],b[1],.074),pt(x,y,.074),evening>.54?'#fff4d8':'#ffda8b',1,.37)
  }
 }
 const ridge=(i,k)=>.348+.075*k+(.105+.046*k)*(.55+.45*sin(i*2.1+.11*seed-3*k));
 for(let k=1;k>=0;k--)for(let i=0;i<6;i++){
  const x=-.625+i*1.25/6,z=.092-.009*k,X=x+1.25/6;
  quad(pt(x,.261,z),pt(X,.261,z),pt(X,ridge(i+1,k),z),pt(x,ridge(i,k),z),k?blend(land,sky,.34):land,1,glow)
 }
 sheet(0,.076,.105,1.25,.232,near);
 if(bay){
  for(let i=0;i<4;i++)sheet(.33*sin(i*5+seed),.12+i*.046,.11,.104+.046*i,.01,ivory);
  const a=seed%2?-.267:.267;
  quad(pt(a-.133,.222,.115),pt(a,.397,.115),pt(a,.222,.115),pt(a-.133,.222,.115),ivory,1,glow);
  sheet(a-.019,.195,.116,.275,.019,wood)
 }else{
  for(let i=-3;i<=3;i++){
   const x=i*.17,height=.131+.235*abs(sin(i*16+seed)),roof=.224+height;
   sheet(x,.224,.108,.152,height,near);
   if(glass&&evening>.34)for(const j of [1,-1])sheet(x+j*.034,roof-.079,.116,.03,.045,'#ffd594',.63)
  }
 }
 if(glass){
  for(const x of [-.246,.246])box(x,.014,.115,.048,1.046,.052,f.sash);
  box(0,.707,.116,1.396,.042,.057,f.sash);box(0,-.087,.088,1.614,.074,.218,wood)
 }
}
function flight527(s,up,z,oak,trim,rail,near){
 const l=L[p.lot],f=l.front185,v=p?.q[0]?.live;
 const seg=up?'up':'down',hall=v?.manual484&&v.seg==='in';
 const active=v?.manual484&&(v.seg===seg||hall&&(v.arc574===s||!l.parent67||!l.up67||Math.sign((L[v.auto?.id]?.level246??l.level246)-l.level246)===(up?1:-1)));
 const inner=camMode===1,full=near||active,dir=up?1:-1,panel=near?-1:1,base=up?0:-2*rise484;
 const origin=up?0:2*s*run484,sign=s*dir,top=2*rise484,far=2*run484;
 const x=d=>origin+sign*d,outer=z-panel*.515,h=full?2.65:.856;
 const cream=blend(f.wall,'#fff1dc',.62),board=blend(trim,cream,.095),rim=tint(oak,.673),brass='#c79757';
 const high=up?full?18:9:18,low=up?1:full?1:10;
 const at=i=>.525+i*.31,step=i=>base+level527(i);
 // Boxes at local ground height omit their underside. Use one carpentry
 // datum below the lowest riser, even on a downward-facing flight.
 tr(0,0,0,base-.25);
 for(let j=low;j<=high;j++){
  const u=x(at(j)),y=level527(j)+.25;
  box(u,y-.191,z,.312,.187,1.09,tint(board,j%2?.92:1));
  box(u,y-.035,z,.316,.047,1.11,j%2?oak:tint(oak,1.054));
  box(u-.138*sign,y-.045,z,.053,.049,1.125,rim);
  if(j===low||j===high||j%2===0){
   const post=j===1||j===18,thick=post?.083:.032;
   box(u,y,z+.48,thick,post?.912:.851,thick,post?rim:rail);
   if(post){box(u,y+.907,z+.48,.115,.04,.115,oak);box(u,y+.947,z+.48,.08,.024,.08,brass)}
  }
 }
 // Continuous tilted skirt, chair rail and plaster. No seven-metre slab
 // hanging over the room. The high side is opposite the viewing eye.
 tr();
 const edge=(j,t,k)=>[x(at(j)),step(j)+t,outer+panel*k];
 const breaks=full?[.5,1,8,9,10,11,18,18.5]:up?[.5,1,8,9,9.5]:[9.5,10,11,18,18.5];
 for(let k=1;k<breaks.length;k++){
  const u=breaks[k-1],w=breaks[k];
  const band=(a,b,k,c)=>quad(edge(u,a,k),edge(w,a,k),edge(w,b,k),edge(u,b,k),c);
  band(-.174,.891,.006,board);band(.085,.176,.016,rim);band(.836,.913,.015,oak);
  if(full){band(.901,h,0,cream);band(h-.094,h+.032,.023,board);band(h-.097,h-.067,.034,oak)}
  if(inner){
   quad(edge(u,h,0),edge(w,h,0),edge(w,h,1.08),edge(u,h,1.08),tint(cream,.8));
   band(-.18,h,1.089,tint(cream,.9));band(.01,.165,1.054,rim);band(.816,.878,1.055,trim)
  }
  const post=i=>[x(at(i)),step(i)+.851,z+.48];
  link(post(u),post(w),.046,oak,.046,6);
  if(panel===1)link(edge(u,.951,.129),edge(w,.951,.129),.036,oak,.036,6)
 }
 tr(0,0,0,base-.25);
 for(let j=low;j<=high;j++){
  const u=x(at(j)),y=level527(j)+.25;
  if(j%2)box(u,y+.194,outer+panel*.016,.036,.661,.018,trim);
  if(panel===1&&j%4===1){
   box(u,y+.858,outer+.071,.04,.033,.132,brass);box(u,y+.86,outer+.129,.04,.101,.04,brass)
  }
 }
 tr();if(!full)return;
 const floor=l.level246-Number(!up),lit=outage114()!==1,light=lit?.68:0;
 tr(x(run484),outer,near?PI:0,base+rise484+1.187);
 transom575(f,floor,near,oak,brass);tr();
 for(const i of [3.18,15.82]){
  const X=x(at(i)),Y=step(i)+1.699;
  tr(X,outer,near?PI:0,Y);
  box(0,0,.044,.187,.351,.08,rail);box(0,.003,.123,.224,.041,.151,brass);
  box(0,.043,.124,.16,.232,.129,lit?'#ffe6ae':'#d1bca1',light);
  box(0,.277,.121,.221,.053,.178,brass);box(0,.062,.197,.014,.212,.012,rim);
  tr()
 }
 // At eye level the far landing needs a return, not a view off the end
 // of the model. Leave the side where the character turns entirely open.
 if(inner||active&&camMode===0&&s*(CAM.eye[0]-x(up?far:0))<0){
  const u=x(up?far:0),y=up?top:base;
  box(u,y-.171,z,1.443,.182,1.108,oak);box(u,y,z+.534,1.487,2.65,.104,cream);
  box(u+s*.711,y,z,.135,2.65,1.138,board);
  if(inner)box(u,y+2.62,z,1.474,.1,1.145,cream);
  tr(u+s*.636,z,s*PI/2,y);box(0,1.231,0,.448,.485,.042,oak);
  box(0,1.248,.033,.403,.446,.037,trim);facadeType(0,1.479,.065,String(floor+(up?2:1))+'F',.28,.192,'#ffe6ae',light);tr()
 }
}

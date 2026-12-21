// Use the same position test in the cutaway, the main camera and glass.
// Only approach perpendicular to the opening, or in the threshold itself,
// opens the leaves. A seated person in an adjacent room is not a trigger.
function clearance303(f,pos){
 const along=f.r%2?'x':'z',across=f.r%2?'z':'x';let opening=0;
 function meet(a){
  if(a.gone||a.dead||a.ride||a.lot!==p.lot||a.ward)return;
  const x=abs(a[across]-pos[across]),d=abs(a[along]-pos[along]);
  if(x>1.05||d>1.88)return;
  const busy=a===p?p.q[0]?.elapsed:residentSteps.get(a)?.elapsed;
  const reach=(busy||a.seated) ? .96 : 1.88;
  opening=Math.max(opening,easeBody((reach-d)/(reach-.72))*easeBody((1.05-x)/.63))
 }
 meet(p);for(const a of guests)meet(a);for(const a of people())if(a!==p)meet(a);
 return opening
}
function pocket303(f,pos,hi,h,coat,spec){
 const {wood,trim,metal}=spec,slide=.566*clearance303(f,pos),height=Math.min(2.252,h-.024);
 flat(0,.027,0,TILE,.245,tint(wood,.86));
 for(const s of [-1,1]){
  box(s*.606,.024,0,.094,Math.min(h,2.34),.206,trim);
  for(const face of [-1,1])box(s*.604,.044,face*.106,.047,Math.min(h-.06,2.247),.028,tint(trim,.91));
  if(slide>.555)continue;
  // Hide each rail and panel inside the return rather than scaling it down.
  const band=(left,right,y,dy,z,d,c)=>{
   const span=Math.min(.566-slide,right)-left,end=Math.min(height+.024,y+dy);
   if(span>.004&&end>y)box(s*(slide+left+span/2),y,z,span,end-y,d,c)
  };
  band(0,.566,.028,height,0,.067,wood);
  for(const face of [-1,1]){
   const panel=(y,dy)=>{
    band(.065,.505,y,dy,face*.039,.017,tint(wood,.76));
    band(.082,.489,y+.017,dy-.034,face*.049,.011,tint(wood,1.06))
   };
   if(spec===lines303[2]&&hi)for(let j=0;j<8;j++)band(.068+j*.059,.109+j*.059,.11,2.08,face*.041,.02,tint(wood,1.11));
   else if(spec===lines303[3]){panel(.151,1.04);panel(1.26,.377);panel(1.709,.44)}
   else if(spec===lines303[1]){panel(.161,.78);panel(1.026,1.14)}
   else panel(.14,2.03);
   if(hi){band(.02,.055,.927,.182,.064*face,.024,metal);band(.027,.048,.948,.141,.077*face,.01,tint(metal,.58))}
  }
 }
 if(!hi)return;
 box(0,2.31,0,TILE,.733,.157,coat);box(0,2.264,0,TILE,.091,.222,trim);
 box(0,2.351,0,TILE,.031,.249,tint(trim,1.09));box(0,2.973,0,TILE,.088,.218,trim)
}
function panels303(f,coat,spec){
 const fs=roomFurniture(),n=tile262(f),axis=f.r%2,run=axis?11:1;
 const nextToDoor=[-1,1].some(s=>(axis||f.i+s>=0&&f.i+s<11)&&ref262(fs,n+s*run)?.k==='door');
 const mid=blend(coat,spec.trim,.33);
 for(const side of [-1,1]){
  if(!axis&&!(f.j+side>=0&&f.j+side<8)||axis&&!(f.i+side>=0&&f.i+side<11))continue;
  if(ref262(fs,n+side*(axis?1:11)))continue;
  const face=f.r===0||f.r===3?side:-side;
  if(spec===lines303[3]||spec===lines303[1]){
   box(0,.167,.086*face,TILE,.731,.026,mid);
   box(0,.896,.09*face,TILE,.067,.058,spec.trim);
   for(const j of [-1,0,1])box(j*.426,.18,.1*face,.047,.728,.022,spec.trim)
  }
  if(!nextToDoor)continue;
  // Rocker plate with a pilot light and a duplex receptacle below.
  box(0,1.115,face*.094,.109,.163,.028,'#f4f2e7');box(0,1.151,face*.113,.056,.095,.018,'#c9c6be');
  box(0,.317,face*.105,.109,.159,.024,'#f3ecdc');
  for(const y of [.352,.418])for(const s of [-1,1])box(s*.018,y,face*.12,.008,.023,.008,'#5c514b');
  if(spec!==lines303[2])continue;
  for(let i=-6;i<=6;i++)box(i*.092,.174,face*.091,.062,.788,.036,tint(spec.wood,1.04+.06*(i%2)))
 }
}
function counter303(f,k,metal){
 const home=p.lot===homeId(),on=home?output217()[+(f.j<4)]:0;
 box(0,1.593,-.347,1.19,.03,.194,tint(metal,.67));
 box(0,1.574,-.252,1.116,.019,.041,on?tints217[switches217().tone]:'#cfcabc',on);
 if(k==='stove'){
  tapered(0,1.49,-.268,1.078,.124,.617,.905,.409,'#757a7b');
  box(0,1.461,.031,1.078,.05,.056,'#b4b4ac');
  for(let i=0;i<4;i++)box(.29+i*.062,1.48,.063,.031,.014,.011,'#343d41');
  for(let s of [-1,1])box(.33*s,1.469,-.132,.188,.021,.079,on?'#ffe0ab':'#c9c5af',on)
 }else{
  box(.43,1.141,-.485,.129,.178,.022,'#f1ebe2');
  for(let i=0;i<2;i++)for(let s of [-1,1])box(.43+.019*s,1.181+i*.067,-.47,.009,.026,.009,'#51514f')
 }
}
function detail303(f,k,pos,c){
 const {metal,tile,accent}=finish303();
 if(k==='desk'){
  if(!deskPlace300(f)||!mounted300(f,false)&&!bookAt300(f))return;
  // Cables under the surface lead to a power strip, not a floating box.
  link([.25,.826,-.474],[.21,.334,-.526],.016,'#303236',.016,5);
  link([.21,.334,-.526],[.513,.078,-.459],.014,'#303236',.014,5);
  box(.434,.045,-.431,.515,.041,.099,'#e0dacf');return
 }
 if(k==='table'){
  if(camMode!==1)return;
  const on=p.lot===homeId()?output217()[+(pos.z<0)]:.54;
  cylinder(0,2.975,0,.115,.057,metal,9);cylinder(0,2.445,0,.013,.536,metal,6);
  cylinder(0,2.255,0,.307,.229,metal,14,.106);
  cylinder(0,2.237,0,.312,.03,tint(metal,1.33),14);oval(0,2.25,0,.148,.096,.148,on?tints217[switches217().tone]:'#eee7da',9,on);return
 }
 if(k==='shower'){
  const ceramic=blend(c,tile,.64);
  for(let j=0;j<9;j++)for(let i=0;i<5;i++)box((i-2)*.219,.217+j*.23,-.432,.212,.221,.014,j===5?accent:tint(ceramic,.96+.02*mod(i+2*j,4)));
  box(0,1.181,-.411,.176,.196,.025,'#a4a5a2');box(.047,1.237,-.373,.161,.053,.043,'#707e80');
  box(0,.182,.23,.128,.008,.124,'#7c8585');for(let j=-1;j<=1;j++)box(.033*j,.19,.23,.013,.003,.096,'#44494c');
  for(const s of [-1,1])box(s*.509,.182,.546,.03,2.001,.024,tint(metal,1.15));
  return
 }
 if(![f.j===0,f.i===10,f.j===7,f.i===0][f.r])return;
 box(0,1.667,-.456,.91,.052,.247,metal);
 for(let j=0;j<3;j++)box(-.156,1.724+.084*j,-.436,.453,.076,.189,j===1?accent:'#f0e8de');
 cylinder(.262,1.715,-.411,.067,.17,'#eee7d7',7);cylinder(.262,1.881,-.411,.037,.028,metal,7)
}
function overhead303(w,d){
 tr();const home=p.lot===homeId(),off=home&&outage114()===1;
 const x=.092*w,z=.272*d;
 box(x,3.002,z,.904,.031,.395,'#c1c1ba');for(let j=-3;j<=3;j++)box(x,2.996,z+j*.044,.812,.008,.017,'#898e87');
 cylinder(-.65,2.962,.2,.137,.073,'#ebe9dd',12,.17);
 cylinder(-.65,2.946,.2,.061,.018,'#f8f7f1',10);
 box(-.566,2.949,.2,.019,.014,.017,off?'#ac9d85':home&&G.fire289?.alarm>=G.day?'#84dc9a':'#eea06c',off?0:.9)
}
// Local axes match furniture3: -Z faces the object, +Z is the open side.
const easeBody=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
const groomName=f=>f.beard?'Comb beard':f.hair<1?'Skin care':f.hair===5?'Adjust cap':[2,3,6,7,12,13,14].includes(f.hair)?'Tidy hair':'Comb hair';
function routinePoseAt(a,q,other=false){
 const f=q.station,r=f?f.r*PI/2:0,u=q.elapsed/q.total,t=q.elapsed,edge=Math.min(t,q.total-t),ease=easeBody(edge/.56),sit=easeBody((edge-.24)/.44),beat=sin(t*5.9);
 const start=q.annex?{x:0,z:1.02}:a;
 let at=start,y=0,yaw=a.a,kind=q.kind,tilt=0,roll=0,bend=0,drop=0,move=0,eyesShut=false,sipTime;
 const aim=(x,z,turn=0)=>{if(f){at=fixturePoint(f,x,z);yaw=r+turn}};
 const chair=h=>{bend=sit;drop=(h/a.f.height-.805)*sit;tilt=.04*sit};
 const mate=other?p:routineGuest();
 if(f){
  aim(0,.904);
  // A plant, appliance or shelf can be backed up against the edge of the room.
  if(!q.annex&&(dist(at,a)>1.85||abs(at.x)>COLS*TILE/2-.26||abs(at.z)>ROWS*TILE/2-.26)){
   const pos=furnPos(f);at={x:mix(a.x,pos.x,.27),z:mix(a.z,pos.z,.27)};yaw=angle(a,pos)
  }
 }
 switch(kind){
 case 'toilet':
  if(seatedVisit(a)){aim(0,.095,PI);chair(.502);tilt=(.116+.033*beat)*sit;kind='seated'}else{aim(0,.762);kind='standing'}
  if(u>.78){kind='flush';if(!bend)tilt=.37*sin((u-.78)/.22*PI)}break;
 case 'sofa':case 'tv':case 'cinema':case 'heatPack':
  if(f&&['sofa','bed','bed2'].includes(f.k)){aim(other?.45:-.46,f.k==='sofa'?.115:.99,PI);chair(f.k==='sofa'?.61:.642);tilt=-sit*.085}
  eyesShut=kind==='sofa'&&sit>.84;kind=kind==='heatPack'?kind:'seated';break;
 case 'bed':case 'bed2':
  aim(-.52,-.765+.73*a.f.height,PI);tilt=-PI*.5*sit;y=(.849-.86*a.f.height)*sit+.004*beat;eyesShut=sit>.88;kind='rest';break;
 case 'pauseRest':kind='listen';eyesShut=sit>.85;tilt=.079*sit;break;
 case 'shower':aim(0,.072,PI-.27);y=.176*ease;tilt=.06*beat*ease;kind=u>.8?'dry':'shower';break;
 case 'shower2':aim(.39,0,-PI/2);chair(.34);tilt=-.25*sit;kind='bath';break;
 case 'drink':case 'coffee':case 'coffeemaker':case 'espresso':kind=u<.36?'packUp':'sip';sipTime=(u-.36)/.64;break;
 case 'ready':kind=u<.31?'face':u<.64?'teeth':'vanity';break;
 case 'fridge':kind=u<.38?'packUp':u<.79?'bite':'sip';sipTime=u<.79?(u-.38)/.41:(u-.79)/.21;break;
 case 'stove':kind=q.index>=0&&u>.71?'bite':f?'stir':'packUp';sipTime=(u-.71)/.29;break;
 case 'table':case 'meal':
  if(f&&['seat','booth'].includes(f.prop)){aim(0,other?-.525:.525,other?PI:0);chair(.54)}
  else if(f?.k==='table'&&p.lot===homeId()){aim(other?.68:-.68,.635);chair(.565)}
  if(kind==='table'){kind='seated';break}
  sipTime=u<.42?u/.42:(u-.55)/.26;
  kind=u<.42?(other?'sip':'bite'):u<.55?(other?'talk':'listen'):u<.81?(other?'bite':'sip'):(other?'listen':'talk');break;
 case 'lesson':case 'study':
  if(f?.prop==='lesson'){
   const occupied=people().some(b=>b.seated&&b.lot===a.lot&&dist(b,fixturePoint(f,-.44,.535))<.43);
   aim(other||occupied?.44:-.44,.535);chair(.54)
  }else if(f?.prop==='lab')aim(other?.55:-.55,.828);
  kind=f?.prop==='lab'||f?.k==='desk'?'typing':'reading';break;
 case 'vanity':if(f?.prop==='stylist'){aim(-.60,.429);chair(.68)}break;
 case 'shelf':case 'lamp':kind='reading';break;
 case 'desk':case 'arcade':kind='typing';break;
 case 'easel':aim(0,.61);kind='paint';break;
 case 'bike':aim(.29,0,-PI/2);chair(.855);tilt=.29*sit;break;
 case 'weights':case 'exercise':case 'yoga':
  if(f?.k==='yoga'||kind==='yoga'){aim(0,0,PI);roll=sin(t*2.64)*.25*sit;kind='stretch'}
  else{if(f)aim(0,1.02,PI);drop=-.076*(1+beat)*sit;kind='curl'}break;
 case 'plant':case 'garden':tilt=.17*sit;break;
 case 'stroll':yaw=q.heading;move=.48*ease;kind='';break;
 case 'jog':move=.89*ease;kind='';break;
 case 'stereo':case 'speakers':case 'disco':case 'dance':if(f&&['stage','disco'].includes(f.prop||f.k))aim(other?.49:-.49,0,other?PI/2:-PI/2);kind='dance';break;
 case 'sofaChat':aim(other?.45:-.46,.115,PI+(other?.51:-.51));chair(.61);kind=(u<.49)!==other?'speak':'listen';break;
 case 'gift':if(mate)yaw=angle(a,mate);tilt=.14*sin(u*PI);kind=(u<.53)!==other?'giving':'accept';break;
 case 'duet':if(mate)yaw=angle(a,mate);kind=(u<.49)!==other?'speak':'listen';break;
 case 'washer':case 'clean':case 'wall':case 'divider':case 'rug':case 'door':tilt=.16*sit;kind='wipe';break;
 case 'piano':case 'teeth':case 'sink':case 'soap':case 'packUp':break;
 default:kind='packUp'
 }
 const mid={x:mix(start.x,at.x,ease),z:mix(start.z,at.z,ease)};
 if(ease<.96&&dist(start,at)>.45&&sit<.6)move=Math.max(move,.52*sin(ease*PI));
 return {...mid,y,a:a.a+ad(a.a,yaw)*ease,drop,bend,tilt,roll,move,eyesShut,kind,u,t,beat,ease,f,other,action:q.kind,sipTime,sit}
}
function bendLeg(m,s,knee,foot,hip){
 if(m.bend){
  const v=m.bend,bike=m.kind==='bike',t=m.t*6.7+s*PI/2;
  knee[1]=mix(knee[1],bike?.661+.146*sin(t):hip+.05,v);knee[2]=mix(knee[2],bike?-.341-.066*cos(t):-.392,v);
  foot[1]=mix(foot[1],bike?.359+.142*sin(t):.125,v);foot[2]=mix(foot[2],bike?-.31-.14*cos(t):-.44,v)
 }else if(m.kind==='stretch')foot[0]+=.108*s*m.ease;
 else if(m.kind==='curl'){knee[2]-=.077*(1+m.beat);knee[1]-=m.drop*.6}
}
function lapFabric(hip,w,c,v){
 // The skirt bends over the lap rather than changing to trousers on a seat.
 const l=.17+.335*v;
 tapered(0,hip-.038,-l*.33,.53*w,.202,.274+l*.69,.435*w,.327,c,0,0,l*.33);
 box(0,hip-.045,-l*.5,.503*w,.153,l+.02,c);box(0,hip-.057,-l+.005,.506*w,.052,.041,tint(c,.81))
}
function routineArm(m,f,act,s,e,h,bob,w){
 const t=m?m.t:realTime,b=sin(t*7),c=cos(t*7),side=s*w,y=bob,flow=m?.ease??1;
 let elbow,hand,prop='';
 switch(act){
 case 'seated':case 'standing':case 'rest':case 'flush':case 'heatPack':case 'bath':{
  const sleep=act==='rest',higher=act==='heatPack'||sleep||act==='bath';
  elbow=[side*.294,1.08+y,-.065];hand=[s*(higher?.078:.154),y+(higher?1.071:.97)+b*.008,sleep?-.14:higher?-.214:-.285];
  if(act==='flush'&&s>0)hand=m?.bend?[side*.26,1.044+y,.19]:[.166,1.044,-.632];if(act==='heatPack')prop='pack';break
 }
 case 'sink':case 'soap':elbow=[side*.295,1.127,-.139];hand=[s*(.04+.031*b),1.107+s*.035*c,-.535+s*.066*b];prop='foam';break;
 case 'shower':case 'dry':case 'face':elbow=[side*.333,1.293,-.163];hand=act==='shower'?[s*.174,1.73+.076*b,-.081-.074*c]:[s*.092,1.525+s*.074*b,-.208];prop=act==='shower'?'foam':'towel';break;
 case 'teeth':if(s<0)return true;elbow=[side*.393,1.209,-.143];hand=[.111+b*.057,1.435+c*.018,-.299];prop='brush';break;
 case 'vanity':{
  const beard=f.beard>0,long=[2,3,6,7,12,13,14].includes(f.hair);
  if(!beard&&(f.hair===5||[3,7,12,13,14].includes(f.hair))){
   const cap=f.hair===5;elbow=[side*.391,1.4+y,.02];hand=[side*(cap?.142:.134),y+1.72+.039*b,cap?-.178:.157+.04*c];break
  }
  if(s<0&&!long)return true;
  elbow=[side*.36,1.251+y,-.102];hand=beard?[.11,1.47+y+.051*b,-.204]:[side*.196,1.665+y+(long?.152:.078)*b,-.088+.115*c];prop=f.hair<1&&!beard?'towel':'comb';break
 }
 case 'stir':elbow=[side*.33,1.186,-.125];hand=s>0?[.107+b*.088,1.255+c*.028,-.584+.064*c]:[-.208,1.12,-.519];prop='spoon';break;
 case 'wipe':elbow=[side*.326,1.08,-.178];hand=[s*.131+.116*b,.974+.122*c,-.431-.068*c];prop='towel';break;
 case 'plant':case 'garden':elbow=[side*.34,1.09,-.145];hand=[s*.102,1.094+.046*c,-.39];prop='can';break;
 case 'paint':if(s<0)return true;elbow=[.306,1.119,-.16];hand=[.131+.119*b,1.27+.148*c,-.417];prop='paint';break;
 case 'piano':elbow=[side*.31,1.02,-.132];hand=[s*.228+.123*c,.99+s*b*.029,-.54];break;
 case 'bike':elbow=[side*.31,1.19+y,-.313];hand=[side*.302,1.159+y,-.609];break;
 case 'curl':elbow=[side*.32,1.073+y,-.085];hand=[side*.33,1.126+y+.254*b,-.229-.099*c];prop='bell';break;
 case 'stretch':elbow=[side*(.387+.09*c),1.563+.066*b,-.054];hand=[side*.206,1.877+.059*b,-.092];break;
 case 'speak':elbow=[side*.301,1.08+y,-.117];hand=[side*.2,y+1.173+.124*b*s,-.361+.074*c];break;
 case 'accept':case 'giving':elbow=[side*.31,1.115,-.217];hand=[s*.14,1.174+.03*b,-.47-.176*sin((m?.u??.5)*PI)];if(act==='giving')prop='gift';break;
 case 'laugh':elbow=[side*.319,1.129,-.154];hand=[s*.097,1.203+.063*b,-.226];break;
 case 'firstAid':case 'listen':elbow=[side*.302,1.11+y,-.058];hand=[s*.07,1.041+y+.043*b,-.278];if(act==='firstAid')prop='aid';break;
 case 'boundary':elbow=[side*.312,1.126,-.183];hand=[side*.254,1.384+.011*c,-.39];break;
 default:return false
 }
 for(let i=0;i<3;i++){e[i]=mix(e[i],elbow[i],flow);h[i]=mix(h[i],hand[i],flow)}
 if(s<0||flow<.48)return true;
 const [x,z0,z]=h;
 if(prop==='pack'){box(0,z0-.122,-.211,.296,.216,.073,'#bf6548');box(0,z0-.056,-.25,.276,.043,.01,'#f1b079')}
 if(prop==='foam')for(let i=0;i<5;i++)oval(x*sin(i),z0+.042+.021*sin(i+t*11),z+.049*cos(i),.047,.042,.039,'#e1f9f3',5,.2);
 if(prop==='towel')box(x-.105,z0-.083,z-.028,.256,.166,.053,'#a3d4cb');
 if(prop==='comb'){box(x-.013,z0-.026,z,.054,.198,.063,'#915637');box(x-.036,z0+.074,z,.061,.118,.088,'#f1bc77')}
 if(prop==='brush'){link([x+.109,z0-.047,z-.041],[x-.131,z0+.079,z+.102],.017,'#44cfbc');box(x-.101,z0+.067,z+.112,.071,.029,.042,'#fff6e4')}
 if(prop==='spoon')link([x,z0+.102,z],[x-.04,z0-.18,z-.093],.022,'#825231');
 if(prop==='can'){cylinder(.056,z0-.211,z,.14,.201,'#467f83',9);link([0,z0-.128,z],[-.18,z0-.064,z-.319],.054,'#68a795');link([-.18,z0-.081,z-.32],[-.18,z0-.37-.05*b,z-.378],.018,'#a3f0ee',.012,5,.45)}
 if(prop==='paint')link([x,z0,z],[x-.12,z0+.05,z-.163],.017,'#d68943',.031);
 if(prop==='bell'){link([x-.122,z0,z],[x+.122,z0,z],.024,'#b7bbcc');for(const d of [-1,1])link([x+d*.088,z0,z],[x+d*.15,z0,z],.091,'#394056')}
 if(prop==='gift'){box(0,z0-.064,z,.254,.203,.223,'#b94547');box(0,z0-.066,z,.062,.21,.229,'#ffca72');box(0,z0+.079,z,.26,.029,.23,'#ffca72')}
 if(prop==='aid'){box(0,z0-.045,z,.204,.131,.102,'#e7ddd4');box(0,z0-.026,z-.058,.029,.093,.01,'#c2524b');box(0,z0+.005,z-.058,.094,.028,.01,'#c2524b')}
 return true
}
function vanityMirror(w){
 box(0,.825,-.4,w-.18,1.19,.105,'#9d6148');box(0,.924,-.328,w-.39,1.005,.055,'#87b2bf');
 for(let s of [-1,1])for(let i=0;i<4;i++)oval(s*(w*.5-.148),1.081+i*.225,-.31,.055,.055,.047,'#ffeebd',7,.63);
 for(let i=0;i<4;i++)cylinder(.546+.133*i,.835,.15,.058,.129+.044*(i%2),i%2?'#5d9198':'#d88471',8)
}
function fixtureMotion(m){
 const f=m.f;if(!f||m.ease<.32)return;
 const t=m.t,d=furnPos(f),k=m.action;tr(d.x,d.z,f.r*PI/2);
 if(k==='shower'){
  box(0,2.202,.464,1.085,.057,.071,'#5e7081');
  const drawn=easeBody((m.ease-.36)/.58);
  for(let i=0;i<10;i++){const x=.473-i*.104*drawn;box(x,.185,.505,.111,1.25,.043,i%2?'#568e95':'#71a9a7');box(x,1.315,.53,.109,.047,.013,'#e4cfaa');link([x,1.435,.507],[x,2.2,.469],.008,'#a9bec1')}
  if(m.u<.8)for(let i=0;i<14;i++){let y=2.116-mod(t*2.9+i*.493,1.73),x=.255*sin(i*11.41),z=.066+.244*cos(i*11.41);link([x,y,z],[x*1.022,y-.123,z+.025],.01,'#bcf3ff',.006,4,.43)}
 }else if(k==='shower2'){
  for(let i=0;i<37;i++)oval((i%8-3.5)*.228,.646+.026*sin(t*5+i),-.389+Math.floor(i/8)*.181,.168,.125,.165,'#e8faf7',6,.12)
 }else if(f.k==='sink'&&['sink','ready','drink','teeth'].includes(k)&&m.u<.72){
  cylinder(0,.98,-.16,.022,.276,'#a0f4f8',7,.013,.54);
  ring(0,.981,-.16,.12+.081*sin(9*t),.016,'#d5fcf6',11,.25)
 }else if(k==='stove'){
  cylinder(0,.979,.24,.24,.166,'#376a79',11,.256);disc(0,1.149,.24,.226,.225,'#be5d31',12);
  for(let i=0;i<8;i++)oval(sin(i+t*3)*.143,1.153,cos(i+t*3)*.154+.24,.045,.018,.042,i%2?'#f1bd60':'#87b355',6);
  for(let i=0;i<4;i++)oval(sin(t*2+i)*.106,1.23+mod(t*.42+i*.097,.4),.19,.025,.042,.025,'#e7d7b9',5,.12)
 }else if(k==='bed'||k==='bed2'){
  const b=m.sit,rise=(.553+.006*m.beat)*b,c=f.col||'#627c99';
  if(rise>.01){
   tapered(-.522,.616,.294,1.17,rise,1.71,.66,1.502,c);
   box(-.522,.616+rise,-.398,.69,.027,.134,'#e8cbac');
   for(let i=0;i<4;i++)box(-.522,.617+rise,-.191+i*.319,.65,.006,.009,tint(c,1.19))
  }
 }else if(k==='meal'||k==='table'){
  const z=m.other?-.163:.163,y=f.prop?.824:.856;disc(0,y,z,.149,.142,'#fff4e4',12);disc(0,y+.007,z,.106,.094,'#db8459',9)
 }else if(k==='washer'){
  for(let i=0;i<4;i++)oval(.17*sin(i*PI/2+5*t),.56+.17*cos(i*PI/2+5*t),.602,.119,.093,.045,i%2?'#7496b5':'#f5e5ca',6)
 }
 tr()
}
function drawStep(a,q,other=false){
 const m=routinePoseAt(a,q,other),washing=['shower','dry','bath'].includes(m.kind),quiet=washing||['rest','face','vanity'].includes(m.kind);
 const tieBack=a.f.hair===2&&(washing||['curl','stretch','bike','stir'].includes(m.kind));
 const f=quiet||tieBack?{...a.f}:a.f;
 if(quiet){f.shades=false;f.frames=f.jewel=0;if(f.hair===5&&m.kind!=='vanity')f.hair=4}
 if(tieBack)f.hair=washing?14:7;
 humanoid(f,m.x,m.z,m.a,m.t*9,m.move,m.y,1,m.kind,false,m);fixtureMotion(m);return true
}
function drawPlayerStep(){const q=p.q[0];return !!(q?.elapsed&&!G.surrender&&caught<=.1&&drawStep(p,q))}
function drawResidentStep(a){const q=residentSteps.get(a);if(q?.elapsed)return drawStep(a,q);if(a===routineGuest()&&p.q[0].elapsed)return drawStep(a,p.q[0],true);return false}
function focusRoutine(){
 const q=p.q[0];if(!q?.elapsed||camMode===2||rate>2||!opt.autocam||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 const m=routinePoseAt(p,q),d=camMode===1?4.5:12.8*cl(1.4/Math.max(.6,W/H),1,1.72),close=camMode===1;
 const mixIn=easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.695);
 const x=close?p.x:p.x*.2,z=close?p.z:p.z*.18,b=routineGuest(),eye=b?m.f?furnPos(m.f):{x:(m.x+b.x)/2,z:(m.z+b.z)/2}:m;
 const aim={x:mix(x,eye.x,mixIn),z:mix(z,eye.z,mixIn),y:mix(close?1.25:.45,.87,mixIn)};
 const rest=m.kind==='rest',profile=['meal','ready','vanity','teeth','stove','sink','lesson','study','fridge','heatPack','sofaChat','duet','gift'].includes(q.kind);
 if(camHold>0)q.manualCam=true;
 const manual=close||q.manualCam,front=['sofa','shower','toilet'].includes(m.f?.k);
 const turn=manual?0:front?-ad(camYaw,m.f.r*PI/2-.33):profile?.94:rest?.54:.24;
 // A seat facing away gets a reverse shot, not a fast spin through the wall.
 if(front&&abs(turn)>1.15){
  camera({x:eye.x,y:.86,z:eye.z},camYaw-turn,.5,((W<H?6.6:5.86)+.45*(1-mixIn))*camZoom,1.78);return true
 }
 camera(aim,camYaw-mixIn*turn,mix(close?.36:.79,rest?.905:close?.34:.54,mixIn),mix(d,close?4.5:W<H?6.46:5.82,mixIn)*camZoom,1.78);return true
}
// Public sites without a mapped bathroom share this private, fully clothed
// cutaway. It has no map address, and never moves the actor out of the venue.
function renderWashroom(){
 const skyCtx=sky2;skyCtx.setTransform(1,0,0,1,0,0);skyCtx.fillStyle='#413749';skyCtx.fillRect(0,0,sky.width,sky.height);
 ink2.clearRect(0,0,W,H);lit=[1,.973,.932];night=0;fog=[.2,.18,.24];farPlane=70;
 const q=p.q[0],focus=fixturePoint(q.station,0,.46);
 camera({x:focus.x*.74,y:.906,z:focus.z},q.kind==='sink'?-.393:.321,.459,5.47,1.82);
 tr();box(0,-.205,.36,5.29,.21,3.45,'#735554');box(0,.009,-1.36,5.3,3.273,.132,'#d8b695');
 for(const s of [-1,1])box(s*2.65,.02,.355,.13,3.248,3.43,'#c4957c');
 for(let i=0;i<12;i++)for(let j=0;j<8;j++){
  const x=(i-5.5)*.434;
  flat(x,.017,(j-3.5)*.412+.39,.427,.404,(i+j)%2?'#bcb7ad':'#e0d9c8');
  if(j<6)box(x,j*.305,-1.283,.424,.294,.035,(i+j)%3?'#527c7d':'#699899')
 }
 box(0,1.841,-1.231,5.2,.065,.09,'#d5ae74');box(1.3,1.237,-1.201,1.202,1.25,.097,'#704c3f');box(1.3,1.31,-1.141,1.085,1.1,.046,'#8cb9c9');box(1.3,2.55,-1.114,.917,.078,.137,'#fee4ae',.6);
 box(-1.32,2.11,-1.232,1.353,.696,.076,'#fae3cd');box(-1.32,2.175,-1.175,1.215,.563,.038,'#7292ad');for(const s of [-1,1])box(-1.32+s*.17,2.186,-1.133,.036,.56,.04,'#f6d3b6');
 box(.2,1.44,-1.18,.62,.055,.195,'#c58961');box(.2,.773,-1.057,.482,.716,.051,'#f0cf8f');
 for(const f of washroomFixtures)furniture3(f);
 flat(1.3,.052,.408,1.28,.738,'#446264');flat(1.3,.053,.408,1.19,.657,'#6eaaa1');
 drawStep(p,q);renderMeshes([finishMesh(true)])
}

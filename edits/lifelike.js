// New motions share the room queue, so travel, interruption, fast-forward
// and spending keep the same semantics as a meal or a shift.
const extraTimes={breathe:5.65,reflect:4.2,styleUp:3,groomFace:3.3,groomArm:3.45,groomLeg:3.68,viewArt:3.25,sketch:4.3,notes:4.1,parcel:4.5,garageWork:4.8,tidyPark:3.9,peerCall:4.4,listenMusic:3.45,speaking:3.5};
const extraActions={'A break in the shade':'breathe','The boats in Palmera Bay':'viewArt','A tour of the old light':'viewArt','Beach cleanup':'tidyPark','Pavilion break':'breathe','Community supper':'meal','A walk in the glass gardens':'viewArt','Marisol collection':'viewArt','Sketching at Marisol':'sketch','Palm FM live':'listenMusic','Time in the gallery':'viewArt','Over the bay':'viewArt','Fresh air':'breathe','Sunset over Palmera':'viewArt','A little gardening':'garden','Acting workshop':'speaking','Backstage concert':'listenMusic','Arcade break':'arcade'};
const extraSpots={reflect:['sofa','desk'],breathe:['sofa'],viewArt:['art','window'],sketch:['art','window'],peerCall:['sofa'],notes:['supply','counter'],garageWork:['tools','bay'],parcel:['pallet','mail'],styleUp:['fit','mirror'],speaking:['stage'],listenMusic:['speakers','stereo']};
function momentPose(kind,u,t,f,aim,chair,sit,beat){
 let tilt=0,roll=0,drop=0,closed=false;
 if(f?.k==='sofa'&&['reflect','peerCall','breathe'].includes(kind)){aim(-.41,.115,PI);chair(.61)}
 if(kind==='breathe'){closed=sit>.89;tilt=(-.048-.029*sin(u*PI*4))*sit}
 if(['reflect','notes','sketch'].includes(kind)){tilt=(.134+.025*beat)*sit;if(kind==='sketch'&&u<.22)tilt=-.069*sit}
 if(kind==='peerCall')kind=u<.24?'texting':'dial';
 if(kind==='groomLeg'||kind==='tidyPark'){const low=Math.min(1,sit*1.34);tilt=(.5+.067*beat)*low;drop=-.173*low}
 if(kind==='groomFace')tilt=.064*sit;
 if(kind==='parcel'){const lift=.5-.5*cos(u*PI*4);tilt=(.35-.26*lift)*sit;drop=-.084*(1-lift)*sit;roll=.04*sin(PI*4*u)}
 if(kind==='garageWork'){tilt=.24*sit;roll=.044*beat*sit;drop=-.114*sit}
 if(kind==='listenMusic'){roll=.05*beat*sit;tilt=.059*sin(t*3.8)*sit;closed=u>.36&&u<.72}
 if(kind==='viewArt'){tilt=-.072*sit;roll=.041*sin(t*2.4)*sit}
 if(kind==='styleUp')roll=.047*sin(u*PI*4)*sit;
 if(kind==='speaking')kind='speak';
 return {kind,tilt,roll,drop,closed}
}
// For the mirror, choose the less obstructed side once per action. Camera
// steering, top-down mode and reduced motion still take priority.
function fittingView(q,m,zoom){
 const face=q.kind==='groomFace',base=m.f.r*PI/2;
 if(q.viewAngle==null){
  const target=fixturePoint(m.f,0,1.14);
  const weight=yaw=>{
   let cost=abs(ad(camYaw,yaw))*.03;
   for(const f of roomFurniture()){
    if(f===m.f||['bed','bed2','sofa','table','toilet','rug','yoga','plant'].includes(f.k))continue;
    const v=furnPos(f),[w,d]=furnSize(f);
    for(let r=.47;r<3.7;r+=.27){
     if(abs(v.x-target.x+sin(yaw)*r)<w*TILE*.5+.04&&abs(v.z-target.z-cos(yaw)*r)<d*TILE*.5+.04){cost+=1/r;break}
    }
   }
   return cost
  };
  q.viewAngle=[base-1.83,base+1.83,base-1.26,base+1.26].map((yaw,i)=>({yaw,cost:weight(yaw)+(i>1?.14:0)})).sort((a,b)=>a.cost-b.cost)[0].yaw
 }
 const h=p.f.height,dist=(face?3.35:4.15)*h+(W<H?.65:0)+.35*(1-zoom);
 camera({x:m.x+.084*sin(base),z:m.z-.084*cos(base),y:(face?1.19:.95)*h},q.viewAngle,.31,dist*camZoom,1.78);return true
}
function groomingLook(f,m,q){
 const key=({groomLeg:'calves',groomFace:'shadow',groomArm:'forearms'})[m.kind];
 if(!key)return;
 if(key!=='shadow')f.look=24;
 const remaining=1-easeBody((m.u-.19)/.63);
 f[key]=mix(q.trim?17:0,f[key],remaining);
 if(key==='shadow'&&m.u>.39)f.beard=0
}
function gestureHands(f,s,h,e,y,t,wave=false){
 const key=gestureStyle(f),tempo=key==='quick'?8.1:key==='steady'?3.1:4.7,arc=sin(t*tempo+s),waveArm=wave&&s>0;
 const power=key==='subtle'?.43:key==='open'?1.27:key==='quick'?1.12:.79;
 if(wave&&s<0)return;
 if(!waveArm&&s<0&&key!=='open'&&key!=='quick')return;
 h[0]=s*(.22+power*(.078+.063*arc));h[1]=y+(waveArm?1.521:1.08+power*.136)+power*arc*(waveArm?.063:.104);h[2]=-.179-.109*power+.075*cos(t*tempo+s);
 e[0]=s*(.314+power*.054);e[1]=y+(waveArm?1.285:1.096)+arc*.036;e[2]=-.083-power*.04
}
function momentHands(m,f,act,s,e,h,bob,w){
 if(!m)return false;
 const {u,t,ease}=m,side=s*w,y=bob,b=sin(7.4*t),c=cos(7.4*t),breath=.5-.5*cos(u*PI*4);
 let elbow,hand,prop;
 switch(act){
 case 'breathe':elbow=[side*(.31+.117*breath),1.06+y+.154*breath,-.114];hand=[s*(.132+.08*breath),y+.934+.373*breath,-.283-.09*breath];break;
 case 'reflect':case 'notes':case 'sketch':{
  const stop=(act==='sketch'&&u<.23)||u>.82;
  elbow=[side*.32,1.027+y,-.117];hand=s<0?[-.173,y+1.156,-.36]:stop?[.087,1.421+y,-.224]:[.051+.062*b,y+1.198+.015*c,-.368+.053*sin(3.6*t)];prop='journal';break
 }
 case 'groomFace':elbow=[side*.378,1.206,-.149];hand=s>0?[.101*sin(t*2.1),1.37+.059*(.5+.5*b),-.206]:[-.176,1.455,-.082];prop='trim';break;
 case 'groomArm':elbow=[side*.346,1.112,-.184];hand=s<0?[-.021,1.263,-.421]:[-.125+.064*b,1.265+.037*b,-.396-.041*b];prop='trim';break;
 case 'groomLeg':elbow=[side*.298,.981+y,-.185];hand=s>0?[.145,.714+y+.064*b,-.391]:[-.118,.818+y,-.236];prop='trim';break;
 case 'styleUp':elbow=[side*.395,1.124,-.111];hand=u<.38?[side*.112,1.368-u*.815,-.2]:u<.65?[side*.21,.984+.064*b,-.079]:[side*.205,1.384+.055*c,-.118];break;
 case 'parcel':elbow=[side*.315,1+y+.047*breath,-.182];hand=[s*.229,.963+y+.239*breath,-.46+.127*breath];prop='box';break;
 case 'garageWork':elbow=[side*.342,1.088+y,-.118];hand=[s*.13+.062*b,.997+y+.073*c,-.469-.051*b];prop='spanner';break;
 case 'tidyPark':elbow=[side*.313,1.04+y,-.147];hand=[s*.15,.742+y+.133*c,-.351-.115*b];prop='bag';break;
 case 'listenMusic':elbow=[side*.413,1.27,-.088];hand=[side*.201,1.565+.023*b,-.054];break;
 case 'viewArt':elbow=[side*.306,1.076,-.099];hand=s>0?[.071,1.456+.011*b,-.214]:[.169,1.071,-.236];break;
 default:return false
 }
 for(let i=0;i<3;i++){e[i]=mix(e[i],elbow[i],ease);h[i]=mix(h[i],hand[i],ease)}
 if(s<0||ease<.3)return true;
 const [x,py,z]=h,ink='#33374a';
 if(prop==='journal'){
  box(-.039,1.129+y,-.39,.365,.035,.231,act==='sketch'?'#627c59':'#74392f');box(-.039,1.16+y,-.39,.345,.033,.217,'#ffecbd');box(-.056,1.177+y,-.391,.009,.007,.214,'#d6b582');
  for(let j=0;j<4;j++)box(-.135,1.18+y,-.47+j*.043,.106,.006,.006,'#846954');
  link([x-.055,py-.032,z-.017],[x+.081,py+.122,z+.014],.012,'#f4af45',.015,6)
 }
 if(prop==='trim'){box(x,py+.033,z,.037,.146,.034,'#63aba8');box(x,py+.107,z,.092,.027,.035,ink)}
 if(prop==='box'){box(0,py-.104,z,.41,.255,.291,'#bd814d');box(0,py-.102,z,.068,.256,.296,'#e8b16c');box(-.089,py-.01,z-.147,.118,.082,.007,'#f1e1c7')}
 if(prop==='spanner'){link([x-.062,py-.056,z],[x+.049,py+.146,z],.015,'#c9d2de');box(x+.048,py+.154,z,.085,.036,.027,'#bac5cf')}
 if(prop==='bag')tapered(x,py-.282,z,.209,.289,.156,.066,.061,'#43827e');
 return true
}

const chapters101=['Soundcheck','In the wings','One more song'];
function scoreCredit101(f){
 const by=score99(f).credit99;
 return by?`<div class="bill54">${ic('music',16)}<div><b>Featured music</b><small>${esc(by)}</small></div></div>`:''
}
function playHands101(m,s,e,h,bob,w){
 const r=m.band101,b=m.pulse101??m.t*9,u=.5+.5*cos(b),v=.5+.5*cos(b*.5),wet=m.ease;
 let elbow,hand;
 if(r==='keys'){
  // Keys are fixed on the X-stand, not attached to the musician's sway.
  const x=(.182+.09*sin(b*.24+s))*s;
  elbow=[.318*s*w,bob+1.074,-.104];hand=[x-bob*.13,1.033+.04*(s===1?u:1-u),-.464-.055*v];
 }else if(r==='mic'){
  if(s===1){
   const lift=cl((m.lift101??1)*wet,0,1);
   elbow=[.336*w,bob+1.022+.16*lift,-.165-.07*lift];
   hand=[mix(.29,.118,lift),bob+mix(1.03,1.402+.014*u,lift),-.274-.115*lift];
   const low=[hand[0]+.039,hand[1]-.066,hand[2]-.066],tip=[.224-.209*lift,bob+mix(1.185,1.506,lift),-.22-.067*lift];
   link(low,tip,.028,'#1c2234',.039,10);link(low,low.map((x,i)=>mix(x,tip[i],.092)),.031,'#e7b66c',.031,9);
   oval(...tip,.056,.053,.056,'#b9c4c8',9);link(...[.71,.776].map(a=>low.map((x,i)=>mix(x,tip[i],a))),.04,'#e9c385',.04,8)
  }else{
   const raise=cl(.46+.46*sin(b*.16)+.16*sin(b*.51),0,1);
   elbow=[-.366*w-.081*v,bob+1.022+.184*raise,-.105-.122*u];hand=[-.245-.225*v,bob+.954+.514*raise,-.318-.109*raise]
  }
 }else if(r==='book'){
  elbow=[.303*s*w,bob+1.048,-.095];hand=[.149*s,bob+1.138,-.409];
  if(s===1){box(0,1.081+bob,-.418,.322,.037,.238,'#224463');box(0,1.12+bob,-.411,.304,.019,.217,'#fff0c8');for(let i=0;i<5;i++)flat(-.031,1.14+bob,i*.029-.47,.167+.024*sin(i),.007,'#855a51')}
 }else return;
 const move=r==='mic'&&s===1?1:wet;for(let j=0;j<3;j++){e[j]=mix(e[j],elbow[j],move);h[j]=mix(h[j],hand[j],move)}
}
function keys101(a,y,height,pulse,trim='#fc9a74'){
 tr(a.x,a.z,a.a,y,height);
 for(const z of [-.398,-.607])for(const s of [-1,1])link([s*.471,.023,z],[-s*.403,.87,z],.024,'#363348',.026,6);
 for(const s of [-1,1])box(s*.46,0,-.496,.089,.04,.495,'#24202d');
 box(0,.836,-.51,1.29,.118,.426,'#252231');box(0,.887,-.726,1.28,.041,.017,trim,.5);
 for(let i=0;i<19;i++){
  const x=(i-9)*.056;box(x,.955,-.47,.053,.023-(i===mod(Math.floor(pulse*1.09),19)?.013:0),.237,'#fff0d8');
  if(i<18&&![2,6].includes(i%7))box(x+.028,.98,-.521,.03,.024,.144,'#252234');
  box(x,.959,-.657,.036,.021,.035,mod(Math.floor(pulse)+i,5)?'#595465':trim,.62)
 }
 for(const s of [-1,1])for(let n=0;n<4;n++)cylinder(.596*s,.958,-.361-n*.085,.024,.044,n===1?trim:'#181c25',7);tr()
}
function amp101(x,y,z,tone,h=1){
 tr(x,z,0,y,h);box(0,0,0,.786,1.226,.556,'#191a2a');box(0,.033,.279,.722,1.159,.041,'#292b3a');
 for(const [r,b]of [[.301,.387],[.176,.94]]){oval(0,b,.313,r,r,.033,'#181922',15);oval(0,b,.336,r*.69,r*.69,.028,'#444457',14);oval(0,b,.357,r*.34,r*.34,.024,'#242437',11)}
 box(.296,1.108,.301,.075,.036,.018,tone,.9);tr()
}
function encoreSet101(n,time,m){
 const brass='#e8ac6b',night='#241e37',teal='#58dad3',clay='#bf6657';
 tr();flat(0,-.03,0,44,32,night);
 for(let i=-5;i<=6;i++)flat(0,.022,i*.77,28,.764,i%2?['#995f47','#403947','#523a51'][n]:['#875542','#453d49','#492f47'][n]);
 box(0,0,-4.07,35,10,.22,[night,'#193645','#411c3e'][n]);
 if(!n){
  for(let i=-38;i<=38;i++){box(i*.221,0,-3.86,.165,5,.129,i%2?'#aa6a45':'#7e463a')}
  for(let s of [-1,1]){box(s*2.44,.72,-3.71,2.07,1.85,.179,night);box(s*2.44,.81,-3.601,1.91,1.66,.104,'#50617b');for(let i=-3;i<=3;i++)box(s*2.44,.885+i*.21+ .704,-3.54,1.88,.036,.055,'#334659');amp101(s*2.05,.029,-1.13,brass,1.09)}
  box(0,1.07,-3.748,2.4,1.37,.203,night);facadeType(0,2.14,-3.598,'STUDIO B',1.97,.349,'#ffbf88',.83);
  for(let i=0;i<14;i++)box(.137*(i-6.5),1.226,-3.601,.088,.12+.358*abs(sin(i*.58+time*4)),.048,teal,.65)
 }else if(n===1){
  for(let i=-2;i<=2;i++){
   const x=i*3.5;box(x,.25,-3.8,3.29,2.664,.198,'#865243');box(x,.57,-3.637,2.88,2.074,.145,'#738491');box(x,.675,-3.556,2.48,1.9,.038,'#495563');
   for(let s of [-1,1])for(let k=0;k<6;k++)oval(x+1.509*s,.702+.367*k,-3.561,.069,.071,.077,'#ffe4ae',7,.94);
   box(x,.815,-3.521,3.37,.127,.72,'#b26a4a');for(let k=-1;k<3;k++)cylinder(x+k*.45,.949,-3.362,.063,.177+abs(k)*.04,k%2?brass:clay,8)
  }
  for(const s of [-1,1])for(let i=0;i<5;i++)box(s*(2.12+i*.237),0,-1.66,.269,5,.31,i%2?'#873333':'#b63f45')
 }else{
  for(let i=-20;i<=20;i++)box(i*.514,0,-3.826,.523,6,.08+.153*abs(sin(i)),i%2?'#722849':'#57203f');
  for(let s of [-1,1]){amp101(2.43*s,.026,-.896,brass,1.37);for(let j=0;j<3;j++){
   const x=(1.786+j*.3)*s;box(x,.079,-3.339,.108,3.87,.13,j%2?brass:teal,.96);oval(s*(j+.56),3.06+.18*cos(j),-2.61,.16,.158,.16,j%2?'#ffae89':'#edceff',9,.93)
  }}
  box(0,1.62,-3.49,3.01,1.156,.122,night);facadeType(0,2.435,-3.396,'SECOND SET',2.79,.439,'#ffd9a2',.94);
  for(let k=0;k<18;k++)box((k-8.5)*.145,1.716,-3.396,.08,.05+.177*abs(sin(k+time*4)),.04,k%2?teal:brass,.82);
  for(let j=0;j<2;j++)for(let s of [-1,1])disc(s*(.971+.29*sin(time*1.08+j)),-.003+.034+j*.001,-.36+j*.458,1.018,.68,j?'#865363':'#643d73',23,.18)
 }
 tr()
}
function encore101(m,c){
 const time=m.at*32,n=c.index,within=mod(m.at*3,1),marks=filmMarks56(m,c),end=n===2,reply=m.alternate&&end;
 for(let k=0;k<2;k++){
  const a=marks[k],s=k?1:-1,walk=n===1&&k?1-easeBody(portion(within,.012,.28)):0;
  a.x=s*((end?.842:n===1?.624:1.075)+walk*1.36+.022*sin(time*2+k));a.z=k?(n===1?-.17-walk*.63:-.26):.035;
  a.turn=n===1?-s*(1.939+.291*within-.27*walk):PI+s*(k?.143:reply?.874:.292+.439*(1-within));a.moving=sin(walk*PI)*.55
 }
 filmCamera56(m,c,marks);filmLight56(m,!n);markers=[];
 lit=[[1.13,1,.876],[1.198,.946,.839],[1.11,.884,1.144]][n];fog=[.16,.11,.206];night=n===2?.36:.14;
 if(!m.angle&&m.zoom<.001){const w=Math.max(marks[0].height,marks[1].height);camera({x:n===1?.133*sin(time*.56):.07,y:w*.512,z:-.08},[.24,-.24,.016][n]+.083*sin(time*.554),n===1?.051:.112,Math.max([4.07,3.19,4.8][n]-.361*within,(marks[1].x-marks[0].x+1.53)/Math.max(.32,W/H)),1.88)}
 encoreSet101(n,time,m);
 for(let k=0;k<2;k++){
  const a=marks[k],f=m.actors[k],band=liveTime102(m.score99,time),pulse=band.pulse,b=(!k&&n===1||reply&&!k)?'book':n===1?'':k||!band.vocal?'keys':'mic';
  f.onScreen56={emotion:c.emotion,force:.17+a.voice*.72,speaking:a.voice>.08,power:a.voice,side:k?-1:1,bold:c.bold,beat:m.at*6-c.beat};
  tr();disc(a.x,.036,a.z,.449,.253,'#2d2437',15);
  const singing=end&&!reply&&!k&&band.vocal;
  const pose={t:time,bend:0,drop:0,roll:b==='keys'?.009*sin(time*3):sin(time*3.7)*.02,tilt:b==='keys'?.038:.023,move:a.moving,ease:1,pulse101:pulse,band101:b,lift101:singing?1:a.voice*.46+.16,songMouth:singing&&!m.waiting?band.amount:undefined};
  if(b==='keys')keys101({x:a.x,z:a.z,a:a.turn},.036,f.height,pulse);
  humanoid(f,a.x,a.z,a.turn,time*7.71+k,a.moving,.036,1,'',false,pose)
 }
 tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}
// Steering, wheel phase, pedal positions, frame and helmet use the live rig.
function rollingWheel(z,r,width,rim,t,simple){
 const steel='#838b95';if(simple){link([-width,.02+r,z],[width,.02+r,z],r,'#252732',r,9);return}
 const point=(i,b)=>[0,r+.016+cos(i*TAU/14)*b,z+sin(i*TAU/14)*b];
 for(let i=0;i<14;i++){
  link(point(i,r),point(i+1,r),width,'#191f2a',width,6);
  link(point(i,r-width),point(i+1,r-width),.017,rim,.017,5)
 }
 for(let i=0;i<7;i++)link([0,r+.016,z],point(i*2+t,r-width),width>.06?.027:.009,steel,width>.06?.019:.009,4);
 link([-width-.04,r+.016,z],[width+.04,r+.016,z],.054,steel,.054,7)
}
function openRide3(c,d,simple){
 const board=c.type===24,scoot=c.type===25,motor=motorCycle(c),mounted=!c.showroom&&(c===car()||occupiedCar(c)||!!c.pilot),t=c.pedal??worldTime*c.s,rim=rimColor(c),color=c.col,steel='#6b7683',coal='#202430';
 const baseY=c.showroom?.14:-vehicleDrop(c);tr(c.x,c.z,c.a,baseY,c.showroom?c.displaySize||.9:1);
 if(!c.showroom)disc(0,.033,0,d.w*.58,d.l*.59,'#3a3742',10);
 if(board){
  box(0,.123,0,.286,.047,.795,color);box(0,.169,0,.279,.008,.77,'#272936');
  for(const z of [-1,1]){box(0,.174,.381*z,.243,.022,.11,color);link([-.161,.082,z*.278],[.161,.082,z*.278],.021,steel,.021,5);for(const side of [-1,1])link([.11*side,.073,z*.278],[.158*side,.073,z*.278],.064,rim,.064,8)}
 }else if(scoot){
  for(const z of [-.487,.487])rollingWheel(z,.132,.036,rim,t,simple);
  box(0,.15,0,.192,.076,.894,color);box(0,.224,0,.18,.012,.78,coal);link([0,.142,-.491],[0,1.147,-.344],.041,coal,.03,7);link([-.243,1.151,-.349],[.243,1.151,-.349],.032,color,.032,7);box(0,1.016,-.381,.102,.075,.064,'#fbe8b2',beams(c)?1:.1)
 }else{
  const front=motor?(c.type===21?-.83:-.739):-.56,rear=motor?.704:.538,h=motor?.336:.36;
  for(const z of [front,rear])rollingWheel(z,h-.037,motor?.081:c.type===23?.046:.036,rim,t,simple);
  for(const s of [-1,1]){link([s*.089,h,front],[s*.089,1.068,-.436],motor?.041:.025,steel,.025,6);link([s*.084,h,rear],[s*.065,.39,.03],motor?.07:.028,color,.03,6);link([s*.084,h,rear],[s*.044,.772,.153],.023,color,.022,5)}
  for(const [a,b] of [[[0,.39,.035],[0,.876,.19]],[[0,.39,.035],[0,.945,-.438]],[[0,.781,.154],[0,.945,-.438]]])link(a,b,motor?.071:.038,color,.027,6);
  link([-.331,1.112,-.411],[.331,1.112,-.411],.032,coal,.031,6);box(0,.857,.171,motor?.37:.199,.073,motor?.6:.254,coal);
  if(motor){box(0,.428,.041,.41,.31,.53,'#3a4050');tapered(0,.677,-.232,.44,.321,.55,.374,.391,color);box(0,.723,.513,.33,.115,.484,color);box(0,.824,-.572,.339,.212,.176,color);link([.228,.346,.045],[.22,.44,.874],.057,steel,.092,8);if(c.type===20)box(0,1.028,-.53,.29,.252,.061,'#425968')}
  else if(c.type===26)link([0,.452,-.022],[0,.804,-.351],.082,coal,.082,6);
  box(0,.827,.483,motor?.223:.085,.052,.093,c.braking?'#ff3820':'#b93534',c.braking?1:.3);box(0,.908,-.599,motor?.251:.086,.094,.145,'#fff3c9',beams(c)?1:.14);
  for(const s of [-1,1]){const b=t+s*PI/2;box(s*.145,motor?.34:.371+.158*sin(b),motor?.043:.031-.155*cos(b),.174,.041,.091,coal);if((blinking(c)===s||c.hazards)&&mod(realTime,.8)<.44)box(s*.2,.75,.741,.069,.065,.067,'#ffb12e',1)}
 }
 if(mounted){
  const who=c===car()?p.f:driverOf(c),h=who.height||1,base=board?.164:scoot?.204:0,seat=!board&&!scoot,off=localPoint(c,0,seat?-.166:-.061),drop=seat?.928/h-.83:board?-.069:-.03;
  const pose={wheel:c.type,bend:seat?1:0,t:t,ease:1,tilt:seat?motor?.193:.215:board?.145:.039,roll:-cl((c.steer||0)*.29,-.14,.14),drop,helmet:beltOn(c),color,kind:'rider',u:.5,board,scoot,motor};
  humanoid(who,off.x,off.z,c.a+(board?.95:0),t,0,baseY+base,1,'rider',simple,pose)
 }tr()
}
function riderLeg(m,s,k,f){
 if(!m.wheel)return false;const b=m.t+s*PI/2;
 if(m.board||m.scoot){k[2]-=.146;f[2]+=s*.176;k[1]-=.026;if(m.board&&s<0){const d=Math.max(0,sin(b*.35));f[2]+=.31*d;f[1]+=.088*d}}
 else{const v=m.motor?0:.148;k[1]=.696+v*sin(b);k[2]=-.327-.074*cos(b);f[1]=.404+v*sin(b);f[2]=-.137-v*cos(b);f[0]=s*(m.motor?.238:.168);k[0]=s*(m.motor?.241:.152)}
 return true
}
function riderArm(m,s,e,h,bob){
 if(!m?.wheel)return false;const x=m.board?.52:m.scoot?.229:.292;
 if(m.board){e.splice(0,3,.368*s,1.174,-.111*s);h.splice(0,3,x*s,.984+.065*sin(m.t),-.34*s)}
 else{e.splice(0,3,.338*s,1.123+.37*bob,-.22);h.splice(0,3,s*x,m.scoot?.961:1.143,-.398)}return true
}
function riderHelmet(f,y,m){oval(0,y+.058,0,.209,.191,.218,m.color,10);box(0,y+.086,-.165,.317,.041,.152,'#2b3041');if(m.motor){box(0,y-.026,-.169,.331,.107,.093,'#34546b');box(0,y-.113,-.143,.322,.078,.11,m.color)}for(const s of [-1,1])box(.172*s,y-.071,.021,.055,.174,.16,'#202635')}
function finishTrim(c,w,l,h){
 if(c.build?.decal)for(const s of [-1,1]){box(s*.16,h+.053,.13,.227,.009,l*.32,rimColor(c));box(s*.16,.854,-l*.4,.227,.009,l*.141,rimColor(c))}
 if(c.build?.dust>22)for(const a of [-1,1])for(let i=0;i<6;i++)box(a*w*.496,.33+abs(sin(i*1.4))*.045,l*(.11-i*.051),.022,.077+.149*abs(cos(i*2.52))*c.build.dust/100,l*.061,'#827565');
 if(c.own&&c.build?.wax>now())box(0,.856,-l*.407,w*.73,.006,.026,'#ffebc9',.45)
}
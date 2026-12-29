// 648 · Hybrids. The engine sat at one speed for the whole pull. Full throttle
// now climbs with road speed, and the XSE has the stepped sequential ratios of
// its counterpart (Toyota's 2025 Camry brochure: "ECVT with sequential shift
// mode"). There is still no gearbox: six preset ratios, as the real one does.
// The speeds of each step are a game value.
const steps648={42:[0,9.5,14.5,21,30,42,62]};
function hybrid648(c,s,v,demand,roll,m){
 const free=cl(roll+(s.red*mix(.6,.88,cl(v/32,0,1))-roll)*demand**1.5,s.idle,s.red*.94),set=steps648[c.type];
 if(!m||!set)return free;
 const sport=mode502(c)==='sport';if(demand>.27)m.keep648=worldTime+1.8;
 // A lift has to last before it drops back to the smooth ratio.
 const held=m.on648&&m.keep648>worldTime&&m.keep648-worldTime<2,on=v>1.2&&(sport||demand>.42||held),up=s.red*mix(sport?.5:.4,.93,demand**1.3),rpm=g=>s.red*.93*v/set[g];
 if(!on){m.on648=0;return free}
 if(!m.on648){let g=1;while(g<6&&rpm(g)>=up)g++;m.on648=g;m.wait648=worldTime+.4}
 else if(!(m.wait648>worldTime&&m.wait648-worldTime<2)){
  const g=m.on648,next=g<6&&rpm(g)>=up?g+1:g>1&&rpm(g-1)<up*.78?g-1:g;
  if(next!==g){m.on648=next;m.wait648=worldTime+.5;m.cut648=worldTime+.17}
 }
 return cl(Math.max(rpm(m.on648),s.idle+(s.red*.42-s.idle)*demand),s.idle,s.red*.95)
}

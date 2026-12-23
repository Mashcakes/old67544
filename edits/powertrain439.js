// Read-only acoustic model. Throttle, gear, compound, damage and RPM are
// inputs to the mix, not a second set of controls or a second odometer.
const pedals439=new WeakMap();
function listenPedal439(c,throttle,d){
 if(c!==car())return;
 const input=pedals439.get(c)||{};
 input.t=worldTime;input.open=d.off||d.gear==='park'||d.gear==='neutral'?0:abs(throttle);
 pedals439.set(c,input)
}
const blade439=(w,t)=>mod(t,w==='slow'?3.6:w==='fast'?.92:1.64);
function motorSpec439(c){
 const i=c.type,d=CAR[i],cycle=motorCycle(c),manual=footPowered(c),ev=electric(c),heavy=trail44(c)||d.h>1.9;
 const sport=sport44(c),old=!!d.used,large=[4,5,8,11,16,29,30,34,35,39,40,41,46].includes(i);
 const cyl=cycle?2:large?8:heavy||sport||[0,3,14,48].includes(i)?6:4;
 const r=isOpenRide(c)?i===25?.14:cycle?.304:.336:layout434(c).r;
 const idle=cycle?20:heavy?11.8:sport?15.8:13.1;
 return {cycle,manual,ev,heavy,sport,old,cyl,r,idle,open:isOpenRide(c),max:d.max}
}
function voice439(c,spec,d,T,load){
 const {cycle,manual,ev,heavy,sport,old,cyl,r,idle}=spec;
 const running=!manual&&c.hp>0&&c.fuel>0&&!c.flooded&&!d?.off;
 const v=abs(c.s),reverse=c.s<-.12||d?.gear==='reverse';
 const drive=d?.gear!=='neutral'&&d?.gear!=='park';
 const gear=reverse?1:cl(d?.gearNum||1+Math.floor(v/(cycle?6:6.55)),1,6);
 const shift=!ev&&drive&&d?.coast>0;
 const ratio=ev?8.74:reverse?13.6:[0,13.68,9.27,6.82,5.28,4.08,3.21][gear];
 const wheel=v/(TAU*r),coupled=wheel*ratio*(cycle?1.68:heavy?.917:sport?1.16:1);
 const uneven=(.019+(old?.025:0)+cl(.47-c.hp*.005,0,.44)*.16)*(sin(T*14.7)+.42*sin(T*23.31));
 const base=idle*(1+uneven);
 const rpm=ev?wheel*ratio:cl(drive?Math.max(base,(coupled+load*7.2)*(shift?.954:1)):base,idle*.75,cycle?169:sport?116:heavy?79:93);
 const fire=ev?81+rpm*3.7:rpm*cyl*.5;
 const effort=(shift?.19:1)*(.38+.62*load),power=!running?0:ev?cl(v*.09,0,1):1;
 const gain=power*(ev?.008+.014*effort:cycle?.047+.062*effort:.033+.061*effort);
 return {gear,shift,running,fire,rpm,gain,wheel,effort,reverse}
}
function pavement439(c){
 if(c.deck88)return 'deck';
 if(onPier(c))return 'planks';
 if(seaward(c)>sandLine)return seaDistance(c)>.02?'wash':'sand';
 if(wood127(c))return 'dirt';
 return 'asphalt'
}
function gripSound439(c,spec,cabin){
 const v=abs(c.s),surface=pavement439(c),rough=surface==='dirt'||surface==='sand',water=surface==='wash';
 const rain=airMix72()[2],wet=water?1:cl(Math.max(G.air182?.street||0,rain*.76),0,1);
 const travel=cl(v*.18,0,1),speed=cl(v/32,0,1.35),air=spec.open?1.49:cabin?.48:1;
 let flat=0,bend=0,worn=0,side=0;
 for(let i=0;i<4;i++){
  const t=c.rubber295?.[i],link=c.hp<100?c.skin435?.links[i]||0:0;
  const tire=t?cl((.78-t.air)*1.81,0,1):0;
  if(tire+.44*link>flat+.44*bend)side=i%2?1:-1;
  bend=Math.max(bend,link);flat=Math.max(flat,tire);
  if(t)worn=Math.max(worn,cl(1-t.life/46,0,1))
 }
 const braking=!!c.braking&&!spec.manual&&v>4;
 const scrub=cl((abs(c.slip||0)-.031)*5.8+abs(c.steer||0)*cl(v/9-.65,0,1)*.33+(braking?.31+.46*speed:0),0,1)*travel;
 const tread=c.build?.compound==='trail'?1.33:c.build?.compound==='summer'?.89:1;
 const roll=travel*(.045+speed*.123)*tread*(spec.manual?.49:1)*(rough?1.4:1)*(1+.41*flat+.26*bend);
 const hiss=(.036+.052*speed)*travel*(.4+wet*1.66)*(cabin?.58:1);
 return {v,surface,rough,wet,rain,speed,flat,bend,worn,side,braking,scrub,roll,hiss,wind:air*.149*speed*speed}
}
// 655 · Handbrake and throttle together. The lever locks the rear wheels; the
// engine turns whichever wheels it drives. So a front-wheel-drive car pulls
// itself along with locked rears, a strong rear-wheel-drive car overpowers
// the lever and spins, and a weak engine simply stops.
function force655(c,fw){
 if(!(fw>.15)||isOpenRide(c)||c.fuel<=0||c.hp<=0)return 0;
 const pull=CAR[c.type].acc*power563(c)*(limiterOn()?.86:1),a=axle44(c);
 return cl(fw,0,1)*(a==='RWD'?cl((pull-7)/7,0,1):a==='FWD'?.72*cl((pull-7)/9,0,1):.8*cl((pull-9)/9,0,1))
}
// A car that has come round more than a quarter turn is travelling backwards.
// Direction of travel is unchanged; only which way it is counted changes.
function turned655(c,hand){
 const b=c.slip||0,d=driving;if(!(c.s>0)||abs(b)<1.6||!d)return;
 if(hand&&c.s>3.4&&abs(b)<2.75)return;
 c.s=-c.s;c.slip=Math.sign(b)*PI-b;d.line538=undefined;d.spin655=worldTime
}
// Sliding and spinning cost tread on the wheels doing it, and a little of the
// clutch or gearbox. A long burnout ruins a pair of tires.
function wear655(c,dt){
 const d=driving;if(!d||d.id!==c.id||isOpenRide(c)||c.s<2.5)return;
 const wet=G.weather==='Rain'?.3:1,f=Math.max(0,(d.front538||0)-.3),r=Math.max(0,(d.back538||0)-.3)+(axle44(c)==='FWD'?0:(d.spin538||0)*.8);
 if(f+r<.02)return;const t=set295(c),k=dt*Math.min(24,c.s)*.045*wet;
 for(const i of [0,1])t[i].life=Math.max(3,t[i].life-k*f);
 for(const i of [2,3])t[i].life=Math.max(3,t[i].life-k*r);
 if(d.spin538>.05)c.service=Math.max(0,(c.service??100)-dt*.03)
}

// The tire and body models already change how a car steers, pulls and grips.
// A driver feels that too. While the player is at the wheel of a car that
// pulls, drags or rides on unsafe rubber, stress builds and comfort falls at
// a rate set by the same contact figures the handling uses. A healthy car
// adds nothing, a passenger is not the one holding the wheel, and both
// effects obey the Biology and Needs switches. No new save field.
const felt467=new WeakMap();
function rough467(c){
 if(!four295(c))return 0;
 const k=contact295(c);
 return cl(k.drag*4+abs(k.drift)*12+(k.unsafe?.3:0)+(1-cl(k.grip,0,1))*1.5,0,1)
}
function strain467(c,dt){
 if(watching||G.rideJob||car()!==c||abs(c.s)<2.5||!(dt>0))return;
 const rough=rough467(c);if(rough<.05)return;
 // 95 seconds of play is one city hour. At the worst: +6 stress and -8 comfort an hour.
 const hours=dt/95;
 if(G.flags.biology)stress(6*rough*hours);
 if(G.flags.motives)changeNeed({comfort:-8*rough*hours});
 if(rough>=.5&&(felt467.get(c)||-1e9)+180<worldTime){
  felt467.set(c,worldTime);moodlet('tense','The car is fighting me.',1.5,24)
 }
}

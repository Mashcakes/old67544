// Coordinates relative to this vehicle, projected onto the camera right.
// Keep a little separation on a mono source without pinning it to an ear.
function axis461(c,cabin){
 const theta=c.a-camYaw,forward=sin(theta),right=cos(theta);
 const rider=cabin?(G.rideJob?rear454(c)||1:-1):0;
 const front=forward*.58-right*rider*.18,tail=-forward*.62-right*rider*.13;
 return {right,front,tail,wheel:right*(rider*.12-.135)+tail*.35,tires:right*(rider*.085+.17)+front*.27}
}
function power461(rack,road,a,cab,cabin,t,reset){
 const {c,spec:s}=rack;
 const velocity=road.v,load=rack.load,metal=cl(.84-(c.service??100)*.006-c.hp*.0025,0,1);
 const throttle=a.running&&load>.05,pressure=a.gain*(cabin?s.ev?.69:.77:1);
 const lift=!throttle&&velocity>7&&!a.reverse,regen=s.ev&&a.running&&velocity>1.2&&(road.braking||lift&&c.build?.recovery!=='coast');
 const whine=cl(velocity/4,0,1)*(a.reverse?.011:regen?.009:.0018+metal*.005);
 // Vary both flow and pulse with throttle. The head and induction noise
 // sit over the firing order, not a single rising sawtooth. No extra idle
 // for an EV, stopped powertrain, dead battery or manually powered cycle.
 if(s.ev){
  const creep=cl((9-velocity)/6,0,1);
  aim439(rack.exhaust,t,a.fire,pressure*(regen?.72:1),cab.front*.69,.078);
  aim439(rack.block,t,329+velocity*16,pressure*creep*(cabin?.24:.71),cab.front,.093);
  aim439(rack.intake,t,1350+velocity*28,pressure*(.37+.72*load),cab.front*.77)
 }else{
  const f=a.fire,spin=cl((a.rpm-s.idle)/(s.cycle?135:s.heavy?67:87),0,1);
  const pulse=1+(.019+metal*.05)*sin(t*12.27+c.id)+.011*cos(t*27.9);
  const exhaust=pressure*pulse*(.89+.092*load)*(lift?.76:1);
  const induction=(.61+1.06*load+metal*.36)*(cabin?.59:1);
  const top=(s.heavy?523:s.cycle?878:665)+4.67*f+load*349;
  const shift=a.shift?.028:.057;
  aim439(rack.exhaust,t,f,exhaust,cab.tail,shift);
  aim439(rack.block,t,f*(s.cycle?1.5:.5),pressure*(.42+metal*.19),cab.front*.76,shift);
  aim439(rack.intake,t,(193+f*2.91+load*162)*(cabin?.7:1),induction*pressure,cab.front,.059);
  aim439(rack.head461,t,top*(cabin?.59:1),pressure*(.29+spin*.61+load*.69+metal*.65),cab.front*.73,.071);
  if(!reset&&!a.shift&&a.running&&velocity>6&&load>.68)rack.pulled461=true;
  if(rack.pulled461&&(reset||!a.running||load<.21)){
   if(!reset&&a.running&&velocity>4&&t>(rack.release461||0)){
    const level=cabin?.47:1;
    brush221(644,.065*level,.224,cab.front,0,0,.66,rack.out);
    brush221(156,.018*level,.187,cab.tail,.048,69,.8,rack.out);
    rack.release461=t+.46
   }
   rack.pulled461=false
  }
 }
 aim439(rack.drive,t,(s.ev?230:133)+a.wheel*(a.reverse?61:39),a.running?whine:0,cab.front*.6,.066)
}

// Single reductions and electrical orders for Palmera's electric drives.
// Low speed warning fades into motor and reduction gear sound; regen is
// audible only while moving. No exhaust, idle pulse or gearbox cut.
const motors540={15:[8.1,3,312],25:[1,14,0],26:[1,18,0],27:[9.34,4,334],28:[10.4,4,291],36:[7.82,4,303],43:[9.73,5,273]};
const electric540=c=>motors540[c.type]||motors540[15];
function power461(rack,road,a,cab,cabin,t){
 const {c}=rack,load=rack.load,v=road.v,base=electric540(c)[2];
 const roll=a.running?cl(v*.36,0,1):0,seat=cabin?.62:1;
 const regen=v>1.2&&(road.braking||load<.04&&c.build?.recovery!=='coast');
 const f=a.fire,creep=base?cl((9-v)/5,0,1)*roll:0;
 aim439(rack.exhaust,t,f,roll*seat*(.003+load*.013+(regen?.006:0)),cab.front*.69,.054);
 aim439(rack.block,t,base+v*14,.012*creep*(cabin?.27:.92),cab.front,.082);
 aim439(rack.intake,t,1070+f*2.91,roll*seat*(.006+.018*load),cab.front*.84,.048);
 aim439(rack.drive,t,218+f*1.6,roll*(a.reverse?.008:regen?.0055:.0016)*seat,cab.front*.45,.066)
}

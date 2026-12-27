function power470(rack,road,a,cab,cabin,t,reset){
 const {c,spec:s,kit540:kit}=rack;
 if(s.ev)return power461(rack,road,a,cab,cabin,t);
 const e=plant469(c),v=road.v,load=a.load,live=a.gain>0;
 const dt=cl(t-rack.at540,0,.2);rack.at540=t;
 const wear=cl(.87-(c.service??100)*.006-c.hp*.0027,0,1);
 const rear=[13,35,45].includes(c.type),nose=rear?cab.tail*.63:cab.front;
 const face=cabin?0:cos(c.a-camYaw),wall=cabin?cl(1-(c.door||0)*.76,0,1):0;
 const run=a.spin,pull=load*(.25+.75*run),flow=cl(pull*1.36,0,1);
 const back=cl((.17-load)*8,0,1)*cl((run-.13)*5,0,1);
 const lag=a.shift?.018:back?.037:.032;
 const pipe=kit.headers?1.24:kit.pipe?1.13:1,open=kit.headers?1.53:kit.pipe?1.29:1;
 const pulse=1+(.023+wear*.072)*sin(t*12.27+c.id)+.014*cos(t*27.9);
 // On a lift the combustion pulse dies away first. The road still drives
 // the crankshaft, body resonance and cams. Never reduce RPM to fake this.
 const force=a.gain*modes540(c)[3]*(a.shift?.64:1);
 const tail=force*pipe*pulse*(1-.52*back)*(.94+.14*face-.32*wall);
 const gate=(.73+.65*load+.71*run+.44*flow)*(1-.45*wall)*open;
 tune470(rack.exhaust,t,a.cycle,tail,cab.tail,gate,lag);
 const intake=force*(.24+.31*run+.45*load+.28*flow)*(kit.intake?1.37:1)*(e.turbo?.84:1);
 tune470(rack.block,t,a.cycle,intake*(.88-.19*face-.16*wall),nose,(.68+1.47*pull)*(1-.28*wall),lag);
 const air=live?(.006+.135*pull+wear*.018)*(kit.intake?1.36:1)*(1-.57*wall)*(e.turbo?.85:1):0;
 aim439(rack.intake,t,(modes540(c)[1]*1.46+load*258+run*727)*(1-.28*wall),air,nose,.047);
 const metal=live?((e.diesel?.043:.009)+.04*run**1.24+wear*.05)*(1-.51*wall):0;
 aim439(rack.head461,t,((e.diesel?1560:s.heavy?828:s.cycle?1540:1190)+3.18*a.fire)*(1-.34*wall),metal,nose*.78,.048);
 fade439(rack.tick540,metal*(e.diesel?4.2:2.58)*(1-.35*run),t,.044);
 if(rack.spool470){
  // A boost ramp takes elapsed time, not a fixed number of render frames.
  const want=live&&!a.reverse?load*easeBody((run-.08)/.5):0,old=rack.boost470||0;
  const boost=rack.boost470=mix(old,want,1-Math.exp(-dt*(a.shift?1.7:want>old?4.65:9.2)));
  aim439(rack.spool470,t,1150+3560*boost,live?(kit.boost?.112:.054)*boost*(1-.5*wall):0,nose,.05);
  if(!a.shift&&old>.38&&load<.165&&!reset&&live&&v>5&&t>(rack.release461||0)){
   const level=(1-.51*wall)*old*(kit.boost?1:kit.intake?.51:.17);
   brush221(1840,.124*level,.237,nose,0,0,.88,rack.out);
   brush221(763,.057*level,.21,nose,.058,0,1.37,rack.out);rack.release461=t+.48
  }
 }
 const coast=cl(v/4,0,1),whine=coast*(a.reverse?.012:.0015+wear*.004+.001*back);
 aim439(rack.drive,t,84+a.wheel*(a.reverse?61:35),live?whine:0,cab.front*.6,.064)
}

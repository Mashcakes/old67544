// revs are turns/second and road speed is m/s. One schedule, regardless
// of whether accelerator travel came from a key, stick or Easy drive.
function range508(c,load,corner){
 const s=plant469(c),f=feel502(c),bias=f.hold?.65*f.hold*f.hold:(f.ease-1)*.24;
 const rolling=(rpm508[c.type]||2220)/60*(1+bias+.135*corner);
 const full=f.revs?.958:f.id==='eco'?.75:c.type===4?.951:s.diesel?.84:stick508(c)||sport44(c)||twin508(c)?.921:trail44(c)?.83:.803;
 return Math.min(s.red*.962,mix(rolling,s.red*full,cl(load,0,1)**3.3))
}
function line561(c,g,up){
 const n=top508(c),s=plant469(c);
 if(g<4||n<6)return up;
 // The closer overdrives are for a steady road, not an extra set of
 // short launch gears. Fade the cruise schedule out under power.
 const cruise=easeBody((.65-up/s.red)/.22);
 const fraction=n>=8?.035+.176*cl((g-4)/(n-5),0,1):g===n-1?.05:0;
 return up*(1-cruise*fraction)
}
function mayShift508(c,g,v,up){
 const s=plant469(c);
 return coupled469(c,g,v)>=line561(c,g,up)&&coupled469(c,g+1,v)>=s.idle*(stick508(c)?1.46:g>=5?1.61:1.25)
}
function gearFor469(c,v,load=.2){
 const top=top508(c);if(top===1)return 1;
 const up=range508(c,load,0);
 for(let g=1;g<top;g++)if(!mayShift508(c,g,v,up))return g;
 return top
}
function powerDemand561(c,d,input,v){
 // The previous binary test within .12 m/s of the governor detached
 // gearbox load from audio, then asked for a kickdown on every small dip.
 if(input<=0||!d.cap532||!Number.isFinite(d.cap532)||c.s<0||lightRide(c))return input;
 const room=d.cap532-v,band=cl(.095*d.cap532,1,5.6);
 if(room>=band)return input;
 // At full road speed the engine is still working against drag. Do not
 // make a held accelerator look like a lift and race through every gear.
 // A crawl range, puncture or terrain restriction really does reduce power.
 const cruise=hold468(c,v),road=d.cap532>=CAR[c.type].max*.89;
 const requested=road?mix(cruise,input,.786):cruise;
 return mix(Math.min(input,requested),input,easeBody(room/band))
}
function shift469(c,d,dt,pedal,braking=false){
 const top=top508(c);if(top===1)return 1;
 const s=plant469(c),v=abs(c.s),g=cl(d.gearNum||1,1,top),manual=stick508(c);
 if(v<.95||d.gear==='reverse'||c.s<-.12){d.request532=d.dwell469=d.hold561=d.load469=d.turn508=0;return 1}
 if(d.off||d.gear==='park'||d.gear==='neutral')return g;
 const bend=cl((abs(c.steer||0)*v*v/Math.max(1.3,CAR[c.type].l*.59)-1.45)/3,0,1);
 d.turn508=Math.max(bend,(d.turn508||0)-dt*1.6);
 const input=cl(pedal,0,1),r=coupled469(c,g,v);
 d.request532=input>.61?Math.min(1.8,(d.request532||0)+dt):0;
 d.load469=mix(d.load469||0,input,1-Math.exp(-dt/(braking?.113:.23)));
 d.dwell469=Math.max(0,(d.dwell469||0)-dt);
 d.hold561=Math.max(0,(d.hold561||0)-dt);
 const load=d.load469,over=r>s.red*.976,lug=r<s.idle*1.14;
 if(d.coast>.002||d.dwell469>0&&!over&&!lug)return g;
 // No skips. In particular, do not upshift two gears on a brief lift and
 // drop three on reapplication. Require time under load for a passing gear.
 const up=range508(c,load,d.turn508),turn=d.turn508>.27;
 const lift=input<=.012&&!manual&&load<.51&&!turn;
 if(g<top&&(over||!braking&&!d.hold561&&(lift||input>.012)&&(!turn||r>up*1.22)&&mayShift508(c,g,v,up))){
  const pause=manual?.57:twin508(c)?.358:load>.67?.425:.463;
  d.dwell469=g<4?pause:Math.max(pause,load>.81?.81:g>=6?1.28:1.04);
  d.request532=0;
  return g+1
 }
 if(g===1)return g;
 const lower=coupled469(c,g-1,v);
 if(lower>s.red*.918)return g;
 const base=line561(c,g-1,range508(c,Math.min(.34,load),d.turn508));
 const slowing=lower<base*(g<=4?.822+.115*d.turn508:.775+.092*d.turn508);
 const corner=d.turn508>.41&&g>2&&lower<up*.95;
 // Compare the SAME gear boundary in both directions. Otherwise a close
 // ratio at a steady pedal can satisfy kickdown AND the cruise upshift.
 const pass=!braking&&d.request532>(g>4?.83:.62)&&r<s.red*.636&&
  lower<line561(c,g-1,up)*(g===2?.834:.88);
 const rolling=g===2&&r>s.idle*(manual?1.57:1.36);
 if(lug||corner||slowing&&!rolling||pass&&(!rolling||load>.906)){
  d.dwell469=braking?.238:pass?.466:.326;
  d.hold561=pass?1.21:.47;
  return g-1
 }
 return g
}
// Belt drives cover a continuous spread. At high demand hold a pulley
// ratio on the pull, then lengthen it in a small step. No fictitious D8
// or shift cut on a hybrid power split or a single-reduction electric.
function beltRevs561(c,v,load,m){
 const s=plant469(c),wheel=v/(TAU*radius469(c)),mode=feel502(c);
 const demand=cl(load,0,1),bias=mode.hold*cl(v/7,0,1)*15;
 const roll=Math.max(s.idle+v*.6,wheel*(c.type===49?2.045:2.12));
 const cruise=roll+bias+(s.red*.89-roll)*demand**1.65;
 if(s.hybrid)return cl(cruise,s.idle,s.red*.94);
 const short=c.type===49?16.756:c.type===6?15.2:16.5;
 const hard=cl((demand-.54)*3.2,0,1),peak=s.red*(mode.revs?.918:.841);
 let target=cruise;
 if(m){
  if(!hard||v<3)m.ratio=short;
  if(wheel*m.ratio>peak&&m.ratio>2.45)m.ratio=Math.max(2.39,peak*(c.type===6?.824:.789)/wheel);
  if(wheel*m.ratio<peak*.69&&wheel>0)m.ratio=Math.min(short,peak*.69/wheel);
  target=mix(cruise,Math.max(roll,Math.min(peak,wheel*m.ratio)),hard)
 }
 const slip=s.idle+(s.stall-s.idle)*demand;
 return cl(Math.max(target,slip),s.idle,Math.min(s.red*.955,Math.max(s.stall,wheel*short)))
}
function engage508(c,d,next,fw,dt){
 const manual=stick508(c),v=abs(c.s),top=top508(c);
 if(top===1){
  d.gearNum=1;d.coast=0;
  if(belt508(c)||plant469(c).hybrid){
   const m=d.pulley561??={ratio:16,rpm:plant469(c).idle};
   const target=beltRevs561(c,v,d.gear==='park'||d.gear==='neutral'||d.off||fw*c.s<0?0:abs(fw),m);
   m.rpm=mix(m.rpm,target,1-Math.exp(-dt/(target>m.rpm?.133:.175)))
  }
  return 1
 }
 if(d.gearNum!==next){
  d.from561=d.gearNum;d.gearNum=next;
  const installed=c.build?.trans||0;
  const interval=manual?(motorCycle(c)?.144:.333):twin508(c)?.114:CAR[c.type].used?.298:.218;
  d.coast=v<.95?0:interval*(installed>=2?.79:manual&&installed?.9:1);
  d.shift508=d.coast
 }
 const phase=d.coast/Math.max(.001,d.shift508||0);
 d.coast=Math.max(0,d.coast-dt);
 const first=next===1&&fw>0?cl(v/(motorCycle(c)?5:3.5),0,1):1;
 const clutch=manual?Math.min(.68+.32*first,1-phase*.79):1;
 d.clutch508=clutch;
 const transfer=manual?clutch:1-phase*(twin508(c)?.127:.316);
 const ratios=gears561(c);
 return transfer*(.74+.26*Math.sqrt(ratios[next]/ratios[1]))
}

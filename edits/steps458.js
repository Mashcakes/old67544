// A short source in world space. Distant or screened transients lose
// brightness first. Use the same camera axes as vehicles and dialogue.
function position458(pos,self=false){
 const x=pos.x-p.x,z=pos.z-p.z,d=Math.hypot(x,z),yaw=camYaw;
 const wall=self||d<1.1?1:p.lot?(roomLine213(p,pos)?1:.32):clearLine(p,pos,.076)?1:.22;
 const back=cl((z*cos(yaw)-x*sin(yaw))/Math.max(.85,d),0,1);
 const pan=cl((x*cos(yaw)+z*sin(yaw))/Math.max(self?1.86:.93,d),-.91,.91);
 const ride=!self&&p.ride&&car();
 const roof=ride&&!isOpenRide(ride)?(camMode===1?.21:.57):1;
 return {d,pan,lag:d/343,high:Math.sqrt(wall*roof)*(1-.3*back)/(1+d*.031),gain:roof*wall*(1-.18*back)*cl(1-d/16,0,1)/(1+.09*d*d)}
}
function sole458(a,side,m){
 if(!ctx||!a?.f||a.dead||a.ride||a.lot&&a.lot!==p?.lot||a.inCare||a.seated||a.down||a.gone||a.atRest||a.ward||!p||!G||!playing||!rate||watching||opt.muted||!opt.volume||!opt.steps221||document.hidden||ui.length||live134()||isBroadcast43()||liveMatch())return;
 const self=a===p;
 if(!self&&(dist(a,p)>15||p.lot&&a.lot!==p.lot&&!guests.includes(a)||rate>2))return;
 if(self&&(surf?.ride86||jump>0||exchange&&!exchange.walk))return;
 const f=a.f,time=ctx.currentTime,kit=kitFor221(),r=kit.random;
 const recent=kit.plants458??=new WeakMap();
 if(time<(recent.get(a)||0))return;
 const feet=self&&base349()?bare458:f.shoes,skin=feet===bare458;
 const heel=!skin&&heelGain(f)>0,block=feet===7||feet===10,boot=feet===3,shoe=feet===1;
 const reach=side?span383(f,m)*(f.height||1):0;
 const q=localPoint(a,side*.118*frameWidth(f)*(f.height||1),reach),pos=position458(q,self);
 if(pos.gain<.011)return;
 if(!self){
  // Several agents can step on the same tick. Limit the simultaneous
  // transients without holding old contacts over for a later frame.
  if(!(kit.window458>time)){kit.window458=time+.081;kit.crowd458=0}
  if(kit.crowd458>=4)return;
  kit.crowd458++
 }
 recent.set(a,time+(side?self?.061:.132:.109));
 const floor=floorSound221(q),[hz,grit,ring,duration]=contact221[floor];
 const soft=self&&quiet52,wet=floor==='water'||!p.lot&&G.air182?.street>.16&&!['sand','grass','earth'].includes(floor);
 const scale=opt.steps221*pos.gain*(self?1:.69)*(soft?.34:.6+.44*m)*(side?1:1.54)*r(.91,1.067);
 const pitch=r(.949,1.055)*cl(1/(f.height||1),.86,1.15),w=cl(.08+ring,0,1.15);
 const sound=(freq,g,len,delay=0,end=0,tone=.86)=>brush221(freq*pitch*(end?1:pos.high),g*scale,len,pos.pan,pos.lag+delay,end*pitch,tone);
 kit.reflect442=!!p.lot;
 try{
  // The heel and the ball land separately; yielding ground absorbs clicks.
  const toe=(heel?.102:shoe?.076:skin?.043:.061)*(1.23-.45*m);
  if(skin){
   sound(hz*.81,.021+.017*ring,duration*.8,0,hz*.39);
   sound(508,.091,.073,0,0,.56);sound(1160,.093*w,.074,toe,0,.51);
   sound(270,.027*w,.063,toe,107)
  }else{
   sound(hz*(boot?.79:heel?1.16:1),(.026+.024*ring)*(boot?1.34:feet===4?.72:1),duration,0,hz*(boot?.38:.56));
   if(heel){
    sound(block?1630:2984,.202*w,.055,0,0,1.6);
    sound(block?463:787,.059*w,.076,.002,block?259:566);
    sound(1180,.115*w,.064,toe)
   }else if(boot||shoe){
    sound(boot?742:1880,.157*w,.08);sound(boot?394:921,.093*w,.106,toe)
   }else sound(feet===4?526:781,feet===4?.044:.074,.103,toe,0,.55)
  }
  sound(grit,(skin?.067:feet===4?.082:.108)*(1.18-.37*ring),duration*.97,.012,0,.67);
  if(wet)sound(1880,floor==='water'?.195:.052,.228,.019,0,.62);
  if(side<0&&needsCrutches(a))sound(1432,.144,.094,.092);
  if(self&&!base349())rustle221(scale*.57,pos.pan*.65,.044)
 }finally{kit.reflect442=false}
}

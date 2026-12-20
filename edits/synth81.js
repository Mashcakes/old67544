// Instrument layers share the sequencer clock. All amplitude envelopes
// decay on the audio clock; the city clock only controls programming.
function string81(hz,seconds,voice,level,t,out=musicIn80){
 if(!level||!Number.isFinite(hz))return;
 const partial=(n,k,span=1,off=0,type='sine',start=1)=>note(hz*n*start,hz*n,Math.min(1.9,seconds*span),type,level*k,t+off,out);
 switch(voice){
  case 'nylon':case 'pluck':partial(1,.86,1.7,0,'triangle',1.004);partial(2.006,.36,.73,.003);partial(3,.21,.38);rattle(t,.044,level*.098,2200,out);break;
  case 'felt':partial(1,.88,2.5);partial(1.003,.21,2,.006);partial(2,.26,1.25);partial(3.017,.12,.51);break;
  case 'tine':partial(1,.85,1.96);partial(2,.42,.68);partial(3.99,.24,.33);partial(1.008,.22,1.94,.011);break;
  case 'bell':partial(1,.8,1.66);partial(2.76,.34,.95);partial(4.18,.16,.45);break;
  case 'organ':partial(.5,.38,2.14);partial(1,.68,2.06);partial(1.5,.25,1.91);partial(2,.37,1.91);break;
  case 'round':partial(1,1.16,1.2,0,'sine',1.024);partial(2,.21,.96);break;
  case 'pick':partial(1,.84,.97,0,'triangle');partial(2,.23,.54);partial(3,.083,.39,0,'triangle',1.03);break;
  case 'wood':partial(1,.9,1.02,0,'triangle',1.03);partial(2,.36,.74);rattle(t,.084,level*.071,688,out);break;
  default:partial(1,['square','sawtooth'].includes(voice)?.42:1,1,0,voice)
 }
}
function drum81(k,kit,t,v,long=false,out=musicIn80){
 if(!v)return;
 const thunk=(f,to,d,m,delay=0)=>note(f,to,d,'sine',v*m,t+delay,out),air=(d,m,f,delay=0)=>rattle(t+delay,d,v*m,f,out);
 if(k===2){
  thunk([154,164,103,194][kit],[47,35,53,41][kit],[.25,.48,.184,.31][kit],1);air(.037,.17,kit===3?3200:1820);
  if(kit===0)thunk(85,60,.157,.46);if(kit===3)thunk(277,72,.09,.51)
 }else if(k===3){
  if(kit===2){air(.144,.68,3800);air(.12,.61,4990,.036);thunk(208,176,.091,.36)}
  else if(kit===3){for(const dl of [0,.013,.028])air(.072,.92,1330,dl);air(.144,.52,2120,.035)}
  else{air(.121,1,kit?2530:1490);thunk(223,148,.142,.66);thunk(312,197,.071,.34);if(!kit)air(.103,.52,5110,.012)}
 }else{
  air(long?.142:.051,kit===2?.64:.89,kit===2?5400:7120);air(long?.128:.034,.42,9080);
  if(kit===0||kit===3)thunk(4380,4018,.033,.13)
 }
}
function preview81(d,lane,n){
 init();if(!ctx||opt.muted)return;
 const gain=music49().volume*.0013;
 if(lane<2)string81(frequency49(n,d)*(lane?.25:1),.31,lane?bassTone81[d.bass81]:d.voice,gain,0,master);
 else drum81(lane,d.kit81,0,gain*(n===2?1.34:1),false,master)
}
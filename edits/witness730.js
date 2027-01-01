// Keep sensory evidence separate from confidence and recognition. These
// decisions never create an observer or an accusation without a sight line.
function notices730(a,q,level,x){
 const {mine,off,direct,opt,near,lot,staff}=x;
 if(!mine||direct||opt.after536||!opt.act730)return true;
 if(!off&&callerBusy(a)&&!opt.alarm730)return false;
 const looking=cos(ad(a.a||0,angle(a,q))),dark=!lot&&(G.h<5.8||G.h>20),far=near>7;
 if((a.asleep||a.sleeping||a.atRest)&&!opt.alarm730)return false;
 if(opt.act730==='tamper'&&car()!==opt.vehicle){
  const face=aware(a,p,lot,off?30:19)&&view510(a,p,null,false,!!x.r?.met,lot);
  x.sight.outfit=!!face?.outfit;x.sight.person=!!face?.person
 }
 if(off||opt.alarm730||level>=3||near<=2.4)return true;
 if(looking<-.38&&near>4.5&&level<2)return false;
 const chance=1-(looking<0?.46:0)-(far?.24:0)-(dark&&far?.23:0)-(x.driver?.19:0)+(staff?.15:0)+(level-1)*.19;
 return Math.random()<cl(chance,.09,1)
}
function wouldCall730(a,original,level,x){
 const {mine,off,direct,opt,staff,near,sight,r,f}=x;
 if(!mine||off||direct||opt.after536||!opt.act730)return original;
 if(callerBusy(a))return false;
 if(staff||opt.alarm730&&near<6)return true;
 const friend=r?.met&&r.trust>=55&&sight.person;
 const chance=.29+level*.127+(f.personality[4]-5)*.042+(near<5?.14:0)+(opt.alarm730?.24:0)+(opt.act730==='tamper'?.1:0)-(x.driver?.14:0)-(friend&&level<2?.32:0);
 return Math.random()<cl(chance,.08,.96)
}
function behavior730(a,call,level,q,x){
 if(callerBusy(a))return;
 const threat=level>=2||x.mine&&p.armed,shy=a.f.personality[2]<4,near=x.near<=5.8,staff=x.staff;
 const known=x.r?.met&&x.sight.person,alarm=x.opt.alarm730,carEvent=['tamper','vehicle'].includes(x.opt.act730),door=x.opt.act730==='door';
 const retreat=!a.seated&&!a.lot&&(threat||shy&&near&&!staff),speak=near&&(staff||!shy||known)||alarm;
 let shout='';
 if(threat)shout=near?pick(['Back up!','Get away from there!','Everyone, get back!']):'';
 else if(known&&x.r.trust>=45&&speak)shout=carEvent?'Hey, is that your car?':'What are you doing?';
 else if(staff)shout=door?'That door is off limits.':carEvent?'Do you have the keys?':'Stop. You can’t do that here.';
 else if(speak)shout=alarm?'Whose alarm is that?':carEvent?pick(['Is that your car?','Hey, leave that car alone!','Does anyone know the owner?']):door?'Someone’s at the door!':pick(['Hey! Cut it out!','What’s going on over there?','Are you okay?']);
 a.reactUntil=worldTime+(retreat?1.55:call?2.6:3.4);a.shout=shout;
 a.react=threat?'hands':shout?'talk':'listen';
 if(!a.seated){a.a=angle(a,q);a.pause=retreat?worldTime+.36:a.reactUntil;a.motion=0}
 if(retreat)a.flee=worldTime+(threat?9:4.4);
 if(x.known)a.memory=threat?'I got out of the way.':carEvent?'I saw someone at a car.':door?'I heard someone at the door.':'I saw what happened.'
}
const alarmNote730=id=>({id:'monitor730:'+id,name:'Monitored entry',call:true,person:false,outfit:false,vehicle:false,unit:false,remote:true});
const heard730=new WeakMap();
function tamper730(c,label){
 const alarm=hasGuard730(c,1),recent=heard730.get(c);
 if(recent?.who===p&&recent.until>worldTime)return;
 heard730.set(c,{who:p,until:worldTime+6});
 if(alarm){Sound.play('alert');if(!p.lot)toast('Vehicle alarm · '+CAR[c.type].n,'var(--gold)')}
 if(c.own)return;
 const notes=observeCrime(p,1,{vehicle:c,lot:p.lot,act730:'tamper',alarm730:alarm});
 if(notes.some(s=>s.call))changeHeat(1,'Vehicle tampering',{vehicle:c,statements:notes});
 else if(notes.length)recordCase('Incident',label,'Observed · no call yet')
}

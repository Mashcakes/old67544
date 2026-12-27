// Slip is heading minus direction of travel. Distances are metres, angles
// radians. Work with tire forces per unit mass so yaw inertia is I / mass.
const nose538={4:.554,10:.542,13:.444,14:.507,16:.536,18:.39,19:.503,27:.482,28:.515,30:.535,34:.514,35:.407,39:.564,45:.402,48:.508};
function rolling538(c,i){
 const d=driving;if(!d||d.id!==c.id||c.s<=3||roadTrip())return 1;
 const axle=axle44(c),back=i>=2,driven=back?axle!=='FWD':axle!=='RWD';
 return (back?1-(d.lock538||0):1)*(driven?1+(d.spin538||0):1)
}
function scrub538(c,i){
 const d=driving;if(!d||d.id!==c.id||c.s<=3||roadTrip())return 0;
 return (i<2?d.front538:d.back538)||0
}
function balance538(c,d,dt,old,steer,yawMax,drift,grip,fw,feel,hand,axle){
 const v=c.s,front=axle==='FWD',rear=axle==='RWD',sport=sport44(c),high=trail44(c)||CAR[c.type].h>1.89;
 const model=CAR[c.type],base=layout434(c).base;
 const nose=nose538[c.type]??(front?.602:rear?.526:.557),lf=base*(1-nose),lr=base*nose;
 const inertia=(model.l*(sport?.262:high?.293:.278))**2;
 const contact=cl(support535(c)?.load??1,0,1),available=cl(grip,.01,1.54)*(sport?11.46:high?9.47:10.47)*feel[3];
 const ax=cl((v-old)/dt,-12,9),drive=c.braking?0:cl(fw,0,1),power=Math.max(0,ax);
 const sportSlip=cl((feel[4]-.79)/.87,0,1),lsd=rear&&c.build?.trans>=3;
 const frontDrive=front?1:rear?0:axle==='4×4'?.48:.52-(sport?.17:.046)*sportSlip;
 // Under braking the rear axle is light. The service brake uses both
 // axles. The handbrake stops the rear wheels, not all four tires.
 const transfer=cl(ax*(high?.71:sport?.46:.54)/(9.81*base),-.18,.15);
 const fz=cl(nose-transfer,.27,.78),fzF=fz*available,fzR=(1-fz)*available;
 const fxF=power*frontDrive+(hand?0:Math.min(0,ax)*.69),fxR=ax-fxF;
 const utilF=abs(fxF)/(fzF+.01),utilR=abs(fxR)/(fzR+.01);
 const turn=cl(abs(steer)/Math.max(.1,yawMax),0,1);
 const throttle=drive*(rear?1:front?0:.29),stress=cl(Math.max(turn,abs(c.slip||0)*6),0,1);
 const kick=throttle*stress*cl((utilR-.41)*1.8,0,1);
 const traction=cl((front?.08:rear?sport?.44:.25:.19)+.55*sportSlip+(lsd?.07:0),0,1);
 const speed=easeBody((v-3)/4.7),rack=c.steer||0;
 const tractionF=cl(utilF,0,.945),tractionR=cl(utilR,0,.69+traction*.26);
 const frontCap=fzF*Math.sqrt(1-tractionF*tractionF)*(front?.927:.966);
 const rearCap=fzR*Math.sqrt(1-tractionR*tractionR);
 const stiff=cl(1+(c.build?.chassis||0)*.055+(c.build?.compound==='summer'?.059:0),1,1.25);
 const slopeF=(sport?11.76:high?9:10.5)*stiff,slopeR=(sport?13.28:high?10.7:12.2)*stiff;
 let yaw=d.yaw532||0,beta=c.slip||0,lock=d.lock538||0;
 let heading=0,path=0,loss=0,scrubF=0,scrubR=0;
 // Short substeps also keep a reversal on a slow frame from turning the
 // direction of motion through the entire new steering angle in one step.
 const count=cl(Math.ceil(dt*100),1,12),h=dt/count;
 const pressure=1-Math.exp(-h*(hand?32:14)),requested=hand?speed:0;
 for(let j=0;j<count;j++){
  lock+=pressure*(requested-lock);
  const sn=sin(beta),cs=cos(beta),forward=v*cs,side=v*sn;
  const af=rack+Math.atan2(side-lf*yaw,forward),ar=Math.atan2(side+lr*yaw,forward);
  const slide=easeBody((abs(ar)-.09)/.27);
  const loose=throttle*slide*traction;
  const fyF=frontCap*Math.tanh(af*slopeF)*(1-.08*easeBody((abs(af)-.19)/.32));
  const fyR=rearCap*Math.tanh(ar*slopeR)*(1-.795*lock)*(1-.64*loose);
  const noseForce=fyF*cos(rack)+fxF*sin(rack);
  const lateral=(noseForce+fyR)*cs+(ax-fyF*sin(rack))*sn;
  const roadYaw=lateral/v;
  // Tire aligning moment and stability control. Less intervention with
  // the sport maps. No correction to the direction of travel in the air.
  const oppose=cl(-rack*beta*18,0,1),large=easeBody((abs(beta)-.34)/.34);
  const damp=.51+.17*high+.25*(1-traction)+(2.5+4*(1-drive))*oppose*(beta*yaw>0?1:.21);
  const align=(1-.5*lock)*((.69+4.4*(1-traction)+1.4*(1-drive))*(1-.81*loose)+large*7.3);
  const moment=(lf*noseForce-lr*fyR)/inertia;
  const rot=moment+contact*(drift*4.8-damp*yaw-beta*align);
  const bound=Math.min(2.08,yawMax*(1.06+.37*kick)+.36*lock+.14*slide);
  const prev=yaw;
  yaw=cl(yaw+rot*h,-bound,bound);
  const rolling=cl(steer+drift,-yawMax,yawMax);
  yaw=mix(rolling,yaw,speed);
  const change=(prev+yaw)*h*.5;
  const next=cl((beta+change-roadYaw*h)*Math.exp(-h*(1-speed)*10),-.78,.78);
  path+=heading+(change-next-beta)*.5;heading+=change;beta=next;
  loss+=h*(abs(fyF*sin(af))+abs(fyR*sin(ar)))*.84;
  scrubF+=cl((abs(af)-.103)*3.6+Math.max(0,utilF-.88),0,1);
  scrubR+=cl((abs(ar)-.115)*3.9+lock*.82+Math.max(0,utilR-.83),0,1)
 }
 const heat=cl((abs(beta)-.065)*3.9,0,1),spin=cl(speed*drive*(rear?(.068*kick+.31*traction*heat):front?.073*scrubF/count:.11*heat),0,.39);
 d.spin538=mix(d.spin538||0,spin,1-Math.exp(-dt*(drive?9:15)));
 d.line538=path/count;d.lock538=lock;d.yaw532=yaw;c.slip=beta;
 d.front538=contact*speed*scrubF/count;d.back538=contact*speed*scrubR/count;
 d.skate538=heat*contact;
 c.s=Math.max(0,v-speed*(loss+dt*(2.4*d.spin538+Math.max(0,power-available))));
 return heading
}
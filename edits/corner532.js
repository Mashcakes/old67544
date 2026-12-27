// Heading and travel are distinct. Brake and drive forces consume tire
// capacity before lateral acceleration. The existing wheelbase, rack,
// mode, tire and damage values feed both the turn and the slide.
function corner532(c,dt,old,steer,yawMax,drift,grip,fw,feel,hand){
 const d=controlsFor(c),v=abs(c.s),speed=cl((v-2.2)/7,0,1),axle=axle44(c);
 const front=axle==='FWD',rear=axle==='RWD',high=trail44(c)||CAR[c.type].h>1.89;
 const thrust=cl(fw,0,1),ax=cl(abs(v-old)/(Math.max(.0001,dt)*9.81*Math.max(.32,grip)),0,1);
 const lateral=Math.sqrt(1-(hand?.4:.71)*ax*ax);
 const cap=yawMax*lateral*(sport44(c)?.94:high?.76:.837);
 const yaw=steer*(1-(front?.115:rear?0:.044)*thrust*speed);
 const demand=abs(yaw)/Math.max(.05,cap),turn=cl(demand,0,1)*speed,wet=cl(1-grip,0,.63);
 const power=thrust*turn*cl((demand-.52)/.72,0,1)*(rear?.158:front?.012:.058);
 const slide=(power*(.55+wet*2)+wet*turn*.27+(hand?.41*turn:0))*feel[4];
 const desired=cl(yaw,-cap,cap)*(1+cl(slide*.84,0,.38))+drift*cl(c.s/9,-1,1);
 // Preserve momentum when the steering reverses. Opposite lock arrests
 // rotation sooner; simply releasing the wheel is not an instant recovery.
 const counter=(c.slip||0)*yaw<0,follow=counter?13:high?6.5:sport44(c)?10.8:8.8;
 const spin=d.yaw532=mix(d.yaw532||0,cl(desired,-1.97,1.97),1-Math.exp(-dt*(v<3?24:follow)));
 const tail=cl(slide+.044*turn*cl(demand-1,0,1),0,.61)*Math.sign(spin);
 const gain=v<4?17:counter?8.5:hand?5.8:rear?3.96:5.25;
 c.slip=mix(c.slip||0,tail,1-Math.exp(-dt*gain));
 if(v<.16){d.yaw532=c.slip=0;return 0}
 return spin*dt
}

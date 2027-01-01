// No random draw per frame. The same person's preferences also apply to
// a walking preview and to a reloaded life, independent of camera speed.
const profiles709=new WeakMap();
function profile709(f){
 const stride=walkProfile(f),age=f.age||28,heel=heelGain(f),active=f.personality?.[2]??5,open=f.personality?.[1]??5;
 const trained=(historySkills[f.background]?.[1]==='body'||f.trait==='athlete'||f.likes?.includes('Sports'))?1:0;
 const reach=legBias48(f),energy=f.expressive??5,drive=f.assertive??5;
 let v=profiles709.get(f);
 if(v&&v.stride===stride&&v.age===age&&v.heel===heel&&v.active===active&&v.open===open&&v.reach0===reach&&v.drive0===drive&&v.energy===energy&&v.trained===trained)return v;
 const careful=cl((age-49)*.012+heel*.06,0,.87),urge=(active-5)*.022+trained*.084+(drive-5)*.014;
 v={stride,age,heel,active,open,reach0:reach,drive0:drive,energy,trained,
  reach:cl(1+.52*reach+(stride[2]-1)*.45+urge*.24-careful*.111,.86,1.068),
  drive:cl(1+.34*(stride[4]-1)+urge*.45+.012*(energy-5)-.21*careful,.72,1.19),
  kick:cl(.97+.52*urge+.13*(stride[3]-1)-.3*careful,.66,1.12),
  lean:cl(.137+.32*urge+.32*stride[7]-.038*careful,.074,.218),
  cross:cl(.23+(open-5)*.013+.032*trained,.14,.34)};
 profiles709.set(f,v);return v
}
function recover709(f,t,u,m,side,foot,knee,ground){
 const r=profile709(f),w=easeBody(portion(m,.66,.94)),speed=portion(m,.72,1),s=span383(f,m);
 // During support only add a constant offset: the sole remains still in
 // world space. In flight keep traveling backwards briefly after toe-off,
 // then fold the heel underneath before reaching out for the next landing.
 const push=sin(PI*u),curve=sin(TAU*u),offset=.025+.041*speed;
 foot[2]=mix(foot[2],s*(1-2*easeBody(u))+.155*curve+offset,w);
 if(!u)foot[2]=sole383(f,m,t)+offset*w;
 foot[0]*=1-w*(.27-.07*push);knee[0]*=1-w*.105;
 if(u>0){
  const rise=(.197+.178*speed)*r.kick*push*(1+.56*cos(PI*u));
  foot[1]=mix(foot[1],ground+rise,w);
  const tilt=w*push*(.39+.49*speed)*(.62+1.24*cos(PI*u));
  foot[3]=cl(tilt,-(foot[1]-ground)*4.25,(foot[1]-ground)*4.25)
 }
}
function drive709(r,phase,side,m,e,h,x,should){
 const w=easeBody(portion(m,.66,.94)),effort=portion(m,.72,1);
 const wave=side*sin(phase+PI*(.5-contact383(m))-.09);
 const angle=.106+wave*(.55+.298*effort)*r.drive;
 const front=angle-(1.24+.24*effort-.18*wave),lift=should-.023;
 const ez=.296*sin(angle),ey=lift-.294*cos(angle),pull=.5-wave*.5;
 e[0]=mix(e[0],x*(1.056+.083*wave),w);e[1]=mix(e[1],ey,w);e[2]=mix(e[2],ez,w);
 h[0]=mix(h[0],x*(1.025-pull*r.cross),w);h[1]=mix(h[1],ey-.28*cos(front),w);h[2]=mix(h[2],ez+.279*sin(front),w)
}
function previewRun709(){editModel=clone(p.f);show('look',{motion709:true,styleTab:'motion',pose:'run',owned:true})}

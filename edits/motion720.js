function recover709(f,t,u,m,side,foot,knee,ground){
 const r=profile709(f),w=easeBody(portion(m,.66,.95)),speed=portion(m,.68,1),s=span383(f,m);
 // Only the recovery phase can depart from the measured plant. A short
 // follow-through leads into flexion, extension and the next foot strike.
 const offset=.018+.026*speed;
 foot[2]=sole383(f,m,t)+offset*w;
 foot[0]*=1-.22*w;knee[0]*=1-.12*w;
 if(u<=0)return;
 const swing=sin(PI*u),k=cos(PI*u),arc=s*cl((1-contact383(m))/contact383(m),1,3.4);
 foot[2]+=w*swing*k*arc*(.36+.24*k);
 const lift=(.159+.164*speed)*r.kick*swing*(1+.58*k)*(.87+.13*swing);
 foot[1]=mix(foot[1],ground+lift,w);
 const tilt=w*swing*(.38+.45*speed)*(.55+1.16*k);
 foot[3]=cl(tilt,-.21,Math.max(0,(foot[1]-ground)*3.87))
}
function drive709(r,phase,side,m,e,h,x,should){
 const w=easeBody(portion(m,.66,.93)),effort=portion(m,.72,1);
 // The hand reaches forward with the opposite knee, not the same foot.
 const back=side*sin(phase+PI*(.5-contact383(m))-.083),pump=cl(r.drive,.82,1.13);
 const angle=.141+back*(.51+.211*effort)*pump;
 const fore=angle-(1.31+.19*effort-.174*back),lift=should-.023;
 const ez=.285*sin(angle),ey=lift-.287*cos(angle),inward=(1-back)*.5;
 e[0]=mix(e[0],x*(1.041+.059*back),w);e[1]=mix(e[1],ey,w);e[2]=mix(e[2],ez,w);
 h[0]=mix(h[0],x*(1.04-inward*r.cross),w);h[1]=mix(h[1],ey-.266*cos(fore),w);h[2]=mix(h[2],ez+.267*sin(fore),w)
}

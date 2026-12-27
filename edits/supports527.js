// The tips advance with the protected side. During support the good leg
// swings through. Each hand and its handle use one joint, even at rest.
function support527(phase,motion,body,pose){
 const affected=v=>v?.loss&&!v.device?101:v?.pain||0;
 const weaker=affected(body?.parts?.[4])>affected(body?.parts?.[5])?-1:1;
 const a=mod(phase-PI*.5,TAU)/TAU,weight=cl(motion*2.1,0,1);
 const stride=t=>{
  const q=cl((t-.58)/.42,0,1);
  return {z:(t<=.58?t-.29:.29-.58*easeBody(q))*weight,lift:sin(q*PI)**2*weight}
 };
 const tips=stride(a),foot=stride(mod(a+.5,1));
 return {weaker,tips,foot,transfer:foot.lift,weight,pose}
}
function leg527(k,f,hip){
 const dy=hip-f[1],d=Math.max(.15,Math.hypot(dy,f[2]));
 const bend=Math.sqrt(Math.max(.002,.377**2-d*d/4));
 k[1]=mix(f[1],hip,.505)-bend*f[2]/d;k[2]=f[2]*.5-bend*dy/d
}
function limp527(m,side,k,f,hip){
 const weak=m.weaker===side,g=weak?m.tips:m.foot;
 // Replace the walking lift; adding to it would lift the planted foot.
 f[2]=weak?.088+g.z*.54:g.z;f[1]=.118+(weak?.045+.074*g.lift+.029*m.transfer:.156*g.lift);
 leg527(k,f,hip)
}
function tread527(m,side,k,f,hip,h,aid){
 const v=m.stair527,u=(v.t*run484-.525)/.31,t=v.seg==='up'?u:19-u;
 const n=Math.floor(t+.5),a=t+.5-n,swing=side===(n%2?-1:1),d=swing?n-1+2*easeBody(a):n;
 const footLevel=swing?mix(level527(n-1),level527(n+1),easeBody(a)):level527(n);
 const sign=Math.sign(m.x||1)*(v.seg==='up'?1:-1);
 f[2]=.04-(d-t)*.31*sign*sin(m.a)/h;
 f[1]=.116+(footLevel-level527(t))/h+(swing?.144*sin(PI*a)**2:0);
 if(aid&&side===aid.weaker)f[1]+=.041;
 leg527(k,f,hip)
}
function grip527(m,s,shoulder,w,e,h,bob){
 const x=s*(shoulder+.058*w),z=m.tips.z-.102,step=m.pose?.stair527;
 const lift=.095*m.tips.lift,base=step?.025:0;
 const pad=[x,1.19+bob+lift*.3,.016],tip=[x+s*.084,.046+lift+base,z],hinge=[x+s*.017,.757+lift*.53,mix(pad[2],z,.45)];
 h[0]=x+s*.017;h[1]=.895+bob*.46+lift*.59;h[2]=mix(pad[2],z,.35)-.044;
 e[0]=x+s*.089;e[1]=1.105+bob*.52+lift*.41;e[2]=.111+z*.12;
 const metal='#abc1cd',rubber='#334458';
 link(hinge,tip,.023,metal,.021,7);link(tip,[tip[0],tip[1]-.04,tip[2]],.033,rubber,.038,7);
 for(const dir of [-1,1]){
  const grip=[h[0],h[1],h[2]+dir*.091];
  link([x,pad[1],pad[2]+dir*.122],grip,.021,metal,.018,6);link(grip,hinge,.017,metal,.02,6)
 }
 link([x,pad[1],-.126],[x,pad[1],.147],.043,rubber,.043,7);
 link([h[0],h[1],h[2]-.095],[h[0],h[1],h[2]+.095],.028,rubber,.028,7)
}

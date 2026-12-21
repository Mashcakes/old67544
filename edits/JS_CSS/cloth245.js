// Visible outer garments move over an opaque lounge base. Use joint-relative
// folds so the cuffs follow the actor even on a rotated, seated pose.
function adjust245(a,f,m){
 const u=m.u;f.shoes=a.f.shoes;
 const k=mix(0,1,easeBody(portion(u,.03,.177))*easeBody(portion(1-u,.03,.155)));
 if(k<.08)return;
 const skirt=[5,7,9,12,13,19,27,29,36,37,42,44,48,50,55,58,64,75,robe245].includes(f.look);
 if(skirt){if(seatedVisit(a)&&k>.45)f.look=7;return}
 const jacket=[0,2,3,6,8,14,20,21,23,25,34,38,43,46,47,49,52,74,76].includes(f.look);
 if(jacket&&k>.24){f.look=1;f.pal.shirt=a.f.pal.accent}
 if(!seatedVisit(a))return;
 const short=[15,24,30,31,61,67,71,73,77].includes(a.f.look);
 f.cuff245={k,c:a.f.pal.pants,short};f.look=15;f.pal.pants='#303647'
}
function gather245(f,knee,foot,w){
 const {k,c,short}=f.cuff245;
 const around=t=>knee.map((x,i)=>mix(x,foot[i],t));
 const low=short?.61:.97,top=-.04+(short?.39:.58)*k;
 link(around(top),around(low),.117*w,c,.093*w,8);
 for(let i=0;i<3;i++){
  const a=top+.073*i;
  link(around(a),around(a+.061),(.129-i*.005)*w,tint(c,[.61,1.16,.9][i]),(.129-i*.005)*w,9)
 }
}
function bathroom245(m){
 const u=m.u;if(u<.04||u>.96)return;
 const t=easeBody(portion(u,.716,.78))*easeBody(portion(1-u,.14,.21));
 // Cistern lever, wall bracket and paper roll. No freestanding curtain.
 box(.208,.912-t*.032,-.35,.108,.032,.051,'#959fa4');
 box(-.434,.659,-.321,.026,.166,.044,'#576168');
 box(-.434,.752,-.25,.029,.032,.183,'#899698');
 oval(-.392,.715,-.17,.074,.083,.083,'#ede9d9',8);
 if(t>0)ring(0,.49,.086,.082+.052*t,.012,'#b2dedc',14,.72)
}
function folded245(f,m,bath){
 const t=m.f,b=furnPos(t);tr(b.x,b.z,t.r*PI/2);
 const x=bath?-.469:.394,z=bath?.514:.602,y=bath?.738:.036;
 if(bath){box(x,y-.021,z,.402,.024,.272,'#977357');box(x-.143,y-.18,z,.05,.17,.049,'#524948')}
 box(x,y,z,.332,.051,.227,f.pal.pants);box(x,y+.048,z,.315,.058,.214,f.pal.shirt);
 box(x,y+.106,z,.285,.012,.038,f.pal.accent);tr()
}
function changeLayers245(a,f,m,q){
 const u=m.u;if(u<=.107||u>=.88)return;
 f.pal={...f.pal};f.private123=true;
 if(u>.214&&u<.72){f.look=15;f.shoes=5;f.pal.pants='#303647';f.pal.shirt='#cad4d1';f.pal.accent='#599895'}
 else if(u<.214)f.look=1;
 if(m.f)folded245(u<.47?q.changing:a.f,m,false)
}
function robeTrim245(f,y,w,sit){
 const c=f.pal.accent;
 for(const s of [-1,1]){
  link([s*.119*w,y+.45,-.111],[-s*.07*w,y+.044,-.202],.019,c,.018,6);
  if(!sit)box(s*.176*w,y-.245,-.204,.119*w,.102,.022,tint(f.pal.shirt,.82))
 }
 box(.059*w,y-.096,-.213,.037,.112,.023,c)
}
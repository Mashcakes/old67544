function rhythmArm(f,s,h,e,y,t,w){
 const k=(f.expressive??5)*.049+.39,v=sin(t+s*1.8),j=cos(t*.5+s);
 e[0]=s*w*(.29+.087*k+.077*v);e[1]=1.12+y+k*.16*j;e[2]=-.09-.13*v;
 h[0]=s*w*(.26+.104*j);h[1]=1.23+y+k*(.18+.36*sin(t*.5+s*PI*.5));h[2]=-.22-.13*cos(t+s)
}
function seasonHair(f,y,sw,simple){
 const c=f.pal.hair,sun=tint(c,1.18),h=f.hair,accent=f.pal.accent,delta=.032*sw+.007*sin(realTime*1.86);
 if(h===24||h===25){
  const shag=h===25;oval(0,y+.046,.112,.194,.204,.139,c,9);
  for(const s of [-1,1]){
   link([s*.017,y+.221,-.089],[s*.144,y+.136,-.165],.061,c,.036,7);
   link([s*.144,y+.145,-.161],[s*.184,y+(shag?.011:-.046),-.11],.047,c,.022,7);
   for(let j=0;j<3;j++){
    let z=-.068+j*.071;link([s*.135,y+.16,z],[s*.177,y-.062,z+.03],.058,c,.062,7);
    link([s*.177,y-.048,z+.029],[s*(shag?.232:.185)+delta,y-(shag?.119+j*.031:.294-j*.022),z+.051],.057,j===1?sun:c,.022,7)
   }
  }
  if(shag)for(let j=-2;j<=2;j++)link([j*.041,y+.209,-.112],[(j-.49)*.039,y+.107+abs(j)*.014,-.181],.033,c,.014,5)
 }else if(h===26){
  oval(0,y+.204,.14,.122,.114,.116,c,10);box(0,y+.125,.235,.095,.052,.055,accent);
  for(const s of [-1,1]){oval(s*.087,y+.143,.218,.067,.053,.045,accent,6);link([s*.029,y+.111,.235],[s*.072+delta,y-.111,.26],.024,accent,.034,5)}
 }else if(h===27){
  oval(0,y+.189,-.009,.185,.074,.17,c,9);
  for(let i=0;i<10;i++){const a=i*PI/5;oval(.134*cos(a),y+.197,.132*sin(a),.059,.058,.059,i%3?c:sun,6)}
 }else if(h===28){
  for(let i=0;i<9;i++){
   let a=-.57+i*.538,x=.172*cos(a),z=.19*sin(a),pt=[x*.81,y+.183,z*.83];
   for(let j=0;j<(simple?2:6);j++){
    const t=(j+1)/(simple?2:6),q=[x*(1+.2*t)+t*delta+.008*sin(i+j*3),y+.18-t*(.416+.031*(i%3)),z+.028*t];
    link(pt,q,.033,j%2?c:sun,.027,6);pt=q
   }
   if(i%2)oval(pt[0],pt[1],pt[2],.032,.027,.031,accent,6)
  }
 }else for(const s of [-1,1]){
  const x=s*.177;oval(x,y+.214,.064,.146,.135,.14,c,8);
  if(!simple)for(let i=0;i<7;i++)oval(x+.1*sin(i*.9),y+.222+.091*cos(i*.9),.028,.062,.061,.07,i%2?c:sun,6);
  link([s*.088,y+.21,0],[s*.147,y+.152,0],.019,accent,.015,5)
 }
}
function seasonAccents(f,y,sw){
 const a=f.pal.accent;
 if(f.jewel===9)for(const s of [-1,1]){
  const x=s*.186+sw*.014;link([s*.17,y-.015,-.044],[x,y-.098,-.059],.006,'#efd291',.006,5);
  for(let j=0;j<5;j++)link([x,y-.101,-.06],[x+.036*cos(j*1.257),y-.101+.036*sin(j*1.257),-.06],.01,'#ffd17f',.004,4)
 }else if(f.jewel===10){
  const high=Math.max(.236,Math.min(.35,hairRise(f)+.022));
  for(let i=0;i<10;i++){
   const p=k=>[.205*cos(k*PI*.1),y+.018+high*sin(k*PI*.1),-.059];link(p(i),p(i+1),.024,a,.021,7)
  }
  oval(.152,y+.175,-.073,.042,.048,.04,tint(a,1.14),7)
 }else if(f.jewel===11)for(let j=0;j<=10;j++)oval(.114*cos(j*.314),y-.185-.036*sin(j*.314),-.04-.113*sin(j*.314),.018,.019,.019,j%2?'#efe1cb':a,7);
 else for(let i=0;i<2;i++)link([-.184,y+.121+i*.026,-.091],[-.134,y+.14+i*.022,-.171],.01,i?a:'#e3c094',.012,5)
}
function seasonClothes(f,w,waist,should,shoulder,hip,hem,seated,simple){
 const n=f.look,a=f.pal.accent,c=f.pal.shirt,d=f.pal.pants;
 if(n===54||n===57){
  cylinder(0,should+.016,0,.152,.062,a,10,.118);for(let s of [-1,1])link([s*.109,should+.042,-.126],[s*.039,should-.051,-.173],.034,a,.022,6);
  if(n===57)for(let j=0;j<5;j++)box(0,should-.172-j*.047,-.156,(.381-j*.012)*w,.018,.022,j%2?d:a);
  else{box(-.12*w,should-.152,-.167,.123,.081,.017,'#f7edd7');box(-.12*w,should-.119,-.176,.086,.013,.006,a)}
 }else if(n===55||n===58){
  for(let s of [-1,1])link([s*.135,should+.041,-.145],[s*(n===55?-.172:0)*w,n===55?waist+.03:should-.137,-.181],.021,a,.019,5);
  tapered(0,waist-.028,0,.496*w,.071,.361,.46*w,.349,a);
  if(!seated)clothBand(hem+.012,hem+.045,.357*w,.238,.355*w,.233,a);
  if(n===55)for(let s of [-1,1])oval(-.177*w+s*.044,waist+.009,-.19,.049,.032,.037,a,6)
 }else{
  tapered(0,hip+.021,0,.51*w,.165,.337,.46*w,.353,c);
  for(const s of [-1,1]){
   box(s*.132*w,should-.19,-.159,.131*w,.118,.02,n===59?d:tint(c,.83));box(s*.132*w,should-.091,-.171,.131*w,.029,.018,a);
   if(n===59)link([s*.104,should+.05,-.116],[s*shoulder,should+.012,-.09],.031,a,.029,5)
  }
  box(0,waist-.041,-.18,.018,.45,.02,a);if(!simple&&n===56)for(let j=0;j<4;j++)box(0,should-j*.088,-.192,.027,.028,.011,'#f9ce78');
  if(n===59){box(0,hip+.045,0,.517*w,.052,.351,a);cylinder(0,should+.024,0,.148,.063,a,10,.13)}
 }
}
function expectingShape(f,y,w,c){
 const a=faceActors.get(f);if(!a||G?.preg?.adopt||G?.preg?.parent!==a.id)return;
 const k=familyProgress(G.preg);if(k<.28)return;
 oval(0,y+.034,-.114,.22*w,.164+.045*k,.073+.128*k,c,10)
}
function careHands(m,f,act,s,e,h,y,w){
 if(!m)return false;
 const {t,u,ease}=m,b=sin(t*6.8),c=cos(t*5.3),a=f.pal.accent,x=w*s;let el,hand;
 switch(act){
  case 'moisturize':case 'freshen':{
   const side=u<.5?-1:1,up=act==='freshen';
   el=s===side?[x*(up?.434:.311),y+(up?1.47:1.079),-.124]:[x*.196,y+1.104,-.282];
   hand=s===side?[x*.128,y+(up?1.664:1.18),-.391]:[side*w*(up?.266:.151+.089*b),y+(up?1.295+.025*b:1.166-.019*b),up?-.145:-.389+.083*b];break
  }
  case 'nailCare':el=[x*.305,1.048+y,-.15];hand=[s<0?-.036:.048+.015*b,y+1.227+(s>0?.041+.009*c:0),-.369-.02*b];break;
  case 'footRest':el=[x*.326,1.057+y,-.138];hand=[x*.156,.962+y,-.255];break;
  case 'photo':{const lift=easeBody(Math.min(u*3.4,(1-u)*4));el=[x*.344,y+1.114+.171*lift,-.148];hand=[s*.135,y+1.116+lift*.401,-.331+.026*lift];break}
  case 'unbox':el=[x*.328,1.073+y,-.15];hand=[s*.146,.993+y+.118*sin(u*PI),-.367];break;
  case 'prenatal':case 'babyPrep':el=[x*.297,y+1.077+.031*c,-.131];hand=[s*.087,y+1.057+.033*b+s*.048,-.314-.021*c];break;
  default:return false
 }
 for(let i=0;i<3;i++){h[i]=mix(h[i],hand[i],ease);e[i]=mix(e[i],el[i],ease)}
 if(s<0||ease<.41)return true;
 if(act==='freshen'||act==='nailCare'){cylinder(h[0],h[1]-.048,h[2]-.046,.031,.112,a,8);cylinder(h[0],h[1]+.066,h[2]-.046,.026,.028,'#fff2d6',7)}
 if(act==='unbox'){box(0,h[1]-.089,-.368,.275,.161,.208,a);box(0,h[1]-.09,-.369,.042,.167,.216,'#f9d490')}
 if(act==='footRest'&&m.bend>.6){box(0,.035,-.485,.562,.148,.443,'#78c4bc');box(0,.188,-.485,.535,.014,.408,'#c3eeeb')}
 if(act==='photo'){
  const z=h[2];box(0,h[1]-.083,z,.297,.174,.095,'#2b3141');box(0,h[1]+.059,z,.302,.023,.099,'#c3b8a5');
  link([0,h[1],z-.023],[0,h[1],z-.129],.079,'#161d25',.082,9);link([0,h[1],z-.126],[0,h[1],z-.136],.063,'#4f6877',.065,8);
  box(.097,h[1]+.027,z-.056,.061,.036,.022,abs(u-.56)<.035?'#fff':a)
 }
 if(act==='babyPrep'){oval(0,h[1]-.034,-.291,.149,.097,.113,'#86c1c4',8);box(0,h[1]-.114,-.324,.24,.031,.146,'#ecdbb6')}
 return true
}

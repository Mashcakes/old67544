// Keep flat facets in the Palmera style, but bevel the side seams and
// taper each course to the same section as the next. No stacked boxes.
function bodice148(y,waist,arm,should,d,c){
 let last;
 function row(h,w,r){
  const m=w*.767,t=r*.648;
  const v=[pt(-m,h,-r),pt(m,h,-r),pt(w,h,-t),pt(w,h,t),pt(m,h,r),pt(-m,h,r),pt(-w,h,t),pt(-w,h,-t)];
  if(last)for(let j=0;j<8;j++){const k=(j+1)&7;quad(last[j],last[k],v[k],v[j],c,[.918,.834,.75,.849,.93,.91,.818,.88][j])}
  last=v
 }
 row(y,waist*1.032,.145);row(y+.251,arm*.947,d*.498);row(should-.018,arm,.142);row(should+.018,arm*.874,.138);row(should+.058,.124,.109);
 polygon(last,c,1.062)
}
function stripe148(x,lo,hi,width,depth,c){
 const p=(i,h)=>pt(x+i*width,h,-depth);
 // A seam crosses the curve at the same heights as the fabric.
 const a=cl(hi-.193,lo,hi),b=cl(hi-.057,lo,hi);
 for(const [y,z] of [[lo,a],[a,b],[b,hi]])if(z>y)quad(p(-.5,y),p(.5,y),p(.5,z),p(-.5,z),c,.955)
}
function top148(f,h,y,waist,arm,w,simple){
 const {shirt,pants,accent}=f.pal,shade=tint(shirt,.66),stitch=tint(shirt,1.21),zip=f.look===77;
 if(f.look===74){
  stripe148(0,y-.024,h+.018,.057,.172,shade);
  for(const s of [-1,1]){
   const x=arm*s*.512;
   box(x,h-.182,-.169,.12*w,.102,.027,shade);box(x,h-.101,-.184,.128*w,.031,.018,stitch);
   if(!simple)box(x,h-.108,-.197,.017,.018,.011,accent)
  }
  if(!simple)for(let j=0;j<5;j++)cylinder(0,y+.026+j*.081,-.182,.01,.019,accent,6)
 }else if(f.look===75){
  stripe148(0,h-.132,h+.025,.041,.17,accent);
  tapered(0,y-.019,0,waist*2.4,.057,.37,waist*2.27,.358,accent);
  box(0,y-.009,-.193,.078,.033,.015,'#e4c276')
 }else if(f.look===76){
  stripe148(0,y+.091,h+.031,.146,.17,'#fcf2e5');
  for(const s of [-1,1]){
   const a=pt(s*arm*.69,h+.025,-.158),b=pt(s*arm*.47,h-.137,-.192),e=pt(0,y+.066,-.182);
   polygon([a,pt(s*arm*.64,h-.06,-.179),b,pt(.043*s,h-.113,-.196)],shade);
   polygon([b,e,pt(.038*s,h-.128,-.197)],shade);
   tapered(s*.041,h-.033,-.203,.071,.058,.025,.062,.031,accent,0,0,0)
  }
  box(0,h-.028,-.212,.035,.046,.031,tint(accent,.81));
  if(!simple)box(-.532*arm,h-.122,-.183,.075*w,.027,.015,'#f4f2eb');return
 }else{
  cylinder(0,h+.025,0,.143,.078,shade,10,.115);
  stripe148(0,h-.21,h+.047,.021,.179,accent);box(0,h-.087,-.194,.032,.047,.017,'#d0d7df');
  if(!simple)for(const s of [-1,1])link([s*arm*.9,h-.049,-.105],[s*.046,h-.145,-.187],.015,accent,.015,5);
  box(0,y-.007,0,waist*2.17,.06,.325,pants)
 }
 if(!zip)for(const s of [-1,1])polygon([pt(s*.111,h+.069,-.052),pt(s*.152,h+.007,-.167),pt(s*.046,h-.05,-.183),pt(s*.016,h+.03,-.161)],f.look===74?stitch:accent)
}
function salon148(f,y,sw,simple){
 const h=f.hair,c=f.pal.hair,lit=tint(c,1.175),dark=tint(c,.754);
 if(h===30){
  for(let i=0;i<6;i++){
   const x=-.135+.051*i;link([x,y+.14,-.147],[x+.028,y+.227-.015*abs(i-2),-.049],.033,i===1?lit:c,.047,7);
   if(!simple)link([x+.028,y+.224-.015*abs(i-2),-.051],[x*.68,y+.158,.134],.042,c,.029,6)
  }
 }else if(h===31){
  oval(0,y+.066,.128,.169,.172,.084,c,9);oval(0,y-.032,.216,.115,.099,.091,dark,8);
  if(!simple)for(let j=0;j<8;j++){const a=j*PI/4;oval(.085*cos(a),y-.025+.071*sin(a),.234,.042,.038,.046,j%2?c:lit,6)}
  box(0,y+.048,.242,.099,.026,.032,f.pal.accent)
 }else if(h===32){
  tapered(0,y-.167,.142,.379,.298,.143,.343,.161,c,0,0,-.044);
  for(const s of [-1,1]){
   for(let j=0;j<(simple?2:4);j++){
    const z=-.091+j*.071;link([s*.129,y+.166,z],[s*.172,y+.016,z-.012],.053,c,.049,6);
    link([s*.172,y+.026,z-.012],[s*(.155+j*.012)+.018*sw,y-.113-j*.018,z+.029],.052,j===0?lit:c,.031,6)
   }
   link([-.049,y+.218,-.078],[s*.143,y+.105,-.158],.036,c,.027,6)
  }
 }else{
  oval(0,y+.155,.052,.228,.166,.212,c,9);
  const n=simple?7:13;
  for(let i=0;i<n;i++){
   const a=i*TAU/n,x=.18*cos(a),z=.169*sin(a);
   oval(x,y+.177+.037*cos(3*a),z,.079,.09,.068,i%3?c:lit,6);
   if(!simple&&z>-.105)oval(1.032*x,y+.061,z,.071,.087,.065,dark,6)
  }
 }
}
function band148(f,y,audio){
 const k=f.hair,big=[3,6,12,18,29,33].includes(k),short=k<1;
 const ink=audio?'#252636':f.pal.accent,r=big?.222:short?.179:.194;
 // Fit the band to the scalp under the part, not the tip of a bun, curl or twist.
 const tall=short?(k<0?.188:.203):({1:.259,3:.245,6:.273,8:.356,12:.248,14:.237,18:.302,20:.241,23:.24,26:.237,28:.232,29:.235,31:.231})[k]??cl(hairRise(f)+.006,.231,.32);
 const z=[3,12,14,20,26,29].includes(k)?-.123:audio?-.024:-.075;
 const steps=[[r,.035,0],[r*.992,.106,z*.32],[r*.91,.159,z*.73],[r*.769,tall-.031,z],[r*.48,tall-.006,z],[0,tall,z]];
 for(const s of [-1,1])for(let j=1;j<steps.length;j++){
  const [x,h,d]=steps[j-1],[u,v,w]=steps[j];link([s*x,y+h,d],[s*u,y+v,w],audio?.016:.021,ink,audio?.016:.021,6)
 }
 for(const s of [-1,1])if(audio){
  oval(s*r,y+.019,-.003,.047,.088,.079,ink,7);oval(s*(r+.039),y+.016,-.004,.015,.058,.053,f.pal.accent,6)
 }else oval(s*r,y+.035,0,.019,.044,.034,ink,5)
}
function jewelry148(f,h){
 const j=f.jewel,c=f.pal.accent;
 if(j===3||j===6||j===13){
  for(let layer=0;layer<(j===6?2:1);layer++){
   const metal=j===13?'#d8deea':layer?'#daa653':'#f3cc83',tip=h-.113-layer*.062;
   for(const s of [-1,1]){
    const a=[.095*s,h+.061,-.052],b=[.089*s,h+.014,-.161],d=[.064*s,h-.046,-.193];
    link(a,b,.007,metal,.007,5);link(b,d,.007,metal,.007,5);link(d,[0,tip,-.202],.007,metal,.007,5)
   }
   if(j!==6){oval(0,tip-.011,-.204,.027,.033,.012,metal,7);if(j===13)oval(0,tip-.011,-.216,.016,.02,.006,c,6)}
  }
 }else if(j===11){for(let i=0;i<13;i++){const a=i*PI/12;oval(.115*cos(a),h+.066-.011*sin(a),-.011-.115*sin(a),.016,.016,.015,i%2?'#efe1cb':c,6)}}
 else if(j===14){cylinder(0,h+.027,0,.135,.061,c,10,.104);oval(-.077,h+.025,-.133,.041,.044,.034,tint(c,.79),6);link([-.076,h+.026,-.147],[-.157,h-.092,-.18],.038,c,.024,5)}
}
function hand148(h,e,side,w,skin){
 const dx=h[0]-e[0],dy=h[1]-e[1],dz=h[2]-e[2],k=.085/Math.max(.085,Math.sqrt(dx*dx+dy*dy+dz*dz));
 const t=[h[0]+dx*k,h[1]+dy*k,h[2]+dz*k],r=cl(w,.85,1.17);
 link(h,t,.057*r,skin,.051*r,7);oval(...t,.047*r,.043*r,.052*r,skin,6);
 oval(h[0]-.044*side,h[1]+dy*k*.43,h[2]+dz*k*.43-.033,.024,.032,.028,skin,5)
}
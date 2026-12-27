# Close coverage is set up once per shot. Keep the camera on the same side
# of the eyeline but clear the *other* performer's extended hand. Do not
# hide a prop or let voice amplitude drive the shot size.
edit(1580,'const yaw=side*(place.mic?.327:m.angle?.59:tight?.752:.895)+.041*sw;', '''const clear571=shot==null&&other.prop111&&!place.mic;
 const yaw=side*(place.mic?.327:clear571?(portrait?.52:.63):m.angle?.59:tight?.752:.895)+.041*sw;''')
# In Continental the four-star review is followed by a breakfast rush.
# One travel toaster stays in Len's hand; the last waffle rises on cue.
edit(1580,"m.ep===1?'linen193':m.ep===2?'cake':'key';", "m.ep===1?'linen193':m.ep===2?'toaster571':'key';")
edit(1580,'if(!i)a.prop111={prop,hold:.47+.163*sin(s.u*PI),u:s.u}', '''if(!i){
    const inn=m.vault189===2,serving=prop==='toaster571';
    a.prop111={prop,hold:inn?(serving?.12:.32)+.056*sin(s.t*1.36):.47+.163*sin(s.u*PI),u:inn?.5+.32*sin(s.t*.83):s.u};
    if(serving)a.prop111.pop=easeBody(portion(m.at,m.in569[5],m.in569[5]+.204/m.seconds191))
   }''')
edit(1580," else if(k==='jar193'){",''' else if(k==='toaster571'){
  const pop=d.prop111.pop,sole=Y+.05,shell='#4eaaa4',enamel='#daebe1',edge='#49556a';
  box(x,sole,z,.283,.027,.199,edge);
  tapered(x,sole+.025,z,.306,.124,.2,.294,.19,shell);
  tapered(x,sole+.148,z,.295,.032,.19,.266,.173,enamel);
  for(const i of [-1,1]){
   box(x,sole+.18,z+i*.041,.219,.004,.043,dark);
   box(x,sole+.071,z+i*.1,.284,.013,.008,enamel);
   box(x+.15*i,sole+.054,z,.012,.088,.025,edge);
   box(x+.164*i,sole+.054+pop*.072,z,.038,.019,.048,'#e85d3c')
  }
  if(pop>.01){
   const top=sole+.181+.118*pop;
   box(x,sole+.181,z-.041,.154,.118*pop,.029,'#d78d43');
   for(let j=-2;j<=2;j++){
    box(x+j*.03,sole+.181,z-.041,.006,.118*pop,.034,'#ffce78');
    if(j<2&&top-(j+2)*.028>sole+.189)box(x,top-.007-(j+2)*.028,z-.041,.152,.007,.035,'#ffce78')
   }
  }
 }
 else if(k==='jar193'){''')

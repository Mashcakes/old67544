// Blend chair and face turns across handoffs. No actor state is stored on
// a resident and rewinding a bulletin always returns to the same pose.
function deskMarks274(m,c,u,time){
 const still=calm95.matches,hand=c.beat===0?1:easeBody(portion(u,0,.115));
 return m.actors.map((f,i)=>{
  const side=i?1:-1,reading=i===c.i,listen=reading?1-hand:hand;
  const twist=still?.133:.071+.219*listen+.026*sin(time*.56+i);
  return {x:side*.837,z:0,turn:side*(PI+twist),height:f.height*(1.65+hairRise(f)),moving:0,
   listen,voice:reading?easeBody(u/.08)*easeBody((1-u)/.115):0,
   reaction:c.slug==='Sports'?'happy':c.slug==='City desk'?'focused':'listen'}
 })
}
function deskLook274(m,c,lead,i){
 const u=cl(beat192(m)-c.beat,0,1),s=i?1:-1,t=m.at*56.8;
 const nod=calm95.matches?0:lead.listen,read=nod*easeBody(portion(u,.43,.58))*(1-easeBody(portion(u,.72,.91)));
 const turn=nod*(.547-.39*read),tilt=nod*.064*sin(u*PI*4)+.33*read;
 return {yaw:s*(PI+.072+turn)+.014*sin(t*1.7+i),pitch:.027+tilt,gaze:s*nod*.007*(1-read)}
}
function weather274(m,time){
 const {wet,cloud,day}=m.weather274||{day:true};
 const offset=calm95.matches?0:.04*sin(time*.6);
 oval(0,2.49,-2.43,.19,.19,.04,day?'#ffcf58':'#e9f4fb',14,.96);
 if(!day)oval(.077,2.552,-2.38,.161,.165,.026,'#14527c',14);
 if(cloud)for(let j=-1;j<2;j++)oval(j*.176-.081+offset,2.415-.023*abs(j),-2.34,.189,.111,.044,wet?'#9ebcdc':'#e9f2fc',9,.71);
 if(wet)for(let i=0;i<4;i++)box(-.265+i*.12+offset,2.228+.027*sin(i+time*6),-2.269,.024,.069,.012,'#78dcff',.9)
}
function fieldCard274(c,time){
 const coast=c.slug==='Coast watch';
 facadeType(0,2.53,-2.46,c.slug.toUpperCase(),2.47,.282,'#eefbfa',1);
 facadeType(0,2.174,-2.46,c.datum.toUpperCase(),1.94,.223,'#ffde95',1);
 for(let i=-9;i<=9;i++){
  const h=.098+(coast?.048*sin(i*.76+(calm95.matches?0:time*1.97)):.079*abs(sin(i*4.3)));
  box(i*.092,1.796,-2.462,.081,h,.04,coast?'#76dce2':'#92dbb8',.79)
 }
}
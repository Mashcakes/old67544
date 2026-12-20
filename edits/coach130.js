function roadFeel130(c,d,v){
 if(isOpenRide(c))return {thrust:1,rack:1,base:d.l*.58,follow:8.3,lift:0};
 const arc=c.type===27,heavy=trail44(c)||d.h>1.89,sharp=sport44(c),ev=electric(c),speed=cl(v/d.max,0,1);
 return {base:arc?2.851:d.l*(heavy?.611:sharp?.56:.588),rack:arc?.973:heavy?.912:sharp?1.039:1,follow:heavy?6.54:arc||sharp?10.23:8.41,
  thrust:ev?1.073-.246*speed:heavy?.938:sharp?.967+.099*sin(PI*speed):1,lift:ev?(.65+.41*speed)*cl(v*.51,0,1):0}
}
function hinge71(c,cz,cd){
 const arc=c.type===27,sport=sport44(c)&&![10,44].includes(c.type);
 const start=cz-(arc?1.145:cl(cd*.424,.886,1.18)),end=cz+(sport?.178:.114);
 return {start,end,len:end-start}
}
function pull130(c,s,x,z,color){
 const arc=c.type===27;
 box(x+s*.05,.723,z-.175,.024,.037,.198,arc?'#262a38':'#d7d1c5');
 if(arc)box(x+s*.064,.73,z-.175,.009,.016,.155,tint(color,1.22))
}
function mirror130(c,s,x,z,col){
 box(x+s*.051,.828,z+.136,.12,.056,.086,'#212631');
 tapered(x+s*.127,.846,z+.118,.197,.086,.132,.16,.115,col);
 box(x+s*.131,.855,z+.188,.158,.066,.012,'#8da3b3');
 box(x+s*.16,.866,z+.048,.116,.019,.012,lit62(c,s)?'#ffb641':'#635452',lit62(c,s)?1:.14)
}
function post130(c,s,w,h,cz,cd,col,low){
 const z=hinge71(c,cz,cd).end+.046;
 link([s*w*.448,.835,z],[s*w*(low?.368:.397),h-.037,z+.026],.052,'#242533',.048,6);
 if(c.type!==27)box(s*w*(low?.363:.387),h-.048,cz+.075,.071,.049,cd*.738,col)
}
function arc130(c,w,l,h,z,cd,col,simple){
 // Two roof rails sweep out to a long hatch and a short ducktail.
 const dark='#1c2633',waist=tint(col,.87);
 const stations=[[-1.433,.84,.438],[-.896,h-.191,.393],[-.57,h-.048,.366],[-.304,h,.357],[.429,h,.357],[.704,h-.062,.366],[1.184,1.13,.401],[1.675,.873,.442]];
 const at=(j,x,dy=0)=>[x*w*stations[j][2],stations[j][1]+dy,z+stations[j][0]];
 for(let i=0;i<7;i++){
  if(i>=2)quad(pt(...at(i,-1)),pt(...at(i,1)),pt(...at(i+1,1)),pt(...at(i+1,-1)),i===2?col:i>4?'#3a5262':dark);
  for(const s of [-1,1]){
   link(at(i,s,-.021),at(i+1,s,-.021),.047,col,.047,6);
   if(!simple&&i>=5)quad(pt(...at(i,s)),pt(...at(i+1,s)),pt(s*w*.449,.845,z+1.671),pt(s*w*.446,.845,z+.677),waist)
  }
 }
 tapered(0,.838,z+1.697,w*.906,.068,.728,w*.862,.69,col);
 box(0,.892,z+1.981,w*.879,.051,.146,waist);
 box(0,.401,-l*.501,w*.631,.079,.069,dark);
 for(const s of [-1,1]){
  link([s*w*.334,.769,-l*.482],[s*w*.445,.826,-l*.419],.042,'#b2d9df',.017,5,beams(c)?.99:.32);
  box(s*w*.484,.246,0,.066,.087,l*.506,dark)
 }
}

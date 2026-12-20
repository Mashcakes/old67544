function openCabin(c,w,l,h,cd,cz,ch,color){
 // Window openings make a real driver visible in traffic, taxis and patrols.
 box(0,.842,cz,w*.8,.078,cd*.91,'#21283a');
 let low=h<1.36,bodyH=cl(h-1.46,-.06,.25),sn=sin(c.a),cs=cos(c.a);
 for(let i of [-1,1]){
  let x=i*w*.403;
  for(let s of [-1,1])link([x,.85,cz+s*cd*.477],[x*.945,h-.015,cz+s*cd*.348+.09],.054,color,.067,5);
  box(i*.4,.873,.535,.487,.357,.17,'#273041');
  if(i===-1&&c.vacant&&c.id!==p.ride||i===1&&!(c.id===p.ride&&G.rideJob)||exchange?.c===c&&(exchange.kind==='pull'||i===1&&exchange.kind==='drop')&&exchange.time>.2)continue;
  const f=i===-1?(occupiedCar(c)?driverOf(c):p.f):p.f;
  if(!f||i===-1&&!occupiedCar(c)&&c.id!==p.ride)continue;
  let X=i*w*.218,Z=cz-.354,scale=low?.79:.92;
  tr(c.x+cs*X-sn*Z,c.z+sn*X+cs*Z,c.a,bodyH,scale);
  let y=Math.min(low?1.4:1.307,(h-.055-bodyH)/scale+.047-hairRise(f));
  tapered(0,y-.46,0,.398,.293,.29,.502,.299,f.pal.shirt);box(0,y-.221,0,.155,.175,.142,f.pal.skin);
  tapered(0,y-.147,-.012,.215,.157,.244,.309,.289,f.pal.skin);
  tapered(0,y+.01,-.012,.309,.117,.289,.255,.255,f.pal.skin);
  hair3(f,y-.047,0,true);
  for(let s of [-1,1]){box(s*.078,y-.016,-.165,f.shades?.132:.047,.035,.021,'#191b2a');link([s*.197,y-.218,0],[s*.223,y-.368,-.35],.075,f.pal.shirt,.055,6);oval(s*.222,y-.371,-.349,.06,.063,.068,f.pal.skin,5)}
  tr(c.x,c.z,c.a)
 }
}
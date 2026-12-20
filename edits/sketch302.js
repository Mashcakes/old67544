function sketch186(q){
 const rect=(x,y,w,h,c,r=.7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
 const line=(d,c,w=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const fs=q.fs,tiles=q.surface?.tiles||G.room.tiles;
 let plan=rect(0,0,110,80,'#242937',0);
 for(let n=0;n<88;n++){
  const f=tiles[n]>=0?tiles[n]:q.surface?.floor??G.room.floor;
  plan+=rect(n%11*10,(n/11|0)*10,10,10,cssRGB(blend(floors[f]||'#776151','#151f2b',.69)),0)
 }
 for(const f of fs){
  const [w,h]=furnSize(f),k=f.k,a=w*5,b=h*5,r=f.r||0,d=FURN[k][2]*5,l=FURN[k][3]*5;
  let v='';
  if(k==='wall'||k==='divider')v=rect(-5.25,-1.04,10.5,2.08,k==='wall'?'#f9efe3':'#b1a190',0);
  else if(k==='door')v=line('M-5 0H5M-5 -2V2M5 -2V2','#6cfaac',1.38);
  else if(k==='bed'||k==='bed2')v=rect(-9,-9,18,18,'#e4dfd4',1.6)+rect(-8,-8,7,4,'#fffaf2')+rect(1,-8,7,4,'#fffaf2')+rect(-9,-3,18,12,'#91acd4')+rect(-9,-3,18,2,'#cadcf5');
  else if(k==='desk')v=rect(-9,-4,18,8,'#bea6e5')+rect(-5,-3,10,1.5,'#473e66')+rect(-3,.5,6,2,'#706096');
  else if(k==='sofa')v=rect(-9.6,-4.7,19.2,9.4,'#c37c6b',2)+rect(-7,-2,6.7,6.1,'#ffb58c')+rect(.3,-2,6.7,6.1,'#ffb58c');
  else if(k==='tv')v=rect(-9,-3.8,18,7.6,'#a48169')+rect(-8,-2,16,2.8,'#142131');
  else if(k==='table')v=rect(-8.8,-4,17.6,8,'#eaca97',1.5)+rect(-6,4,4,2,'#aa8765')+rect(2,4,4,2,'#aa8765');
  else if(k==='plant')v='<circle r="4.1" fill="#6dbb81"/><circle cx="1.4" cy="-1.2" r="2.2" fill="#b3dba4"/>';
  else if(k==='rug')v=rect(-9,-9,18,18,'#867865')+rect(-8,-8,16,16,'#735d54')+line('M0 -4L4 0 0 4 -4 0Z','#cdad80',.6);
  else if(['shower','sink','shower2','toilet','washer'].includes(k))v=rect(-d+.8,-4.2,d*2-1.6,8.4,'#dbedef',2)+rect(-d+2,-2.8,d*2-4,5.6,k==='washer'?'#48737a':'#70b8ce',k==='toilet'?3:1);
  else v=rect(-d+.5,-l+.6,2*d-1,2*l-1.2,k==='lamp'?'#f6cc77':k==='fridge'?'#cad0d4':'#c19a7d');
  plan+=`<g transform="translate(${10*f.i+a} ${10*f.j+b}) rotate(${r*90})">${v}</g>`
 }
 return `<svg viewBox="-2 -2 114 84" aria-hidden="true">${plan}${line('M50 80H0V0H110V80H60','#f2eadd',1.65)+line('M50 80H60L58 78H52Z','#ff965e',1.1)}</svg>`
}

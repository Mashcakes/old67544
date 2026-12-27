function guide368(r,side,e,h,bob){
 const [x,y,z]=r.target368,low=r.court&&y<.94;
 // A dribbler waits for the bounce. A passer cannot keep pulling on a
 // released ball. Work in the same hip coordinate system as pt().
 if(low&&side<0)return;
 const power=r.grip368*cl((.963-Math.hypot(x,z))*4.8,0,1);
 if(!power)return;
 const pitch=leanPose,bank=roll,reach=r.court?.147:r.kind565==='diamonds'?.081:.098;
 const dx=x+side*reach,dy=(low?Math.max(.75,y+.15):y)-joint565,dz=z+.036;
 const tx=dx*cos(bank)-dy*sin(bank),flat=dy*cos(bank)+dx*sin(bank);
 const ty=joint565+flat*cos(pitch)-dz*sin(pitch),tz=flat*sin(pitch)+dz*cos(pitch);
 const shoulder=1.35+bob,across=side*.24;
 const span=Math.hypot(tx-across,ty-shoulder,tz),a=cl(.72/Math.max(.01,span),0,1);
 const hx=across+(tx-across)*a,hy=shoulder+(ty-shoulder)*a,hz=tz*a;
 const elbow=Math.sqrt(Math.max(0,.338**2-(span*.48)**2));
 e[0]=mix(e[0],mix(across,hx,.46)+side*elbow*.59,power);
 e[1]=mix(e[1],mix(shoulder,hy,.46)-elbow*.79,power);
 e[2]=mix(e[2],hz*.47+.06*elbow,power);
 h[0]=mix(h[0],hx,power);h[1]=mix(h[1],hy,power);h[2]=mix(h[2],hz,power)
}
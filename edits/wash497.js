// What is behind the washer's glass follows the cycle. Before, a straight
// row of six white dots bobbed in front of the door in every wet phase,
// spinning included. Now the drum fills, the water line sloshes with the
// drum and carries suds, the drum reverses as a real one does, the rinse is
// clearer and lower, and in the spin there is no water and the load is flung
// to the rim. A paused machine holds still with its water in it.
function tumble497(f,a,v,active){
 const wet=v.mode!=='dry',done=1-v.left/v.total,name=v.left?phase184(v):'',cx=0,cy=.547,R=.262;
 const spin=name==='Spinning',soak=name==='Soaking',fill=name==='Filling',rinse=name==='Rinsing';
 // Agitation: a turn one way, a pause, a turn back. Spin and tumble-dry go one way.
 const beat=mod(worldTime,7),turn=!active||soak?0:spin?worldTime*15:!wet?worldTime*2.6:beat<3?beat*3.4:beat<3.5?10.2:beat<6.5?10.2-(beat-3.5)*3.4:0;
 const reach=spin?.2:.158,flat=spin?.6:1;
 for(let i=0;i<4;i++){
  const t=i*PI/2+turn,x=cx+reach*sin(t),y=cy+(spin?reach:.145)*cos(t)-(wet&&!spin&&active?.02:0);
  oval(x,y,.607,.124*flat,.099*flat,.043,piece97(a,v.ids[i%v.ids.length])?.colors[i%2]||'#cee0eb',6)
 }
 if(!wet||!v.left||spin)return;
 const level=fill?cl(done/.1,0,1)*.42:rinse?.3:.42,tilt=active&&!soak&&!fill?.05*sin(worldTime*2.4):0,top=cy-R+2*R*level;
 // The water: the part of the porthole below a line that tips with the drum.
 const edge=s=>{const y=top+s*tilt,dx=Math.sqrt(Math.max(0,R*R-(y-cy)**2));return [cx+s*dx,y]},l=edge(-1),r=edge(1),pts=[pt(l[0],l[1],.613)];
 const a0=Math.atan2(l[0]-cx,-(l[1]-cy)),a1=Math.atan2(r[0]-cx,-(r[1]-cy));
 for(let k=0;k<=8;k++){const t=a0+(a1-a0)*k/8;pts.push(pt(cx+R*sin(t),cy-R*cos(t),.613))}
 pts.push(pt(r[0],r[1],.613));polygon(pts,rinse?'#8fc4de':'#6fa6c6',.92,.1);
 // Suds ride the surface; fewer and smaller in the rinse, none while it only fills.
 const suds=fill?0:rinse?3:9;
 for(let i=0;i<suds;i++){
  // Foam gathers unevenly along the surface and rides the slosh; it is not a row of beads.
  const k=rand496(i*5.3+(f.i||0)*3+(f.j||0)),u=cl((i+.2+.6*k)/suds*2-1,-.94,.94),size=(rinse?.6:1)*(.7+.7*rand496(i*9.1+2));
  const x=cx+u*(r[0]-l[0])*.46,y=top+u*tilt+.006+.014*rand496(i*3.7)+.008*sin(i*2.1+worldTime*(active?2.6:0));
  oval(x,y,.632,.034*size,.022*size,.012,'#f2fbfd',5)
 }
}

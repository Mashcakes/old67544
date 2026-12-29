// 624 · Indoors the round map showed the streets outside, hidden by the roof
// you are standing under. It is now the plan of the room: walls, fittings,
// door, stairs, whoever is in it, and you. Streets come back at the exit.
function plan624(canvas){
 const g=canvas.getContext('2d'),w=canvas.width,l=L[p.lot],fs=roomFurniture(),W=COLS*TILE,D=ROWS*TILE,s=(w-34)/W,ox=17,oz=17;
 const X=x=>ox+(x+W/2)*s,Z=z=>oz+(z+D/2)*s;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,canvas.height);g.fillStyle='#1d1724';g.fillRect(0,0,w,canvas.height);
 g.fillStyle='#3a2f3f';g.fillRect(ox,oz,W*s,D*s);
 for(const f of fs){
  const [i,j]=furnSize(f),c=furnPos(f),pad=2.4,x=X(c.x-i*TILE/2),z=Z(c.z-j*TILE/2),fw=i*TILE*s,fd=j*TILE*s;
  if(f.k==='rug'){g.fillStyle='#ffeed81c';g.fillRect(x+pad,z+pad,fw-2*pad,fd-2*pad);continue}
  if(structure257(f)){const side=f.r%2;g.fillStyle=f.k==='door'?'#ff9a5c':'#e9dcc6';g.fillRect(side?x+fw/2-2.5:x,side?z:z+fd/2-2.5,side?5:fw,side?fd:5);continue}
  g.fillStyle=['sink','toilet','shower','shower2','bath','washer','tub'].includes(f.k)?'#79aebb':['bed','bed2','sofa'].includes(f.k)?'#c58f86':'#a08a7a';
  g.fillRect(x+pad,z+pad,fw-2*pad,fd-2*pad)
 }
 g.strokeStyle='#e9dcc6';g.lineWidth=5;g.strokeRect(ox,oz,W*s,D*s);
 g.fillStyle='#ff9a5c';g.fillRect(X(door.x)-TILE*s*.42,oz+D*s-4,TILE*s*.84,8);
 if(l?.floors246?.length>1){
  g.font='800 21px Drive,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd188';
  const y=oz+D*s-17,side=l.wing246||1;if(l.up67)g.fillText('▲',X(door.x)-side*TILE*s*.95,y);if(l.down246)g.fillText('▼',X(door.x)+side*TILE*s*.95,y)
 }
 const dot=(x,z,c)=>{g.beginPath();g.arc(cl(X(x),ox+6,ox+W*s-6),cl(Z(z),oz+6,oz+D*s-6),7.5,0,TAU);g.fillStyle=c;g.fill();g.lineWidth=2.5;g.strokeStyle='#1d1724';g.stroke()};
 for(const a of new Set(guests.concat(people())))if(a!==p&&a.lot===p.lot&&!a.gone&&!a.ride)dot(a.x,a.z,G.house.includes(a.id)?'#79dcf6':a.role==='Staff'?'#ffc79a':'#d9b8f2');
 const q=p.q[0]?.live?.manual484?door:p;
 g.save();g.translate(cl(X(q.x),ox+8,ox+W*s-8),cl(Z(q.z),oz+8,oz+D*s-8));g.rotate(p.q[0]?.live?.manual484?p.q[0].live.face:p.a);
 g.beginPath();g.moveTo(0,-15);g.lineTo(10,11);g.lineTo(0,5);g.lineTo(-10,11);g.closePath();g.fillStyle='#fff6e6';g.fill();g.lineWidth=3;g.strokeStyle='#ff793f';g.stroke();g.restore()
}
// The police line keeps its words and rules. It gains a sign you can read at
// a glance and a colour for what is being asked of you.
const signs624={
 'Patrol in sight':['near','<path d="M4 16v-3l2-5h12l2 5v3zM4 16v2.4M20 16v2.4M9 8V5.6h6V8"/>'],
 'Pull over':['stop','<path d="M12 3v3M4.8 6l2 2.2M19.2 6l-2 2.2M7 18v-5a5 5 0 0 1 10 0v5zM4.6 20.4h14.8"/>'],
 Detained:['held','<circle cx="7" cy="14.6" r="4.3"/><circle cx="17" cy="14.6" r="4.3"/><path d="M9.6 11l1.6-2.6h1.6L14.4 11"/>'],
 'Lights behind you':['stop','<path d="M3.5 8.5h17l-1.6 7H5.1zM8 12h2.4M13.6 12H16"/><path d="M12 5.4V3M7.4 5.6 6.4 4M16.6 5.6l1-1.6"/>'],
 'Siren nearby':['hear','<path d="M4 10v4h3.2L12 18V6L7.2 10zM15.2 9.4a4 4 0 0 1 0 5.2M17.9 7a7.6 7.6 0 0 1 0 10"/>'],
 Surrendering:['held','<path d="M8 21v-6L5 9V4M16 21v-6l3-6V4M8 15h8"/><circle cx="12" cy="8.4" r="2.6"/>']
};
function sign624(label){
 const v=signs624[label],el=$('wanted');el.dataset.state=v?v[0]:'';
 paint147('wanted',v?`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v[1]}</svg><span>${label}</span>`:esc(label))
}

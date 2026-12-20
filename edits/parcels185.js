function address185(l){
 const a=l.front185;if(!a||!a.house&&!a.starter)return '';
 const street=streetName153(l.i,l.j+Number(a.face>0),false);
 return `<br>${a.house?(l.seq+101)+' ':''}${esc(street)} · ${esc(a.name)}`
}
function plots185(g,s,big,cx,cz,span){
 if(big&&(s<.83||privateLayer(mapGroup)||mapGroup==='reports'||mapGroup==='outer'))return;
 const extent=span*.73+32,near=big&&s>1.64;
 g.save();
 for(let i=Math.max(EDGE,idx(cx-extent));i<=Math.min(8,idx(cx+extent));i++)for(let j=Math.max(EDGE,idx(cz-extent));j<=Math.min(8,idx(cz+extent));j++){
  const row=FACE87.get(i*64+j);if(!row)continue;
  for(const f of row){const l=f.l,a=l.front185;if(!a||!a.depth||abs(f.x-cx)>extent||abs(f.z-cz)>extent)continue;
   const {x,z,w,d}=l.bounds,front=a.front,len=a.depth*a.face;
   const home=a.house||a.starter,selected=big&&(l===mapPick||G.pin?.id===l.id);
   if(len*a.face>1.3&&len*a.face<30){
    g.fillStyle=home?['#486d58','#726951','#586659','#44695e','#596756','#4e6e54'][a.type]:'#736f67';
    g.fillRect(x-w*.5,front,w,len);g.fillStyle=home?'#ccc2a3':'#aaa99e';g.fillRect(x-1,front,2,len);
    if(!home)g.fillRect(x-w*.44,front,w*.88,Math.min(a.depth,4.42)*a.face);
    if(home){g.fillStyle='#305548';g.fillRect(x+a.face*a.side*w*.292-w*.149,front,w*.298,2.38*a.face)}
    if(a.tree){g.fillStyle='#3b584a';g.beginPath();g.arc(a.tree.x+.47,a.tree.z+.64,2.68,0,TAU);g.fill();g.fillStyle='#72a77c';g.beginPath();g.arc(a.tree.x,a.tree.z,2.48,0,TAU);g.fill()}
   }
   g.fillStyle='#12223390';g.fillRect(x-w*.5+1.4,z-d*.5+1.72,w,d);
   g.fillStyle=selected?'#b58a64':home?['#5a7376','#916953','#7f655f','#647c87','#566878','#626f7c'][a.type]:'#586677';
   g.fillRect(x-w*.5,z-d*.5,w,d);
   if(near){g.fillStyle='#faffff18';g.fillRect(x-w*.5,z-d*.5,w*.49,d);g.lineWidth=.61;g.strokeStyle='#e6e2d251';g.strokeRect(x-w*.5,z-d*.5,w,d);
    if(a.gable&&home){g.fillStyle='#f8ecce20';g.fillRect(x+a.face*a.side*w*.279-w*.201,front,w*.402,-a.face*d*.34)}
    if(big&&s>2.8&&a.house){const text=String(101+l.seq),size=cl(g.canvas.width/(g.canvas.clientWidth||340)*9.6/s,4.8,7.6);g.font='650 '+size+'px Inter,Arial';g.fillStyle='#fff2d5';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,z,w*.84)}
   }
  }
 }
 g.restore()
}
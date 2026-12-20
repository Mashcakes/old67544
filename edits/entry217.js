// All details are attached to the actual facade, not to the parcel center.
// Groundcover is clipped to the inner edge of the curving public walk.
function turf217(l,w,depth,color){
 const a=l.front185,r=run94(l.i,l.j+Number(a.face>0),false),center=l.bounds.x-road(l.i);
 const side=w*.5+.154,base=shift94(r,center);
 const end=x=>cl(depth+(shift94(r,center+a.face*x)-base)*a.face,.4,depth+3);
 const n=Math.ceil(w/4.2);
 for(let i=0;i<n;i++){
  const x=side*(2*i/n-1),y=side*(2*(i+1)/n-1);
  quad(pt(x,.013,.0),pt(y,.013,0),pt(y,.013,end(y)),pt(x,.013,end(x)),color)
 }
}
const slabs217=['#baad9b','#ad634e','#7c8281','#d4c2a2'],mats217=['#4a392e','#588485','#374966','#a4513f'],beds217=['#f0c976','#ed8f84','#b794ec','#ece3d0'];
function readEntry217(e){return {path:int(e?.path,0,0,3),rug:int(e?.rug,0,0,3),bed:int(e?.bed,0,0,3),pair:!!e?.pair}}
const hasFront217=()=>!!(homeLot().apron&&homeLot().front185?.depth>6);
function entryTrim217(l,a,w){
 if(!l.apron||a.depth<6||!G?.room)return;
 const c=G.room.entry217||readEntry217(),d=a.depth,width=l.id==='home'?3.46:1.98;
 const j=l.i,k=l.j+Number(a.face>0),base=l.bounds.x-road(j),r=run94(j,k,false),drift=shift94(r,base);
 const light=output217()[3],lamp=light?'#ffdfa2':'#a89980';
 const count=Math.max(2,Math.floor((d-2.23)/(c.path===1?.52:1.23)));
 if(c.path)for(let t=0;t<count;t++){
  const cols=c.path===1?3:c.path===3?1:2;
  for(let i=0;i<cols;i++){
   const x=width*((i+.5)/cols-.5),last=d-.04+Math.min(0,(shift94(r,base+x*a.face)-drift)*a.face),span=(last-2.25)/count;
   if(span>.12)flat(x,.065,2.25+span*(t+.5),width/cols-.034,span-.034,tint(slabs217[c.path],1-.042*((t*7+i)%3)))
  }
 }
 if(c.rug){flat(0,.109,.964,1.51,.849,mats217[c.rug]);for(const s of [-1,1])flat(0,.116,.977+s*.314,1.39,.033,'#eedfc3')}
 if(c.bed){const u=a.side*w*.292;for(let j=0;j<8;j++){
  const x=u+(j-3.5)*.337,z=1.793+.077*cos(9*j);
  cylinder(x,.235,z,.051,.352,'#58844c',5);oval(x,.623+.09*sin(j),z,.166,.162,.174,beds217[c.bed],6)
 }}
 for(const s of [-1,1]){
  const x=s*(width*.5+.198);
  if(c.pair)for(const dz of [2.721,Math.max(4.732,d-.981)]){
   cylinder(x,.041,dz,.073,.371,'#2a3839',7);cylinder(x,.408,dz,.081,.133,lamp,7,.081,light*.89);cylinder(x,.54,dz,.112,.056,'#293436',7,.077);
   if(light)disc(x,.078,dz,.25,.295,'#bba578',9)
  }
 }
 const u=a.side*1.323;
 box(u,2.081,.243,.189,.276,.094,lamp,light*.96);box(u,2.348,.258,.248,.03,.161,'#34353b');
 if(light)for(const x of [-.634,.634])box(x,.123,.328,.037,.412,.027,lamp,.79)
}
function entryMenu217(){
 if(!hasFront217())return '<div class="box"><h3>Shared entrance</h3><p>This building does not have a private front path. You can still furnish the interior and set its lighting.</p></div>';
 const a=homeLot().front185,g=unit216(),r=G.room.entry217||readEntry217(),off=a.face*(homeLot().apron.x-homeLot().x)*9;
 let drawing=`<svg viewBox="0 0 340 144" width="100%" role="img" aria-label="Front garden plan"><rect width="340" height="144" rx="10" fill="#4b654e"/><path d="M0 126H340" stroke="#bbaea4" stroke-width="21"/><path d="M170 35V119" stroke="${slabs217[r.path]}" stroke-width="23"/><rect x="${170+off-g.slab*4.5}" y="33" width="${g.slab*9}" height="85" fill="#918880"/><rect x="8" y="4" width="324" height="30" fill="${a.wall}"/><rect x="160" y="11" width="20" height="25" fill="#4e413c"/>`;
 for(let i=0;i<g.doors;i++)drawing+=`<rect x="${170+off-g.width*4.5+i*g.width*9/g.doors}" y="16" width="${g.width*9/g.doors-1.2}" height="17" fill="#4d5158"/>`;
 if(r.rug)drawing+=`<rect x="160" y="41" width="20" height="10" fill="${mats217[r.rug]}"/>`;
 for(let j=0;j<7;j++)drawing+=`<circle cx="${170+a.side*(39+10*j)}" cy="50" r="6" fill="${r.bed?beds217[r.bed]:'#39533a'}"/>`;
 if(r.pair)for(let x of [154,186])for(let y of [62,103])drawing+=`<circle cx="${x}" cy="${y}" r="3.6" fill="#ffe3a4"/>`;
 function pick(k,i,price){if(r[k]===i)return;if(price>G.cash)return toast('Not enough cash.');buildRemember();G.room.entry217={...r,[k]:i};if(price)spend(price,'Front entrance');saveTimer=38;redraw(true)}
 const set=(k,title,colors,names,cost)=>`<div class="strip217"><strong>${title} · ${money(cost)}</strong><div>${names.map((n,i)=>`<button aria-pressed="${i===r[k]}" ${action(()=>pick(k,i,i?cost:0))}><i style="background:${colors[i]}"></i>${n}</button>`).join('')}</div></div>`;
 return drawing+'</svg>'+set('path','Front walk',slabs217,['Original','Brick','Slate','Stone'],78)+set('rug','Door mat',mats217,['None','Sage','Indigo','Rust'],16)+set('bed','Flower bed',beds217,['Native','Coral','Lilac','Cream'],29)+btn(r.pair?'Remove path lights':'Install path lights · $58',()=>pick('pair',!r.pair,r.pair?0:58),'fill',false,'sun')+'<p>Applies immediately. Path lights share the porch switch. Use Undo to get your money back.</p>'
}

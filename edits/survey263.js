// Floor finish boundaries and walking boundaries differ. Door thresholds
// separate rooms for estimating materials but are passable for a resident.
function room263(fs,n){
 if(!validCell262(n))return null;
 const blocked=new Set(fs.filter(structure257).map(tile262));if(blocked.has(n))return null;
 const cells=new Set([n]);
 for(const i of cells)for(const j of [i-11,i+11,i%11===0?-1:i-1,i%11===10?-1:i+1])if(validCell262(j)&&!blocked.has(j))cells.add(j);
 const contents=new Set(fs.filter(f=>cells.has(tile262(f))).map(f=>f.k));
 const any=(...keys)=>keys.some(k=>contents.has(k));
 const rest=any('bed','bed2','crib'),kitchen=any('stove','fridge'),bath=any('toilet','shower','shower2');
 const name=kitchen&&(rest||any('sofa'))?'Open plan':rest?'Bedroom':kitchen?'Kitchen':bath?'Bathroom':any('sofa')?'Living room':any('desk')?'Study':any('piano')?'Music room':any('washer')?'Laundry':cells.has(82)?'Entry':'Room';
 return {cells,name}
}
function glazing263(id,fs){
 const site=L[id],panes=[],add=(s,x,w,span,side=false)=>{
  const clear=clearSill87(x,s,span,side,fs),length=w*30/TILE,offset=(side?120:165)+30*x/TILE;
  panes.push({s,length,offset,clear,side})
 };
 if(site.level246){
  const n=site.front185.n,step=COLS*TILE*.88/n,pane=Math.min(1.74,.73*step);
  for(const s of [-1,1])for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*step;if(s>0&&abs(x)<.88+pane*.5)continue;
   add(s,x,pane,pane+.16)
  }
 }else{
  for(const x of [-5.2,.72,5.13])add(-1,x,2.65,2.85);
  for(const x of [-4,3.9])add(1,x,2.6,2.62);
  add(1,2.21,2.06,2.16,true)
 }
 return panes
}
function sills263(panes){
 return panes.map(({s,length,offset,clear,side})=>{
  const start=offset-length/2,line=side?`M330 ${start}v${length}`:`M${start} ${s===1?240:0}h${length}`;
  return `<path d="${line}" stroke="${clear?'#8bdeff':'#efb475'}" stroke-width="3.7" ${clear?'':'stroke-dasharray="2.5 2.5"'}/>`
 }).join('')
}
const point263=n=>[n%11*30+15,(n/11|0)*30+15];
function guide263(a,b){
 if(!validCell262(a))return '';
 const [x,y]=point263(a),[u,v]=point263(b??a);
 return `<g stroke="#ffcd80" fill="#173b54" stroke-width="2.5"><path d="M${x} ${y}L${u} ${v}" stroke-dasharray="5 3"/><circle cx="${x}" cy="${y}" r="4"/><circle cx="${u}" cy="${v}" r="4"/></g>`
}
function measure263(o){
 const a=o.ruler263,b=o.pick,units=o.metric262;
 if(a===-1)return 'Pick a starting tile.';
 if(b==null)return 'From '+coord262(a)+' · Select another tile.';
 const w=abs(a%11-b%11),d=abs((a/11|0)-(b/11|0));
 return `<b>${coord262(a)} → ${coord262(b)} · ${length262(Math.hypot(w,d)*TILE,units)}</b> center to center<br>Outer edges: ${length262((w+1)*TILE,units)} × ${length262((d+1)*TILE,units)} · ${area262((w+1)*(d+1),units)}`
}
// A service technician must be able to stand at the working face. Respect
// fixtures that already depended on side access in pre-existing layouts.
function inspection263(plan,danger){
 const face=(fs,f)=>{
  const [w,h]=furnSize(f),r=f.r;
  for(let k=0;k<(r%2?h:w);k++){
   const i=f.i+(r===1?-1:r===3?w:k),j=f.j+(r===0?h:r===2?-1:k);
   if(i<0||i>=11||j<0||j>=8)continue;
   const other=ref262(fs,i+j*11);if(!other||floorPass(other))return true
  }return false
 };
 const supported=(fs,f)=>[-1,1].some(s=>{
  if(!(f.r%2)&&(f.i+s<0||f.i+s>10))return false;
  const wall=ref262(fs,tile262(f)+s*(f.r%2?11:1));return wall?.k==='wall'&&wall.r%2===f.r%2
 });
 let reason='';
 for(const f of plan.fs){
  const door=f.k==='door';if(!door&&!['washer','fridge','stove','sink','toilet','desk'].includes(f.k))continue;
  const check=door?supported:face,old=plan.base.fs[f.origin262];
  if(check(plan.fs,f)||old&&tile262(old)===tile262(f)&&old.r===f.r&&!check(plan.base.fs,old))continue;
  danger.add(tile262(f));reason||=door?'Leave a matching partition beside the sliding door at '+coord262(tile262(f))+'.':'Clear the front of '+objectName(f)+' at '+coord262(tile262(f))+' or rotate it.'
 }return reason
}
// The old wall remains authoritative for collision until handover. Expose
// studs and stack the dismantled panels in place during the teardown.
function takeDown263(f,q){
 const list=q.live.demolition263,i=list.indexOf(f);if(i<0)return false;
 const u=q.elapsed/q.total-.24*i/list.length;if(u<.18)return false;
 const h=camMode===3?.57:2.25;
 tr(furnPos(f).x,furnPos(f).z,f.r*PI/2);
 if(u<.46){
  for(const s of [-1,0,1])box(s*.549,.03,0,.076,h,.092,'#bc8253');
  box(0,h,0,1.21,.075,.092,'#ba855a')
 }
 for(let j=0;j<(u<.46?2:5);j++)box(.024*(j%2),.04+j*.067,.016*j,1.03,.064,.278,j%2?'#a8724a':'#e4c09b');
 for(const s of [-1,1])flat(s*.31,u<.46?.18:.381,.04,.044,.31,'#48444a');
 tr();return true
}
function frameSite263(v,u){
 const wood='#d39961',late=v.demolition263?.length?.49:.17;
 for(const [i,f] of v.frames263.entries()){
  const stage=cl((u-late)/(1-late)*1.52-i/v.frames263.length*.55,0,1);
  if(stage<=0)continue;
  const pt=furnPos(f);if(dist(pt,p)<.58||indoorBlocked(pt.x,pt.z,.22)&&!v.demolition263?.some(t=>tile262(t)===tile262(f)))continue;
  const h=(camMode===3?.82:2.35)*easeBody(portion(stage,0,.47)),door=f.k==='door';
  tr(pt.x,pt.z,f.r*PI/2);
  for(const s of [-1,1])box(s*.566,.044,0,.077,h,.13,wood);
  box(0,h+.044,0,1.23,.065,.13,wood);
  if(!door){
   box(0,.044,0,.069,h,.13,wood);box(0,.044,0,1.23,.065,.13,wood);
   if(stage>.5)for(const s of [-1,1])box(0,.05,s*.074,1.267,h*easeBody(portion(stage,.5,.91)),.032,f.col||'#d6cbb8')
  }else if(stage>.64){
   box(0,h-.077,0,1.16,.061,.086,'#414c51');
   for(const s of [-1,1])box(s*.51,.06,0,.06,h-.14,.117,'#e6d3ba')
  }
 }
 tr()
}
function markSite263(v,u){
 if(u<.06)return;
 tr();for(const [i,n] of v.cells263.entries()){
  const q=cellCenter(n%11,n/11|0),finish=u>.24+.59*i/v.cells263.length&&v.finish263[n]!==undefined;
  if(finish)flat(q.x,.029,q.z,TILE-.024,TILE-.024,floors[v.finish263[n]]);
  if(finish||u>.94)continue;
  for(const side of [-1,1]){
   flat(q.x,.031,q.z+side*.607,1.21,.027,'#e9af56');flat(q.x+side*.607,.031,q.z,.027,1.21,'#e9af56')
  }
 }
}
"""Verify camera-space coverage using the rendered prop geometry, not its origin."""
from cutChecks569 import open_city,pl,browser,errors,CUT
import sys

TEST='''window.reel571=()=>{
 const m=stream191(),old=frameCast276,arm=prop111,scene=room200,render=renderMeshes,faces=performCast56;
 let marks,vertices,emitted,lead,miss=0,cut=0,blocked=0,shots=0,props=0,reverse=0,found=[],angles=new Set(),range=[1,0];
 const rounded=a=>a.map(v=>typeof v==='number'?+v.toFixed(3):v);
 try{
  room200=()=>{};renderMeshes=()=>{};
  frameCast276=(m,a,p,i)=>{lead=i;return old(m,a,p,i)};
  performCast56=(m,c,a)=>{marks=a.map((r,i)=>project(r.x,1.59*m.actors[i].height+.034,r.z));return faces(m,c,a)};
  prop111=(d,...args)=>{
   const start=stream68?write68:verts.length;arm(d,...args);
   const t=stream68||verts,last=stream68?write68:verts.length;
   for(let j=start;j<last;j+=7){emitted++;const p=project(t[j],t[j+1],t[j+2]);if(p)vertices.push(p)}
   if(d.prop111.prop==='toaster571'){range[0]=Math.min(range[0],d.prop111.pop);range[1]=Math.max(range[1],d.prop111.pop)}
  };
  for(const ending of [false,true])for(const angle of [false,true])for(let i=0;i<m.beats69;i++)for(const u of [.03,.51,.966]){
   m.alternate=ending;m.angle=angle;m.at=mix(m.in569[i],m.out569[i],u);
   const c=cue43(m);if(c.beat!==i||!turn569(m,c.beat))throw Error('incorrect line');
   vertices=[];marks=null;lead=null;emitted=0;location200(m);shots++;angles.add(lead);
   // Len can be behind the near plane in a single of Rio. His prop
   // must still be emitted, and projected in every shot that includes him.
   if(!marks||!emitted||(!vertices.length&&lead!==1))throw Error('missing mesh');props+=emitted;
   const left=Math.min(...vertices.map(v=>v.x)),right=Math.max(...vertices.map(v=>v.x)),bottom=Math.max(...vertices.map(v=>v.y)),top=Math.min(...vertices.map(v=>v.y));
   for(let j=0;j<2;j++){
    const p=marks[j],required=j===c.i||lead<0;
    if(!p||p.x<.09*W||p.x>.91*W||p.y<.12*H||p.y>.69*H){if(required)miss++;continue}
    const r=.155*CAM.scale*m.actors[j].height/p.d;
    if(Math.min(...vertices.map(v=>v.d))<=p.d&&p.x+r>left&&p.x-r<right&&p.y+r>top&&p.y-r<bottom){blocked++;if(found.length<4)found.push(rounded([i,j,p.x/W,p.y/H,left/W,right/W,top/H]))}
   }
   if(lead===1&&W/H<.8){reverse++;if(left<W&&right>0&&bottom>0&&top<H)cut++}
  }
 }finally{frameCast276=old;prop111=arm;room200=scene;performCast56=faces;renderMeshes=render;m.angle=false;m.alternate=false}
 return [shots,props,miss,blocked,cut,reverse,[...angles],range,found,gl.getError()]
};
window.pause571=()=>{
 const voice=Sound.speaking194,r=rate,clock=stream191(),res=[];let edges=0,held=0;
 try{
  for(let ending of [false,true]){
   rate=0;steer191(clock,clock.in569[12]);clock.alternate=ending;const a=cue43(clock).line;
   steer191(clock,clock.in569[5]);const b=cue43(clock).line;res.push([a,b]);
   rate=1;const live=airTake100(0,1),ad=live.air100.breaks208[0];live.start=.1;
   const q={total:(1-live.start)*live.air100.seconds208,live:{beacon:live},elapsed:0};
   for(const sec of [ad.at,ad.at+ad.length]){
    const edge=sec-live.start*live.air100.seconds208;q.elapsed=edge-.01;position208(live,live.start+q.elapsed/live.air100.seconds208);
    const slot=live.spot208?'ad'+ad.at:cue43(live).beat;Sound.speaking194=(v,i)=>v===live&&i===slot;
    for(let n=0;n<90;n++){q.elapsed=spokenStep194(q,.04);position208(live,live.start+q.elapsed/live.air100.seconds208)}
    Sound.speaking194=()=>false;if(q.elapsed<edge&&spokenStep194(q,.04)>edge)held++;edges++
   }
  }
 }finally{Sound.speaking194=voice;rate=r}
 return [edges,held,res,frame54(0)]
};0'''

def run(phone):
 page,q=open_city(phone)
 try:
  q(CUT);q('G.day=13;G.seed=6311;0');q(TEST)
  for i in range(3):
   q(f"run569('a2_0_{i}')");r=q('reel571()');print('Rush',phone,i,r)
   assert r[0]==168 and r[1]>1000 and not any(r[2:5]) and len(r[6])==3 and not r[-1],r
  assert r[7]==[0,1],r
  s=q('pause571()');print('Late',s);assert s[0]==s[1]==4 and not s[3] and s[2][0][0]!=s[2][1][0] and s[2][0][1]==s[2][1][1],s
  if '--shots' in sys.argv:
   for i in [2,5,6]:
    q(f"pose569({i});$('broadcast43').classList.add('quiet191');0");page.wait_for_timeout(128);page.screenshot(path=f'.tmp/qa50/motel-{i}-{phone}.jpg',quality=92)
  print('PASS ·',phone,'projected prop, faces, both endings, seek and late live speech')
 finally:page.close()

if __name__=='__main__':
 try:run(True);run(False);assert not errors,errors
 finally:browser.close();pl.stop()

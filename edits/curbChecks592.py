"""Capture the mesh as it is drawn. Paint must sit on the kerb, never on asphalt."""
from cityChecks349 import open_city,browser,pl,errors
import sys
CHECK='''(()=>{const old=box,seen=[],bad=[];const P=curbPaint.splice(0),keep=P.slice();const col=new Set(Object.values(zonePaint));
 box=(x,y,z,w,h,d,c,...r)=>{if(col.has(c)&&h===.09){const a=pt(x-w/2,y+h,z-d/2),b=pt(x+w/2,y+h,z+d/2);seen.push([a,b,c])}return old(x,y,z,w,h,d,c,...r)};
 const tv=verts,fs=faces;verts=[];faces=[];try{for(const [i,j] of cityBlocks()){if(i===-9||j===-9)continue;const k=zoneCode(i,j);tr();roadPaint(i,j,road(i),road(j),k,false)}}finally{box=old;verts=tv;faces=fs;tr()}
 const made=curbPaint.splice(0);curbPaint.push(...keep);let lo=99,hi=0;
 made.forEach((c,n)=>{const [a,b]=seen[n],e=c.horizontal?[a[2],b[2]].map(z=>Math.abs(z-road(street(c.z)))):[a[0],b[0]].map(x=>Math.abs(x-road(street(c.x))));lo=Math.min(lo,...e);hi=Math.max(hi,...e);if(Math.min(...e)<7.49||Math.max(...e)>7.8)bad.push([c.type,...e])});
 let overlap=0;for(let i=0;i<keep.length;i++)for(let j=0;j<i;j++){const a=keep[i],b=keep[j];if(a.horizontal!==b.horizontal)continue;const [p1,q1,p2,q2]=a.horizontal?[a.x,a.z,b.x,b.z]:[a.z,a.x,b.z,b.x];if(Math.abs(q1-q2)<1&&Math.abs(p1-p2)<(a.len+b.len)/2)overlap++}
 const mall=keep.filter(c=>!c.horizontal&&malls94.has(street(c.x)*32+Math.floor((c.z-road(-9))/SPAN)-9)).length;
 return [made.length===seen.length,keep.length,+lo.toFixed(2),+hi.toFixed(2),bad.length,overlap,mall,frame54(0)]})()'''
RULES='''(()=>{const out={};for(const type of ['fire','bus','short','load','pickup']){const c=curbPaint.find(c=>c.type===type&&!drivewayRule({...c,type:0,a:0}));const hz=c.horizontal,off=hz?c.z-road(street(c.z)):c.x-road(street(c.x)),s=Math.sign(off);
 const q={type:0,x:hz?c.x:road(street(c.x))+s*6.04,z:hz?road(street(c.z))+s*6.04:c.z};q.a=roadFrame({...q,a:0}).a;const tries=[0,PI/2,PI,-PI/2].map(a=>checkCurb({...q,a})).map(v=>v.short?'short':v.reason);out[type]=tries}return out})()'''
if __name__=='__main__':
 try:
  pg,q=open_city();pg.set_default_timeout(90000)
  a=q(CHECK);print('Paint',a);assert a[0] and a[1]>200 and 7.49<=a[2] and a[3]<=7.8 and not any(a[4:]),a
  b=q(RULES);print('Rules',b)
  for k,w in {'fire':'Fire hydrant','bus':'Bus stop','short':'short','load':'Loading only','pickup':'Passenger pickup only'}.items():assert w in b[k],(k,b[k])
  assert not errors,errors;print('PASS · on the kerb, no shared paint, no mall strips, same parking rules')
 finally:browser.close();pl.stop()

"""Measure the rendered glove and palms across last outs and changes of sides."""
from cleatChecks565 import TV565,open_city,pl,browser,errors
import sys

CHECK='''window.field572=(n=8)=>{
 const before=G.seed,old=playArm68,draw=leather572,buf=stream68,at=write68;
 const cases={},peaks={};let samples=0,changes=0,clips=0,high=0,lateral=0,missing=0,seen=0,low=1;
 const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 let palms=[],mitt;
 try{
  stream68=new Float32Array(300000);
  playArm68=(s,e,h,b,w)=>{old(s,e,h,b,w);palms.push(pt(...h))};
  leather572=(h,r)=>{mitt=pt(...h);draw(h,r)};
  for(let day=2;day<n+2;day++){
   G.seed=(4313*day+97)>>>0;const f=dayFixture('diamonds',day),box=boxScore(f),cast=leagueCast(f,false);
   const grab=(t,side,i=0,check=true)=>{
    const s=phaseAt(f,t/seconds63(f)),{teams,ball}=sportFrame(s),a=teams[side][i];
    palms=[];mitt=null;write68=0;const face=cast[side][i],r=athlete68(face,s,a,ball,side,i,false);tr();samples++;
    if(!mitt||palms.length!==2)throw Error('missing mitt '+ball.phase566);
    low=Math.min(low,mitt[1]-a.y);clips=Math.max(clips,gap(mitt,palms[0]));
    if(check){const center=[ball.x,ball.y,ball.z],phase=ball.phase566;
     const near=Math.min(...palms.map(z=>gap(z,center)));
     high=Math.max(high,near);peaks[phase]=Math.max(peaks[phase]||0,gap(mitt,center));seen++
    }
    return mitt
   };
   for(const v of box.plays){
    const rec=v.pitches.at(-1),c=clock566(rec),side=1-v.side,t=v.from63+rec.from75+c.contact+c.length*c.scale;
    cases[rec.label]=(cases[rec.label]||0)+1;
    grab(t-.39*c.scale,side,0,false);let last=grab(t-.081*c.scale,side,0,false);
    for(let z of [-.047,-.013,-.00001,.00001,.016,.04]){
     const h=grab(t+z*c.scale,side,0,z>=-.00001);lateral=Math.max(lateral,gap(last,h));last=h
    }
    if(rec.label==='Ground out')grab(v.from63+rec.from75+c.contact+3.0801*c.scale,side,1);
    if(rec.label==='Fly out')grab(v.from63+rec.from75+c.contact+2.6701*c.scale,side,((rec.bat%2?-1:1)*v.wide)>0?8:6);
    if(!v.i)continue;
    for(let k=0;k<=14;k++)grab(v.from63+k*.05,v.side);
    const finish=v.from63+v.lead75;
    grab(finish-1.16,side,0,false);
    for(let k=15;k>=0;k--)grab(finish-k*.05,side);
    for(let x of [1.4,v.lead75/2,v.lead75-1.28]){
     const {ball}=sportFrame(phaseAt(f,(v.from63+x)/seconds63(f)));
     if(ball.y!==floor566&&abs(ball.y-floor566)>.00001||ball.phase566!=='rubber')missing++
    }
    changes++
   }
   if(boxScore(f)!==box)throw Error('changed fixture')
  }
 }finally{G.seed=before;fixtureCache.delete(G);playArm68=old;leather572=draw;stream68=buf;write68=at;tr();sportRig68=null}
 return [samples,seen,changes,clips,high,lateral,low,missing,cases,peaks,frame54(0)]
};0'''

def run():
 page,q=open_city();page.set_default_timeout(64000)
 try:
  q(TV565);q(CHECK);a=q('field572(10)');print('Palms',a)
  assert a[0]>5000 and a[2]>150 and not a[3] and a[4]<.164 and a[5]<.047 and a[6]>.083 and not a[7] and len(a[8])>=3 and max(a[9].values())<.208 and not a[-1],a
  for tag,x in [('place','.542'),('take','v.lead75-.516'),('catch','v.pitches[0].from75+tim.contact+tim.scale*(tim.length-.076)')]:
   r=q('''let v=boxScore(dayFixture('diamonds')).plays[1],tim=clock566(v.pitches[0]);air565('diamonds',1,'''+x+''',true)''');assert not any(r[1:]),r
   if '--shots' in sys.argv:page.wait_for_timeout(105);page.screenshot(path='.tmp/qa50/mound-'+tag+'.jpg')
  assert not errors,errors;print('PASS · return throws, grip, floor, pickup')
 finally:page.close()
if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()

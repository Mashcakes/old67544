"""Local regression: run after npm run build; no probe is shipped. Default 90 s.
Use --fixed for full distance, --quiet for no traffic, --source to use assembled HTML.
"""
from pathlib import Path
from check import pl,browser,errors,sim
import mimetypes,sys

def run():
 seconds=next((int(x) for x in sys.argv[1:] if x.isdigit()),90)
 page=browser.new_page(viewport={'width':900,'height':608})
 page.on('pageerror',lambda e:errors.append(getattr(e,'stack',str(e))[:380]))
 def serve(r):
  # No external services in the local fixture.
  if not r.request.url.startswith('https://city.test/'):return r.fulfill(status=204,headers={'access-control-allow-origin':'*'})
  rel=r.request.url[18:].split('?')[0] or 'index.html';fp=Path('dist')/rel
  if '--source' in sys.argv and rel=='index.html':fp=Path('palmera.html')
  if not fp.is_file():return r.abort()
  if fp.suffix=='.js' or fp.name=='palmera.html':
   return r.fulfill(content_type='application/javascript' if fp.suffix=='.js' else 'text/html',body=fp.read_text().replace('poster();initGL();','window.probe=s=>eval(s);poster();initGL();'))
  r.fulfill(path=str(fp),content_type=mimetypes.guess_type(str(fp))[0] or 'application/octet-stream')
 page.route('**/*',serve);page.goto('https://city.test/');page.wait_for_function('!!window.probe',timeout=11000)
 cdp=page.context.new_cdp_session(page)
 def q(s):return sim(page,s)
 def heap():
  cdp.send('HeapProfiler.collectGarbage');d=cdp.send('Runtime.getHeapUsage');return [round(d[k]/1e6,2) for k in ['usedSize','backingStorageSize']]
 print('Frame trace',seconds,'s',q('''startWorld(newState(profile({name:'River Lane'}),'free',opt.flags,false,190535));visitAt(L.bus1);closeAll();
 G.h=11.25;G.flags.approaches=G.flags.accidents=G.flags.bias=false;G.flags.traffic=%s;opt.autoRange139=%s;
 rate=0;camMode=0;camHold=90;camYaw=p.a=2.18;G.weather='Clear';
 net36().album=Array.from({length:10},(_,n)=>({photo:'data:image/jpeg;base64,'+String.fromCharCode(65+n).repeat(60960),caption:'Photo '+n}));
 const r=lines134.B1;G.link134.time=r.offset+r.loop-15;G.link134.late={};streetTick136(.05);drawWorld();
 [G.flags.traffic,opt.autoRange139,!!glReady,G.cars.length,gl.getError(),p.x,p.z,net36().album.length]'''%('false' if '--quiet' in sys.argv else 'true','false' if '--fixed' in sys.argv else 'true')),flush=True)
 page.wait_for_timeout(1390);before=heap()
 q('''window.traceDone=false;const seconds=%d;window.frameLog={stand:[],drive:[],writes:[],cpu:[],frames:0,doors:0,passed:false};
 const data=frameLog,start=performance.now(),fn=commit147,encode=encode147,display=drawWorld,sim=simulate;
 let last=0,driving=false,simMs=0,drawMs=0,seen=999;
 const ms=n=>Math.round(n*10)/10;
 encode147=()=>{const t=performance.now(),out=encode();data.encodeMs=ms(performance.now()-t);return out};
 commit147=(slot,v)=>{const t=performance.now(),ok=fn(slot,v);data.writes.push([ms((t-start)*.001),slot,v.length,data.encodeMs,ms(performance.now()-t),ok]);return ok};
 simulate=dt=>{const t=performance.now();sim(dt);simMs+=performance.now()-t};
 drawWorld=()=>{const t=performance.now();display();drawMs+=performance.now()-t};
 rate=1;saveTimer=34.46;
 requestAnimationFrame(function trace(t){
  const span=t-start;
  if(last){(driving?data.drive:data.stand).push(ms(t-last));data.cpu.push([ms(simMs),ms(drawMs)])}
  data.frames++;last=t;simMs=drawMs=0;
  if(!driving&&span>=seconds*500){
   const c=G.cars.find(c=>c.own),l=roadLeg(4,5,1),q=lanePoint(l,33);
   Object.assign(c,q,{s:0,removed:false,stored:false,ai:false});Object.assign(p,sideSpot(c,-1));enterCar(c);
   camHold=90;camYaw=c.a;camPitch=.249;const r=lines134.B1;G.link134.time=r.offset+2*r.loop-7.65;G.link134.late={};driving=true;saveTimer=34.45;
  }
  const c=car();if(c){key.w=c.x< -60&&c.s<7.3;key[' ']=c.x>=-60;data.x=ms(c.x);data.hp=c.hp}
  for(const b of near136)if(b.key==='B1'&&dist(b,L.bus1)<11){if(b.door>.8)data.doors++;if(c){seen=Math.min(seen,dist(c,b));if(c.x>b.x+4&&seen<11)data.passed=true}}
  if(span<seconds*1000){requestAnimationFrame(trace);return}
  rate=0;resetKeys();drawWorld=display;simulate=sim;encode147=encode;commit147=fn;data.gl=gl.getError();data.view=current()?.id||'';data.elapsed=ms(span*.001);window.traceDone=true
 });true'''%seconds)
 page.wait_for_function('window.traceDone',timeout=(seconds+22)*1000)
 report=q('''const {stand,drive,cpu,...other}=frameLog;
 const stats=a=>{a.sort((a,b)=>a-b);return [a.length,...[.5,.95,.99,1].map(k=>a[Math.floor((a.length-1)*k)]),a.filter(m=>m>=500).length]};
 [stats(stand),stats(drive),stats(cpu.map(v=>v[0])),stats(cpu.map(v=>v[1])),other]''');print('n, p50/p95/p99/max ms, >=500 ms (stand / drive / sim / submit)',report,flush=True)
 print('Reload',q('''let v=store.json(AUTO);if(!v)throw Error('Autosave missing');startWorld(readState(v),true);closeAll();rate=0;drawWorld();window.frameLog=null;[net36().album.length,gl.getError(),G.cars.length,!!car()]'''))
 page.wait_for_timeout(440);print('Heap / buffers MB before and after reload',before,heap());assert not errors,errors
 assert report[-1]['gl']==0 and all(r[-1] for r in report[-1]['writes'])
 page.close()
if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()

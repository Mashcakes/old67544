"""Use real streets, meshes, civic agents, key prompts and storage."""
from cityChecks349 import open_city,pl,browser,errors
import sys

PARK='''startWorld(newState(profile({name:'Teri Moreno'}),'free',{...opt.flags,approaches:false,streetLife:true,autonomy:true,traffic:false,weather:false},false,1582));rate=0;
G.h=17.5;G.weather='Clear';visitAt(L.park);closeAll();
const h={x:center(L.park.i),z:center(L.park.j)};
Object.assign(p,{...h,x:h.x-4.3,lot:'',a:0});resetWalkers();initCommunity();prepare250();
let s=nearby552(h,21),starts=walkers.filter(a=>a.outing552&&dist(a,h)<20),bad=0,n=0,collision=0;
for(let t=0;t<154;t++){
 const old=starts.map(coords);simulate(.05);
 starts.forEach((a,i)=>{if(!a.lot&&!a.gone){if(dist(old[i],a)>.19)bad++;if(a.rest552&&!footSegment(old[i],a,'',.27))collision++}});
 const taken=starts.filter(a=>a.rest552?.u>.95);if(taken.length!==new Set(taken.map(a=>a.rest552.seat.key)).size)bad++;
 n=Math.max(n,taken.length)
}
window.agent552=starts.find(a=>a.rest552?.u>.98);window.bench552=s.find(v=>!occupied552(v)&&(!agent552||dist(agent552,v.front)<1.8))||s.find(v=>!occupied552(v));
let t=bench552;Object.assign(p,t.front,{a:t.a});camMode=0;camHold=19;camPitch=.16;camYaw=t.a+PI-.42;camZoom=1.21;
window.tryBench=()=>{let action=prompts().find(r=>r[1]==='Sit on bench');if(action)handleKey(action[0]);for(let i=0;i<27;i++)simulate(.05);return [player552()?.u,frame54(0)]};
[anchors552.size,starts.length,n,bad,collision,new Set(walkers.slice(0,12).map(a=>bias552(a,(a.lo+a.hi)*.5).toFixed(2))).size,tryBench()]'''

def test(touch):
 pg,q=open_city(touch)
 try:
  a=q(PARK);print('Bench survey / starts / sitting / jumps / hits / lines / player',a)
  assert a[0]>=600 and a[1]>=2 and a[2]>0 and not any(a[3:5]) and a[5]>=7 and a[6]==[1,0],a
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa46/rest'+str(touch)+'.png')
  b=q('''let rows=prompts(),v=rows.find(v=>v[0]==='v'),ok=false;if(v){v[2]();ok=dialogue?.a===agent552;endDialogue()}
  handleKey('e');let b=sources550().find(m=>m.id===bench552.key);G.inv.water=2;show('transfer550',{right:b.id});move550(current().arg,'left','water');closeAll();let id=b.id;let z=reload54();b=sources550().find(m=>m.id===id);let before=b.bin.water;show('transfer550',{right:id});move550(current().arg,'right','water');closeAll();[rows.map(v=>v[1]),ok,z,before,G.inv.water,occupied552(bench552),gl.getError()]''');print('Conversation and transfer',b);assert b[0][0]=='Stand up' and (len(b[0])==1 or b[1]) and b[2:]==[0,1,2,False,0],b
  r=q('''Object.assign(p,bench552.front);let sit=tryBench(),save=saveGame('rest552',true);let v=[sit,save,frame54(0)];handleKey(' ');show('debug',{tab:'sidewalk552',menu371:false});[...v,!!player552(),fit349(),gl.getError()]''');print('Save and release',r);assert r==[[1,0],True,0,False,0,0],r
 finally:pg.close()

if __name__=='__main__':
 try:test(False);test(True);assert not errors,errors;print('PASS · Civic walkers use bench slots, belongings, save and stand on both layouts')
 finally:browser.close();pl.stop()

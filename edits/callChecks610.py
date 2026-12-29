"""911 at three levels: urgent, minor and nothing wrong. Posture, the choice, the bill, the van going home, a save."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''window.new610=(o={})=>{startWorld(newState(profile({age:31}),'free',{...opt.flags,motives:false,accidents:false,streetLife:false},false,164));closeAll();rate=0;G.h=11;G.cash=3000;Object.assign(p,freeFoot(coords(L.library.entry)),{lot:''});p.hp=o.hp??100;Object.assign(p.bio,{injury:o.injury||0,ill:o.ill||0,stress:20,exposure:0});return tier610()};
window.go610=(f,n=9000)=>{let k=0;while(!f()&&k++<n){simulate(.05);if(ui.length)closeAll()}return +(k*.05).toFixed(0)};
window.press610=re=>{const b=[...$('panel').querySelectorAll('button')].find(b=>re.test(b.textContent));b.click();return b.textContent.trim()};0'''
def run(touch):
 pg,q=open_city(touch);pg.set_default_timeout(200000);q(SET)
 def shot(n):
  if '--shots' in sys.argv:q('hudTimer=0;updateHUD();frame54(0)');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/out/c-{n}.png')
 assert q("[new610(),new610({hp:80}),new610({injury:12}),new610({hp:40}),new610({ill:8})]")==[0,1,2,2,1]
 # Minor, through the 911 screen, treated on the spot.
 q("new610({hp:76,injury:4});show('health',{tab:'plan'});0")
 q("press610(/Request ambulance/);0");t=q("$('panel').innerText.replace(/\\s+/g,' ')");print('Asked',t[:330]);assert 'life-threatening' in t and '$190' in t and '$1,120' in t,t
 q("press610(/^Call$/);0");a=q("[!!myCall201(),myCall201().q.low610,p.down,frame54(0)]");assert a==[True,True,False,0],a
 cash=q('G.cash')
 s=q("go610(()=>!!ask610())");a=q("[p.down,p.lot,quiet610(myCall201()),code559(myCall201().c),prompts().map(a=>a[1]),frame54(0)]");print('Crew arrives after',s,a);shot('ask')
 assert not a[0] and a[2] and a[3]==0 and len(a[4])==2 and 'Ride to Mercy' in a[4][0] and 'refusal' in a[4][1],a
 q("window.V610=myCall201().c;handleKey('r');0");a=q("[!!myCall201(),p.ward,p.inCare,!!recordOf(p).rescue201,recordOf(p).debt,G.cash,p.hp>76,p.bio.injury<4,frame54(0)]");print('Refused',a);shot('refused')
 assert a[:5]==[False,False,False,False,190] and a[5]==cash and a[6] and a[7] and a[8]==0,a
 a=q("(()=>{const x=coords(p);key.w=true;for(let i=0;i<40;i++)simulate(.05);key.w=false;const moved=dist(p,x);const t=go610(()=>state557(V610)==='Restocking'||state557(V610)==='Ready');return [moved>2,t,state557(V610),[...runs201.values()].filter(v=>v.empty610).length,frame54(0)]})()");print('Van home',a);assert a[0] and a[1]<400 and a[2] in('Restocking','Ready') and a[3:]==[0,0],a
 # Minor, takes the ride: waiting room, no ward bed, ambulance owed separately.
 q("new610({hp:72,injury:5});call610(p,'injury');go610(()=>!!ask610());handleKey('e');0");h=q('now()');cash=q('G.cash')
 a=q("[go610(()=>!myCall201(),12000),p.ward,p.down,dist(p,L.clinic.entry)<9,careOf(p)?.stay||0,recordOf(p).bill.amb610,recordOf(p).debt>0,current()?.id]");print('Rode',a,q("[+(now()-%f).toFixed(1),G.cash-%f,recordOf(p).debt,planItems(recordOf(p).bill).map(a=>a[0]+' '+a[1]*a[2])]"%(h,cash)))
 assert a[1]==False and a[3] and a[4]==0 and a[5]==1120 and a[6],a
 assert q('recordOf(p).debt===share610(recordOf(p).bill)')
 # Save while the crew is asking.
 q("closeAll();new610({hp:76,injury:4});call610(p,'injury');go610(()=>!!ask610());saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;0")
 a=q("[!!myCall201(),myCall201()?.q.low610,go610(()=>!!ask610(),1200)<30,p.down]");print('Reload',a);assert a==[True,True,True,False],a
 a=q("[go610(()=>!myCall201(),1200),p.ward,recordOf(p).debt]");print('No answer',a);assert 20<a[0]<40 and a[1:]==[False,190],a
 a=q("(()=>{const n=[...runs201.values()].filter(v=>v.empty610).length;if(n!==1)throw Error('no van');saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;for(let i=0;i<400;i++)simulate(.05);return [fleet557().map(state557),frame54(0)]})()");print('Save with the van out',a);assert 'Away from bay' not in a[0] and a[1]==0,a
 # Nothing wrong: allowed once, then a nurse.
 q("new610();request610();press610(/^Call$/);0");assert q("myCall201()?.q.low610")
 q("go610(()=>!!ask610());answer610(false);closeAll();request610();0");t=q("$('panel').innerText");assert 'NURSE' in t.upper(),t
 # Urgent is unchanged: no question, siren, ward, advanced charge.
 q("closeAll();new610({injury:12,hp:60});request610();0");t=q("$('panel').innerText");assert '$1,640' in t,t
 q("press610(/Call ambulance/);0");a=q("(()=>{let asked=0;let n=0;let sir='';while(myCall201()&&n++<9000){simulate(.05);if(ui.length)closeAll();if(ask610())asked++;if(myCall201()?.q.phase===3)sir=code559(myCall201().c)}return [asked,sir,p.ward,careOf(p)?.stay>5,recordOf(p).bill.amb610]})()");print('Urgent',a);assert a==[0,2,True,True,1640],a
 pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · three levels, standing, refusal, ride, bill, van home, saves, nurse line')
 finally:browser.close();pl.stop()

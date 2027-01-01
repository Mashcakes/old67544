"""Build 83: sign columns, phone vs. HUD ink, and simultaneous cues.
The probes run only on the local instrumented page. No game save required.
"""
from pocketChecks675 import open_city, BOOT, SCAN, pl, browser, errors
from pathlib import Path
import sys

DIALS=r'''(()=>{
 const c=car(),before=[c.type,c.s,G.modern.miles,lightAhead,performance.now],v=$('speed');
 const rect=s=>v.querySelector(s)?.getBoundingClientRect(),mid=r=>(r.left+r.right)/2;
 const at=r=>[r.x,r.y,r.width,r.height].map(k=>Math.round(k*10)).join();
 const bad=[],styles=new Set();let n=0;
 try{
  for(const type of CAR.keys()){
   c.type=type;if(footPowered(c))continue;styles.add(face644(c));
   for(const miles of [false,true]){
    G.modern.miles=miles;c.s=miles?14:37;let base;
    for(const cue of ['','red','yellow','green','STOP','Yield','no']){
     performance.now=()=>cue==='no'?3000:10;
     lightAhead=()=>{if(!cue)return '';if(want671)Object.assign(want671,{k:cue==='green'?2:cue==='yellow'?1:0,d:45,no:cue==='no',stop:['Yield','STOP'].includes(cue)?cue:''});return 'ahead'};
     carPanel644(c);const r=rect('.road-limit'),a=rect('.signal671 svg'),d=rect('.signal671 small');
     const coords=[v.getBoundingClientRect(),r,rect('.read644 strong'),rect('.dials644')].map(at).join('|');
     if(!cue){base=coords;if(a||d)bad.push([type,'stale']);continue}
     const fail=why=>bad.push([type,face644(c),cue,miles,why]);n++;
     if(coords!==base)fail('moved');
     if(!a||!d||!d.width||v.querySelector('.signal671 small').textContent!==(cue==='no'?'No turn':miles?'148 ft':'45 m')){fail('missing');continue}
     if(a.bottom>d.top+.1||d.bottom>r.top)fail('order');
     const fuel=rect('.fuel645'),slim=rect('.slim644'),units=rect('.read644 small');
     if(fuel.top<units.bottom-.5||slim?.height&&fuel.top<slim.bottom)fail('fuel over instruments');
     if(units.right>v.getBoundingClientRect().right+.5||v.querySelector('.signal671 small').scrollWidth>r.width+.5)fail('overflow');
     for(const box of [a,d]){
      if(Math.abs(mid(box)-mid(r))>.25||box.width>r.width+.25)fail('not over limit');
      for(const e of v.querySelectorAll('.read644 strong,.read644 small,.dials644 text,.row656,.slim644')){
       const x=e.getBoundingClientRect();
       if(Math.min(x.right,box.right)-Math.max(x.left,box.left)>.5&&Math.min(x.bottom,box.bottom)-Math.max(x.top,box.top)>.5)fail(e.tagName+' collision')
      }
     }
    }
   }
  }
 }finally{[c.type,c.s,G.modern.miles,lightAhead,performance.now]=before;carPanel644(c)}
 return [n,[...styles],bad.length,bad.slice(0,4),gl.getError()]
})()'''

WIND=r'''window.replay682=(cam,linked,overlay)=>{
 opt.overlay286=overlay;pocketMode675(linked,93);const e=space517(cam),b=scan675(),m=$('directions286');
 return [...e[1],...b[0],...(e[0]||b[4]?['WebGL']:[]),...(m.hidden===(!overlay||linked)?[]:['wrong cue'])]
};
window.wake682=(kind,long=false)=>{
 const u=handUnit();u.data.alarms292=[];$('alerts283').replaceChildren();$('toast').replaceChildren();
 if(kind===1)preview272({name:'Check in at the office',minute:870,place232:'clinic'},G.day+1,now());
 if(kind===2)alarms292().push({name:'Morning alarm',minute:780,enabled:true,wait:9,day:G.day,owner:p.id,ring:now(),tone:0});
 if(kind)toast(long?'New settings saved. Restart your trip if you would like to start over.':'Paint color saved','var(--green)');
 hudTimer=0;updateHUD();return gl.getError()
};
window.fits682=()=>{
 const items=['speed','rate','pocket675','helpbar','alerts283','tr','wake292','state443','status','toast','shortcuts','prompts','directions286','cruise517','mood','radar-btn','touch-buttons','stick'];
 const vis=items.map(id=>[id,(id==='toast'?$(id).firstElementChild:$(id))]).filter(([,e])=>e&&e.offsetWidth&&e.offsetHeight&&getComputedStyle(e).visibility==='visible');
 const bad=[];
 for(const [i,[id,e]] of vis.entries()){
  const a=e.getBoundingClientRect();if(a.left<-.5||a.right>innerWidth+.5||a.top<-.5||a.bottom>innerHeight+.5)bad.push(id+' off');
  for(const [other,x] of vis.slice(i+1)){
   const b=x.getBoundingClientRect(),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top),w=Math.min(a.right,b.right)-Math.max(a.left,b.left);
   if(h>1.5&&w>1.5)bad.push([id,other,Math.round(w),Math.round(h)])
  }
 }
 return bad
};
window.ink682=()=>{
 const rgb=(e,k)=>getComputedStyle(e)[k].match(/[\d.]+/g).map(Number);
 const y=c=>c.slice(0,3).reduce((v,n,i)=>{n/=255;return v+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)},0);
 const test=(e,k)=>{const a=rgb(e,'color'),b=rgb(k,'backgroundColor'),f=b[3]??1;return Math.min(...[0,255].map(n=>{const i=y(a),p=y(b.map(m=>m*f+n*(1-f)));return (Math.max(i,p)+.05)/(Math.min(i,p)+.05)}))};
 const out=[],u=handUnit(),old=G.modern.phone;let lowest=21;
 G.modern.phones.moto=loadMachine({charge:82},false);
 for(const device of ['leaf','moto'])for(const theme of ['dark','light','auto'])for(const h of [12,22]){
  G.h=h;G.modern.phone=device;const d=mapUnit160();d.theme170=theme;d.clock170=device==='moto';d.date238=d.clock170?'day':'month';
  wake682(1);const b=$('alerts283').firstElementChild;
  const dark=theme==='dark'||theme==='auto'&&(device==='moto'||h===22);
  if(!b.classList.contains(device==='moto'?'droid272':'fruit272')||b.classList.contains('dark681')!==dark||!b.innerText.includes(device==='moto'?'2 Jun · 14:30':'Jun 2 · 2:30 PM'))out.push([device,theme,h,b.innerText]);
  for(const e of b.querySelectorAll('small,time,strong,span'))lowest=Math.min(lowest,test(e,b));
  wake682(2);const a=$('wake292');if(a.hidden||a.classList.contains('dark681')!==dark)out.push('alarm');
  for(const e of a.querySelectorAll('b,time'))lowest=Math.min(lowest,test(e,a));
 }
 G.modern.phone=old;G.h=13;wake682(0);const d=u.data;d.focus=false;d.quiet287=true;d.calendar272=true;
 const push=()=>{notice227({id:8301,owner:p.id,day:1,name:'Meet Jordan',memo:'At the clinic',minute:830,span:30,place232:'clinic'},1,now());return $('alerts283').childElementCount};
 const list=[];pocketMode675(true,87);list.push(push());pocketMode675(false,0);list.push(push());pocketMode675(false,87);list.push(push());push();list.push($('alerts283').firstChild?.dataset.more);wake682(0);
 const rail=$('alerts283'),reply=id=>{relation(id).met=true;G.town.texts.push({owner:p.id,to:id,at:now(),kind:'kind'});checkReplies();return rail.firstElementChild};
 d.focus=true;if(reply('june'))out.push('focus');d.focus=false;
 pocketMode675(true,87);if(reply('june'))out.push('silent driving');
 pocketMode675(false,87);if(reply('june')?.dataset.app!=='Messages'||reply('nia')?.dataset.more!=='1')out.push('messages');
 pocketMode675(false,0);if(rail.childElementCount)out.push('unpowered preview');
 pocketMode675(false,12.1);advance(.4,p);if(rail.firstElementChild?.dataset.app!=='Settings'||!rail.innerText.includes('Low battery'))out.push('battery');
 wake682(0);G.h=13;pocketMode675(false,87);
 return [out,lowest,list]
};0'''

def run(touch):
 page,q=open_city(touch);page.set_default_timeout(79000)
 issues=[];count=0
 sizes=([(390,844),(320,568),(375,812),(568,320),(640,360),(667,375),(844,390),(932,430),(818,542),(711,556),(820,624),(892,565),(1024,650),(768,1024),(1080,720)] if touch else [(1180,770),(900,557),(1440,900),(1024,668),(815,510)])
 try:
  q(BOOT);q(SCAN);q(WIND);page.evaluate('document.fonts.ready');page.locator('#cruise517').click(timeout=18000)
  if not touch:
   r=q('ink682()');print('Alert contrast and delivery',r);assert r[0]==[] and r[1]>=4.5 and r[2]==[0,0,1,'1'],r
  q("pinLocation(L.orchard);closeAll();$('toast').replaceChildren();$('banner').classList.remove('show');0")
  for w,h in sizes:
   page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(340)
   if w in (1180,390,568):
    r=q(DIALS);print('Signs',w,r);assert r[0]>400 and r[2:]==[0,[],0],r
   r=q('''const before=G.score,bad=[],card=$('status');
    try{for(const score of [null,0,99999,1234567,12345678,100000000,10000000000]){
     G.score=score??0;standing675({free:score!=null,value:100});
     const title=card.querySelector('.grade675 span'),num=card.querySelector('.grade675 b');
     if([title,num,title.parentElement].some(el=>el.scrollWidth>el.clientWidth+1)||!num.innerText)bad.push([score,title.innerText,num.innerText])
    }}finally{G.score=before;standing675(G.parole)}bad''');assert not r,(w,h,'status clipped',r)
   r=q('''let out=[];for(const l of [true,false])for(const m of [0,1])for(const o of [false,true]){const v=replay682(m,l,o);if(v.length)out.push([l,m,o,v])}out''');count+=8
   if r:issues.append((w,'navigation',r[:2]))
   assert q("getComputedStyle($('pocket675')).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle($('pocket675')).boxShadow==='none'&&getComputedStyle($('pocket675').firstChild).textShadow!=='none'")
   top=q("$('speed').getBoundingClientRect().top")
   for kind in [1,2]:
    assert q('wake682(%d,true)'%kind)==0;page.wait_for_timeout(320)
    a=q('fits682()');y=q("$('speed').getBoundingClientRect().top")
    if a or abs(top-y)>1:issues.append((w,kind,a,round(top),round(y)))
    if '--shots' in sys.argv:
     Path('.tmp/qa83').mkdir(exist_ok=True,parents=True);page.screenshot(path=f'.tmp/qa83/hud-{w}-{kind}.jpg',quality=93)
   if w in (1180,1440,1024,900) and not touch:
    gap=q("$('toast').getBoundingClientRect().top-$('rate').getBoundingClientRect().bottom")
    if abs(gap-(18+min(0,round(w*.02)-23)))>1:issues.append((w,'gap',gap))
   if w==320:
    page.get_by_role('button',name='Snooze 9 minutes').tap(timeout=6500)
    assert q("$('wake292').hidden&&alarms292()[0].snooze>now()")
   q('wake682(0)')
  print('Cameras, overlay, projection:',count,'views. Overlaps or movement:',issues[:10]);assert not issues,issues[:5]
  btn=page.locator('#pocket675');btn.tap(timeout=7500) if touch else btn.click(timeout=7500)
  assert q("current()?.id==='phone'&&frame54(0)===0")
 finally:page.close()
if __name__=='__main__':
 try:
  for t in (False,True):
   if ('--desktop' if t else '--touch') not in sys.argv:run(t)
  assert not errors,errors;print('PASS · signals, map shortcut, devices, toast placement and navigation')
 finally:browser.close();pl.stop()

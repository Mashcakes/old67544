"""Dashboard and handset on the road. Check actual DOM positions and text
across power, watch, projection and screen transitions, not CSS constants."""
from cruiseChecks517 import open_city,pl,browser,errors,BOOT
import sys
SIZES=[[(1440,900),(1180,770),(1024,668),(900,557),(815,510)],[(390,844),(320,568),(375,812),(568,320),(640,360),(844,390),(932,430),(768,1024),(1080,720)]]
SCAN=r'''G.flags.motives=true;opt.compact443=opt.mini463=false;p.f.wrist=0;G.h=13;G.day=1;rate=0;
window.pocketMode675=(wire,charge,wrist=0)=>{
 let a=mapUnit160();Object.assign(a,{charge,mount:false,project389:true,paired287:wire?[key287(car())]:[],quiet287:true});p.f.wrist=wrist;hudTimer=radar139.next=$('radar').next389=0;return frame54(0)
};
window.scan675=()=>{
 const C=id=>$(id).getBoundingClientRect(),seen=id=>C(id).height>1&&getComputedStyle($(id)).visibility!=='hidden';
 const ids=['status','rate','pocket675','radar-btn','state443','maneuver389','tr','speed','cruise517','helpbar','mood','nav','stick','touch-buttons','shortcuts'].filter(seen),bad=[];
 const nums=v=>[v.left,v.top,v.width,v.height].map(Math.round);
 for(const [i,x] of ids.entries()){
  const r=C(x);if(r.x<-.6||r.right>innerWidth+1||r.y<-.6||r.bottom>innerHeight+1)bad.push(x+' off screen');
  for(const y of ids.slice(i+1)){
   const z=C(y),w=Math.min(r.right,z.right)-Math.max(r.left,z.left),h=Math.min(r.bottom,z.bottom)-Math.max(r.top,z.top);
   if(h>1.5&&w>1.5)bad.push([x,y,Math.round(h),Math.round(w)])
  }
 }
 const k=C('pocket675');if(k.width>C('state443').width+1)bad.push('width');
 for(const n of $('pocket675').querySelectorAll('.read675,.temp675,.time675,.power675,.date675,.away675')){
  const a=n.getBoundingClientRect();if(a.right>k.right+1||a.bottom>k.bottom+1||n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1)bad.push('spill '+n.className+' '+n.scrollWidth+' '+n.scrollHeight)
 }
 return [bad,['status','radar-wrap','state443','pocket675'].map(x=>nums(C(x))),$('pocket675').innerText.replaceAll('\n','/'),$('speed').innerText.split('\n').slice(-1)[0],gl.getError()]
};0'''
def run(t):
 pg,q=open_city(t);pg.set_default_timeout(65000);violations=[]
 try:
  q(BOOT);q(SCAN)
  for w,h in SIZES[int(t)]:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(115)
   for linked in [False,True]:
    q('G.h=13;G.day=1;0')
    states=[]
    for charge,wrist in ((93,0),(0,0),(0,1)):
     assert q(f'pocketMode675({str(linked).lower()},{charge},{wrist})')==0
     pg.wait_for_timeout(45);a=q('scan675()');states.append(a);b=a[2];
     if '--shots' in sys.argv and (w in (320,390,568,844,1180) or not linked and w in (768,815)) and (charge or w in (320,1180) and wrist):pg.screenshot(path=f'.tmp/qa82/glance{w}-{int(linked)}-{charge}.jpg',quality=91)
     if a[0] or a[4] or 'Liberty' in a[3] or (charge and (('Liberty' in b)==linked or '93%' not in b)) or not charge and ('Liberty' in b or '90°' in b or bool(wrist)!=('1:00' in b)):violations.append([w,linked,charge,wrist,a]);
    if states[0][1]!=states[1][1] or states[2][1]!=states[1][1]:violations.append([w,linked,'resize',states[0][1],states[1][1]])
    z=q('''G.h=23.92;G.day=119;pocketMode675('''+str(linked).lower()+''',100);scan675()''')
    if z[0]:violations.append([w,linked,'long readings',z])
  print('Surface',t,len(violations),'issues');print(*violations[:14],sep='\n');assert not violations,violations[-1:]
  q('G.h=13;G.day=1;0')
  a=q('''let z=[];for(let w=0;w<wristItems.length;w++){pocketMode675(false,0,w);z.push($('pocket675').innerText.includes('1:00 PM'))}let s=$('rate').querySelectorAll('button').length;[z,s,frame54()]''');assert a==[[False,True,True,False,False,False,True],6,0],a
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · road, dash, needs, battery, watches and stable footprint')
 finally:browser.close();pl.stop()

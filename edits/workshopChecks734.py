"""Run after assembly: CHECK_TIMEOUT=50000 python3 -B edits/workshopChecks734.py"""
from cityChecks349 import browser, errors, open_city, pl

SETUP = '''rate=0;closeAll();if(p.lot)exitLot();G.flags.autonomy=false;
window.car734=G.cars.find(v=>v.own);window.id734=car734.id;
window.seated734=()=>p.ride===id734&&car()===car734&&dist(p,car734)<.001&&p.a===car734.a;
window.place734=(id='paint',i=1,t=0,view=0)=>{
 const b=L[id].bay701,d=b.doors[i-1],c=car734;G.h=11;
 Object.assign(c,{type:t,x:d.x,z:d.z+b.face*6,a:b.yaw,s:0,stored:false,removed:false});
 for(const a of walkers)if(dist(a,d)<16)a.gone=true;
 for(const v of G.cars)if(v!==c&&dist(v,d)<15)v.removed=true;
 p.ride=0;Object.assign(p,sideSpot(c));ensure652();sitIn(c);camMode=view;
 approach710(c,id);rate=0;return !!rolling710()
};
window.restore734=()=>{const e=reload54();car734=G.cars.find(v=>v.id===id734);return !e&&!!car734};
window.cycle734=(max=480)=>{
 const seen=new Set();let n=0;rate=0;
 while((exchange||rolling710())&&n++<max){
  const phase=roll710?.phase||exchange.kind;
  if(rolling710()&&!seated734())throw Error('Lost driver · '+phase);
  if(!seen.has(phase)){
   seen.add(phase);let draws=0;const orig=cab284;
   try{cab284=(c,...args)=>{if(c.id===id734)draws++;return orig(c,...args)};
    if(frame54(0))throw Error('WebGL error');
   }finally{cab284=orig}
   if(rolling710()&&!isOpenRide(car734)&&draws!==1)throw Error('Driver count · '+phase+' · '+draws);
   if(reversing734(car734)&&!isOpenRide(car734)&&gearText(car734)!=='R')throw Error('Reverse gear');
  }
  simulate(.05);rate=0
 }return [...seen].join(' ')
};true'''


def bays():
    pg,q=open_city();pg.set_default_timeout(65000)
    try:
        assert q(SETUP)
        ids=q('shops646.slice()')
        for i,name in enumerate(ids):
            for lane in [1,2]:
                assert q(f'place734("{name}",{lane},{[0,37,11,43,4][i%5]},{(lane+i)%3})')
                result=q('''const cash=G.cash,inside=cycle734();let parked=seated734()&&here710(car734)&&driving.off&&gearText(car734)==='P';
                 let screen=current()?.id;closeAll();for(let n=0;n<15;n++)simulate(.05);
                 const still=seated734();if(!still)throw Error('Walked away');
                 leaveCar(true);let drop=cycle734(),ok=!p.ride&&here710(car734)&&!indoorBlocked(p.x,p.z,.302);
                 depart710(car734);let out=cycle734();[inside,parked,screen,drop,ok,out,seated734(),!p.lot&&!car734.removed&&!car734.bay710,G.cash===cash,frame54(0)]''')
                assert result==['open in',True,'bay658','drop',True,'board out apron',True,True,True,0],(name,lane,result)
        print('PASS · driver drawn through entry and exit, voluntary exit and reboarding ·',len(ids)*2,'bays')
        r=q('''place734();cycle734();closeAll();const c=car734,other=G.cars.find(v=>v!==c&&!v.own&&!v.pilot&&!v.stored),d=L.paint.bay701.doors[0];
         Object.assign(other,{x:d.x,z:d.z-4,a:0,removed:false});depart710(c);
         const blocked=!rolling710()&&seated734()&&here710(c);other.removed=true;
         const old=c.col,money=G.cash;open658(c,'paint');job479(c,{},'Respray',95,['paint','#ffc112']);
         const offered=current()?.id;back();const untouched=seated734()&&c.col===old&&G.cash===money&&!c.order702;
         const kept=restore734()&&seated734()&&here710(car734);G.day+=2;clock729();
         const safe=seated734()&&!!car734.bay710&&!car734.apron729;depart710(car734);[blocked,offered,untouched,kept,safe,cycle734(),seated734()]''')
        assert r==[True,'estimate702',True,True,True,'out apron',True],r
        print('PASS · blocked exit, cancellation, seated save/reload, custody and drive-out without purchase')
    finally:pg.close()


def work():
    pg,q=open_city(True);pg.set_default_timeout(48000)
    try:
        assert q(SETUP)
        def tap(text):pg.locator('#panel button',has_text=text).first.tap(timeout=15000)
        assert q('''place734('paint',2,0,1);cycle734();window.before734=G.cash;seated734()&&current()?.id==='bay658'&&!fit349()''')
        pg.locator('#panel .head button').first.tap()
        assert q('''!frame54(0)&&seated734()&&!current()''')
        pg.locator('#touch-buttons [data-touch="e"]').first.tap()
        pg.locator('#panel .swatch658 button').first.tap()
        tap('Respray ·');tap('Cancel')
        assert q('''seated734()&&G.cash===before734&&!car734.order702''')
        tap('Respray ·');assert q('''window.ticket734=current().arg.j;seated734()&&G.cash===before734&&!fit349()''')
        # Observe the actual button callback and both sides of the door latch in one event turn.
        r=q('''$('panel').querySelector('.foot .primary').click();rate=0;const early=cycle734(6),uncharged=seated734()&&!car734.order702&&G.cash===before734;
         const latch=cycle734(),cost=before734-G.cash,booked=!!car734.order702&&!p.ride;
         const loaded=restore734()&&!p.ride&&here710(car734)&&!!car734.order702;
         wait702(car734,car734.order702);
         [early,uncharged,latch,booked,cost===ticket734.price,loaded,car734.col===ticket734.op[1],current()?.id,fit349(),frame54(0)]''')
        assert r==['drop',True,'drop',True,True,True,True,'done702',0,0],r
        tap('Drive out');assert q('''cycle734();seated734()&&!p.lot&&!frame54(0)&&G.cash===before734-ticket734.price''')
        print('PASS · touch review, cancel, confirmed handoff, no early or double charge, paid reload, completion and pickup')
    finally:pg.close()


def surfaces():
    pg,q=open_city();pg.set_default_timeout(55000)
    try:
        assert q('''const a={},b={};[98,103,100,104,112,101,95].map(d=>detail735(a,d*d,102,197)).join('')==='0000110'&&[192,198,196,211,198,184].map(d=>detail735(b,d*d,102,197)).join('')==='111221' ''')
        r=q('''rate=0;closeAll();if(p.lot)exitLot();drawSky=drawInk=()=>{};G.h=14;
        const views=[...shops646.map(k=>[k,7,3]),['diner',15,12],['outfit',28,3],['addr72',23,2]];
        const check=([id,d,dx])=>{
         const l=L[id],b=l.bay701||{...l.bounds,face:l.v,yaw:l.v<0?PI:0},z=b.z+b.face*(l.bay701?9.5:l.bounds.d/2);
         Object.assign(p,{x:b.x+dx*b.face,z:z+(d+1.5)*b.face,a:b.yaw});
         chooseCamera=()=>{let r=Math.hypot(dx,d);camera({x:b.x,y:3.2,z},b.yaw-Math.atan2(dx,d),Math.atan2(-1.6,r),Math.hypot(r,1.6),1.59);CAM.len=.015};
         const render=renderMeshes;let batch;try{renderMeshes=v=>batch=v;drawWorld()}finally{renderMeshes=render}
         const read=()=>{const w=view.width,h=view.height,a=new Uint8Array(w*h*4);render(batch);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
         const a=read();farPlane-=.68;const u=read();let diff=0;
         for(let k=0;k<a.length;k+=4)if(Math.max(abs(a[k]-u[k]),abs(a[k+1]-u[k+1]),abs(a[k+2]-u[k+2]))>=18)diff++;
         return [id,batch.length,diff,gl.getError()]
        };views.map(check)''')
        assert all(n and count<5 and not error for _,n,count,error in r),r
        print('PASS · mesh hysteresis, small visibility changes against a fixed camera ·',len(r),'views')
    finally:pg.close()


if __name__=='__main__':
    try:bays();work();surfaces();assert not errors,errors
    finally:browser.close();pl.stop()

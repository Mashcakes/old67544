"""Hold a direction through every floor, stop on any landing, go on, or step in. Owned and rented homes."""
from cityChecks349 import open_city,browser,pl,errors
SET='''G.flags.autonomy=G.flags.motives=G.flags.rent=G.flags.biology=G.flags.streetLife=false;
window.tall609=Object.values(L).filter(l=>l.floors246?.length>2&&!l.parent67);
window.at609=(l,i,rent)=>{closeAll();resetKeys();held527=false;auto484=null;p.q=[];if(p.lot)exitLot();delete G.property.deeds[l.id];if(!rent)G.property.deeds[l.id]='house';G.property.home=l.id;enter349(l.id,9);closeAll();if(i)swap484(L[l.floors246[i]]);Object.assign(p,door,{a:PI});camMode=3;camYaw=0;frame54(0)};
window.run609=(k,n,dt=.05,stop=()=>false)=>{key[k]=true;const seen=[];let still=0,j=0,maxTurn=0;for(;j<n&&!stop();j++){const a=p.q[0]?.live?.face;simulate(dt);const v=p.q[0]?.live;if(v&&a!=null&&v.seg!=='in')maxTurn=Math.max(maxTurn,abs(ad(a,v.face)));const f=L[p.lot].level246+(v?v.seg:'room');if(seen.at(-1)!==f)seen.push(f);if(v&&j>20&&abs(v.vel)<.1)still++}key[k]=false;return [seen,+(still*dt).toFixed(1)]};0'''
def run(touch):
 pg,q=open_city(touch);pg.set_default_timeout(120000);q(SET)
 n=q('tall609.length');print('Houses with three floors or more',n)
 for i in (0,n//2,n-1):
  for rent in ('false','true'):
   for dt in ('.0167','.05'):
    top=q(f'tall609[{i}].floors246.length-1')
    q(f'at609(tall609[{i}],0,{rent});0');a=q(f"run609('s',Math.round({top}*11/{dt})+Math.round(3/{dt}),{dt})")
    want=['0in','0up']
    for f in range(1,top+1):want+=[f'{f}down']+([f'{f}up'] if f<top else [f'{f}in',f'{f}room'])
    assert a[0]==want and a[1]==0,(i,rent,dt,a)
    q(f'at609(tall609[{i}],{top},{rent});0');b=q(f"run609('s',Math.round({top}*11/{dt})+Math.round(3/{dt}),{dt})")
    want=[f'{top}in',f'{top}down']
    for f in range(top-1,-1,-1):want+=[f'{f}up']+([f'{f}down'] if f else ['0in','0room'])
    assert b[0]==want and b[1]==0,(i,rent,dt,b)
 print('Non-stop up and down',top)
 # Let go close to the second floor: stand there, facing no door, until told otherwise.
 q('at609(tall609[0],0,true);0')
 a=q('''(()=>{run609('s',900,.05,()=>{const v=p.q[0]?.live;return L[p.lot].level246===1&&v?.seg==='down'&&v.t*run484<.4});for(let i=0;i<60;i++)simulate(.05);const v=p.q[0]?.live,x=[L[p.lot].level246,v?.seg,+v.t.toFixed(2),+v.vel.toFixed(2)];for(let i=0;i<100;i++)simulate(.05);return [x,L[p.lot].level246,p.q[0]?.live?.seg,frame54(0),$('queue').innerText.replace(/\\n/g,' ')]})()''');print('Stop',a)
 assert a[0][0]==1 and a[0][1]=='in' and abs(a[0][3])<.02 and a[1:4]==[1,'in',0] and 'Upstairs' in a[4] and 'Downstairs' in a[4],a
 a=q("run609('s',240)");assert a[0][-1]=='2room' and '1up' in a[0] and '0up' not in a[0],a
 # Back from the landing goes into the floor; E does too, while still walking.
 q('''at609(tall609[0],0,true);run609('s',900,.05,()=>L[p.lot].level246===1&&p.q[0]?.live?.seg==='down'&&p.q[0].live.t*run484<.4);for(let i=0;i<40;i++)simulate(.05);0''')
 a=q("run609('w',60)");print('Step in',a);assert a[0][-1]=='1room',a
 q('''at609(tall609[0],0,true);run609('s',900,.05,()=>L[p.lot].level246===1&&p.q[0]?.live?.t<.7);0''')
 pg.keyboard.press('e');q('for(let i=0;i<140;i++)simulate(.05);0');assert q('[L[p.lot].level246,p.q.length]')==[1,0]
 # Half way up, change your mind: back to the floor you left.
 q("at609(tall609[0],0,true);run609('s',60);0");a=q("run609('w',140)");print('Turn back',a);assert a[0][-1]=='0room',a
 pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · non-stop, stop, go on, step in, turn back, rented and owned, two frame rates')
 finally:browser.close();pl.stop()

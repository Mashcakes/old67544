"""Coastal weather, home energy and fabric checks. No network or real time needed."""
from filmChecks import city,pl,browser,errors

def run():
 a,q=city((390,844),True);panel=a.locator('#panel');tap=lambda k:panel.get_by_role('button',name=k,exact=True).first.tap(timeout=3200)
 try:
  r=q('''G.flags.traffic=false;trafficTick(.05);G.weather='Rain';G.front72=null;G.h=13;visitAt(L.clinic);closeAll();p.f.look=0;p.bio.wet=0;advance(.5);let soaked=p.bio.wet,street=air182().street;p.f.look=40;p.bio.wet=0;dryClothing(p,.5,false);let shell=p.bio.wet;p.f.look=0;G.flags.weather=false;setFront72('Clear');for(let i=0;i<4;i++)advance(.25);let prev=air182().street;let e=reload54();advance(2.1);[soaked,shell,street,prev,e,air182().street,frame54()]''')
  assert r[0]>r[1]>0 and r[2]>r[3]>0 and r[3]>r[5] and not r[4] and not r[6],r
  print('PASS · soak, shell protection, rain clears, pavement dries over reload',r)
  r=q('''let bad=[],d=0,range=[100,0],humid=[99,0];for(let h=0;h<112*24;h+=2.4){for(const l of [L.home,L.clinic,L.beach,L.park]){let out=outdoor182(h,outlook72(Math.floor(h/4)),l);if(out.rh<15||out.rh>100||out.dew>out.temp||!Number.isFinite(out.feel+out.evap)||out.temp<2||out.temp>42)bad.push([h,l.id,out]);range=[Math.min(range[0],out.temp),Math.max(range[1],out.temp)];humid=[Math.min(humid[0],out.rh),Math.max(humid[1],out.rh)];d++}}[d,bad.length,bad.slice(0,1),range,humid]''')
  assert not r[1],r;print('PASS · seasonal range, dew point and humidity',r)
  q("visitAt(L.home);enterLot('home');closeAll();show('house',{tab:'home'})")
  panel.get_by_role('button',name='Home climate').tap(timeout=3200);a.wait_for_timeout(120);a.screenshot(path='.tmp/thermo182.jpg',quality=85);tap('Windows');q("closeAll();advance(1);show('climate182')");tap('Lower target')
  r=q('''closeAll();let t=air182().target,v=air182();v.room=27;v.rh=88;G.flags.rent=true;G.grid114.mode=1;G.grid114.start=now()-.1;G.grid114.end=now()+2;let e=v.kwh;advance(1);let o=[e===v.kwh,v.room,modeText182(v)];advance(3);let next=[v.mode,v.target,v.kwh];[o,v.room,modeText182(v),v.kwh>e,frame54(),reload54(),air182().mode===next[0]&&air182().target===next[1],t]''')
  assert r[0][0] and r[0][1]>r[1] and r[3:7]==[True,0,0,True] and r[-1]<22,r
  print('PASS · power interruption, thermostat restart, metering and saved setpoint',r)
  r=q('''show('phone',{app151:'Daybreak'});[current().id,current().arg.app151,$('panel').innerText.includes('Dew point'),$('panel').scrollWidth-$('panel').clientWidth,frame54()]''');assert r==['phone','Daybreak',True,0,0],r
  tap('Switch weather units');assert q("$('panel').innerText.includes('°C')")
  a.wait_for_timeout(220);a.screenshot(path='.tmp/weather182.jpg',quality=86);print('PASS · Daybreak humidity, dew point, units and mobile width')
 finally:a.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()

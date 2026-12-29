"""A car beside a bus and the bus itself both keep moving, and never touch."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(200000)
 r=q('''(()=>{G.flags.traffic=true;G.flags.streetLife=G.flags.accidents=G.flags.weather=false;const out=[];let tries=0;
  for(let i=0;i<9000&&out.length<6&&tries<40;i++){simulate(.05);if(ui.length)closeAll();p.hp=100;if(i%40)continue;
   if(!i||!near136.length){const b=pos134(onLine134(lines134[patterns134[i/40%patterns134.length|0][0]],0,sec134()));if(b)Object.assign(p,freeFoot({x:b.x+30,z:b.z+30}),{lot:''});continue}
   const b=near136.find(b=>b.speed>3&&!b.turn252);if(!b)continue;const f=roadFrame(b),l=legAt(b,f.d);if(!l||!avenue388(l)||abs(ad(b.a,l.a))>.03)continue;const at=alongLeg(l,b);if(at<30||at>SPAN-60)continue;tries++;
   const side=acrossLeg(l,b),lane=side>3.6?1.94:5.39,s=lanePoint(l,at-2.4,side+(lane>side?1:-1)*2.5),c=Object.assign(makeCar(9001+out.length*3,0,s.x,s.z,s.a+(lane>side?-.1:.1),'#48a'),{ai:true,d:l.d,ix:l.I,iz:l.J,s:0,cruise:11});
   if(G.cars.some(k=>!k.removed&&dist(k,s)<9)||blockedAt(c,c.x,c.z,c.a)||hitsCoach136(c,c.x,c.z,c.a))continue;G.cars.push(c);const id=token134(b),x0=coords(c),b0=coords(b);let car0=0,bus0=0,touch=0;
   for(let k=0;k<360;k++){simulate(.05);if(ui.length)closeAll();const n=near136.find(v=>token134(v)===id);if(n&&!bus0&&dist(n,b0)>8)bus0=k*.05;if(!car0&&dist(c,x0)>8)car0=k*.05;if(n&&overlap(boundsFor(c),n.shell))touch++}
   out.push([+car0.toFixed(1),+bus0.toFixed(1),touch,c.hp]);c.removed=true}
  return [tries,out]})()''');print('Alongside a bus: car s, bus s, touching, hp',r)
 assert len(r[1])>=3 and all(a[2]==0 and a[3]==100 and 0<a[1]<6 for a in r[1]) and sum(0<a[0]<8 for a in r[1])>=len(r[1])-1,r
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · cars and buses pass each other without waiting or touching')
 finally:browser.close();pl.stop()

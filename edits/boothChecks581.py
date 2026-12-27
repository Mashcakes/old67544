"""Check actual world coordinates, curtain, cancellation and payment, not just labels."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''G.flags.motives=G.flags.approaches=G.flags.biology=G.flags.autonomy=false;G.cash=32000;rate=0;
 enter349('outfit',12);window.opaque581=()=>{const v=p.q[0],m=routinePoseAt(p,v),b=state581(v),d=dist(p,furnPos(v.station));return [v.station.i,+d.toFixed(3),+b.open.toFixed(3),+m.u.toFixed(2),m.after334,m.privacy304||0,dist(p,m),stepLabel(v)]};
 window.try581=(idx=0,style=9)=>{
  closeAll();let booth=roomFurniture().filter(t=>t.prop==='fit')[idx];openLook(40);current().arg.booth581=booth;
  editModel.look=style;editModel.wear110=targetSize110(p.f);const sum=styleQuote(editModel).total,was=G.cash;
  changeLook();let n=0;while(p.q.length&&!p.q[0].elapsed&&n++<300)simulate(.04);
  if(!p.q[0]?.booth581)throw Error('Not in fitting room: '+p.q[0]?.label);
  return [sum,was,opaque581(),frame54(0)]
 };
 window.monitor581=(n=0)=>{let near=0,placed=0,shown=0,peak=0,open=0,wrong=0;const t=p.q[0],s=G.cash;
  while(p.q.length&&(n<=0||t.elapsed<n)){
   const a=coords(p),[,d,w,u,after,mask,gap]=opaque581();if(d<.08)near++;
   if(w===1&&d<.8&&d>.28)open++;if(mask>0){placed++;if(w>.001||d>.08)shown++}
   if(u>0&&u<1&&(d>.08||gap>.001||w>.001)||G.cash!==s||after&&u<.7)wrong++;
   simulate(.025);peak=Math.max(peak,dist(a,p));
  }return [open,near,placed,shown,wrong,+peak.toFixed(3),p.q.length,frame54(0)]
 };0'''

def check(touch):
 pg,q=open_city(touch)
 try:
  def shot(tag):
   if '--shots' in sys.argv:pg.wait_for_timeout(120);pg.screenshot(path=f'.tmp/qa51/booth-{touch}-{tag}.jpg',quality=90)
  q(SET);a=q('try581(1,9)');assert a[2][0]==9 and not a[-1],a
  q('monitor581(.8)');shot('enter');b=q('monitor581(3.75)');print('Inside',touch,a[:3],b);shot('inside');assert b[0] and b[2]>32 and not b[3] and not b[4] and b[5]<.065 and not b[-1],b
  t=q('let f=p.q[0].station;cancel159(0);drain349();[G.cash,dist(furnPos(f),p),!!indoorBlocked(p.x,p.z),frame54(0)]');assert t[0]==a[1] and t[1]>1.2 and not any(t[2:]),t
  a=q('try581(0,9)');assert a[2][0]==1
  b=q('monitor581()');assert b[0]>18 and b[1]>120 and b[2]>52 and not b[3] and not b[4] and b[5]<.065 and not any(b[-2:]),b
  c=q('[G.cash,p.f.look,!!indoorBlocked(p.x,p.z),frame54(0)]');print('Walk out',c,b);assert c==[a[1]-a[0],9,False,0],c
  a=q('try581(1,6)');assert q('skipStep();[p.q.length,G.cash,p.f.look,!!indoorBlocked(p.x,p.z),frame54(0)]')==[0,a[1]-a[0],6,False,0]
  z=q('''for(let f of roomFurniture())if(f.prop==='fit')f.condition=0;openLook(40);editModel.look=4;changeLook();[current().id,p.q.length,p.f.look,frame54(0)]''');assert z==['look',0,6,0],z
  print('PASS · both doors, changing only inside, skip, cancel, blocked, price')
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()

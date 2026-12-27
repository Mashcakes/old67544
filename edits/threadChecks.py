from filmChecks import *

def wardrobe(size=(1120,760),touch=False):
 a,q=city(size,touch)
 try:
  a.set_default_timeout(3300)
  panel=a.locator('#panel')
  def shot(n):
   if '--shots' in sys.argv:
    a.wait_for_timeout(170);a.screenshot(path='.tmp/'+n+('T' if touch else '')+'.jpg',quality=88)
  def press(n):
   x=panel.get_by_role('button',name=n,exact=True).first
   if touch:x.tap()
   else:x.click()
  def yes():
   x=panel.locator('.foot .primary').first
   if touch:x.tap()
   else:x.click()
  print(q('''window.place97=n=>{closeAll();if(p.lot)exitLot();G.h=11;visitAt(L[n]);enterLot(n);show('place',{id:n});return [p.lot,$('panel').innerText.match(/Tailoring & dye|Plastic surgery/g)]};window.complete97=()=>{let i=0;while(p.q.length&&i++<330){worldTime+=.078;queueTick(.078)}return [i,G.cash,frame54()]};window.fit97=()=>$('panel').scrollWidth-$('panel').clientWidth;[place97('home'),place97('outfit'),place97('atelier')]'''))
  assert q('''openAtelier97();[current().id,activePreview,fit97(),gl.getError()]''')==['atelier97',True,0,0];shot('cut97')
  press('Dye');assert q('''[current().arg.id,tailorPlan97(current().arg).issue,fit97(),gl.getError()]''')==[1,'',0,0];shot('dye97');yes();yes()
  result=q('''let k=piece97(p,1),old=k.colors[0];let t=complete97();const z=rack96().skill;[t,old!==k.colors[0],washPiece79(p,1).until>now(),z,reload54(),rack96().skill,!!(washPiece79(p,1).until>now())]''');print('Dyed spare & reload',result,flush=True);assert result[0][1:]==[8496,0] and result[1:]==[True,True,.31,0,.31,True],result
  q("openAtelier97()");a.locator('#project97').fill('Beach stripes');yes();yes();got=q('''let [i,cash,e]=complete97();let b=rack96().look.at(-1);[i,cash,e,b.id,b.label,b.trim,b.source,rack96().skill]''');print('Custom cut',got,flush=True);assert got[2:7]==[0,100,'Beach stripes',2,'sewn']
  got=q('''openLook(40);const g=clone(p.f.pal);editModel.pal.shirt='#173489';editModel.jaw=4;editModel.height=1.16;editModel.bodyRate='off';let b=styleQuote(editModel),amt=G.cash;changeLook();let r=complete97();[b.total,amt-G.cash,p.f.jaw,p.f.height,p.f.bodyRate,worn96(p),p.f.pal.shirt,reload54(),p.f.copy96,p.f.pal.shirt,rack96().look.length]''');print('New color & held traits',got,flush=True);assert got==[55,55,0,1,'steady',101,'#173489',0,101,'#173489',4]
  q('''place97('home');openLook();editModel.look=1;selectItem96(editModel,'look');redraw(true)''');press('Colors');shot('chips97');press('Beach stripes');yes();assert q('''complete97();[worn96(p),p.f.look,p.f.pal.shirt,gl.getError()]''')==[100,1,'#7e5467',0]
  assert q("place97('salon');show('care96');fit97()")<=0;panel.get_by_text('Body · wax',exact=True).click();yes();res=q("let s=G.cash;complete97();personalDay();[p.f.calves,s-G.cash,growth96(p,false),p.f.bodyRate]");assert res==[0,58,0,'steady'],res
  q("place97('clinic');show('care96')");panel.get_by_text('Plastic surgeon',exact=True).click();assert q('''[current().id,activePreview,!!$('preview')?.querySelector('canvas'),fit97(),gl.getError()]''')==['consult96',True,True,0,0];panel.locator('select').select_option('3');shot('jaw97');yes();yes();got=q('''let k=G.cash;let r=complete97();[r,k-G.cash,p.f.jaw,rack96().jawAt>now(),reload54(),p.f.jaw]''');print('Specialists',got,flush=True);assert got[1:]==[3950,3,True,0,3],got
 finally:a.close()
if __name__=='__main__':
 try:wardrobe();wardrobe((379,812),True);assert not errors,errors
 finally:browser.close();pl.stop()
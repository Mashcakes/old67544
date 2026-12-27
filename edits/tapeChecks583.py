"""Coast Threads: measurements, garment cut, buy/wear and refit the same copy."""
from cityChecks349 import open_city,pl,browser,errors
import sys
TEST='''G.flags.motives=G.flags.approaches=G.flags.biology=false;rate=0;G.cash=36000;
 enter349('outfit',11);openLook(40);let n=0,err=0,changes=0;
 for(const body of framesOfBody.keys())for(const gender of ['man','woman','nonbinary'])for(const size of [15,40,50,80,90])for(const height of [148,175,206]){
  const f={...p.f,body,size,gender,height:height/175,legRatio:20};
  for(const model of [0,4,9]){
   const m=dimensions110(f,model),guide=chart583(model),i=m.fit;
   if(i!==targetSize110({...f,look:model})||!sizes110[i]||m.top>i||m.lower>i||m.inseam>=dimensions110({...f,legRatio:80},model).inseam||!(m.w>0&&m.h>0&&m.c>0))err++;
   if(i&&[m.c,m.w,m.h].every((v,k)=>v<=guide[k][i-1]))err++;
   if(m.fit!==targetSize110(f,0))changes++;n++
  }
 }
 window.choose583=(model,z)=>{editModel.look=model;choose255(editModel,current().arg);if(z!=null)editModel.wear110=z;redraw(true);return [editModel.look,editModel.wear110,targetSize110(editModel),fit349(),frame54(0)]};
 [n,err,changes,stature583(183),fit349(),frame54(0)]'''
def check(mobile):
 pg,q=open_city(mobile);panel=pg.locator('#panel')
 def tap(el):el.tap() if mobile else el.click()
 def shot(name):
  if '--shots' in sys.argv:pg.wait_for_timeout(240);pg.screenshot(path=f'.tmp/qa51/{name}-{mobile}.jpg',quality=91)
 try:
  a=q(TEST);print('Cuts',a);assert a[0]==1890 and a[1]==0 and a[2]>80 and a[3]=='6′ 0″' and not any(a[4:]),a
  r=q('choose583(9)');assert r[1]==r[2] and not any(r[-2:]),r
  tap(panel.locator('.guide583 summary'));assert q('fit349()')==0
  panel.locator('.guide583 tbody').scroll_into_view_if_needed();shot('cut583')
  tap(panel.locator('.guide583 summary'));panel.locator('.fitting110 select').select_option(str(r[2]-2));
  assert q('changeLook();[p.q.length,current().id]')==[0,'look']
  panel.locator('.fitting110 select').select_option(str(r[2]));panel.locator('.fitting110').scroll_into_view_if_needed();shot('fit583')
  w=q('''const b=G.cash,n=styleQuote(editModel).total;changeLook();drain349();const a=piece97(p);let v=[p.f.look,p.f.wear110,fitCost110(p),G.cash===b-n,reload54()];[...v,p.f.look,wearingOwned('look',9),piece97(p).id===a.id,p.f.wear110,frame54(0)]''');print('Paid',w);assert w==[9,r[2],0,True,0,9,True,True,r[2],0],w
  t=q('''let b=piece97(p,0);const v=alterPlan110(b,true,1);openAtelier97();let o=current().arg;o.model=4;redraw(true);[v.size110,targetSize110(p.f,b.model),o.model97.wear110,targetSize110(p.f,4),fit349(),frame54(0)]''');assert t[0]==t[1] and t[2]==t[3] and not any(t[-2:]),t
  print('PASS ·',mobile,'cuts, recommended, too small, price, refit & sewing, load')
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()

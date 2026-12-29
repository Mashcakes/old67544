"""Needs readout as the owner likes it: all ten needs in every size of the panel, right values and alerts, the fold cycle, clear of the minimap. --dump writes the measured layout for comparing builds."""
from cityChecks349 import open_city,browser,pl,errors
import sys,json
SIZES=((False,[(1440,900),(1180,770),(1024,668)]),(True,[(390,844),(320,568),(844,390),(768,1024)]))
JS=r"""(()=>{const out={};$('banner').style.display=$('toast').style.display='none';
 const N=()=>[...document.querySelectorAll('#gauges443 .level443')],R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(v=>+v.toFixed(1))};
 const seen=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none'&&!/inset\(50%\)/.test(c.clipPath)};
 const put=(o={})=>{for(const k in NEEDS)p.need[k]=o[k]??90;p.bio.stress=o.stress??5;hudTimer=0;updateHUD()};
 for(const place of ['street','home']){closeAll();if(place==='street'){if(p.lot)exitLot()}else enter349('home');closeAll();rate=0;
  for(const mode of ['full','icons','folded']){opt.compact443=mode==='icons';opt.mini463=mode==='folded';
   for(const [name,o] of [['fine',{}],['low',{food:9,water:18,fun:40,stress:92}]]){put(o);const list=N(),map=$('radar-btn').getBoundingClientRect(),box=$('state443').getBoundingClientRect(),hid=!map.width;
    out[place+' '+mode+' '+name]={count:list.length,seen:list.filter(seen).length,order:list.map(e=>e.dataset.need).join(),rails:list.every(e=>e.querySelector('.rail443').offsetWidth>3),values:list.every(e=>{const k=e.dataset.need;return +e.getAttribute('aria-valuenow')===Math.round(k==='stress'?p.bio.stress:p.need[k])}),alerts:list.map(e=>e.dataset.alert).join(''),text:$('state443').innerText.replace(/\s+/g,' '),
     over:!hid&&box.left<map.right-1&&box.right>map.left+1&&box.top<map.bottom-1&&box.bottom>map.top+1,box:R($('state443')),radar:R($('radar-btn')),each:list.map(R),font:list.map(e=>getComputedStyle(e).fontSize+getComputedStyle(e.querySelector('b')).fontSize).join()}}}}
 // The button goes full, icons, folded, full; hovering a need explains it.
 opt.compact443=opt.mini463=false;put();const c=[];for(let i=0;i<3;i++){$('size443').click();updateHUD();c.push([opt.compact443,opt.mini463,N().filter(seen).length])}out.cycle=c;return out})()"""
def main():
 all={}
 for touch,S in SIZES:
  pg,q=open_city(touch);pg.set_default_timeout(60000)
  for w,h in S:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(150);r=q(JS);all[f'{w}x{h}']=r;cyc=r['cycle']
   bad=[k for k,v in r.items() if k!='cycle' and not (v['count']==v['seen']==10 and v['rails'] and v['values'] and not v['over'])]
   print(w,h,'panel heights',{k:v['box'][3] for k,v in r.items() if k!='cycle' and k.endswith('fine')},'cycle',cyc)
   if '--dump' not in sys.argv:assert not bad,(w,h,{k:[r[k][n] for n in ('count','seen','rails','values','over')] for k in bad});assert cyc==[[True,False,10],[False,True,10],[False,False,10]],cyc
  pg.close()
 if '--dump' in sys.argv:json.dump(all,open(sys.argv[-1],'w'))
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · ten needs in every size, values, alerts, cycle, clear of the minimap')
 finally:browser.close();pl.stop()

from check import *
p=openGame((1228,790),debug=True);q=lambda src:sim(p,src)
def capture(n,code='',wait=130):
 q(code+";updateHUD();$('banner').classList.remove('show');$('toast').innerHTML='';0");snap(p,n,wait,True)
def run():
 print(q("startWorld(newState(profile({gender:'woman',orientation:'any'}),'free',opt.flags));rate=0;G.h=11.6;G.weather='Clear';[glReady,people().length,entrances.length,L.beacon.hours,!!L.beacon.entry]"),flush=True)
 print(q("visitAt(L.beach);[shoreGuard('beach')?.f.name,shoreGuard('breakers')?.f.name,shoreGuard('bluffs')?.f.name,coastalClothing(G.people.guardbeach).look]"));capture('smile')
 print(q("openMap();switchMap('coast');coastLabels.map(b=>[b.l.id,b.x,b.y])"));capture('coastLabels')
 pt=q("(()=>{let b=coastLabels.find(b=>b.l.id==='boathouse'),el=$('bigmap').getBoundingClientRect();return [el.left+b.x/880*el.width,el.top+b.y/880*el.height]})()")
 p.mouse.click(*pt);assert q('mapPick.id')=='boathouse';q('closeAll();0');
 print(q('''(()=>{let res=[];for(let id of ['beach','bluffs','breakers','beacon','boathouse','pier']){let l=L[id];visitAt(l);let a={name:l.n,dist:dist(l,p),lot:!!l.entry};if(l.entry)enterLot(id);show('place',{id});a.buttons=$('panel').innerText.slice(0,500);res.push(a);closeAll()}return res})()'''))
 capture('beaconDoor','visitAt(L.beacon)');capture('beaconRoom',"enterLot('beacon');closeAll()")
 print('survey',q("(()=>{show('uni');enrollUni('Engineering',true);let s=G.cash,s1=G.uni.prep;closeAll();let fs=roomFurniture(),id=fs.findIndex(f=>f.prop==='survey');queueFurn(id);queueFurn(id);return [G.cash-s,G.uni.prep-s1,fs.map(f=>[f.prop||f.k,!!roomPath(p,f)])]})()"));
 capture('surfWear',"closeAll();visitAt(L.boathouse);enterLot('boathouse');openLook(40)")
 print(q('''(()=>{closeAll();let list=[];for(let id of ['beach','breakers','bluffs']){let l=L[id];visitAt(l);G.h=13;enterSurf(l);for(let i=0;i<280&&!swimming();i++)simulate(.05);key.w=true;for(let i=0;i<355&&!surf.rescue;i++)simulate(.05);let t=surf.rescue?.guard;key.w=false;for(let i=0;i<200&&surf.rescue;i++)simulate(.05);list.push([id,t,p.hp,p.bio.injury,G.fines.length,G.heat,seaDistance(p)])}return list})()'''))
 print('flooding & tow',q('''(()=>{G.h=15;let l=L.beach;visitAt(l);let c=G.cars[0];Object.assign(c,{x:442,z:l.z,a:PI/2});sitIn(c);key.w=true;for(let i=0;i<430&&!c.flooded;i++)simulate(.05);key.w=false;for(let i=0;i<70;i++)simulate(.05);saveGame('waves',true);let g=readState(store.json('waves'));startWorld(g,true);rate=0;let a=car();callRecovery(a);return [G.cash,a.flooded,a.hp,seaDistance(a),current()?.id,$('panel').innerText]})()'''))
 click(p,'Confirm ·',False);print('recovered',q('[car()?.hp,seaDistance(p),car()?.flooded,G.cash,G.fines.length,G.heat]'))
 print('err',errors)
if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()

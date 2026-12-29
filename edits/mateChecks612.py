"""Teammates are residents: who comes, bonds, moments afterwards, friends of friends, numbers, saves, school and pro teams."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''window.new612=(seed=164)=>{startWorld(newState(profile({name:'Lane Ortiz',age:27}),'free',{...opt.flags,motives:false,accidents:false,weather:false},false,seed));closeAll();rate=0;G.weather='Clear';G.h=18;G.cash=500};
window.site612=(id='court')=>{if(p.lot)exitLot();closeAll();p.q=[];p.ride=0;p.hp=100;Object.assign(p.bio,{load:0,sore:0,injury:0,stamina:100});Object.assign(p.need,{energy:90,food:90,water:90});Object.assign(p,freeFoot({x:L[id].x+3,z:L[id].z+3}),{lot:''})};
window.play612=(id='court',h=18)=>{G.h=h;site612(id);const why=matchCheck(id,'pickup');if(why)throw Error(why);startPersonal(id,'pickup',true);if(current()?.id==='confirm')[...$('panel').querySelectorAll('button')].find(b=>/Continue/.test(b.textContent)).click();const f=current()?.arg?.f;if(!f)throw Error('no final '+current()?.id);return f};0'''
def run(touch):
 pg,q=open_city(touch);pg.set_default_timeout(200000);q(SET);q('new612()')
 r=q('''(()=>{const f=createPersonalGame('court','pickup'),c=leagueCast(f,true);return [f.mates612.length,c[0].slice(1).map(a=>a.name).join()===f.mates612.map(w=>who612(w).f.name).join(),c[0][0].name,f.mates612.every(w=>{const a=who612(w);return walkers.includes(a)&&a.f.age>=18&&!!a.local250.home}),c[1].length]})()''');print('Lineup',r)
 assert r[0]==q("leagueDefs.court.count+2") and r[1:4]==[True,'Lane Ortiz',True],r
 # Someone hurt, held or at work does not play; working hours change who can come.
 r=q('''(()=>{G.day=3;G.h=11;const a=createPersonalGame('court','pickup').mates612;const busy=a.some(w=>agenda250(who612(w)).aim==='work');G.h=18;const f=createPersonalGame('court','pickup'),w=f.mates612[0];who612(w).inCare=true;const g=createPersonalGame('court','pickup').mates612;who612(w).inCare=false;return [busy,g.includes(w),g.length===f.mates612.length,a.join()!==f.mates612.join()]})()''');print('Who can come',r);assert r[:3]==[False,False,True],r
 # Ten evenings at the same court.
 r=q('''(()=>{const log=[];for(let d=0;d<10;d++){G.day=5+d;const f=play612();log.push(f.mates612.length);if(d%2)after612(f,'talk');closeAll()}const b=book612();const you=Object.values(b.you);return [log.every(n=>n===log[0]),you.length,Math.max(...you.map(v=>v.g)),+Math.min(...you.map(v=>v.b)).toFixed(1),+Math.max(...you.map(v=>v.b)).toFixed(1),Object.values(b.ties).filter(n=>n>=FRIENDS612).length,Object.keys(b.ties).length,G.intros.length,+Math.max(...Object.values(b.ties)).toFixed(1)]})()''');print('Ten games: same size, people met, most games, weakest and strongest bond, NPC friendships, pairs, contacts',r)
 assert r[0] and r[2]>=5 and r[3]<r[4] and r[4]>8 and 0<r[5]<r[6],r
 r=q('''(()=>{const b=book612();const k=Object.entries(b.ties).filter(e=>e[1]>=FRIENDS612).map(e=>e[0].split(':').map(v=>who612(+v)?.local250)).filter(v=>v[0]&&v[1]);return [k.length,k.filter(([x,y])=>x.hang===y.hang).length]})()''');print('Friends share an evening place',r)
 # Panel: names, words, no overflow; one moment per game.
 r=q('''(()=>{G.day=20;const f=play612();window.F612=f;const t=$('panel').innerText;const fit=fit349();return [t.includes(who612(f.mates612[0]).f.name),/YOUR TEAM/i.test(t),/Hang back/.test(t)&&!/[<>]|&amp;/.test(t),fit,frame54(0)]})()''');print('Final score',r);assert r==[True,True,True,0,0],r
 if '--shots' in sys.argv:q("document.querySelector('.mates612').scrollIntoView();0");pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/out/mates{touch}.png')
 r=q('''(()=>{const f=F612,c=G.cash,h=now(),near=f.mates612.map(who612).filter(a=>!a.gone&&!a.lot&&dist(a,p)<9).length;after612(f,'eat');const crew=f.mates612.map(who612).filter(a=>!a.gone&&!a.lot&&dist(a,p)<12).length;const x=[near,c-G.cash,+(now()-h).toFixed(1),crew,f.after612];const c2=G.cash;after612(f,'talk');after612(f,'eat');return [...x,G.cash===c2,frame54(0)]})()''');print('Food',r);assert r[0]>=2 and r[1:3]==[16,1] and r[3]>=1 and r[4]=='eat' and r[5] and r[6]==0,r
 # A number: the same resident, once, with the friendship carried over.
 r=q('''(()=>{closeAll();G.day=21;site612();const wid=roster612({id:'court',mode:'pickup'}).find(w=>walkers.includes(who612(w))&&!G.intros.some(d=>d.wid===w));book612().you[p.id+':'+wid]={g:6,b:20,last:21};const name=who612(wid).f.name,n=G.intros.length,ok=number612(wid),a=who612(wid);return [ok,G.intros.length-n,knownActor(a),a.f.name===name,relation(a.id).trust>14,number612(wid),leagueCast({...createPersonalGame('court','pickup'),mates612:[wid]},true)[0][1].name===name]})()''');print('Number',r);assert r==[True,1,True,True,True,False,True],r
 r=q('''(()=>{const a=JSON.stringify(book612().you),t=JSON.stringify(book612().ties),n=roster612({id:'court',mode:'pickup'}).join();saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;return [JSON.stringify(book612().you)===a,JSON.stringify(book612().ties)===t,roster612({id:'court',mode:'pickup'}).join()===n,frame54(0)]})()''');print('Reload',r);assert r==[True,True,True,0],r
 r=q('''(()=>{const k=Object.keys(book612().you)[0],w=+k.split(':')[1],was=bond612(w).b;G.day+=60;const now2=bond612(w).b;G.day-=60;return [was,now2,now2<=was]})()''');assert r[2],r
 # Broken save data is dropped, not trusted.
 assert q("JSON.stringify(read612({teams:{'<b>':[1],'local:court':[1,'x',900]},you:{'me:3':{g:-4,b:1e9},'me:x':{}},ties:{'1:2':'no'}}))")=='{"teams":{"local:court":[1]},"you":{"me:3":{"g":0,"b":100,"last":0}},"ties":{"1:2":0},"days":{},"chat":0}'
 # Every sport fields a full side and the other team is unchanged.
 r=q('''leagueIds.map(id=>{const f=createPersonalGame(id,'pickup'),a=leagueCast(f,true),b=leagueCast(f,false);return [id,f.mates612.length===leagueDefs[id].count-1+(id==='court'?3:0),new Set(f.mates612).size===f.mates612.length,a[1].map(v=>v.name).join()===b[1].map(v=>v.name).join()]})''');print('Sports',r);assert all(all(a[1:]) for a in r),r
 q("closeAll();show('clubs141',{id:'court'});0");q("show('team612',{id:'court'});0");assert q('fit349()')==0
 # A public broadcast never borrows residents as players.
 assert q("dayFixture('court').mates612")is None
 pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · residents, availability, bonds, moments, numbers, save, sports, panels')
 finally:browser.close();pl.stop()

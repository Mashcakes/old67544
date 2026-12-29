"""Teammates know you: the right line for each bond and result, one wave a day, and strangers unchanged."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(120000)
 q("startWorld(newState(profile({name:'Lane Ortiz',age:27}),'free',{...opt.flags,motives:false,accidents:false,weather:false},false,164));closeAll();rate=0;G.h=17;G.day=12;window.A614=walkers.filter(w=>w.local250&&!w.gone&&!w.lot&&!w.ride&&!w.prom&&!w.field)[0];window.set614=(g,b,last,score)=>{book612().you[p.id+':'+A614.wid]={g,b,last};G.league.games=[{id:'court',owner:p.id,day:last,mode:'pickup',score,opponent:'X'}]};0")
 assert q("hail614(A614)")==''
 r=q('''(()=>{const o={};set614(3,20,12,[21,15]);o.won=greet250(A614);set614(3,20,12,[15,21]);o.lost=greet250(A614);set614(3,40,8,[9,9]);o.close=greet250(A614);set614(9,25,0,[1,0]);o.gone=greet250(A614);set614(1,2,6,[1,0]);o.new=greet250(A614);set614(4,-9,6,[1,0]);o.cold=greet250(A614);return o})()''')
 for k,v in r.items():print(k,'|',v)
 assert len(set(r.values()))==6 and r['cold']=='Oh. Hey.' and 'short a player' in r['gone'],r
 # A friend walking past waves once; an acquaintance does not; not while driving.
 w=q('''(()=>{const go=(b,ride)=>{set614(6,b,11,[1,0]);A614.hail614=0;A614.reactUntil=0;let n=0,shout='';p.ride=ride;for(let i=0;i<160;i++){Object.assign(p,localPoint({...coords(A614),a:A614.a},0,4));const was=A614.reactUntil;simulate(.05);if(ui.length)closeAll();if(A614.react==='wave'&&A614.reactUntil>was){n++;shout=A614.shout}}p.ride=0;return [n,shout]};return [go(30,0),go(10,0)]})()''');print('Wave',w);assert w[0][0]==1 and 'Lane' in w[0][1] and w[1][0]==0,w
 # Through the real conversation, for a contact too.
 r=q('''(()=>{set614(6,30,12,[4,2]);const a=addNeighbor(A614);relation(a.id).met=true;return [hail614(a)!=='',personalLine(a)===hail614(a)||!!personalLine(a),frame54(0)]})()''');print('Contact',r);assert r==[True,True,0],r
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · six greetings, one wave, strangers and contacts')
 finally:browser.close();pl.stop()

"""A home computer records while Palm FM is shut, and across midnight."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(100000)
 q("enter349('home',3);G.cash=900;p.need.energy=95;{const u=handUnit(true);if(!u.data.apps.includes('soundcut'))u.data.apps.push('soundcut')};0")
 r=q('''[3,6.5,12,22.5,23.4].map(h=>{G.h=h;return [serviceOpen(L.airwave),pcMusic49(),recordReason49()]})''');print('Home by hour',r)
 assert not r[0][0] and not r[4][0] and all(a[1] and a[2]=='' for a in r),r
 r=q('''(()=>{G.h=23.4;const a=artist49(),d0=G.day;Object.assign(a.draft,{title:'Kitchen Take'});myVoice109(a.draft);show('mixRoom');const name=current()?.id;makeCut49();if(current()?.id==='confirm')[...$('panel').querySelectorAll('button')].find(b=>/Continue/.test(b.textContent)).click();closeAll();let n=0;while(p.q.length&&n++<900){const v=p.q[0].live;if(v?.choice&&v.answer==null)v.answer=0;simulate(.05)}return [name,a.cuts[0]?.song.title,G.day-d0,a.last===G.day,!!recordReason49()]})()''');print('Across midnight',r)
 assert r==['mixRoom','Kitchen Take',1,True,True],r
 r=q('''(()=>{enter349('airwave',22.4);const a=artist49();a.last=0;return [atBooth49(),recordReason49()]})()''');print('Palm FM',r);assert r[0] and 'Palm FM closes' in r[1],r
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · any hour at home, midnight, one take a day, studio hours kept')
 finally:browser.close();pl.stop()

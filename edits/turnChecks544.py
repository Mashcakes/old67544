"""Actual talk entry points, paired turns, boundaries, UI fallback, and seats."""
from cityChecks349 import open_city,browser,pl,errors
import sys

SETUP='''G.flags.autonomy=G.flags.biology=G.flags.motives=G.flags.streetLife=G.flags.weather=false;
opt.voices132.player=opt.voices132.dialogue=false;opt.liveChat=true;
window.next544=(n=1)=>{while(n-->0&&!ui.length)simulate(.05);return [!!dialogue,current()?.id,dialogue?.line,dialogue?.a.id,dialogue?.choices.map(a=>a[1]),!!seat244()]};
window.meet544=(id='nia',seat=false)=>{
 closeAll();endDialogue();p.q=[];p.armed=false;G.heat=0;G.h=11;let c=G.people[id];
 if(seat){if(p.lot!=='home')enter349('home');Object.assign(p,door);const f=roomFurniture().find(a=>a.k==='sofa');startSeat198(f);let n=0;while(!seat244()&&n++<270)simulate(.05)}
 else{if(p.lot)exitLot();Object.assign(p,L.library.entry,{lot:'',a:PI})}
 const pt=seat?freeIndoor(p.x+.92,p.z-.73,p.lot):freeFoot(localPoint(p,0,1.83));
 Object.assign(c,pt,{lot:p.lot,a:p.a+PI,visit:now()+6,down:false,ride:0,where:p.lot||'library',pause:worldTime+100,seated:false,ward:false});
 Object.assign(c.bio,{battery:89,stress:8});Object.assign(relation(c.id),{met:true,trust:74,tension:0,love:58,status:'Dating',muted:false,giveSpace:0,known:[],recollections:[]});
 recallMoment(c,'Went dancing');recallMoment(c,'Coffee together');return c
};0'''

def run(mobile):
 pg,q=open_city(mobile);pg.set_default_timeout(16000)
 def hit(s):
  v=pg.locator(s).first;v.tap() if mobile else v.click()
 try:
  q(SETUP)
  state=q("meet544('nia',true);show('seated244');[!!seat244(),neighbors544().length,fit349()]");print('Seated',state);assert state[0] and state[1] and not state[-1]
  b=pg.locator('#panel').get_by_text('Talk to Nia',exact=True).first;b.tap() if mobile else b.click()
  assert q('next544(16).slice(0,2)')==[True,None]
  hit('#dialogue [data-chat=more]');hit('#dialogue [data-chat=sheet59]');hit('.sheet78 nav button:nth-child(2)');hit('.choices78 [data-chat="ask59:moment"]')
  seq=q("let d=dialogue,s=d.said;let a=next544(45);[s,a,d===dialogue,frame54(0),$('dialogue').scrollWidth-$('dialogue').clientWidth]");print('memory',seq);assert seq[0] and 'Coffee together' in seq[1][2] and seq[1][-1] and seq[2:]==[True,0,0],seq
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa45/memory'+str(mobile)+'.png')
  hit('#dialogue [data-turn="0"]');assert q('next544(47)[5]&&dialogue.round===2&&!ui.length&&!!dialogue.choices.length')
  hit('#dialogue [data-turn="2"]');assert q("next544(52)[2].includes('Went dancing')&&dialogue.a===G.people.nia&&!!seat244()")
  hit('#dialogue [data-chat=bye]');assert q('!dialogue&&!!seat244()')
  a=q('''let a=meet544(),r=relation(a.id),rows=[];for(let kind of ['tension','quiet','giveSpace','muted','action','phone','optout']){
   endDialogue();closeAll();p.q=[];r.giveSpace=kind==='giveSpace'?now()+2:0;r.muted=kind==='muted';r.tension=kind==='tension'?28:0;a.f.pace=kind==='quiet'?'quiet':'natural';if(kind==='action')p.q=[{kind:'notes'}];opt.liveChat=kind!=='optout';show('talk',{id:a.id,phone:kind==='phone'});rows.push([kind,!!dialogue,current()?.id,dialogue?.tone,!!dialogue?.phone]);
  }closeAll();opt.liveChat=true;rows''');print('limits',a);assert [v[1] for v in a]==[True,True,True,False,False,True,False] and a[2][3]=='boundary' and a[5][4] and [v[2] for v in a]==[None]*6+['talk'],a
  visit=q('''let a=meet544();show('talk',{id:a.id});chooseLine('closer','Together');chooseLine('hang','Spend time');let n=0;while(p.q.length&&n++<680)simulate(.05);[n,next544(2),frame54(1)]''');print('Time together',visit);assert visit[0]>5 and visit[1][:2]==[True,None] and visit[1][3]=='nia' and not visit[2],visit
  doors=q('''let rows=[];for(let room of ['office','diner','library','gym','cafe','commons']){
   endDialogue();enter349(room);let a=guests.find(v=>v.role==='Staff');if(!a)continue;
   let old=coords(p);show('ambient',{indoor:true,i:guests.indexOf(a)});let n=0;while(walkTarget&&n++<450)simulate(.05);next544(2);rows.push([room,!!dialogue,dialogue?.a===a,Math.round(dist(old,p)),n,current()?.id,!!walkTarget,gl.getError()])}rows''');print('Doors',doors);assert len(doors)>=4 and all(v[1] and v[2] and not any(v[5:]) for v in doors),doors
  print('PASS ·',mobile,'same speaker through two memories, busy, refusal, legacy preference, visits, and staff')
 finally:pg.close()

if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()

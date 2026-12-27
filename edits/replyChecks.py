from filmChecks import city,browser,pl,errors

def run():
 a,q=city((390,844),True)
 try:
  q('''G.flags.biology=G.flags.motives=false;
  window.chat78=(lov=74,status='Dating',trust=71,phone=false)=>{
   endDialogue();const a=G.people.nia;Object.assign(a,freeFoot({x:p.x+1.38,z:p.z+.5}),{seated:false,lot:p.lot,visit:now()+3,where:'park'});Object.assign(relation(a.id),{met:true,trust,status,love:lov,dates:status?3:0,asked:0,tension:0,justFriends:false,talks:0,chatGain:0});
   a.f.orientation=p.f.orientation='any';a.f.pace=p.f.pace='natural';a.bio.battery=90;a.bio.stress=21;a.headspace.overload=10;G.weather='Clear';tryDialogue('talk',{id:a.id,phone});window.held78=dialogue;
  };chat78()''')
  a.locator('#dialogue [data-chat=more]').first.tap();a.locator('[data-chat=sheet59]').tap();a.locator('.sheet78 nav button').last.tap()
  assert q("[ui.length,dialogue===held78,dialogue.sheet78.index,$('dialogue').scrollWidth<391]")==[0,True,3,True]
  a.locator('.sheet78 [data-chat=flirt]').tap()
  assert q("let n=now();frame54(44);[n<now(),dialogue===held78,!!dialogue.kissAsked78,ui.length]")==[True,True,True,0]
  a.locator('#dialogue footer button').nth(1).tap()
  no=q("let r=dialogue.r,v=r.love;frame54(89);[!!dialogue.close78,r.love===v,r.recollections.some(m=>m.title==='Shared a kiss'),kissReady78(dialogue)]")
  assert no==[False,True,False,False],no
  yes=q('''delete G.cool[contactKey78(dialogue.a,'kiss')];chat78();chooseLine('flirt');frame54(42);handleKey('e');frame54(45);let t=dialogue;const met=!!t.close78?.met,mem=t.r.recollections.at(-1).title;frame54(93);[met,mem,dist(t.a,p)>1,!!t.close78,gl.getError()]''')
  assert yes==[True,'Shared a kiss',True,False,0],yes
  print('PASS · touch sheet, clock and same live speaker, explicit refusal and acceptance, walk in and out')
  steps=q('''delete G.cool[contactKey78(dialogue.a,'idea')];chat78(0,'',21);const d=dialogue;d.r.justFriends=true;d.a.f.expressive=1;d.a.need.energy=92;theirTurn(d,true);let k=d.choices[0][1],old=coords(d.a);if(k==='say78:walk')handleKey('e');frame54(110);[k,d.walk,dist(d.a,old)>.5,dist(d.a,p)<4.2,mayFlirt(d),gl.getError()]''')
  assert steps==['say78:walk',True,True,True,False,0],steps
  res=q('''delete G.cool[contactKey78(dialogue.a,'idea')];chat78(12,'',54,true);const d=dialogue;d.a.f.likes=['Music','Games','Books'];let m=makeOffer(d.a,true);showInvitation(d,m);chooseLine('more');chooseLine('sheet59');const c=d.offer===m;frame54(26);handleKey('e');frame54(56);[c,!!d.close78,!d.walk,G.plans.filter(t=>t.state==='going'&&t.id===d.a.id&&t.romantic).length,ui.length]''')
  assert res==[True,False,True,1,0],res
  print('PASS · partner leads a walk, platonic limits, dated plan from phone, no lost offer switching topics')
  assert not errors,errors
 finally:a.close()

if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()
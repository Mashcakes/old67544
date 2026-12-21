function familyAction(c,k){
 if(!atShelf())return openMap(homeId());
 if(!G.children.includes(c)||p.q.length||k==='study'&&c.age<8||k==='toy'&&!G.inv.toy)return;
 const young=c.age<8,study=k==='study',play=k==='play',toy=k==='toy',need=c.care<48,motion=study?'notes':toy?'unbox':play&&!young?'speaking':'babyPrep';
 const title={care:'Family care',study:'Homework help',play:'Play together',toy:'Give a toy'}[k];
 const v={category:'family',child:c,title,speaker:c.name,seconds:8.7,parts:['Settle in',title,'Finish together'],motions:['duet',motion,'speaking']};
 if(study)Object.assign(v,{detail:'I’m stuck on this exercise. Can we try it together?',choice:['Show an example','Let them lead'],replies:['That makes more sense!','I think I can explain it now.']});
 else if(toy)v.lines=['A gift for '+c.name+'.','Opening it together.','Time to play.'];
 else if(young)Object.assign(v,{speaker:'Family time',detail:need?'It’s been a long day. What might help?':'There’s time to play before the next nap.',choice:['Read together','Sing a song'],replies:['A familiar story settles the room.','The little one is all smiles.']});
 else Object.assign(v,{detail:need?'I’ve had a tough day. Can we talk?':'Can we do something together?',choice:['Listen for a while','Play a game'],replies:['Thanks for listening.','I like spending time with you.']});
 const fixture=closestFixture(study?['desk','table']:['rug','sofa','table']);
 guardTime(.7,()=>livedStep(motion,title,.7,0,fixture,v,()=>{
  if(!G.children.includes(c)||!atShelf()||toy&&!take('toy'))return;
  const [care,bond,grade]={care:[32,12,0],play:[14,20,0],study:[8,10,18],toy:[15,25,0]}[k];
  c.care=cl(c.care+care+2*skillTier(p,'parenting')+(v.answer===0?5:0),0,100);c.bond=cl(c.bond+bond+(v.answer===(need?0:1)?6:0),0,100);
  c.grade=cl(c.grade+grade+(study?skillTier(p,'parenting')*2+(v.answer===1?3:0):0),0,100);
  skill('parenting',.35);changeNeed({social:22,fun:15});wish('care');moodlet('affectionate','Quality time with '+c.name+'.',4,41);saveTimer=39;banner(title,c.name+' · '+Math.round(c.bond)+' bond')
 }))
}
function drawFamilyMember(c,i,f){
 const q=p.q[0],v=q?.live,here=q?.elapsed&&v?.child===c,small=c.age<3;
 const pos=here?(v.pos??=visitorSpot(q)):null,scale=small?.36:c.age<8?.5:c.age<16?.68:c.age<28?.83:.97;
 const base=pos||{x:-2.4+i*.64,z:3.5},action=small?'seat':here?v.ask?'talk':v.answer===1?'laugh':'wave':'';
 humanoid(f,base.x,base.z,here?angle(base,p):PI+.4,worldTime,0,small?.13:0,scale,action,!here)
}

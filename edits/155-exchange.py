# A volunteer takes an off-hours stop. They must actually arrive before
# the staffed exchange is available. Existing family plans outrank it.
before(1169,'''function steward155(){
 if(!L.creek154||!G.flags.autonomy||!G.flags.lifeSimSchedules||!G.flags.socialEvents||G.h<11.5||G.h>=18||G.weather==='Rain')return null;
 for(const id of ['nia','june','kai','luz','ray','leon']){
  const d=DEF[id],a=G.people[id];if(!a||a.dead||a.down||a.gone||G.house.includes(id)||a.ward||detained(a)||meetingPlace(a)||a.visit>now())continue;
  if(d.end+.33<=G.h||d.start-.67>G.h)return a
 }return null
}''')
edit(1169,'function syncNPCs(force=false,skip=false){\n if(!G||!p)return;', 'function syncNPCs(force=false,skip=false){\n if(!G||!p)return;const helper155=steward155();')
edit(1169,'||afterWork65(a,d)||cookoutInvite67',"||a===helper155&&'creek154'||afterWork65(a,d)||cookoutInvite67")
edit(1169,'a.flavor=personalActivity65(a)||',"a.flavor=a.where==='creek154'?'Volunteering at Creek Walk':personalActivity65(a)||")
after(971,"if(where==='creek154')return {x:l.x+1.06,z:l.z+7.28};")
edit(1650,'${outdoors87()}','''${outdoors87()}${tile('water','Creek Walk Garden','Rain garden & produce exchange · noon to 6 PM',()=>show('place',{id:'creek154'}))}''')
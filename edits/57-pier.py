# The episode is a playback asset, not another audition. Only billing and
# appearance look up the premiere; episode progress and endings stay local.
edit(1580,'function program43(key){', '''const pilot57=key=>key.replace(/_1_[123]$/,'_1_0');
function pierStory57(week,d){
 const premiere=program43(takeKey43(1,0,week)),photo=ending56(premiere,false);
 const lines=[photo?['Zoom in on the photo, {name}. That’s my father.','He left the paper twenty years ago.']:['I played the radio tape backward. That voice is my father’s.','You’re sure? He hasn’t been on the air in twenty years.'],
 ['That’s his press pass in the glass. Number seventeen.','Seventeen was his locker at the ferry terminal.'],
 ['There’s a key in the lining. And a ferry ticket.','Two tickets. The second one has your name on it.'],
 ['The locker’s empty. Wait, do you hear that?','It’s the ferry bell. There hasn’t been a ferry here in years.']];
 const cut=d.slice();cut[5]='An old press pass leads the reporters to a shuttered ferry terminal.';cut[7]=lines;return cut
}
function program43(key){''')
edit(1580,'return {key,d,id,week,ep,title,place,premium:', 'return {key,d:id===1&&ep===1?pierStory57(week,d):d,id,week,ep,title,place,premium:')
edit(1580,'const t=production54(key);if(!t)return', 'const t=production54(pilot57(key));if(!t)return')
edit(1580,"(t.picks?' · Ending '","(t.picks&&t.key===key?' · Ending '")
edit(1580,'function cast54(f,faces=production54(f.key)?.faces','function cast54(f,faces=production54(pilot57(f.key))?.faces')
edit(1580,"(i+1)+'. '+n,i===f.ep?", "(i+1)+'. '+(f.id===1&&i===1?'Locker seventeen':n),i===f.ep?")
edit(1580,'return list.filter((v,i)=>i<32||w.watch.includes(v.key)||w.progress[v.key]>0&&w.progress[v.key]<.999)', '''const keep=new Set([...w.watch,...Object.keys(w.progress).filter(k=>w.progress[k]>0&&w.progress[k]<.999)].map(pilot57));
 return list.filter((v,i)=>i<32||keep.has(v.key))''')
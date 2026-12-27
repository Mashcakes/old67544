# Keep Loop's public ids, old copy, photos, profile lists and scheduled replies.
# Only social data lives in the web save; the wire, lineups and docket stay authoritative.
edit(1580,"const posts=arr(x?.posts).filter(t=>t&&typeof t.id==='string').slice(-38).map(t=>({...cleanReply(t),", "const posts=arr(x?.posts).filter(t=>t&&typeof t.id==='string').slice(-86).map(t=>({...cleanReply(t),...readPost417(t),")
edit(1580,"line:text(a.line,'',150)}));\n const follow=", "line:text(a.line,'',150),organic:!!a.organic}));\n const follow=")
edit(1580,'notices:arr(x.notices).slice(-20).map(cleanReply),last:', '''notices:arr(x.notices).filter(Boolean).slice(-64).map((v,i,ns)=>({...cleanReply(v),to:text(v.to,'me',28),seen:v.to?!!v.seen:i<ns.length-int(x.unread),post:text(v.post,'',40)})),social417:readSocial417(x.social417),last:''')
edit(1580,"id:own(L,e.place)?e.place:'',incident:true", "id:own(L,e.place)?e.place:'',incident:true,log417:e.id")
section(1580,'function loopClock43(){','function localPost43(',part('sources417.js'))
section(1580,'function feed43(){','function publish43(',part('delivery417.js'))
# Do not give a random peer a first-person alibi. Legacy lines about a
# visit now require an observation of the activity rather than a random tag.
edit(1580," const otherPeople=people().filter(b=>b!==a&&b!==p&&safeAuthor43(b)&&DEF[b.id]);", " const otherPeople=people().filter(b=>b!==a&&b!==p&&safeAuthor43(b)&&DEF[b.id]&&!guarded(b)&&!G.house.includes(b.id));")
edit(1580," if(peer&&r()<.6)v.likes.push(peer.id);", ''' casual417(v,a,i);
 if(peer&&r()<.6)v.likes.push(peer.id);''')
edit(1580,"'I was there yesterday.'", "...(yesterday417(peer,v.place)?['I was there yesterday.']:['What time were you thinking?'])")
edit(1577,"['chat','Loop',()=>show('loop'),web43().unread]", "['chat','Loop',()=>show('loop'),unread417()]")
edit(1580,"t.split99=!!split;t.released=G.day;a.posted=G.day;", "t.split99=!!split;t.released=G.day;a.posted=G.day;release417(t);")
edit(1580,"a.fans+=response;a.live=G.day;a.shows++;a.booking=null;", "a.fans+=response;a.live=G.day;a.shows++;show417(set.venue,name,t.song.title);a.booking=null;")
edit(1169,"moodlet(dating?'affectionate':'happy',(dating?'A date with ':'Caught up with ')+shortName(y)+' at '+L[v.place].n+'.',7,32,x,true)", "moodlet(dating?'affectionate':'happy',(dating?'A date with ':'Caught up with ')+shortName(y)+' at '+L[v.place].n+'.',7,32,x,true);\n  if(x===a)outing417(a,b,v.place,dating,meal)")
edit(2179,'const list=G.league.games;list.push({id:f.id,owner:p.id,day:f.day,', 'teamPost417(f,box);const list=G.league.games;list.push({id:f.id,owner:p.id,day:f.day,')
edit(1580,"const posts=feed43().filter(t=>!t.story&&match(","const posts=feed43().filter(t=>!t.story&&!t.friends&&match(")
edit(1580,"const t={id:'p'+(++w.serial),by:p.id,body,at:now(),place:o.place||'',", "const t={id:'p'+(++w.serial),by:p.id,body,at:now(),...compose417(o),place:o.place||'',")
edit(1580," if(G.flags.socialEvents){if(cast[0])notifyLater43(t,cast[0],true);", """ if(t.board417)cast.sort((a,b)=>Number(inZone417(b,t))-Number(inZone417(a,t)));
 if(G.flags.socialEvents){if(cast[0])notifyLater43(t,cast[0],true);""")
edit(1580," replace('loop',{pc:o.pc});toast(t.story?'Story shared for 24 hours':'Posted to Loop')", " account417().draft='';replace(o.board417?'block419':'loop',{pc:o.pc});toast(o.board417?'Posted to Blockline':t.story?'Story shared for 24 hours':'Posted to Loop')")
# A pending reaction is intent, not permission and not a copy of the post.
# Keep the old profile/post ids, viewer lists and pre-417 notice read state.
after(1580,part('audience420.js'))
edit(1580,'account417(b.id).hidden.includes(t.id)', 'social417().profiles[b.id]?.hidden.includes(t.id)')
edit(1580,"a.id!==p.id&&!a.id.startsWith('guard')", "!G.house.includes(a.id)&&!a.id.startsWith('guard')")
edit(1580,'a!==p&&safeAuthor43(a)&&!guarded(a)&&(!t.friends', 'a!==p&&!G.house.includes(a.id)&&safeAuthor43(a)&&!guarded(a)&&(!t.friends')
edit(1580,'if(!a||a===p||!safeAuthor43(a)||!allowed417(t,a)||w.pending', 'if(!a||G.house.includes(a.id)||!safeAuthor43(a)||!audience420(t,a,p)||w.pending')
edit(1580,"const line=reply&&canReply417(t,a)?response417(t,a,true):'';", "const line=reply&&canReply417(t,a)?'reply':'';")
edit(1580,"line:text(a.line,'',150),organic:!!a.organic", "line:a.line?'reply':'',organic:!!a.organic")
edit(1580,'else w.pending.push({id:v.id,by:b.id,to:a.id,line,at:due,organic:true})', "else w.pending.push({id:v.id,by:b.id,to:a.id,line:line?'reply':'',at:due,organic:true})")
section(1580,'function notices417(){','function publish43(', '')
# The legacy field is just a projection. Reading another household member's
# Activity must never consume this resident's badge (including on a PC).
edit(1580,'unread:int(x.unread,0,0,99),notices:', 'get unread(){return p&&G?.modern?.web===this?unread417():0},notices:')
edit(1580,'if(n.some(v=>!v.seen)){for(const v of n)v.seen=true;web43().unread=0;', 'if(n.some(v=>!v.seen)&&online420(o)){for(const v of n)v.seen=true;')
edit(1580,'${esc(a.f.name)}</b> ${esc(v.body)} <small>${since43(v.at)}', '${esc(a.f.name)}</b> ${esc(noticeText420(v,t))} <small>${since43(v.at)}')
edit(1580, 'const a=G.people[v.by],t=lookup418(v.post);', 'const a=G.people[v.by],t=v.post&&lookup418(v.post);')
edit(1580,'t.replies.filter(r=>safeAuthor43(G.people[r.by]))', 't.replies.filter(r=>reader420(t,r.by))')
edit(1580,'t.likes.filter(k=>safeAuthor43(G.people[k])).length', 't.likes.filter(k=>reader420(t,k)).length')
edit(1580,'[...t.likes,...t.replies.map(r=>r.by)]).filter(k=>k!==a.id&&safeAuthor43(G.people[k]))', '[...t.likes,...t.replies.map(r=>r.by)].filter(k=>k!==a.id&&reader420(t,k)))')
edit(1580,'const like=()=>{keepPost43(t);if(liked)t.likes.splice(t.likes.indexOf(p.id),1);else t.likes.push(p.id);redraw(true)};', 'const like=()=>like420(t);')
edit(1580,"keepPost43(t);react417(t,p,body,now());o.reply418='';", "keepPost43(t);if(!react417(t,p,body,now()))return redraw();o.reply418='';\n  notice420(t,p,a,true,now());")
edit(1580,'if(G.flags.socialEvents&&G.cool[key]!==G.day){notifyLater43', 'if(G.flags.socialEvents&&!G.house.includes(a.id)&&G.cool[key]!==G.day){notifyLater43')
edit(1580,'!t.friends&&!t.story&&!t.source417?.fellow&&allowed417(t)', "!t.friends&&!t.story&&!t.source417?.fellow&&!['outing','visit'].includes(t.source417?.via)&&allowed417(t)")
# Saved cards in either resident's collection take precedence over an
# unpinned ambient post. A link never regenerates from the new viewer’s feed.
edit(1580,"const i=list.findIndex(v=>v.id[0]==='n'&&!account417().saved.includes(v.id));", "const pins=new Set(Object.values(social417().profiles).flatMap(a=>a.saved));const i=list.findIndex(v=>v.id[0]==='n'&&!pins.has(v.id));")
edit(1580,'const link305=v=>v?.post&&feed43(true).find(t=>t.id===v.post&&public418(t));', 'const link305=v=>{const t=v?.post&&lookup418(v.post);return public418(t)?t:null};')
edit(1580,"if(m.post)return (link305(m)?.board417?", "if(m.post&&!shared420(m,a))return 'That link won’t open for me.';\n if(m.post)return (link305(m)?.board417?")
edit(1580,'line=personal305(a,typed,low,like)||line;', '''const missing420=typed?.media305?.post&&!shared420(typed.media305,a);
  line=missing420?'That link won’t open for me.':personal305(a,typed,low,like)||line;''')
edit(1580,'else if((!low||kind)&&!(G.cool[cooldown]>now()))','else if(!missing420&&(!low||kind)&&!(G.cool[cooldown]>now()))')
edit(1580,'if(link&&canSend(a)&&!bridge305(u))saveDraft305', "if(link&&!shared420({post:link},a))return toast('This post can no longer be shared.');\n if(link&&canSend(a)&&!bridge305(u))saveDraft305")
edit(1580,'Muted accounts and hidden posts disappear from your feeds. Friends-only posts don’t appear in public search or reposts.', 'Muting hides an account from your feeds and Activity. Saved posts follow the original audience. Friends-only posts stay out of public search, Messages and reposts.')
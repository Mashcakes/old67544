# Reuse the phone/desktop shell, mail relay, shared clock and saved accounts.
# Browser cards and notifications resolve the live post rather than copying it.
section(1580,'function face43(a){','// Each channel has its own original writing',part('loop418.js'))
edit(286,'</style>',part('loop418.css')+'\n</style>')
edit(1444,".suite376'))bind317(u);", ".suite376'))bind317(u);if(el.querySelector('.loop418'))bind418(u);")
edit(1580,"'loop','loopProfile','post43','thread43'", "'loop','loopProfile','post43','thread43','share418','block419'")
edit(1580,"const link305=v=>v?.post&&feed43().find(t=>t.id===v.post&&!t.story&&!t.friends);", "const link305=v=>v?.post&&feed43(true).find(t=>t.id===v.post&&public418(t));")
edit(1580,"media.post&&!post)return toast", "media.post&&(!post||!allowed417(post,a)))return toast")
edit(1580,"${esc(G.people[post.by].f.name)} on Loop", "${esc(G.people[post.by].f.name)} on ${post.board417?'Blockline':'Loop'}")
edit(1580,"const w=web43(),body=$('loopBody43')?.value.trim().slice(0,200)||'';", """const w=web43(),body=$('loopBody43')?.value.trim().slice(0,200)||'';
 if(o.ref417&&!public418(lookup418(o.ref417)))return toast('This post is no longer available to repost.');
 if(o.place&&!place418(o.place))o.place='';""")
edit(1580,"account417().draft='';replace(o.board417?'block419':'loop',{pc:o.pc});", """const profile=account417();if(!o.share&&!o.photoSeed418){profile[o.board417?'boardDraft':'draft']='';if(!o.board417)profile.options=''}
 const app=o.board417?'block419':'loop',last=ui.at(-2);
 if(last?.id==='internet'&&here84(last.arg).site===(o.board417?'block':'social')&&!t.friends&&!t.story){
  last.arg.topic418='';last.arg.area419=zone417(t);last.scroll=0;back()
 }else if(last?.id===app){Object.assign(last.arg,{offset317:0,tab:'feed',area419:o.board417?zone417(t):'',topic418:''});back()}else replace(app,{pc:o.pc});""")
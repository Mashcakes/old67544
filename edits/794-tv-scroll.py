# Only the channel guide scrolls *inside* its cabinet. Beacon's panel is
# itself the browsing viewport, also used by Back and the player return path.
unique690('isolation:isolate;overflow:hidden;--tvcolor:var(--accent770)', 'isolation:isolate;--tvcolor:var(--accent770)')
unique690('#overlay #panel.screen82.set770{display:flex;', '#overlay #panel.screen82.set770{overflow:hidden;display:flex;')
unique690("tabs,tv?'tv369':'narrow','trophy')", "tabs,tv?'tv369 '+set770(selectedTV244(o),false):'narrow','trophy')")
unique690("studioRoute49,'primary grow',false,'music'),'wave49','music')", "studioRoute49,'primary grow',false,'music'),'wave49'+(o.tv&&screen369()?' '+set770(selectedTV244(o),false):''),'music')")
edit(286,'</style>',part('tv794.css')+'\n</style>')

# Keep the guide's inner offset when diving into an app. Other panels and
# desktop windows continue to use their existing scroll owners.
unique690('function show(id,arg={}){', '''function scrollPane794(){
 const el=$('panel');return el.matches('.screen82.set770')?el.querySelector(':scope > .content')||el:el
}
function show(id,arg={}){''')
unique690("current().scroll=$('panel').scrollTop;stashView361()", 'current().scroll=scrollPane794().scrollTop;stashView361()')
unique690('sy=keep?el.scrollTop:0,inner83=', 'sy=keep?scrollPane794().scrollTop:0,inner83=')
unique690('el.innerHTML=embed83(u,V[u.id](u.arg));el.scrollTop=sy;', 'el.innerHTML=embed83(u,V[u.id](u.arg));scrollPane794().scrollTop=sy;')
unique690("if(current()?.scroll)$('panel').scrollTop=current().scroll", 'if(current()?.scroll)scrollPane794().scrollTop=current().scroll')

# Switching seasons is an in-place action. Selecting an episode still goes
# to its hero, with play, list and resume intact.
unique690("function choose190(o,f,tab='episodes'){", "function choose190(o,f,tab='episodes',keepSeason=false){")
unique690('view:tab,atTop:true,offsets:null,up191:null});redraw()', 'view:tab,atTop:!keepSeason,offsets:null,up191:null});redraw(keepSeason)')
unique690('choose190(o,program43(episodeKey189(f,s)))', '''
 const sender=document.activeElement,remote=sender?.matches('.choose190 button:focus-visible');
 const next=sender?.matches(':last-child');
 choose190(o,program43(episodeKey189(f,s)),'episodes',true);
 const field=$('season190');if(!field)return;
 const pane=$('windowPane83')||$('panel'),first=pane.querySelector('.episode190');
 // A short set can show the picker but none of the new episodes. Move
 // just the app, leaving the selector below the sticky navigation bar.
 const gap=field.getBoundingClientRect().top-pane.querySelector('.top190').getBoundingClientRect().bottom;
 if(gap<0||first&&first.getBoundingClientRect().bottom>pane.getBoundingClientRect().bottom)pane.scrollTop+=gap-12;
 if(remote){const buttons=field.parentElement.querySelectorAll('button:enabled');buttons[next?buttons.length-1:0]?.focus({preventScroll:true})}
 else if(sender?.id==='season190')field.focus({preventScroll:true})\n''')
span695(" if(current()?.id!=='screen82'&&!(current()?.id==='gameDay'&&screen369())", " const controls=[...$('panel').querySelectorAll('button:not([disabled])')]", ''' if(!current()||!$('panel').classList.contains('set770')||e.target?.closest?.('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(['PageDown','PageUp','Home','End'].includes(e.key)){
  const area=scrollPane794();if(area.scrollHeight<=area.clientHeight)return;
  e.preventDefault();e.stopImmediatePropagation();
  const page=Math.max(60,area.clientHeight-(area.querySelector('.top190,.head')?.offsetHeight||0)-28);
  area.scrollTop=e.key==='Home'?0:e.key==='End'?area.scrollHeight:area.scrollTop+(e.key==='PageDown'?page:-page);return
 }
 if(!['ArrowRight','ArrowUp','ArrowDown','ArrowLeft','Enter'].includes(e.key))return;
''')
unique690(" if(here!==document.activeElement){here.focus();return}\n const horizontal=e.key==='ArrowRight'", """ if(here!==document.activeElement){here.focus();return}
 // The sticky masthead can be nearer in screen coordinates than a row
 // just above the viewport. Traverse the title controls in both directions.
 if(current().id==='program43'&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
  const root=$('panel'),tab=root.querySelector('.subtabs190 [aria-pressed=true]'),season=root.querySelector('.choose190 button:enabled');
  const episode=root.querySelector('.episode190 .thumb190:enabled');let target;
  if(e.key==='ArrowDown'){
   if(here.closest('.leadBtns190'))target=tab;
   else if(here.closest('.subtabs190'))target=season||episode;
   else if(here.closest('.choose190'))target=episode
  }else if(here.closest('.choose190'))target=tab;
  else if(episode&&here.closest('.episode190')===episode.parentElement)target=season||tab;
  if(target){target.focus();return}
 }
 const horizontal=e.key==='ArrowRight'""")

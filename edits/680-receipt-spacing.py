# Build 81: --gap + 155 = --gap + 104 (case) + 33 (controls) + 18.
# Preserve its exact inset at every desktop width, including the 23px safe
# top. Measure both rows with the same observer, not once per game frame.
edit(286,'top:calc(var(--gap) + 155px);left:var(--gap);transform:none;bottom:auto;width:clamp(198px,23vw,288px)', 'top:calc(var(--gap) + var(--stack680,81px) + 18px);left:var(--gap);transform:none;bottom:auto;width:clamp(198px,23vw,288px)')
edit(2423,"if(window.ResizeObserver)new ResizeObserver(()=>{\n const s=$('status');", "if(window.ResizeObserver){\n const rows680=new ResizeObserver(()=>{\n const s=$('status');")
edit(2423,"}).observe($('status'));", """ $('toast').style.setProperty('--stack680',(s.offsetHeight+$('rate').offsetHeight)+'px')
 });rows680.observe($('status'));rows680.observe($('rate'))
}""")
edit(729,'stack.replaceChildren(m);',"stack.classList.remove('aside650');stack.replaceChildren(m);")
# A long receipt can still reach the map on a short tablet. Slide across
# at the same level, not back up into the device alert next to the wallet.
edit(2423,"const left=Math.max(...['status','rate'].map($)","""const desktop680=innerWidth>=711&&innerHeight>=556;
 const left=Math.max(...(desktop680?['status','rate','radar-wrap','state443']:['status','rate']).map($)""")
edit(2423,"right=Math.min(...['tr'].map($)","right=Math.min(...(desktop680?['tr','quick']:['tr']).map($)")
edit(2423,"const help=$('helpbar'),top=see(help)&&", "const help=$('helpbar'),top=desktop680?R(box).top:see(help)&&")
before(2423,"window.addEventListener('resize',()=>$('toast').classList.remove('aside650'));")

# Use the same local axes for fixtures and collision, and only one fascia per storefront.
after(947,part('fixtures370.js'))
edit(2512,'streetBench(x+f*10,z+a*5,3,.7,a);','fountainSeat370(x,z,f,a);')
edit(2453,' propBounds(x,z,w,d,1.04);',''' if(abs(trS)>.01&&abs(trC)>.01){
  // The engine's collision grid uses axis-aligned rectangles. Cover the five seat sections separately.
  for(let i=-2;i<=2;i++){const [u,,v]=pt(x+i*w/5,0,z);addSolid(u,v,abs(trC)*w/5+abs(trS)*d,abs(trS)*w/5+abs(trC)*d,1.04,'scenery')}
 }else propBounds(x,z,w,d,1.04);''')
edit(2453,'streetBench(x+s*7.21,z-6.12,3.41,.69,1);','streetBench(x+s*7.21,z-6.12,3.41,.69,-1);')
# Above the lintel and canopy but under the actual front eave. Near-field lettering
# goes on the same board; a second shop sign can no longer poke through it.
a=src[2452].index('  if(title){',src[2452].index('function urbanFacade('));b=src[2452].index('  if(awning){',a)
src[2452]=src[2452][:a]+'''  if(title)fascia370(l,w,h,title,col);
'''+src[2452][b:]
edit(2552,'brands357();branches365();','brands357();branches365();placeRetail370();')
edit(2453,"const l=f.l,a=l.front185;if(!a||!(a.depth>=1.3", """const l=f.l,a=l.front185;
   if(!a?.shop&&l.retail357&&(z-f.z)*f.side>-.44&&(x-f.x)**2+(z-f.z)**2<3520&&visible(f,f.w+5)){
    tr(f.x,f.z,f.side<0?PI:0);window357(l,f.w*2,false);tr()
   }
   if(!a||!(a.depth>=1.3""")
edit(947,''' const t=l.retail357,wide=Math.min(9.3,w*.53),lit=serviceOpen(l)&&night>.28;
 panel185(0,3.04,.261,wide,.94,t.tint,lit?.16:0);
 panel185(0,3.04,.277,wide,.078,'#f8b86d',lit?.52:0);
 facadeType(0,3.55,.287,t.name.toUpperCase(),wide-.61,.48,'#fff6db',lit?.94:.43);''', ''' const t=l.retail357,lit=serviceOpen(l)&&night>.28,plate=l.plate370;
 if(!plate)return;
 const {wide,bottom,high,front}=plate;
 box(0,bottom,.254,wide,high,.44,t.tint,lit?.13:0);
 box(0,bottom+high,.278,wide+.072,.065,.449,'#e3be82',lit?.43:0);
 if(lit)panel185(0,bottom+.014,front+.012,wide-.06,.049,'#ffc979',.95);
 facadeType(0,bottom+high*.53,front+.024,t.name.toUpperCase(),wide-.58,high*.58,'#fff6db',lit?.94:.49);''')
edit(947,'(i-5)*wide/11,2.882,.285,wide/11,.155','(i-5)*wide/11,bottom+.072,front+.013,wide/11,.073')
edit(790,"if(sign===1){box(x+s*1.2,3.3,.45,1.28,3.73,.14,bright);box(x+s*1.2,3.52,.54,.64,.515,.041,trim);box(x+s*1.2,5.49,.54,.75,.135,.041,trim)}", "if(sign===1){const u=x+s*1.2;box(u,3.22,.45,1.28,1.59,.14,bright);box(u,3.52,.54,.64,.515,.041,trim);box(u,4.45,.54,.75,.135,.041,trim)}")
edit(2453,"box(0,5.18,.17,10.62,1.75,.6,'#ed7335');facadeType(0,6.03,.49,'AUTO LOT',9.35,1.07,'#282638',.18)", "const top=Math.min(h-.33,6.86),rise=Math.min(1.73,top-4.77);if(rise>.47){box(0,top-rise,.235,10.62,rise,.384,'#ed7335');facadeType(0,top-rise/2,.459,'AUTO LOT',9.35,rise*.61,'#282638',.18)}")
edit(2453,"box(s*w*.38,5.42,.193,1.43,6.46,.473,l.col,.12);box(s*w*.38,10.49,.463,1.44,.53,.09,'#fff1c2');", "const banner=Math.min(h-.36,11.88)-5.42;if(banner>.6){box(s*w*.38,5.42,.273,1.43,banner,.41,l.col,.12);box(s*w*.38,5.42+banner*.72,.49,1.44,Math.min(.53,banner*.19),.069,'#fff1c2')}")
edit(2453,"box(0,4.78,.18,13.5,1.12,.35,'#283b48');box(0,5.85,.23,13.6,.13,.42,'#f5bd62');facadeType(0,5.34,.37,n.toUpperCase(),12.4,.78,'#ffd373',.78)", "const rise=Math.min(1.12,h-5.12);if(rise>.46){box(0,4.78,.2,13.5,rise,.35,'#283b48');box(0,4.78+rise,.23,13.6,.075,.42,'#f5bd62');facadeType(0,4.78+rise*.5,.401,n.toUpperCase(),12.4,rise*.63,'#ffd373',.78)}")
# Desktop and laptop screens follow sessions on the actual installed device,
# not whether a functional desk happens to have electricity.
after(1580,part('desktop370.js'))
edit(2649,"const lit=f.condition>0&&!fault114('desk');", "const lit=display370(f,tower);")
edit(2649,"on=book.data.cell269>2||lit;","on=display370(f,book);")
edit(1580,'return {ram269:int(x?.ram269,','return {off370:!!x?.off370,ram269:int(x?.ram269,')
edit(1580,'function deskSurface43(u,o,frame=\'\'){',"function deskSurface43(u,o,frame=''){\n u.data.off370=false;")
edit(1579,"list.map(u=>btn('Use '+u.model.n", "list.map(u=>btn((u.data.off370?'Turn on ':'Use ')+u.model.n")
edit(1580,'<section class="startmenu83"><strong>Applications</strong>', '''<section class="startmenu83 apps370"><label>${ic('search',17)}<input id="seek270" type="search" aria-label="Find applications" autocomplete="off" placeholder="${fruit?'Search apps':cloud?'Search this device':'Find applications'}"></label>''')
edit(1580,'</div><footer>${ic(\'user\',17)}${esc(p.f.name)}<span>${model.n}</span></footer></section>', '''</div><p id="none270" hidden>No matching apps. Check Software for more.</p><footer>${ic('user',17)}<b>${esc(shortName(p))}</b><span>${model.n}</span>${shutButton370(u)}</footer></section>''')
edit(1580,'${esc(shortName(p))}<span>${u.model.n}</span></footer></section>','<b>${esc(shortName(p))}</b><span>${u.model.n}</span>${shutButton370(u)}</footer></section>')
edit(1580,"querySelectorAll('.launcher270 .item83')", "querySelectorAll('.startmenu83 .item83')")
edit(286,'</style>',part('desktop370.css')+'\n</style>')
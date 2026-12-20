# Home entry, utilities and build tools all use the saved room snapshot.
before(1963,part('fit217.js')+'\n'+part('entry217.js')+'\n'+part('switch217.js'))
after(1041,'g.room.lights217=readLight217(rm.lights217);g.room.entry217=readEntry217(rm.entry217);')
for n in [906,1042]:edit(n,'{k:f.k,','{k:f.k,...(f.bare217?{bare217:true}:{}),')
# align each normal with the wall BEHIND the fixture, hide the window if
# the upper units cover it, and hide those units when that wall is cut.
section(2649,'function lightHome199(){',' const top=k===\'fridge\'?2.16', '''function cabinet199(f,p0,k,w,d){
 if(!backed217(f)||f.bare217)return;
 const x=[0,1,0,-1][f.r],z=[-1,0,1,0][f.r];
 if(x&&camMode!==1&&CAM.eye[0]*x>=(camMode===0?COLS*TILE*.5-.17:1.6)||z&&!wall104(z))return;''')
edit(2453,"if(f.k==='rug'||['bed2','bed','table','toilet','sofa','bench','sink','stove','washer','desk'].includes(f.k)&&!f.prop)continue;", "if(f.k==='rug'||['bed2','bed','table','toilet','sofa','bench','sink','stove','washer','desk'].includes(f.k)&&!f.prop&&(!backed217(f)||f.bare217))continue;")
edit(2649,'box(0,.96,-d*.49,TILE,.677,.041',"box(0,.954,-.541,TILE-.014,.678,.047")
edit(2649,'.973+j*.156,-d*.465','.973+j*.156,-.508')
edit(2649,'box(0,top,-.416,TILE,2.49-top,.403','box(0,top,-.414,TILE-.013,2.49-top,.401')
edit(2649,'box(0,2.49,-.4,TILE,.057,.461','box(0,2.49,-.4,TILE-.01,.057,.451')
# Driveways and the private walk end short of the public walk even when it curves.
edit(2453,"flat(0,.009,depth*.5,w+.68,depth,blend(turf,'#617c52',v%5*.058));", "turf217(l,w,depth,blend(turf,'#617c52',v%5*.058));")
edit(2453,'if(close&&l.id===homeId()&&depth>6)washLine186(w,side);', 'if(l.id===homeId()&&depth>6){entryTrim217(l,a,w);if(close)washLine186(w,side)}')
edit(2435,'l.apron?abs(l.apron.x-l.bounds.x)-2.83:2.03', 'l.apron?abs(l.apron.x-l.bounds.x)-l.apron.width216*.5-.39:2.03')
edit(2453,'bay?abs(garage)-2.83:2.03','bay?abs(garage)-bay.width216*.5-.39:2.03')
edit(2453,'flat(x,.039,j,starter?.192:.122,2.87', 'flat(x,.043,j,starter?.192:.122,Math.min(2.87,depth-j-.08)')
edit(2689,'tr(x,0);box(0,2.427','tr(x||-1.683,0);box(0,2.427')
edit(2689,'const a=unit216(),w=a.half,d=a.deep,litUp=outage114()!==1,eye=camMode===1;', 'const a=unit216(),w=a.half,d=a.deep,garageLight=output217()[2],litUp=garageLight>.1,eye=camMode===1;')
edit(2689,'lit=litUp?[1.01,.985,.956]:[.54,.607,.659];','lit=[.475+.535*garageLight,.53+.455*garageLight,.57+.386*garageLight];')
edit(2689,'box(0,2.315,-d,1.62','switchPlate217(1.015,-d+.206,0,[garageLight,output217()[3]]);box(0,2.315,-d,1.62')
edit(2689,'1.187,lamp,litUp?.97:.06','1.187,lamp,garageLight*.93+.05')
edit(2689,'1.798,.067,.285,lamp,litUp?1:0','1.798,.067,.285,lamp,garageLight')
edit(2689,"link(path.at(-1),path.at(-2),.071,litUp?", "link(path.at(-1),path.at(-2),.071,outage114()!==1?")
edit(1654,'${slotLine216()}<div>', '''${slotLine216()}${here?btn('Light switches',()=>show('lighting217'),'small',false,'sun'):''}<div>''')
edit(1964,"${btn('Thermostat'", "${btn('Light switches',()=>show('lighting217'),'small',false,'sun')}${btn('Thermostat'")
edit(2999,"if(G.party)a.push(['r','House party',()=>show('hostNight')]);", "if(G.party)a.push(['r','House party',()=>show('hostNight')]);else if(!p.q.length&&dist(p,door)<2.16)a.push(['r','Light switches',()=>show('lighting217')]);")
edit(2743,"const club=theme==='club';box(0,3.035", "const club=theme==='club',home=p.lot===homeId(),on=home?output217():null;box(0,3.035")
edit(2743,"box(x,2.97,z,1.3,.026,.39,club?'#dc82ed':'#fff5d7',.92)", "const v=on?on[+(z<0)]:1;box(x,2.97,z,1.3,.026,.39,home?v?tints217[switches217().tone]:'#737577':club?'#dc82ed':'#fff5d7',.92*v)")
edit(2743,'tr(0,d*.5-.15,PI);box(0,0,0,1.41','if(home)switchPlate217(.826,d*.5-.138,PI,on);tr(0,d*.5-.15,PI);box(0,0,0,1.41')
edit(701,'if(foley119(k))return;', "if(k==='switch217'){noise(.037,.147,2090);note(1480,312,.033,'triangle',.042,.023);return}\n if(foley119(k))return;")
section(947,' if(outage114()!==1){\n  let draw=g.saving', ' if(g.mode&&to>=g.end)', ''' const lost=g.mode===1&&G.flags.rent?Math.max(0,Math.min(to,g.end)-Math.max(now(),g.start)):0;
 if(lost<dt){
  let draw=g.saving?.025:.059;
  for(const f of G.room.fs)if(f.k==='lamp'&&f.condition>0)draw+=[0,.009,.012,.006][f.light122??1]*(1-.12*f.upgrade);
  useMeter114((dt-lost)*draw);
  const n=Math.max(1,Math.ceil(dt*6));for(let i=0;i<n;i++)useMeter114(.001*dt/n*watts217(output217(now()+dt*(i+.5)/n)))
 }''')
# Keep queue, inventory and active washer state intact while editing.
edit(1977,'p.q=[];residentSteps.clear();',"if(p.q.length)return toast('Finish or cancel the current activity before building.');residentSteps.clear();")
edit(1475,"if(!canPlace(fs,f,except))return false;", "if(except>=0&&pinned217(fs[except])){placementIssue='Unload this washer first.';return false}\n if(!canPlace(fs,f,except))return false;")
edit(1475,'const el=$(\'plan\'),ghost=',"search217();const el=$('plan'),ghost=")
edit(1475,"hint.textContent=(ok?'Fits':'Blocked')+' · '+w+' × '+h;", "hint.textContent=(ok?'Fits':'Blocked')+' · '+w+' × '+h;hint.title=placementIssue;")
edit(1475,'+`<div id="catalog">', '+`<input id="findPiece217" placeholder="Search furniture" type="search" autocomplete="off" aria-label="Search furniture"><small hidden id="no217">No matches in this category</small><div id="catalog">')
edit(1475,"b.group=v;b.k='';b.sel=-1;redraw(true)","b.group=v;b.find217='';b.k='';b.sel=-1;redraw(true)")
edit(1475, "(b.k===k?'selected':''),false,d[7]", "(b.k===k?'selected':''),G.cash<d[1],d[7]")
edit(2013,"if(b.tab==='buy')", "if(b.tab==='entry')html=entryMenu217();if(b.tab==='buy')")
edit(2016,"decor:'Surfaces',stock:","decor:'Surfaces',entry:'Exterior',stock:")
edit(2016,"${f&&b.tab!=='decor'?", "${nudges217(f,b)}${f&&b.tab!=='decor'&&!pinned217(f)?")
edit(2016,"'small')}${btn('Use',()=>{safeRoom();queueFurn", "'small',rm.stock.length>=90)}${btn('Use',()=>{safeRoom();queueFurn")
edit(2016,"${b.tab!=='decor'?`<div class=\"label\"", "${!['decor','entry'].includes(b.tab)?`<div class=\"label\"")
edit(286,'</style>',part('lights217.css')+'\n</style>')

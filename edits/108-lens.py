# One gate for this running world only. Never serialize privileges or the
# entered text. New game, title and load clear both the session and the gate.
edit(1475,'let cheats={};','let cheats={},tools108=false;')
for n in (1492,1497):edit(n,'cheats={};','cheats={};tools108=false;')
edit(1475,"if(royalGate.open||G?.over)return;resetKeys();", "if(royalGate.open||G?.over||current()?.id==='debug')return;resetKeys();if(tools108&&playing)return show('debug',{tab:'player'});")
edit(1475,"if(correct&&current()?.id!=='debug')show('debug'", "if(correct&&playing)tools108=true;if(correct&&current()?.id!=='debug')show('debug'")
edit(1475,"if(playing)show('debug',{tab:'player'})", "if(playing){tools108=true;show('debug',{tab:'player'})}")
edit(1573,"${tile('exit','Return to title'", "${tools108?tile('key','Debug menu','Unlocked for this session',askRoyal):''}${tile('exit','Return to title'")
edit(1475,'if(cheats.stamina)p.bio.stamina=100;', '''if(cheats.stamina)p.bio.stamina=100;
 if(cheats.power108)handUnit().data.charge=100;
 if(cheats.calm108)p.bio.stress=0;''')
edit(1475,"${session('Freeze city clock','clock')}", "${session('Keep phone charged','power108')}${session('No stress','calm108')}${session('Freeze city clock','clock')}")
edit(1475,"auto:'Vehicles',progress:'Progress'", "auto:'Vehicles',progress:'Progress',studio108:'Studio'")
edit(1475,"}else if(t==='auto')html=debugAuto(o);", """}else if(t==='studio108'){
  const a=artist49(),b=a.biz99;
  html=`<div class="debug-split"><div><h3>Artist desk</h3>${grid(editValue(a,'fans','Listeners',1e6)+editValue(a,'shows','Shows',1e5)+editValue(a,'sessions','Sessions',1e5)+editValue(b,'shirts','Merch stock',60))}<h3>Backline</h3>${studioStock99.slice(0,4).map(([label],k)=>toggle(label,!!b.gear[k],v=>{b.gear[k]=v;if(k===1&&v)b.gear[0]=true;if(!k&&!v)b.gear[1]=false;saveTimer=38;redraw(true)})).join('')}</div><div><h3>Camera &amp; sound</h3><div class="cheat-quick">${quick('Reset view',()=>{shot95=null;camZoom=1;camPitch=.232;camYaw=p.a;camHold=0;camMode=p.lot?3:0},'camera')}${quick('Recharge device',()=>handUnit().data.charge=100,'phone')}${quick('Switch view',changePerspective,'camera')}${quick('Stop music',()=>Sound.listen(0),'music')}</div><h3>Jump to set</h3><div class="stack">${['airwave','liveHall','theater','backlot','pavilion'].filter(id=>L[id]).map(id=>tile('pin',esc(L[id].n),esc(district(L[id].x,L[id].z)),()=>debugTeleport(L[id]),'',!!(G.rideJob||exchange||inFacility()||G.task?.ride))).join('')}</div></div></div>`
 }else if(t==='auto')html=debugAuto(o);""")
# An occlusion is not a perspective switch. Follow the actual boom and use
# the same bounded sweep on return from a sequence.
before(2744,part('lens108.js'))
line(2756,'''if(!c)return follow108(target,yaw,pitch,len);
if(!c.deck88)len=chaseClear87(target,yaw,pitch,len,c);''')
edit(2743,'if(frame.len<1&&!p.ride)frame.y=Math.max(frame.y,1.51*p.f.height)', '''if(frame.len<1.38&&!p.ride){frame.len=Math.max(1.38,n);frame.x=eye[0]+axis[0]*n;frame.y=eye[1]+axis[1]*n;frame.z=eye[2]+axis[2]*n;frame.a=goal.a;frame.b=goal.b}''')
edit(1498,'shot95=null;worldTime=0;', 'shot95=null;boom108=null;worldTime=0;')
edit(2743,'syncPerspective();camMode=(camMode+1)', 'boom108=null;syncPerspective();camMode=(camMode+1)')
edit(3105,'camMode===1?-.34:lookOn()?-.28:-.14,.91','camMode===1?-.72:lookOn()?-.28:-.14,camMode===1&&!car()?1.772:.91')
edit(2755, 'camera(target,yaw,cl(camPitch-.21,-.56,.74),.035,1.65+focusBlend*.39)', 'eyes108(target,yaw,camPitch-.21,1.61+focusBlend*.39)')
edit(2743,'camera({x:pos.x,y:y+bob,z:pos.z},yaw,cl(camPitch-.21+(at?.15*m.ease:0),-.49,.78),.012,(1.5+focusBlend*.36)*cl(1/camZoom,.8,1.43))', 'eyes108({x:pos.x,y,z:pos.z},yaw,camPitch-.21+(at?.15*m.ease:0),(1.5+focusBlend*.36)*cl(1/camZoom,.8,1.43),m)')
edit(2743,' const bob=runAnim&&!m&&opt.shake?.017*sin(walkPhase*2)*runAnim:0;\n','')
# Draw only the player's own clothed rig below the neck; leave passengers,
# cinematics, swimming, preview portraits and in-world NPCs untouched.
edit(2795, 'if(!watching&&!p.ward&&!exchange&&!c&&camMode!==1&&CAM.len>.09)', '''if(!watching&&!p.ward&&!exchange&&!c&&camMode===1&&!swimming()&&!surf.ride86&&!liveMatch()&&!fieldStep()&&!ridingWheel()&&!p.armed){
 bodyEye108=true;
 if(!drawPlayerStep())humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim,jump-waterDrop(swimmingDepth(p),p.f),1,jump>0?'jump':G.surrender||caught>.1?'hands':routinePose()||(lower52>.006?'quiet52':current()?.id==='talk'?'talk':p.bio.injury>5?'limp':''));
 bodyEye108=false
}
if(!watching&&!p.ward&&!exchange&&!c&&camMode!==1&&CAM.len>.09)''')
edit(2554,'tr(x,z,a+(preview?', 'if(bodyEye108&&!pose)a+=ad(a,CAM.a)*easeBody((CAM.b-.44)/.833);\n tr(x,z,a+(preview?')
edit(2554,'cylinder(0,should-.007,0,.103,.171,skin,8,.095);','if(!bodyEye108)cylinder(0,should-.007,0,.103,.171,skin,8,.095);')
edit(2554,'bodyFit48=null;let Y=1.59+bob;', 'bodyFit48=null;if(bodyEye108){tr();return}let Y=1.59+bob;')
edit(2554,'const top=[xx*.79,should+.018,0]', '''if(bodyEye108&&!pose&&!act){const t=easeBody((CAM.b-.67)/.7)*(1-.33*moving);hand[2]-=.122*t;elbow[2]-=.059*t}
  const top=[xx*.79,should+.018,0]''')
# Use the character's existing Everyday pace, not the OS lock light. The
# binding layer already suppresses repeats and ignores typing in menus.
unique690("['Shift','Sprint on foot · in a car,", "['Caps Lock','Toggle walking / jogging'],['Shift','Hold to jog while walking or sprint while jogging · in a car,")
unique690("['shift','Sprint / Easy drive']", "['capslock','Toggle walking'],['shift','Jog or sprint / Easy drive']")
unique690("const inputNames={' ':'Space',shift:", "const inputNames={' ':'Space',capslock:'Caps Lock',shift:")
unique690("case 'shift':switchLimiter();break;", """case 'capslock':{
 if(p.ride||inSurf()||dialogue||G.over)break;
 const walk=p.f.footPace749!=='walk';
 p.f.footPace749=walk?'walk':'jog';saveTimer=39;hudTimer=0;
 toast((walk?'Walking':'Jogging')+' · Hold '+keyHint('shift')+(walk?' to jog':' to sprint'));break
}
case 'shift':switchLimiter();break;""")
# Only the outer stick zone, not a connected keyboard on a touch device,
# supplies a second source of acceleration. Leave swim effort independent.
unique690('let sprint=!!key.shift||!quiet52&&touchMode()&&move>.94;if(sprint&&moving&&!walkTarget?.tap314)quiet52=false;', '''const walking786=p.f.footPace749==='walk'&&!inSurf();
const faster786=!!key.shift||!quiet52&&touchMode()&&Math.hypot(joy.x,joy.y)>.94;
if(faster786&&moving&&!walkTarget?.tap314)quiet52=false;
let sprint=faster786&&!walking786;''')
unique690("const walk749=p.f.footPace749==='walk'&&!sprint&&!quiet52&&!needsCrutches(p)&&!inSurf();", "const walk749=walking786&&!faster786&&!quiet52&&!needsCrutches(p);")
unique690('run=!!key.shift&&mag>.12&&!tired;\nconst factor=(run?1.75:1)*aid', """walking786=p.f.footPace749==='walk';
 const faster786=!!key.shift&&mag>.12&&!tired,run=faster786&&!walking786;
 const factor=(run?1.75:walking786&&!faster786?.75:1)*aid""")
swap625("['shift',c?'Horn':'Run']", "['shift',c?'Horn':p.f.footPace749==='walk'?'Jog':'Sprint']",2)
unique690('Choose Walk for an unhurried pace. Hold Shift or push the stick all the way to sprint.', "${keyHint('capslock')} switches between walking and jogging. Hold ${keyHint('shift')} or push the stick all the way to go from a walk to a jog, or from a jog to a sprint.")

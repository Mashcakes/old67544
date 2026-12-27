# One device, on the current driver only. A light or sound never confers
# a dispatch assignment, immunity, or the AI's right to drive the car.
before(2105,part('warning559.js'))
edit(1542,"['@driveTrip','Reset trip']", "['@driveTrip','Reset trip'],['@driveBar','Service light bar'],['@driveSiren','Cycle siren tone'],['@driveBlast','Air horn']")
edit(1542," if(s==='link')return linked287(c)"," if(['bar','siren','blast'].includes(s))return button559(c,s);\n if(s==='link')return linked287(c)")
edit(2105,"${condition290(c)}${bodyLink437(c)}", "${panel559(c,d,actionNow)}${condition290(c)}${bodyLink437(c)}")
edit(2105,'let n=warning295(c)+(driving.off?', 'let n=badge559(c)+warning295(c)+(driving.off?')
edit(2105,"d.off=!d.off;Sound.cue440(","d.off=!d.off;if(d.off)delete d.warning559;Sound.cue440(")
edit(2423,"let h=group371('Mercy General',free557()", "let h=debug559()+group371('Mercy General',free557()")
edit(286,'</style>',part('warning559.css')+'\n</style>')
# Operate the actual fittings. Assigned rigs also have steady work lights;
# they do not give the two-tone response pattern in the standby lot.
edit(820,'c.booking||c.serviceRide||c.pursuit)&&(c.build', 'c.booking||c.serviceRide||c.pursuit||c.ems201||c.engine289)&&(c.build')
edit(2642,"for(let s of [-1,1])box(s*.29,h+.13,.05,.49,.14,.24,s>0?'#ff4e51':'#4582ff',(c.pursuit||c.ems201&&!calm95.matches)&&sin(realTime*10)*s>0?1:0);",'bar559(c,w,l,h,simple);')
edit(2617,'const flash=!calm95.matches&&sin(realTime*7.57)>0,lit=!!c.ems201;', 'const light559=code559(c),lit=light559>0;')
edit(2617,"const hot=lit&&(calm95.matches||flash===(s>0)),lamp=hot?'#ffedc8':lit?red:'#842e38';", "const hot=pulse559(light559,s),lamp=hot?(light559===1?'#ffba47':'#ffedc8'):lit?red:'#842e38';")
edit(2617,'box(.514*s,2.053,-1.411,.839,.156,.297,lamp,hot?1:lit?.33:.06);', "box(.514*s,2.053,-1.411,.839,.156,.297,light559===1?'#922834':lamp,light559===1?.06:hot?1:lit?.33:.06);")
edit(2617,"hot?'#fff0c3':lit?'#d72732':'#5f353c'", "lit===2&&hot?'#fff0c3':lit===2?'#d72732':'#5f353c'")
edit(2617,"hot?1:.11);\n box(s*.799", "lit===2&&hot?1:.11);\n box(s*.799")
edit(2617,'trim558(v,s,close,lit,hot);','trim558(v,s,close,light559,hot);')
edit(2423,'const flash=!calm95.matches&&sin(realTime*9.1)*s>0&&G.fire289?.call?.phase!==5;', 'const flash=pulse559(code559(c),s);')
# Reuse the traffic audio graph, volume slider, Doppler & cabin occlusion.
# Keep the car's motor out of the remote traffic mix. The selected speaker
# takes the usual beacon voice, without a second always-running oscillator.
edit(700,'function siren441(c,signal){', 'function siren441(c,signal){\n if(c===car()&&manual559(c))return manual559(c).tone||\'\';')
edit(700,' const a=g.alarm441;\n if(a&&!a.c.removed){', ''' const selected=!e.tour&&manual559(c),sound559=selected&&(selected.until>worldTime?'blast':selected.tone);
 const a=sound559?{c,type:sound559,wall:1}:g.alarm441;
 if(a&&!a.c.removed){''')
a559=src[699].index("  const quick=a.type==='stop'")
b559=src[699].index(' }else{fade439(g.alarm.gain',a559)
line(700,src[699][:a559]+'''  const w=tone559(a.c,a.type,t,d),local=a.c===c;
  const loud=base*a.wall*cl(1-d/127,0,1)/(1+(d/47)**2)*(local?.093:.072)*w.gain;
  aim439(g.alarm,t,w.hz*doppler,loud,pan,w.lag);
  aim439(g.upper,t,w.top*doppler,loud*w.mix*a.wall,pan,w.lag+.003)
'''+src[699][b559:])

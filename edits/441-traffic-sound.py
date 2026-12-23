# No free-floating siren from the wanted level or a foot officer. The
# original listener API is retained for saved rides, radio and film tests.
edit(679,'ctx,master,siren,sg,station','ctx,master,station')
line(687,'volume();')
section(700,' if(!inside&&!stadium&&t>kit.passAt){',' if(t>kit.peopleAt){','')
before(700,part('traffic441.js'))
line(718,'field441(active,c,T);')
edit(719,'reset(){reset440();','reset(){clear441();reset440();')
# Avoid unfiltered street audio when paused or wearing headphones underwater.
edit(700,'if(!active||!rate||!G||!p||watching||!opt.city221', 'if(!active||!rate||!G||!p||(!p.lot&&surf?.depth>.62)||watching||!opt.city221')
edit(700,'if(rail&&speed>.1&&T>a.railNext)', 'if(rail&&speed>.1&&opt.city221&&T>a.railNext)')
edit(700,"noise(.101,.047,532);note(146,79,.087,'triangle',.05)", "noise(.101,.047*opt.city221,532);note(146,79,.087,'triangle',.05*opt.city221)")
edit(700,"note(262,373,.17,'sine',.026);note(342,536,.19,'sine',.013,.07)", "note(262,373,.17,'sine',.026*opt.city221);note(342,536,.19,'sine',.013*opt.city221,.07)")
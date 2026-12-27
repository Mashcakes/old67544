# Prepare the pocket at the intercept, not on a ball still travelling in.
# Same scorebook and world path for a hands-on match, a replay and a live feed.
before(2179,'''function pocket572(a,end,k){
 if(k<=0)return;
 glove566(a,end,easeBody(cl(k,0,1)));
 a.pocket572=worldField('diamonds',end.x,end.z,end.y)
}
// Draw in the actual hand transform. The web travels with the wrist even
// before release, while jogging and when bending to put the ball down.
function leather572(hand,r){
 const [x,y,z]=hand,w=r.receiver568?.136:.115;
 oval(x-.019,y+.007,z,w,.137,.085,'#754126',6);
 oval(x-.029,y+.033,z-.038,w*.91,.113,.067,'#ae6736',6);
 box(x-.046,y+.056,z-.099,.101,.018,.011,'#e8b478')
}''')
edit(2179,"function mitt566(a,r,field,i,sc){", "function batMesh572(a){")
section(2179,' }else if(field&&a.grip368>.5&&r.target368){','function play566(teams,v,p,t,layout){',''' }
 tr()
}
''')
edit(2179,'if(base)mitt566(a,rig,side===1-s.play.side,i,cast[side][i].height||1);', 'if(base)batMesh572(a);')
edit(2179,'if(r.snap368&&dist(a,ball)<.64)r.grip368=Math.max(r.grip368,r.snap368);', '''r.mitt572=base&&!a.bat566&&(side!==s.play.side||s.index>0&&s.at<1.28);
 if(!base&&r.snap368&&dist(a,ball)<.64)r.grip368=Math.max(r.grip368,r.snap368);''')
edit(2179,'hand368(a,a.bat566?.hand||ball,r.yaw', 'hand368(a,a.bat566?.hand||a.pocket572||ball,r.yaw')
edit(2554,"if(act==='round53')glove53(elbow,hand);else if(hand515", "if(sportRig68?.mitt572&&side===-1)leather572(hand,sportRig68);else if(act==='round53')glove53(elbow,hand);else if(hand515")
edit(2179,"pitcher.grip368=1-portion(u,0,.048);return done(q,'pitch')", """pocket572(pitcher,release,1-portion(u,0,.14));
  if(dead&&!foul)pocket572(catcher,received,portion(u,.33,.95));return done(q,'pitch')""")
edit(2179,'if(time>d*.6)glove566(catcher,q,portion(time,d*.6,d));', 'pocket572(catcher,received,1);')
edit(2179,'if(dist(q,b)<.49)glove566(runner,b,1-dist(q,b)/.49);', 'pocket572(runner,q,portion(time,arrive-.37,arrive-.04));')
edit(2179,'first.catch68=easeBody(portion(time,relay+.22,relay+sec));return done(toss566(up,onBag,time-relay,sec)', '''first.catch68=easeBody(portion(time,relay+.22,relay+sec));
    pocket572(runner,up,1-portion(time,relay,relay+.16));pocket572(first,onBag,portion(time,relay+.13,relay+sec-.05));
    return done(toss566(up,onBag,time-relay,sec)''')
edit(2179,'  if(time>length-.24)pitcher.catch68=portion(time,length-.24,length);', '''  pocket572(arm,origin,1-portion(time,send,send+.152));
  if(time>length-.38){
   pitcher.catch68=portion(time,length-.38,length-.05);
   pocket572(pitcher,set,pitcher.catch68);pitcher.face368=PI
  }''')

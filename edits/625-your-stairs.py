def swap625(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
# Downstairs took you one floor, then walked you out into it. From a prompt
# it now stops on the landing: go on, turn back or step in. Pressing it again
# on the way passes the landing without stopping.
swap625(''' if(n==null)n=v.seg==='in'?0:v.seg==='up'?1:-1;
 const goal=n?stairDest484(l,n):l;
 if(!goal||n>0&&!hasAccess(l))return;
''',''' const on=v.seg!=='in',going=on&&abs(v.vel||0)>.05?(v.seg==='down')===(v.vel>0)?-1:1:0;
 if(n==null)n=!on?0:going||(v.seg==='up'?1:-1);
 let goal=n?stairDest484(l,n):l;
 if(!goal||n>0&&!hasAccess(l))return;
 if(n&&v.auto?.land&&v.auto.id===goal.id&&(n<0||hasAccess(goal)))goal=stairDest484(goal,n)||goal;
''')
swap625("v.auto={lot:p.lot,id:goal.id};v.exit527=false;","v.auto={lot:p.lot,id:goal.id,land:!!n&&fork625(goal)};v.exit527=false;")
swap625("function resume527(v,n){","const fork625=l=>!!stairDest484(l,1)&&!!stairDest484(l,-1);\nfunction resume527(v,n){")
swap625("function climb246(id,arrive){","function climb246(id,arrive,land=false){")
swap625("auto484={id,arrive,lot:p.lot,moving574};","auto484={id,arrive,lot:p.lot,moving574,land:land&&fork625(end)};")
swap625("function stairs67(){const l=L[p.lot];if(l)climb246(l.down246||l.parent67||l.up67)}","function stairs67(){const l=L[p.lot];if(l)climb246(l.down246||l.parent67||l.up67,null,true)}")
swap625("function up246(){climb246(L[p.lot]?.up67)}","function up246(){climb246(L[p.lot]?.up67,null,true)}")
swap625("  if(!step){if(v.seg==='in')dz=-1;else dx=toHall}","  if(!step){if(v.seg==='in'){if(v.auto.land){v.auto=null;v.exit527=false;hudTimer=0}else dz=-1}else dx=toHall}")
# The way you are going belongs to the key you hold, not to where the camera
# happens to point. It used to be worked out again every frame, so turning
# the view, or a thumb that drifted, could send you back up. The same key
# pressed again after a pause goes on the same way too.
swap625(" // Don't leave someone walking against the end of the hall. Continue"," const held625=!v.auto&&mag>.12&&!ui.length?Math.atan2(pad484.lr,pad484.fw):null,went=v.went625,same625=held625!=null&&went&&abs(ad(went.s,held625))<(v.seg==='in'?.62:.95);\n // Don't leave someone walking against the end of the hall. Continue")
swap625("   if(v.exit527&&mag>.12){dz=-mag;dx=0}","   if(v.exit527&&mag>.12){dz=-mag;dx=0}\n   else if(same625){const on=went.go<0?down:up&&hasAccess(l);if(on){dx=went.go<0?side:-side;dz=mag}else{dx=0;dz=-mag}}")
swap625("const sign=v.seg==='up'?-side:side;let adv=dx*sign;","const sign=v.seg==='up'?-side:side;let adv=dx*sign;\n  if(same625)adv=mag*((v.seg==='down')===(went.go<0)?1:-1);\n  else if(held625!=null&&abs(adv)>.1)v.went625={s:held625,go:(v.seg==='down')===(adv>0)?-1:1};")
swap625("    v.seg=route;v.cross527=false;v.exit527=false;","    v.seg=route;v.cross527=false;v.exit527=false;if(held625!=null&&!same625)v.went625={s:held625,go:route==='down'?-1:1};")
# A quick tap that ended exactly on a landing left the next press walking out.
swap625("v.seg='in';v.t=1-extra/hall484;v.exit527=true;","v.seg='in';v.t=1-extra/hall484;v.exit527=v.auto?!v.auto.land:mag>.12;")

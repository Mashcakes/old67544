def swap602(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# 8x ran eight 1/60 s steps for every picture. The same time now passes in
# steps of up to 1/20 s: what a slower computer already runs, and what every
# check in edits/ uses. Nothing is skipped, thinned out or simplified.
swap602("else for(let si=0;si<times&&!ui.length;si++){simulate(dt);","else for(let si=0,n602=steps602(times,dt);si<n602&&!ui.length;si++){simulate(times*dt/n602);")
swap602("function frame(ts){","const steps602=(times,dt)=>times>1?Math.max(1,Math.ceil(times*dt/.05-1e-6)):times;\nfunction frame(ts){")
swap602("for(let i=0;i<rate&&current()?.arg===o&&follow214()&&!isReady(v);i++)simulate(dt);","for(let i=0,n=steps602(rate,dt);i<n&&current()?.arg===o&&follow214()&&!isReady(v);i++)simulate(rate*dt/n);")
swap602("for(let n=0;n<rate&&j===G.rideJob&&!exchange&&current()?.arg===o&&j.state===o.phase106;n++)simulate(dt)","for(let n=0,all=steps602(rate,dt);n<all&&j===G.rideJob&&!exchange&&current()?.arg===o&&j.state===o.phase106;n++)simulate(rate*dt/all)")

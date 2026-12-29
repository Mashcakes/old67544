# Live radio in the Safety app, and the full police radio in a patrol car.
def swap640(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('radio640.js'))
swap640("wait492(dt);tick634();tick639();","wait492(dt);tick634();tick639();tick640();")
swap640("if(raw.known637)g.known637=read637(raw.known637);","if(raw.known637)g.known637=read637(raw.known637);if(raw.radio640)g.radio640=read640(raw.radio640);")
swap640("tabs({now:'Safety',people:'Boundaries',journal:'Journal',circle:'Circles'},t,","tabs({now:'Safety',radio:'Radio',people:'Boundaries',journal:'Journal',circle:'Circles'},t,")
swap640("if(t==='circle')b+=circlePanel();else if(t==='now'){","if(t==='circle')b+=circlePanel();else if(t==='radio')b+=radioTab640();else if(t==='now'){")

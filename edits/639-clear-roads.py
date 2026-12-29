# Wrecks and abandoned cars are cleared; HUD buttons let go of focus after a click.
def swap639(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('clear639.js'))
edit(286,'</style>',part('ring639.css')+'\n</style>')
swap639("housemates489(dt);wait492(dt);tick634();","housemates489(dt);wait492(dt);tick634();tick639();")
swap639("function finish279(c,t,jobs,index){\n","function finish279(c,t,jobs,index){\n if(yard639(c))return haul639(c,t,jobs,index);\n")

def swap616(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('swing616.js'))
swap616("       if(!watching&&v.wait>14){\n","""       if(!watching&&v.wait>5&&q.speed<.2&&(hit.what==='Traffic'||hit.what==='Pedestrian')&&swing616(v,g,hit)){g=q.phase===0?v.inbound:v.trip;continue}
       // No way round at all: the crew get out, wave and ease through.
       if(!watching&&v.wait>26&&!(hit.other?.ems201)){v.edge488=q.age+3;v.wait=0;continue}
       if(!watching&&v.wait>14){
""")

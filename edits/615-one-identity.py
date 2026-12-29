# Styles, plus the paint of the name labels drawn over the world. No element,
# key, position or behaviour changes, so nothing the HUD does can break. Loaded last and scoped, so phones and apps stay theirs.
edit(286,'</style>',part('identity615.css')+'\n</style>')
def swap615(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
swap615("g.font=`bold ${size}px Arial`;let width=g.measureText(label).width;","g.font=`720 ${size}px City,Arial,sans-serif`;let width=g.measureText(label).width;")
swap615("const textStyle=g.font;g.font='bold 10px Arial';","const textStyle=g.font;g.font='650 11px City,Arial,sans-serif';")
swap615("g.fillStyle=col;g.font='bold 10px Arial';g.fillText(sub,x,y+27)","g.fillStyle=col;g.font='650 11px City,Arial,sans-serif';g.fillText(sub,x,y+27)")
swap615("g.fillStyle='#141523e6';g.strokeStyle=col;g.lineWidth=1.1;g.beginPath();if(g.roundRect)g.roundRect(x-w/2,y,w,ht,5);else g.rect(x-w/2,y,w,ht);g.fill();g.stroke();","g.fillStyle='#1f1927ee';g.beginPath();if(g.roundRect)g.roundRect(x-w/2,y,w,ht,4);else g.rect(x-w/2,y,w,ht);g.fill();g.fillStyle=col;g.fillRect(x-w/2+5,y+ht-1.5,w-10,1.5);")

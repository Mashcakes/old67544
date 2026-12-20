# A single offscreen target shares Palmera's geometry, lights and shaders.
# A capture must never present a frame on the main canvas or enter gameplay.
edit(2243,"const view=$('view'),sky=", "const view=$('view');let sky=")
edit(2354,'gl.viewport(0,0,view.width,view.height);','gl.viewport(0,0,exposing209?W:view.width,exposing209?H:view.height);')
edit(1580,'function art190(index,hero=false){',part('keyart209.js')+'''\nfunction art190(index,hero=false){''')
edit(1580,'${art190(i)}<b class="type190">','${bill209(f,"card")}<b class="type190">')
edit(1580,'${art190(i,true)}<div class="lead190">','${bill209(f,"cover")}<div class="lead190">')
edit(1580,'${art190(still190(t))}','${bill209(t,"still")}')
edit(1580,'${art190(still190(f))}','${bill209(f,"still")}')
edit(1580,'${news?newsArt100():art190(picture189(live))}', '${bill209(live,news?"news":"guide")}')
edit(1441,"if(el.querySelector('.beacon190'))bind190(u);","if(el.querySelector('.beacon190'))bind190(u);if(el.querySelector('[data-key209]'))mount209(el);")
edit(1580,"  const menu=el.querySelector('.menu191');", "  const menu=el.querySelector('.menu191');if(m.menu191==='episodes')mount209(el);")
edit(1580,'function coverage200(m,c,marks,s,place={}){','''function coverage200(m,c,marks,s,place={}){
 if(m.art209)return compose209(m,c,marks,place);''')
edit(1580,'function filmCamera56(m,c,marks){','''function filmCamera56(m,c,marks){
 if(m.art209)return compose209(m,c,marks,{});''')
edit(286,'</style>', part('keyart209.css')+'\n</style>')

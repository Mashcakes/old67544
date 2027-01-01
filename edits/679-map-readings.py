# The transparent phone shortcut keeps its old hit area and grid track.
# No changes to the needs panel, map position, clock source or GPS gates.
edit(516,'id="pocket675" type="button" class="glass"','id="pocket675" type="button"')
edit(2423,"r.free?'Free Life':'Case standing'", "r.free?'Free Life':innerWidth<=710||innerHeight<=555?'Standing':'Case standing'")
edit(2423,"const icon=G.weather==='Rain'?'rain':G.h>=19||G.h<6?'moon':'sun';", "const icon=skyIcon151(G.weather,solar85());")
edit(286,'#hud.linked389 #radar-wrap #pocket675{height:var(--bar675);border-radius:0 0 11px 11px;box-shadow:var(--edge615);background:#211c29f7}', '#hud.linked389 #radar-wrap #pocket675{height:var(--bar675)}')
edit(286,'</style>',part('readings679.css')+'\n</style>')

# Reuse the city camera (including the player's free orbit) on the title
# reel. Only a remote watch cuts between Palm Sports' production mounts.
edit(2179,' if(!reel.free)return feed568(reel.lens568??={},s,ball,look);\n','')
edit(2179,'(watching||onAir568(liveMatch()))&&!s.play.kick','!watching&&onAir568(liveMatch())&&!s.play.kick')

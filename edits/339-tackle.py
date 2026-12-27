# Foot pursuit: officers sprint in bursts and tackle a suspect who keeps running.
before(2930,part('tackle339.js'))
edit(2930," o.order=0;\n if(d>1.27||!footSegment(o,p,o.lot,.22)){walkToward(o,p,dt,o.lot?2.75:4.14,.55);return false}",
""" o.order=0;
 const t339=tackle339(o,d);if(t339)return t339>1;
 if(d>1.27||!footSegment(o,p,o.lot,.22)){walkToward(o,p,dt,chase339(o,d,dt),.55);return false}""")
# On the ground: no movement, and custody follows as quickly as a surrender does.
edit(2930,"if(caught>=(G.surrender?1.16:2.43))","if(caught>=(G.surrender||held339()?1.16:2.43))")
edit(2962,"else if(G.surrender){if(c)c.s=0;runAnim=0;p.q=[];walkTarget=null}","else if(G.surrender||held339()){if(c)c.s=0;runAnim=0;p.q=[];walkTarget=null}")

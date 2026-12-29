def swap599(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# 1. A driver with a free lane beside them changes into it at road speed. The
#    slow way round (597) is for when that smooth change is not possible.
swap599("function room597(c,b){return ","const smooth599=c=>{const m=passing534.get(c);return m?.l&&c.s>2&&m.ix===c.ix&&m.iz===c.iz?m:null};\nfunction room597(c,b){return smooth599(c)?.b===b?1:")
swap599(" if(c.plan?.length||red&&D<40||D<16){"," if(c.plan?.length||red&&D<40||D<16||smooth599(c)){")
# 2. Drivers made way for the player's siren only. City ambulances on a call
#    have theirs on too, and used to queue behind everybody.
swap599("function clear593(c,link,D){\n const u=siren593();","""function siren599(c){
 let best=siren593(),d=best?dist(best,c):53;
 for(const v of runs201.values()){const q=v.q,g=dist(v.c,c);if(g<d&&(q.phase===3||!q.phase&&!q.board557)){best=v.c;d=g}}
 return best
}
function clear593(c,link,D){
 const u=siren599(c);""")
# Look far enough along the kerb to stay out rather than swing back late.
swap599("s<13+half&&abs(acrossLeg(l,b)-reach)<2.05","s<24+half&&abs(acrossLeg(l,b)-reach)<2.05")

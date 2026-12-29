# 1. Two drivers making way: the one behind took the one in front, already at
#    the kerb, for a parked car, steered back out and hit it. Only a car that
#    is really parked closes the kerb. Behind another driver, queue there.
def swap598(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
swap598("  if(b===c||b.removed||b.deck88||abs(b.x-c.x)>24||abs(b.z-c.z)>24)return false;\n  const s=alongLeg(l,b)-at;return","  if(b===c||b.removed||b.deck88||abs(b.x-c.x)>24||abs(b.z-c.z)>24||b.ai&&b.d===c.d&&b.hp>0&&!b.hazards)return false;\n  const s=alongLeg(l,b)-at;return")
# 2. A junction is held by whoever enters it. A patrol car that stopped there
#    for a call, kept it for good. A driver who is only waiting
#    inside still counts: letting others in behind them (build 54) locked whole
#    junctions for two minutes.
swap598("function junctionBusy(c){","const idle598=b=>abs(b.s)<.25&&(!b.ai||b.stand||b.hp<=0);\nfunction junctionBusy(c){")
_n=0
for _i,_row in enumerate(src):
    if "if(lock&&lock!==c&&!lock.removed&&" in _row:
        _n+=1;src[_i]=_row.replace("if(lock&&lock!==c&&!lock.removed&&","if(lock&&lock!==c&&!lock.removed&&!idle598(lock)&&")
assert _n==2,_n

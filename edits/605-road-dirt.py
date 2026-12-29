def swap605(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# Road dirt was six tan blocks standing off the side of a car, drawn only
# while that side's door was shut. The paint already carries the dust. The
# sill below the doors, which does not move with them, now carries the rest.
import re as _re605
_n=next(n for n,row in enumerate(src) if 'function finishTrim(c,w,l,h){' in row)
_new,_k=_re605.subn(r"\n if\(c\.build\?\.dust>22\)for\(const a of \[-1,1\]\)if\(!c\.door\|\|a!==c\.doorSide\)for\(let i=0;i<6;i\+\+\)box\([^\n]*'#827565'\);","",src[_n]);assert _k==1
src[_n]=_new
swap605("box(k*w*.461,.244,mid,w*.044,.113,depth,col);","box(k*w*.461,.244,mid,w*.044,.113,depth,c.build?.dust>0?blend(col,'#827565',.36*Math.min(1,c.build.dust/100)):col);")

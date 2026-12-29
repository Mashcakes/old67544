def swap609(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# Reaching a middle floor with the key still held counted as leaving the
# stairs: the character turned round and walked out of the door. Now a held
# direction carries on up or down. Let go near a landing to stop on it; from
# there, forward goes on the same way, back or E goes into the floor.
swap609("  const next=v.auto&&L[v.auto.id],through=next&&next.level246!==l.level246;","""  // Only a floor reached from another one: turning back on a flight still
  // returns you to the door you left.
  const on609=!v.auto&&v.cross527&&mag>.12&&adv<0?(v.seg==='down'?hasAccess(l)&&up:down)||null:null;
  if(v.cross527)v.onward609=v.seg==='down'?'up':'down';
  const next=v.auto?L[v.auto.id]:on609,through=next&&next.level246!==l.level246;""")
swap609("const sign=v.seg==='up'?-side:side,adv=dx*sign;","const sign=v.seg==='up'?-side:side;let adv=dx*sign;\n  // Released a step or so short of a landing: finish the step, then stand.\n  if(!v.auto&&mag<.12&&v.vel<-.1&&v.t*run484<.46)adv=-.55;")
swap609("if(abs(dx)<.28&&dz>.31&&!!up!==!!down)dx=side*(up?-dz:dz)","if(abs(dx)<.28&&dz>.31&&(!!up!==!!down||v.onward609))dx=side*((up&&down?v.onward609==='up':up)?-dz:dz)")
# In a rented home only the ground floor counted as yours, so the second
# floor refused to let you go on to the third.
swap609("function serviceOpen(l,h=G.h,day=G?.day){if(l&&l.id===G?.property?.home||","function serviceOpen(l,h=G.h,day=G?.day){if(l&&(l.id===G?.property?.home||!!l.level246&&l.parent67===G?.property?.home)||")

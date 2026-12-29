def swap607(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(1475,part('cheats607.js'))
swap607("function jump371(){const val=$('sim-time').value;if(!val||G.rideJob||inFacility())return;const [h,m]=val.split(':').map(Number),delta=h+m/60-G.h;if(abs(delta)<1/120)return;advance(mod(delta,24))}","function jump371(){setHour607($('sim-time').value)}")
swap607("<small>Earlier times advance to tomorrow. Shifts, meals and bills still run.</small>${[1,6,24].map(n=>quick('Skip ","<small>Set any time today, earlier or later. Going forward runs shifts, meals and bills. Going back keeps your cash, needs and belongings, and never bills a day twice.</small>${[1,6,24].map(n=>quick('Back '+n+'h',()=>rewind607(n),'back',back607()||now()<.02)).join('')}</div><div class=\"actions\">${[1,6,24].map(n=>quick('Skip ")
swap607("function dayEnd(){","function dayEnd(){\nif(replay607())return;")
swap607("advance(dt*opt.timeScale/(myCall201()?540:120));","if(!cheats.clock)advance(dt*opt.timeScale/(myCall201()?540:120));")
swap607("g.roster557=raw.roster557===true;","g.roster557=raw.roster557===true;if(raw.peak607)g.peak607=int(raw.peak607,0,0,1e6);")
# Freeze money: nothing is too dear, anywhere a price is checked.
swap607("if(v<0&&G.cash+v<0){toast(","if(v<0&&!cheats.rich&&G.cash+v<0){toast(")
_c=0
for _i,_row in enumerate(src):
    if 'G.cash<' in _row or 'G.cash>=' in _row:
        _out=_re605.sub(r'G\.cash(?=<[^=/]|>=(?!1e9|G\.bills))',lambda m:'purse607()',_row);_c+=_out!=_row;src[_i]=_out
assert _c>=20,_c
# Invincible, an empty tank, any car you drive, dirty laundry.
swap607(" if(cheats.safe&&!p.ward)p.hp=100;"," if(cheats.safe&&!p.ward&&!myCall201()){p.hp=100;p.bio.injury=p.bio.exposure=0;p.down=false}\n if(cheats.fuel&&car()&&!footPowered(car()))car().fuel=100;\n if(cheats.fresh218)for(const v of Object.values(linen79(p).pieces))if(!v.busy184){v.use=v.odor183=0;v.spot=false}")
swap607(" if(cheats.condition&&car()?.own){car().hp=100;"," if(cheats.condition&&car()&&!G.rideJob&&(car().hp<100||car().service<100)){car().hp=100;")
# Frozen clock: waiting for an ambulance or lying in a ward let it creep on.
_k=0
for _i,_row in enumerate(src):
    if 'if(!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);' in _row:
        _k+=_row.count('if(!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);');src[_i]=_row.replace('if(!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);','if(!cheats.clock&&!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);')
assert _k==2,_k
swap607("'rich','Freeze money'","'rich','Freeze money · buy anything'")
swap607("'clock','Freeze city clock'","'clock','Freeze city clock · activities still take time'")
swap607("Freeze money keeps your cash when you spend it. You can still earn more. Use Player to add cash.","Freeze money keeps your cash whatever a purchase costs. You can still earn more. Vehicle cheats apply to whatever you are driving.")

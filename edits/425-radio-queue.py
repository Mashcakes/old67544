# One dispatcher in the disposable title town, not a private retry timer for
# every car. Use the same beat filters, weather and street graph as patrol384.
before(3147,part('queue425.js'))
edit(2412,'function patrol384(q){','function patrol384(q,offer425=null){')
edit(2412,'if(!onBeat(c)||callerBusy(c)||c.deck88||c===exchange?.c||c.stopFor>worldTime||streetStops.some(s=>s.unit===c||s.driver===c))continue;', 'if(!availableBeat425(c))continue;')
edit(2412,'if(seconds<eta){best=c;eta=seconds}\n }return best', '''if(seconds<eta){best=c;eta=seconds}
 }if(offer425)offer425.seconds=eta;
 return best''')
edit(3147,'g.clock416=screenings[0][2];','g.clock416=screenings[0][2];g.next425=0;returning384.clear();')
edit(3147,' const scene={e,car:c,hurt:a,serious,fatal,left,age:0,', ' const scene={e,car:c,hurt:a,serious,fatal,left,street425:street286(c),age:0,')
# A caller already describing one scene doesn't make two simultaneous 911
# calls, nor does a disabled car see a second incident as an on-duty unit.
edit(1293,"  if(opt.officialOnly&&!off)return;", "  if(watching&&carRef&&busy425(a))return;\n  if(opt.officialOnly&&!off)return;")
edit(1293,'v=>v!==e&&!v.pending&&!v.review','v=>v!==e&&!v.pending&&!v.review&&!retain425(v)')
edit(2423,'witnessed:!!target||!p.lot&&dist(c,p)<26&&clearLine(c,p,.12)', 'witnessed:!watching&&(!!target||!p.lot&&dist(c,p)<26&&clearLine(c,p,.12))')
section(3147,' if(u&&!o&&(u.removed||u.hp<=0||u.fuel<=0)){',' if(s.age>Math.max(125', ''' if(u&&!o&&lost425(s)){standDown425(s);return}''')
section(3147,' if(!u){\n  if((s.next||0)>worldTime)return;', ' if(!o){\n  // A fleeing driver', ' if(!u)return;')
edit(3147,' for(const s of G.responses416.values())roadCall416(s,dt);', ''' for(const s of G.responses416.values())roadCall416(s,dt);
 if(G.responses416.size)allocate425();''')
edit(3147,' if(u){if(!u.booking&&!u.removed)departUnit(u);delete u.detail416}', ''' if(u&&u.detail416===s){if(!u.booking&&!u.removed)departUnit(u);delete u.detail416}''')
# A patrol with no usable motor must not accelerate toward a merge point.
edit(2899,'  if(watching&&c.hold416){','  if(watching&&c.patrol&&disabled425(c)){c.s=0;c.braking=true;continue}\n  if(watching&&c.hold416){')
edit(2425,'  if(b.departAt>worldTime)continue;', '''  if(watching&&b.patrol&&disabled425(b)){b.s=0;b.braking=true;continue}
  if(watching&&b.out425!==undefined){b.hazards=b.out425;delete b.out425}
  if(b.departAt>worldTime)continue;''')
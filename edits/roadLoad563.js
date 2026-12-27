// Palmera trim governors (m/s), not measurements of real cars. Retain the
// original city response curve; a family van must not hit a wall at 58 mph.
const highway563=[
 51,52,56,46,46,49,51,42,58,48,74,38,41,72,66,39,61,37,30,59,
 0,0,0,0,0,0,0,69,49,46,69,49,51,50,65,74,41,47,54,52,42,44,51,47,72,75,49,54,57,50
];
for(const [i,top] of highway563.entries())if(top){const d=CAR[i];d.city563=d.max;d.max=top}
// Incremental gains at the flywheel. A cooling kit, selector or clutch
// is not another engine stage. The EV reduction trades speed for pull.
const map563={turbo:[0,.083,.166,.28],motor:[0,.022,.057,.128],na:[0,.025,.061,.229]};
const parts563={motor:[0,0,.063,.14],ice:[0,.012,.029,.067]};
function power563(c){
 const level=c.tune||0,parts=c.mods?.engine||0;
 if(isOpenRide(c))return 1+level*.082+parts*.064;
 const s=plant469(c),maps=s.ev?map563.motor:s.turbo?map563.turbo:map563.na;
 return 1+maps[level]+(s.ev?parts563.motor:parts563.ice)[parts]
}
const reduction563=c=>!isOpenRide(c)&&electric(c)&&c.build?.trans>=1?1.058:1;
function ceiling563(c,power){
 const d=CAR[c.type];if(!d.city563)return d.max*power;
 // At speed, drag power grows approximately with the cube of velocity.
 const rated=d.max*(power===1?1:Math.cbrt(power))/reduction563(c),ratios=gears561(c);
 if(!ratios)return rated;
 return Math.min(rated,TAU*radius469(c)*plant469(c).red*.991/ratios[ratios.length-1])
}
function potential563(c){return ceiling563(c,power563(c))*(isOpenRide(c)?1+(c.build?.trans||0)*.044:1)}
function delivery563(c,u){
 if(isOpenRide(c))return 1+u.trans*.077;
 if(electric(c))return reduction563(c);
 const kit=fitted562(c),first=kit?Math.sqrt(kit.box[1]/(reductions508[c.type]?.[1]||16.5)):1;
 return cl(first,.91,1.11)*(u.trans>=2?1.025:1)
}
const bias563={3:1.08,4:1.29,5:1.115,8:.91,10:1.07,12:.91,19:.825,27:1.17,29:1.18,34:.95,38:.89,41:.91,44:.91,48:.88,49:.84};
function pull563(c,v,max){
 const d=CAR[c.type];if(!d.city563)return cl(1-v/(max*1.28),.21,1);
 const city=Math.min(max,d.city563),taper=cl(1-v/(city*1.28),.22,1);
 const fade=v<=city?1:1-.78*easeBody((v-city)/Math.max(1,max-city));
 const load=pedals439.get(c)?.open||0;
 return taper*fade*(1+((bias563[c.type]||1)-1)*easeBody((load-.42)/.5))
}
function wear563(c){
 if(isOpenRide(c)||stick508(c)||abs(c.s)<16)return 1;
 const cooled=electric(c)?c.mods?.engine:c.build?.trans;
 return cooled?.82:1
}
function effect563(c){
 const lv=c.build?.trans||0;
 if(lv>=2)return 'Limited slip under power';
 if(electric(c))return lv?'Reinforced drive shafts':'Quicker launch, lower top speed';
 if(lv)return belt508(c)||plant469(c).hybrid?'Sharper response under load':'Faster shifts under load';
 return stick508(c)?'Shorter shift travel':'Less wear at highway speed'
}

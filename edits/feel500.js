// What a drive mode changes, after the cars these parody. Sport used to add
// 21% torque and 24% fuel use to anything. A sport button on a real car adds
// no power: it sharpens the pedal, holds gears, quickens the steering and
// lets the car move around more before the stability system steps in. It
// uses more fuel only because the engine is kept at higher revs.
// [seconds for the pedal to follow the foot, steering quickness, steering
//  ratio, how much rotation is allowed, how much slide is allowed]
const feel500={
 Sport:[.12,1.18,1.03,1.06,1.25],S:[.12,1.18,1.03,1.06,1.25],Dynamic:[.12,1.2,1.04,1.06,1.25],
 PWR:[.11,1.04,1,1.02,1.1],'A Mode':[.13,1.12,1.02,1.04,1.15],Pursuit:[.1,1.2,1.03,1.08,1.3],
 'Sport Plus':[.09,1.28,1.05,1.1,1.5],'Sport+':[.09,1.28,1.05,1.1,1.5],'S#':[.08,1.22,1.03,1.08,1.4],'R Mode':[.08,1.3,1.05,1.12,1.6],
 Track:[.07,1.35,1.06,1.16,1.9],'+R':[.07,1.38,1.07,1.14,1.8],Overdrive:[.1,1.1,1,1.2,2.1],
 Tuner:[.09,1,1,1,1]
};
const plain500=[.2,1,1,1,1],soft500=[.36,.96,1,.97,.9];
function sportFeel500(c){
 const m=c?.build?.mode;
 return m==='sport'&&sport478(c)?feel500[sport478(c)]||feel500.Sport:m==='eco'?soft500:plain500
}
function pedal500(c,d,fw,dt){
 // The foot is quick to lift and takes a moment to press. Easy drive has its own foot (477).
 if(fw<=0||footPowered(c)||limiterOn()&&!sporty478(c)){d.pedal500=Math.max(0,fw);return fw}
 const t=sportFeel500(c)[0],now=d.pedal500||0;
 d.pedal500=fw>now?now+(fw-now)*(1-Math.exp(-dt/t)):fw;
 return d.pedal500>fw-.02?fw:d.pedal500
}
// Fuel: Sport burns more only for the revs it holds.
function thirst500(c){
 const m=c?.build?.mode;
 if(m==='eco')return .81;
 if(m!=='sport'||!sport478(c)||c!==car()||!driving)return 1;
 const s=plant469(c),rev=cl(revs469(c,driving,pedals439.get(c)?.open??0)/s.red,0,1);
 return 1+.3*cl((rev-.4)/.5,0,1)
}

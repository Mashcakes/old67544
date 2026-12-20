// Local rig adjustments. A fitted garment and the body under it have the
// same warp. No change to head height, the floor, or furniture anchors.
let bodyFit48=null;
const buildProfiles48=[
 // hips, torso depth, relative leg length, muscle definition
 [0,0,0,0],[-.03,-.06,.015,-.045],[.025,.07,0,.04],[-.02,.035,.014,.1],
 [.01,.166,-.012,0],[.125,.034,0,.01],[.056,.135,0,.048],[-.055,-.072,0,-.06],
 [-.01,-.055,.057,-.042],[.03,.085,-.06,.022],[-.036,.051,.004,.093],[.144,.086,0,-.02],
 [.052,.112,-.037,.154],[.003,-.015,.016,0]
];
const legBias48=f=>(buildProfiles48[f.body]?.[2]||0)+((f.legRatio??50)-50)*.00188;
function bodyForm48(f,bob,standing){
 const [hip,depth,,tone]=buildProfiles48[f.body]||buildProfiles48[0],a=faceActors.get(f);
 const fit=G?.flags?.biology&&a?cl((a.bio.fitness-40)*.00083,-.026,.045):0;
 const def=cl(tone+fit+((f.definition??50)-50)*.0043+((f.lean??50)-50)*.0014,-.18,.268);
 const chest=cl(depth+((f.buildDepth??50)-50)*.0048+((f.size??50)-50)*.0017,-.2,.32);
 return {bob,hip:cl(hip+((f.hipSpan??50)-50)*.0044,-.168,.24),chest,seat:chest*.63+hip*.56,length:standing?cl(legBias48(f),-.083,.085):0,
  rest:((f.carriage??50)-50)*.0025+Math.max(0,(f.age||24)-63)*.0012,arm:1+def,leg:1+def*.55}
}
function bodyViews48(f,refresh){
 const turn=(text,a)=>btn(text,()=>{ccAngle=a},'small grow');
 return `<div class="actions fit-views48">${turn('Front',PI)}${turn('Side',PI*1.5)}${turn('Back view',0)}${btn('Reset fit',()=>{for(const k of ['size','shoulders','waist','hipSpan','legRatio','buildDepth','definition','carriage'])f[k]=50;refresh()},'small')}</div>`
}
function bodySliders48(f){
 const parts=[['Hips','hipSpan'],['Torso depth','buildDepth'],['Leg length','legRatio'],['Muscle tone','definition'],['Forward posture','carriage']];
 return `<div class="cols keep fit-pair">${parts.slice(0,4).map(([label,k])=>range(label,f[k],20,80,1,v=>f[k]=v)).join('')}</div>`+range(parts[4][0],f.carriage,20,80,1,v=>f.carriage=v)+'<p class="style-copy">Leg length changes your stride, not your height. Your build and training are separate.</p>'
}

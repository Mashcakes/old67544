// Old saves used one fraction. Read it conservatively into both meters.
function readWheel229(v){
 const used=num(v.used,0,0,1.25),time229=num(v.time229,used,0,1.25),dist229=num(v.dist229,used,0,1.25);
 return {at:num(v.at,0,0,1e7),used:Math.max(time229,dist229),time229,dist229,rest229:!!v.rest229||Math.max(time229,dist229)>=1.22}
}
function wheelRecord229(){
 const v=p.road90,at=now();
 // A short pause at a light is not a rest. Recovery is lazy, so opening a
 // panel, changing people or repeatedly loading a slot can't create time.
 const credit=v?Math.max(0,at-v.at-.1)*.90:0;
 const time229=Math.max(0,(v?.time229??v?.used??0)-credit),dist229=Math.max(0,(v?.dist229??v?.used??0)-credit);
 const used=Math.max(time229,dist229);
 return {time229,dist229,used,at,rest229:used>=1.22||!!v?.rest229&&used>.94}
}
const attentionDebt90=()=>wheelRecord229().used;
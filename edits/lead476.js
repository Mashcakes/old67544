// Who makes the first move. Between a man and a woman the man usually asks:
// a male resident suggests a kiss or a date on most days, a female resident
// mostly leaves it to a male player unless he has just flirted. Other pairs
// keep the even rhythm they had. This only changes how often a resident
// asks; every ask is still a question the player can decline, and trust,
// space, tension and consent limits are checked before it as before.
function lead476(a,b=p){
 const x=a?.f?.gender,y=b?.f?.gender;
 return x==='man'&&y==='woman'?1:x==='woman'&&y==='man'?-1:0
}
// phase runs 0-3 and changes with the day and with every fourth talk.
function asks476(lead,phase,flirty,together){
 if(flirty)return {kiss:true,date:true};
 if(lead>0)return {kiss:phase!==1,date:!together||phase!==3};
 if(lead<0)return {kiss:together&&phase===3,date:together?phase===1:phase===3};
 return {kiss:together&&phase!==1,date:!together||phase===1}
}

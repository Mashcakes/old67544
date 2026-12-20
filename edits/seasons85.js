// Keep time continuous through midnight and through the end of a season.
function solar85(t=now()){
 const h=mod(t,24),season=cos((t/24-21)*TAU/112),noon=12.16+.075*sin(t*TAU/1344),span=6.19+.71*season;
 const rise=noon-span,set=noon+span,u=(h-rise)/(span*2),height=(h<rise||h>set)?-sin(PI*mod(h-set,24)/(24-span*2)):sin(u*PI);
 return {season,rise,set,u,height}
}
function wind85(t=now()){
 const [,haze,rain]=airMix72();return Math.max(2.5,breeze72(t)+rain*(14+6.15*sin(t*2.08))-haze*2.12)
}
function name85(t,w){
 const v=breeze72(t),early=mod(t,24)<10,s=solar85(t).season;
 if(w==='Rain')return v>14?'Coastal squall':v<9?'Drizzle':'Passing rain';
 if(w==='Clouds')return early?'Marine layer':v>13?'Broken clouds':'Overcast';
 if(w==='Haze')return early||s<-.26?'Sea mist':'Warm haze';
 return v>15?'Breezy':s>.72&&mod(t,24)>11&&mod(t,24)<17?'Sunny':'Clear'
}
function tide85(t=now()){
 const a=t*TAU/12.42+G.seed%31,level=.72*sin(a)+.23*sin(t*TAU/24.84+.15),wind=wind85(t);
 const name=level>.63?'High tide':level<-.63?'Low tide':cos(a)>0?'Rising tide':'Falling tide';
 return {name,level,swell:cl(.36+wind*.042+sin(t*.88+G.seed%13)*.18,.34,2.28),drift:.067*cos(a)+wind*.0034}
}
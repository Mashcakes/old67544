// All clocks read the same city minute. The handset / computer only
// controls presentation. Never parse translated labels back into a save.
const deviceTime237=(h,u)=>u.data.clock170?clock(h):usClock44(h);
function dateLabel237(n,u,full=false){
 const d=date227(n),day=days[mod(n-1,7)],y=d.getUTCFullYear(),m=months227[d.getUTCMonth()],k=d.getUTCDate();
 if(full)return day+', '+m+' '+k+', '+y;
 const wd=day.slice(0,3),month=m.slice(0,3);
 if(u.pc&&u.model.line.startsWith('WinBox'))return wd+' '+(d.getUTCMonth()+1)+'/'+k+'/'+y;
 if(u.pc&&u.model.line==='Chroma OS')return wd+' · '+month+' '+k+', '+y;
 return !u.pc&&u.model.os==='droid'?wd+', '+k+' '+month+' '+y:wd+', '+month+' '+k+', '+y
}

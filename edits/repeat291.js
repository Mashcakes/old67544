const listNames291=['Personal','Work','Shopping','Family'];
function read291(t,n){
 const extra={};
 if(t.repeat===6){extra.mask291=int(t.mask291,0,0,127)||1<<mod(n-1,7);extra.every291=int(t.every291,1,1,4)}
 if(t.task291&&!t.request273&&!t.slot272){
  extra.task291=true;extra.high291=!!t.high291;extra.list291=int(t.list291,0,0,listNames291.length-1);
  extra.done291=[...new Set(arr(t.done291).filter(v=>Number.isInteger(v)&&v>=n&&v<=100000))].slice(-96)
 }return extra
}
// Weeks are anchored to the Monday containing the start, independent of
// the calendar's local Sunday/Monday display preference.
function custom291(t,n){
 const weeks=Math.floor((n-1)/7)-Math.floor((t.day-1)/7);
 return !!(t.mask291&(1<<mod(n-1,7)))&&weeks%(t.every291||1)===0
}
function pattern291(t){
 if(t.repeat!==6)return repeat227[t.repeat];
 return (t.every291>1?'Every '+t.every291+' weeks · ':'')+days.filter((_,i)=>t.mask291&(1<<i)).map(d=>d.slice(0,3)).join(', ')
}
function pickDays291(e,one){
 const mask=e.mask291||1<<mod(e.day-1,7);
 return `<fieldset id="custom291" ${one||e.repeat!==6?'hidden':''}><legend>Repeat on</legend>${buttons291(mask)}<label>Frequency<select id="every291">${[1,2,3,4].map(n=>`<option ${e.every291===n?'selected':''} value="${n}">${n===1?'Each week':'Every '+n+' weeks'}</option>`).join('')}</select></label></fieldset>`
}
function buttons291(mask){
 return `<div class="week291">${days.map((_,k)=>{const i=mod(k-Number(G.diary227.sunday),7);return `<label><input id="day291_${i}" type="checkbox" aria-label="${days[i]}" ${mask&(1<<i)?'checked':''}><span>${days[i].slice(0,2)}</span></label>`}).join('')}</div>`
}
function mask291(){return days.reduce((n,_,i)=>n|($('day291_'+i).checked?1<<i:0),0)}
function form291(){return {mask291:mask291(),every291:+$('every291').value}}

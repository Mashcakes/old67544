// 671 · One instrument, one size. The light ahead sits between the speed and
// the limit sign, warning lamps have a row of their own beside the sign, and
// neither makes the panel grow. Which lamps a car has depends on its age and
// what drives it. Conditions are the game's own: damage, service, tires, fuel.
let want671=null;
const seat671=c=>atWheel()||!!(c&&exchange?.wheel284&&exchange.c===c&&exchange.kind==='drop'&&p?.ride===c.id);
const year671=c=>CAR[c.type].used?CAR[c.type].year:2024;
function light671(c){want671={};const h=lightAhead(c),w=want671;want671=null;return h?w:null}
function signal671(c){
 const v=light671(c);if(!v)return '';const d=usDistance44(Math.round(v.d));
 if(v.stop){const y=v.stop==='Yield';return `<span role="img" aria-label="${y?'Yield':'Stop sign'} in ${d}"><svg viewBox="0 0 34 14" width="34" height="14">${y?'<path d="M10 1.500h14L17 13z" fill="#fff" stroke="#e5484d" stroke-width="2"/>':'<path d="M14 .5h6l4 4v5l-4 4h-6l-4-4v-5z" fill="#e5484d"/><path d="M12.500 7h9" stroke="#fff" stroke-width="2.200"/>'}</svg><small>${d}</small></span>`}
 const col=['#ff5a50','#ffc23d','#3fe08c'],no=v.no&&performance.now()%4200>2300;
 return `<span role="img" aria-label="${['Red','Yellow','Green'][v.k]} light in ${d}${v.no?', no turn on red':''}"><svg viewBox="0 0 34 14" width="34" height="14"><rect x=".5" y=".5" width="33" height="13" rx="4" fill="#0b0a0f" stroke="#ffffff4a"/>${[0,1,2].map(i=>`<circle cx="${7+i*10}" cy="7" r="${v.k===i?4.4:3}" fill="${v.k===i?col[i]:'#3a363f'}"/>`).join('')}</svg><small>${no?'No turn':d}</small></span>`
}
const signs671={
 key:['<circle cx="8" cy="8" r="4.500"/><path d="M11.500 11.500L20 20M17 17l2.500-2.500M14.500 14.500l2-2"/>','#ff6b61','Key in the ignition'],
 fob:['<rect x="8" y="7" width="8" height="14" rx="3"/><path d="M12 11v.2M12 15v.2M8.500 4.500a5 5 0 0 1 7 0"/>','#ff6b61','Key still in the car'],
 door:['<path d="M7 21V10l3-6h6v17zM8 11h8M16 13l5 2v6"/>','#ff6b61','Door open'],
 temp:['<path d="M12 4v9M12 6h4M12 9h4M3 18c2 0 2 1.500 4.500 1.500S10 18 12 18s2 1.500 4.500 1.500S19 18 21 18"/><circle cx="12" cy="14.500" r="1.800"/>','#ff6b61','Engine hot'],
 brake:['<circle cx="12" cy="12" r="7"/><path d="M12 8v5M12 16v.2M3 6a11 11 0 0 0 0 12M21 6a11 11 0 0 1 0 12"/>','#ff6b61','Brakes need service'],
 ev:['<path d="M3 16v-4l3-5h12l3 5v4zM7 16v2M17 16v2M12 9.500l-2 3h4l-2 3"/>','#ffb648','Electric system fault'],
 slide:['<path d="M6 10l1.500-4h9L18 10v4H6zM8 17c-2 1 2 3 0 4M16 17c-2 1 2 3 0 4"/>','#ffb648','Stability control working'],
 glow:['<path d="M3 13h3c0-6 5-6 5-1 0 3-3 3-3 0 0-5 8-6 8 0 0 3-3 3-3 0 0-5 5-5 5 1h3"/>','#ffb648','Diesel preheating'],
 neutral:['<path d="M8 18V6l8 12V6"/>','#5fe08a','Neutral']
};
const sign671=k=>signs650[k]||signs671[k];
const order671='key fob door off bag brake temp belt park engine ev oil slide tire charge fuel glow bulb neutral'.split(' ');
const keyIn671=c=>!!c&&!isOpenRide(c)&&c.type!==18&&!c.stolen&&!!driving&&driving.id===c.id&&!driving.off;
const doorOpen671=c=>!!exchange?.wheel284&&exchange.c===c&&exchange.kind==='drop'&&c.door>.04;
function lamps671(c){
 if(!seat671(c)||!driving||driving.id!==c.id)return [];
 const on=new Set(),foot=footPowered(c),open=isOpenRide(c),y=year671(c),ev=electric(c),hot=c.hp<22||y<1981&&c.hp<45,service=c.service??100;
 if(doorOpen671(c)){on.add('door');if(keyIn671(c))on.add(y<2008?'key':'fob')}
 if(driving.off)on.add('off');if(c.bag385&&y>=1990)on.add('bag');if(!beltOn(c))on.add('belt');
 if(driving.gear==='park')on.add('park');if(motorCycle(c)&&driving.gear==='neutral')on.add('neutral');
 if(!open){
  if((c.hp<45||service<20)&&y>=1981)on.add(ev?'ev':'engine');
  if(hot&&!ev)on.add('temp');if(service<12)on.add('brake');
  if(y>=2008&&(contact295(c).worst>=0||alignment435(c)>.22))on.add('tire');
  if(y>=1996&&[-1,1].some(k=>brokenLight290(c,false,k)||brokenLight290(c,true,k)))on.add('bulb');
  if(y>=2010&&c.s>4&&abs(c.slip||0)>.16&&limiterOn())on.add('slide');
  if(plant469(c).diesel&&!driving.off&&(driving.elapsed||0)<2.4)on.add('glow')
 }
 if(!foot&&c.fuel<12)on.add(ev?'charge':'fuel');if(service<30&&!ev&&!foot)on.add('oil');
 return order671.filter(k=>on.has(k))
}
function tells671(c){
 const all=lamps671(c),max=innerWidth<=710||innerHeight<=555?5:6,show=all.length>max?all.slice(0,max-1):all,flash=c.hp<20;
 return show.map(k=>{const [d,col,t]=sign671(k);return `<i class="lamp671${k==='slide'||k==='key'||k==='fob'||k==='engine'&&flash?' flash671':''}" data-lamp671="${k}">${lamp650(d,col,t)}</i>`}).join('')+(all.length>max?`<b title="${all.slice(max-1).map(k=>sign671(k)[2]).join(', ')}">+${all.length-max+1}</b>`:'')
}
// The line under the fuel gauge: the drive mode, in the Easy drive color while
// Easy drive is on, taking turns with the road's name and the damage.
function line671(c,mode){
 if(!seat671(c)||footPowered(c))return '';
 if(doorOpen671(c)&&keyIn671(c))return `<span class="key671">${year671(c)<2008?'Key in ignition':'Key in car'}</span>`;
 const easy=easy505(c),word=(badge559(c)||'').replace(/ ·\s*$/,'').trim(),name=word||(mode&&mode!=='normal'&&modeName478(c)?label502(c,mode):easy?'Easy drive':'');
 const html=roadBadge(c),note=html&&html!==lightAhead(c)?html.replace(/<[^>]+>/g,''):'';
 const rows=[];if(name)rows.push(`<span class="${easy&&!word?'easy645':''}"${easy?` title="Easy drive is on"`:''}>${esc(name)}</span>`);
 if(note)rows.push(`<span class="road671" title="${note}">${note}</span>`);
 if(c.hp<80)rows.push(`<span class="hurt671${c.hp<30?' low645':''}">Damage ${Math.round(100-c.hp)}%</span>`);
 return rows[Math.floor(performance.now()/3000)%rows.length]||''
}

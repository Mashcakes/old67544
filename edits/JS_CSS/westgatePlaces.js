const classHalls=['college','arts','labs'];
const grounds=[
 ['juniper','Juniper Hall','Shared dorm','Twin room · kitchen & study desks','dorm',1,-28,-32,30,19,15,1,0,24,'J'],
 ['fieldhouse','Westgate Fieldhouse','Fieldhouse','Athletic center · training & teams','fieldhouse',1,-28,32,31,17,8,-1,6,22,'F'],
 ['mariner','Mariner Hall','Studio dorm','Single room · private bathroom','suite',1,28,-32,30,19,18,1,0,24,'M'],
 ['stacks','Keller Library','Library','Quiet study · tutoring desk','stacks',1,28,32,32,17,10,-1,6,24,'K'],
 ['labs','Calder Laboratories','Labs','Evening labs · technical projects','labs',2,-25,-27,34,24,11,1,7,22,'L'],
 ['arts','Arts Pavilion','Arts','Seminars · visual arts studios','arts',2,-25,27,34,23,9,-1,7,22,'A'],
 ['commons','Student Union','Union','Dining hall · societies · student jobs','commons',2,25,-27,34,24,8,1,7,23,'S'],
 ['college','Westgate University','Main Hall','Admissions · lecture hall · exams','college',2,22,27,36,26,12,1,7,22,'U']
];
const campusLots=[];
for(let [id,n,short,desc,template,j,x,z,w,d,h,side,start,end,symbol] of grounds){
 let dorm=['juniper','mariner'].includes(id),front=z+side*(d*.5+1.68);
 if(id!=='college')spot(id,n,2,j,x,front,dorm?'home':id==='fieldhouse'?'life':'civic',symbol,desc,true);
 Object.assign(L[id],{dorm,short,template,campus:true,v:side,private:dorm,hours:[start,end],col:dorm?'#ffb47d':'#7cdcd2',x:center(2)+x,z:center(j)+front});campusLots.push(L[id])
}
for(let [id,x,n,symbol] of [['pitch',-16,'Soccer pitch','F'],['court',21,'Basketball court','B']]){spot(id,n,2,1,x,0,'life',symbol,'Westgate Athletics · training & league matches',true);Object.assign(L[id],{short:n,campus:true,col:'#f6bb62'});campusLots.push(L[id])}
L.bus4.n='Bus Stop · Westgate Campus';
const dormRates={juniper:24,mariner:39},sportNames={pitch:'Soccer',court:'Basketball'};
const holdsKey=id=>!!G?.uni&&G.uni.room===id&&!!L[id]?.dorm&&G.uni.until>now();
const inCampusBounds=()=>!!p&&(p.lot?!!L[p.lot]?.campus:isQuad(idx(p.x),idx(p.z)));
function westgateTimetable(d){
 if(!G.flags.lifeSimSchedules)return 'college';let h=G.h;
 if(!d.student){if(schoolDay()&&h>=8&&h<19.33)return h<11.25?'college':h<12.55?'commons':h<15.4?'arts':h<16.55?'stacks':'labs';return h>8&&h<20?'library':d.home}
 let team=d.i%2?'pitch':'court';
 if(h<7.6||h>21.65)return d.home;
 if(!schoolDay())return h<10?'commons':h<13?team:h<17?d.hang:h<19?'commons':d.home;
 return h<8.55?'commons':h<11.25?'college':h<12.58?'commons':h<15.2?'arts':h<16.55?(d.id==='mina'||d.id==='remy'?'stacks':team):h<19.2?'labs':h<20.3?'commons':d.id==='dante'||d.id==='theo'?team:d.home
}
function athleticRecord(v){return{room:own(dormRates,v.room)?v.room:'',until:num(v.until),team:own(sportNames,v.team)?v.team:'',wins:int(v.wins),losses:int(v.losses),ties:int(v.ties),played:int(v.played),trained:int(v.trained),campusShift:int(v.campusShift),form:num(v.form,16,0,100),teamwork:num(v.teamwork,22,0,100),lastGame:text(v.lastGame,'',130)}}
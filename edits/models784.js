// Dimensions and road curves for fictional trims. Gear tables and cargo
// use the same row IDs in traffic, on dealer stands and on player vehicles.
const body784=[
 [.26,.695,24,46],[-.494,.485,19,102],[.39,.524,37,67],[.13,.6,30,57],[.22,.79,18,32],[.29,.713,15,38],[.062,.675,33,58],[.251,.46,28,77]
];
for(const [n,year,body,w,h,l,max,acc,pay,used,service,trim,price] of [
 ['Kimora Mesa Trail',2026,'Compact SUV',1.85,1.67,4.52,34,17,1038,0,100,'All-wheel drive · split roof · protective cladding',31980],
 ['Buckhorn Range 150',2025,'Crew pickup',2.04,1.91,5.67,32,18,1510,0,100,'Turbo V6 · 4×4 · locking tonneau',48560],
 ['Oriole Arrow 400',1979,'Pillarless fastback',1.9,1.27,4.86,37,19,912,98430,74,'Shaker scoop · rear louvers · three-speed V8',23950],
 ['Kiyora Kite RS',2003,'Liftback coupe',1.69,1.372,4.11,36,19,332,144300,76,'Five-speed manual · high wing · cloth buckets',8975],
 ['Vesper Caravan XL',2026,'Family hauler',2.015,1.81,5.14,31,15,1300,0,100,'Three rows · privacy glass · roof rails',39250],
 ['Benton Timberline',1990,'Short-wheelbase 4×4',1.81,1.925,4.23,27,12,462,218320,57,'Straight six · box roof · external spare',11460],
 ['Westwind Glide',2026,'Electric liftback',1.945,1.4,4.98,46,26,1960,0,100,'Dual motor · 82 kWh battery · glass canopy',56450],
 ['Marlow Starliner',1967,'Personal luxury coupe',2.012,1.394,5.41,35,16,893,122500,68,'Vinyl roof · stacked lamps · big block V8',22480]
]){sticker91[CAR.length]=price;CAR.push({n,year,body,w,h,l,max,acc,pay,used,service,trim})}
function sketch784(i,a,b,h,col){
 if(i<50)return '';
 if(i===51)return `<path d="M${a} 47H94v5H${a}Z" fill="#20282f"/>`;
 if(i===52||i===53)return `<path d="M${a} 40h26v4H${a}Zm7 3v7" stroke="#212737" fill="${col}" stroke-width="2"/>`;
 if(i===55)return `<path d="M${a-3} 38h10v28H${a-3}Z" fill="#21242c"/>`;
 if(i===56)return `<path d="M62 35l13-6h61l19 12-19-7z" fill="#253444"/><path d="M153 49h49" stroke="#bcfbff" stroke-width="3"/>`;
 if(i===57)return `<path d="M70 47l10-19h58v4H93L82 47z" fill="#514137"/>`;
 return `<path d="M44 ${h-1}h94m-91 0v4m82-4v4" fill="none" stroke="#394355" stroke-width="3"/>`
}
function silhouette784(c,w,l,h,z,len,col,simple){
 const m=c.type,F=-l*.5,B=l*.5,square=m===55||m===54,fast=m===56||m===52,metal='#c9cbd0',dark='#27303a',glass='#253b49',rear=z+len*.467;
 const roof=m===56?glass:m===57?'#41393a':m===50||m===55?dark:col;
 box(0,h-.045,z+.065,w*(fast?.749:square?.886:.821),square?.112:.082,len*(square?.88:fast?.66:.778),roof);
 if(square||m===50){
  const end=B-.115;
  tapered(0,.821,(rear+end)/2,w*.946,h-.875,Math.max(.16,end-rear+.21),w*.867,Math.max(.12,end-rear+.106),glass);
  box(0,h-.057,(rear+end)/2,w*.882,.102,Math.max(.13,end-rear+.258),roof)
 }
 if(fast){
  const span=B-.162-(z+len*.25);tapered(0,.82,B-.14-span*.5,w*.9,h-.893,span,w*.727,.24,glass,0,0,-span*.414);
  box(0,.832,B-.154,w*.827,.067,.2,dark)
 }
 if(m===51){box(0,.904,B-.964,w*.836,.052,1.71,dark);box(0,.786,F+.91,w*.947,.224,1.73,col);box(0,.494,F-.04,w*.759,.384,.134,dark)}
 if(m===52){tapered(0,.823,F+1.16,.72,.169,.83,.584,.62,dark);box(0,.9,F+.782,.455,.054,.153,'#12141b')}
 if(m===53){box(0,1.164,B-.172,w*.932,.076,.242,col);box(0,.41,F-.052,w*.929,.089,.154,dark)}
 if(m===55){
  link([.15,1.05,B-.05],[.15,1.05,B+.203],.363,'#202329',.363,12);link([.15,1.05,B+.204],[.15,1.05,B+.225],.195,metal,.195,12);
  box(0,.334,F-.093,w,.184,.176,dark)
 }
 if(m===56){box(0,.696,F-.061,w*.831,.033,.055,'#d3f6ff',.66);box(0,.71,B+.034,w*.86,.05,.044,'#ef6655',.53);box(0,h+.014,z,w*.681,.021,len*.52,glass)}
 if(m===57){box(0,.844,F+.979,w*.89,.061,1.96,col);box(0,.42,F-.078,w*.978,.112,.108,metal)}
 if(simple)return;
 for(const s of [-1,1]){
  if(square||m===50){
   box(s*w*.435,.837,B-.154,.117,h-.848,.185,col);
   box(s*w*.369,h+.048,z,.041,.066,len*.671,dark);
   box(s*w*.481,.347,.01,.073,.106,l*.54,dark)
  }
  if(m===54){box(s*w*.478,.732,.794,.038,.062,1.253,metal);box(s*w*.465,.85,z+len*.24,.05,h-.864,.093,dark)}
  if(m===51){for(let j=0;j<4;j++)box(s*w*.167,.517+j*.101,F-.121,w*.327,.031,.022,metal);box(s*w*.487,.286,-.33,.115,.06,l*.46,dark)}
  if(m===52){for(let i=0;i<6;i++)box(s*.39,.916+i*.054,B-.443-i*.126,.789,.023,.113,dark);box(s*w*.471,.505,0,.025,.082,l*.934,'#e5ae58')}
  if(m===53)box(s*w*.31,.86,B-.185,.061,.31,.099,dark);
  if(m===55||m===57){for(let j=0;j<(m===57?2:1);j++){
   const x=s*w*.384,y=.61+.169*j;link([x,y,F+.023],[x,y,F-.123],.117,metal,.117,10);link([x,y,F-.124],[x,y,F-.132],.086,'#f5edcc',.086,10)
  }}
  if(m===57){box(s*w*.483,.731,0,.033,.027,l*.965,metal);box(s*w*.418,.75,B-.304,.094,.216,.435,col)}
 }
}

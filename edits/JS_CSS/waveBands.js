// Original station identifiers, master patterns and song titles. The first
// four preset numbers are used at existing venues and by old save files.
const fm49=[
 ['Palmera FM','94.1','Indie pop','Maya Reed','#ff815b','sine',106,0,0,'047.740.013.453.','0453','8888','2222','aaaa',['Sunset Boulevard','Late Checkout','Violet Overpass']],
 ['Harbor Bass','97.5','Hip-hop','Harbor Sound','#d781ff','triangle',88,-3,1,'0..7.5.31..2.310','6054','8884','2020','aaba',['Pier Pressure','Cross Town','Pocket Change']],
 ['Night Drive','101.7','Chillwave','Afterglow','#7ca8ff','sine',78,2,0,'.346.754.3210.2.','0462','8080','0808','aaaa',['Last Train','Slow Traffic','All the Way West']],
 ['Velvet House','106.3','Dance','Jo Vega','#ff5bac','triangle',124,0,1,'7.3473.27.34.345','0375','8888','0808','2222',['Upstairs','Open Till Two','On Repeat']],
 ['Canyon Country','99.3','Country','Hollis Bell','#f7bf62','pluck',114,-5,0,'024.54.237.54210','0340','8080','0808','a2a2',['Two Exit Town','Half Tank Home','Snake River']],
 ['Westgate Radio','88.9','Campus rock','The Walk-Ons','#8bdbc0','sawtooth',138,3,1,'0.4770..4.43210.','0634','aa8a','0808','aaaa',['South Bleachers','First Week Back','Off Campus']],
 ['Sol Estéreo','103.9','Latin pop','Marea Azul','#f47b94','pluck',102,5,1,'..423.102.4367.4','0614','9244','2424','adad',['Sin prisa','Otra ola','Calle Coral']],
 ['Blue Line','91.5','Soul & jazz','Alma Day','#5dd3eb','sine',92,-2,0,'32.01.3.4213.42.','2154','8040','0808','a6a6',['Right on Time','Market Street','Old Blue Cab']]
];
const keys49=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const modes49=[[0,2,4,5,7,9,11,12],[0,2,3,5,7,8,10,12]];
const sounds49={sine:'Warm keys',triangle:'Soft synth',pluck:'Picked strings',sawtooth:'Fuzz guitar',square:'Arcade'};
const voices49=['Lead','Bass','Kick','Snare','Hi-hat'];
function tune49(i=0,take=0){
 const d=fm49[i],a=Array.from(d[9],v=>v==='.'?-1:+v),root=Array.from(d[10],Number);
 const rhythm=b=>Array.from({length:16},(_,j)=>(parseInt(b[j>>2],16)>>(3-(j%4)))&1);
 const sections=[0,1].map(chorus=>[a.map((_,j)=>{let v=a[(j+take*4)%16];return v<0?-1:(v+take+(chorus?(j<8?2:3):0))%8}),Array.from({length:16},(_,j)=>j%4===0||chorus&&j%4===3?root[((j>>2)+take)&3]:-1),rhythm(d[11]),rhythm(d[12]),rhythm(d[13])]);
 return {title:d[14][take],genre:i,voice:d[5],bpm:d[6]+take*3,key:mod(9+d[7]+take,12),minor:d[8],swing:[1,7].includes(i)?19:3,levels:[76,69,79,55,36],sections}
}
function readTune49(data,legacy){
 const i=int(data?.genre,0,0,fm49.length-1),base=tune49(i);
 if(!data&&Array.isArray(legacy)&&legacy.length===8)base.sections[0][0]=Array.from({length:16},(_,j)=>j%2?-1:cl(Math.round(legacy[j>>1]/1.84),0,7));
 return {...base,title:text(data?.title,'Sunset demo',34)||'Untitled',voice:own(sounds49,data?.voice)?data.voice:base.voice,bpm:int(data?.bpm,base.bpm,62,166),key:int(data?.key,base.key,0,11),minor:int(data?.minor,base.minor,0,1),swing:int(data?.swing,base.swing,0,35),levels:base.levels.map((v,k)=>int(data?.levels?.[k],v,0,100)),sections:base.sections.map((b,j)=>b.map((lane,k)=>lane.map((v,n)=>int(data?.sections?.[j]?.[k]?.[n],v,k<2?-1:0,k<2?7:1))))}
}
function readArtist49(x,legacy){
 const cuts=arr(x?.cuts).filter(t=>t&&t.id>0&&t.song).slice(0,12).map(t=>({id:int(t.id),song:readTune49(t.song),day:int(t.day),released:int(t.released),quality:int(t.quality,55,1,100),plays:int(t.plays),royalty:int(t.royalty),spins:int(t.spins),fm:int(t.fm,0,0,8),until:int(t.until)}));
 const booking=x?.booking;
 return {alias:text(x?.alias,'',32),draft:readTune49(x?.draft,legacy),cuts,serial:Math.max(int(x?.serial),...cuts.map(t=>t.id)),fans:int(x?.fans),shows:int(x?.shows),gross:int(x?.gross),sessions:int(x?.sessions),last:int(x?.last),posted:int(x?.posted),live:int(x?.live),pitch:int(x?.pitch),booking:booking&&own(shows49,booking.venue)?{day:int(booking.day),venue:booking.venue}:null}
}
function readMusic49(x,old){
 const artists={};for(const id of ['me',...Object.keys(DEF)])if(id==='me'||x?.artists?.[id])artists[id]=readArtist49(x?.artists?.[id],id==='me'?old?.sequence:null);
 return {artists,link:x?.link!==false,station:int(x?.station,old?.mixOn?9:0,0,9),volume:int(x?.volume,72,0,100),liked:[...new Set(arr(x?.liked).filter(n=>Number.isInteger(n)&&n>0&&n<=fm49.length))],presets:Object.fromEntries(Object.entries(x?.presets||{}).filter(([k])=>/^\d{1,7}$/.test(k)).slice(-36).map(([k,v])=>[k,int(v,0,0,8)]))}
}
const music49=()=>G.modern.audio;
const artist49=(id=p.id)=>music49().artists[id]??=readArtist49();
const artistName49=a=>artist49(a.id).alias||a.f.name;
const symbol49=(v,d)=>v<0?'–':keys49[(d.key+modes49[d.minor][v])%12]+(v===7?'⁺':'');
const frequency49=(v,d)=>261.626*2**((d.key-6+(modes49[d.minor]?.[v]??0))/12);

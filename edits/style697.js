const voices697=['Automatic','Palmera Central','Lake Arden','Crown Heights','North Coast','Coral Keys'];
const accents697=[[0,1,1,1],[.06,1.012,.99,1],[-.14,.976,1.04,.9],[.23,.99,.963,1.12],[.29,1.013,1.07,1.29],[-.21,.959,1.1,1.22]];
// Mix and match real catalog pieces and dyes. Never generate a locked uniform,
// a swim costume or an orphaned pair of shoes as a street outfit.
const sets697=[
 ['Coast',10,18,26,'#c3dbd7','#e1cfaf','#506e7d','#ede8de'],
 ['Midtown',35,43,68,'#786560','#282a32','#efd5ab','#35272a'],
 ['Old port',28,63,8,'#e1d8bb','#354d69','#aa5a43','#563a31'],
 ['Night out',34,42,14,'#302e3a','#191924','#a7b7bf','#2c2528'],
 ['Trackside',66,67,77,'#395d4e','#232c33','#e0d8c2','#e4e6da'],
 ['Weekend',57,36,1,'#b2574e','#d6bb96','#f8dcc6','#f2e8da'],
 ['Rain',52,38,40,'#343f55','#72655a','#b29b6c','#352f2c'],
 ['Market',25,55,74,'#778263','#504b42','#f9e0ad','#70412b']
];
const styledShoes697=(look,g,r)=>{
 const pick=pool=>pickSeed(r,pool);
 if([4,6,21,34,46,52,76].includes(look))return 1;
 if([5,7,9,12,13,19,20,27,29,36,38,42,43,44,48,50,55,75].includes(look))return pick([5,5,3,6,7,8]);
 if([3,11,23,24,37,53,60,61,64,67,77].includes(look))return pick([0,2,4,4]);
 if([14,17,25,39,40,47,65,74].includes(look))return pick([3,3,0]);
 return pick(g==='woman'?[0,0,2,3,5,7]:[0,0,1,2,3])
};
function dress697(f,k,look,r){
 const [,,,,shirt,pants,accent,shoes]=sets697[k];
 f.look=look;f.shoes=styledShoes697(look,f.gender,r);Object.assign(f.pal,{shirt,pants,accent,shoes});
 f.jewel=[3,4,6].includes(k)?0:pickSeed(r,[0,1,2,3,4]);f.wrist=pickSeed(r,[0,1,2,3]);
 if(k===3||k===6)f.shades=false
}
function looks697(o,f,sec,refresh){
 const n=sec==='Male'?1:sec==='Female'?2:sec==='Unisex'?3:f.gender==='woman'?2:f.gender==='man'?1:3;
 return `<details class="looks697"><summary>Coordinated outfits</summary><div>${sets697.map((v,k)=>`<button type="button" class="btn small ${f.look===v[n]?'selected':''}" ${action(()=>{dress697(f,k,v[n],rng(k+170));refresh()})}><i style="--a:${v[4]};--b:${v[5]};--c:${v[6]}"></i>${v[0]}</button>`).join('')}</div></details>`
}
function finishLook697(f,r){
 const female=f.gender==='woman',male=f.gender==='man',pick=a=>pickSeed(r,a);
 // A coherent final pass after the general-purpose crowd variation. Personal
 // style can cross departments; manual choices in the creator are unrestricted.
 const cropped=[0,1,1,4,5,6,9,10,10,14,15,21,22,23,27,28,30,33,-1];
 const longer=[2,2,3,6,7,7,11,12,13,15,16,17,18,19,20,21,23,24,25,26,28,29,31,32,33];
 f.hair=pick(r()<.065||(!male&&!female)?[...cropped,...longer]:female?longer:cropped);
 f.body=pick(female?[1,1,3,4,5,6,7,8,9,11,11,13]:male?[0,0,2,3,4,6,8,9,10,10,12,13]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13]);
 f.lean=massSeed(f,f.gender);shape549(f,r);
 if(male){f.chest110=Math.min(f.chest110,f.size>65?2:1);if(r()>.03)f.lip=f.makeup=0}
 if(female){f.chest110=Math.max(1,f.chest110);f.faceRate='off';f.beard=0;f.shadow=0}
 const section=!female&&!male||r()<.27?3:female?2:1,k=Math.floor(r(0,sets697.length));
 const options=outfitsFor(f.gender).filter(i=>wardrobe[i][1]===['','Male','Female','Unisex'][section]&&![41,54,58,59,60,61].includes(i));
 dress697(f,k,r()<.46?sets697[k][section]:pick(options),r);
 // Careers follow experience and interests, not an exclusion by gender.
 const relevant={Cars:['repair','courier','rider'],Sports:['lifeguard','team'],Books:['study','advocacy'],Music:['stage','maker'],Cooking:['kitchen'],Art:['maker'],Gardening:['horticulture'],Photography:['maker'],Travel:['transit','courier'],Volunteering:['publicOffice','carer'],Fashion:['maker','service']};
 const tracks=f.likes.flatMap(l=>relevant[l]||[]);if(tracks.length&&r()<.75)f.background=pick(tracks);
 return f
}

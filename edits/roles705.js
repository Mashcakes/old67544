// Background ID -> label, skill, employers, major, starter models, items,
// interests. Recruit from the city's existing staffed locations only.
const tracks705={
 barista:['Coffeehouse shifts','cooking','cafe bistro diner','Culinary Arts',[1,2,15,38],'coffee snack','Cooking Music'],
 library:['Library volunteer','logic','library libertyBranch','General Studies',[1,6,33],'pass tea','Books Volunteering'],
 broadcast:['Campus radio','art','airwave liveHall studio','Fine Arts',[2,6,47],'coffee pass','Music Theater Photography'],
 alterations:['Tailoring assistant','art','outfit salon','Fine Arts',[1,2,32],'tea water','Fashion Art'],
 support:['Device repair','logic','circuit orchardTech','Engineering',[1,2,27],'parts soda','Games Photography'],
 animalCare:['Animal rescue','cleaning','shelter wellness','Health Sciences',[6,29,47],'petfood water','Nature Volunteering'],
 cycling:['Bike shop apprentice','mechanic','pedalCo paint','Engineering',[22,23,26],'parts water','Cars Sports Nature'],
 dispatch:['Dispatch desk','logic','taxi transportHall','Business',[0,32,37],'pass coffee','Travel Cars'],
 recreation:['Youth coach','body','recreation gym','Health Sciences',[4,5,6],'water fruit','Sports Wellness'],
 backstage:['Theater crew','art','theater liveHall lyric','Fine Arts',[1,12,38],'pass soda','Theater Dance Music'],
 shipping:['Warehouse shifts','body','cannery depot bodega','Business',[0,4,40],'meal water','Cars Travel'],
 outreach:['Community outreach','social','socialOffice benefits communityCare','General Studies',[0,1,32],'pass snack','Volunteering Books'],
 lodging:['Hotel front desk','social','motel club','Business',[0,2,33],'tea fruit','Travel Wellness']
};
for(const [id,[label,skill,jobs,course,cars,goods]] of Object.entries(tracks705)){
 const title={logic:'Logic',cooking:'Cooking',art:'Creativity',mechanic:'Mechanics',body:'Fitness',cleaning:'Cleaning',social:'Social'}[skill];
 historySkills[id]=[label+' · '+title+' +1',skill];pathsToWork[id]=[jobs,course,cars,goods]
}
const matches705=f=>Object.keys(tracks705).filter(k=>tracks705[k][6].split(' ').some(t=>f.likes.includes(t)));
function work705(r,path,age){
 const eligible=k=>own(careers,k)&&!!L[k]&&(age>=21||!['mesaCasino','club'].includes(k));
 const options=path?.[0].split(' ').filter(eligible);
 return pickSeed(r,options?.length&&r()<.85?options:Object.keys(careers).filter(eligible))
}
const given705={man:['Ellis','Malik','Julian','Leo','Jose','Wes','Ben','Dev','Gabriel','Adrian','Jay','Isaac','Miles','Tariq','Cameron','Hugo'],woman:['Morgan','Renee','Yasmin','Jules','Tara','Ayana','Ivy','Jo','Mara','Nora','Bianca','Ava','Grace','Celeste','Laila','Sienna']};
function fresh705(f,keep){
 const choices=matches705(f);
 if(choices.length&&Math.random()<.39)f.background=pick(choices);
 if(Math.random()<.43)f.name=pick(given705[f.gender]||firstNames.any)+' '+pick(['Hsu','Mora','Walsh','Peterson','Sato','Hill','Flores','Bryant','Hartley','Serrano','James','Adams','Kim','Price','Gray','Ahmed','Stone','Gomez','Park','Nguyen']);
 const v=Math.random();f.age=Math.floor(v<.24?rnd(18,25):v<.87?rnd(25,52):rnd(52,72));
 if(f.age<21&&['oldhand','returning'].includes(f.background))f.background=pick(choices.length?choices:['study','barista','service']);
 if(f.age>54&&Math.random()<.54)f.pal.hair=pick(['#756f69','#867c74','#a09b92','#d2c8ba','#454449']);
 const voice=voiceProfile109({name:f.name},f.gender);
 if(!current()?.arg?.rangePicked149)f.register109=voice.register109;
 else if(keep.register109!=null)f.register109=keep.register109;
 f.dialect167=keep.dialect167||pick([0,0,1,1,1,2,3,4,5]);
 f.tone109=pick([0,0,1,2,3,4]);f.pace132=Math.round(rnd(92,108));f.inflect132=pick([0,1,1,1,2,3]);
 return f
}
# The machine identifiers, OS discriminators, installed app keys, platform
# checks and backup keys stay the same. These are fictional in-game models.
names170={
 'Orchard Seed':'FruitPhone SE','Orchard One':'FruitPhone 14','Orchard Vista XL':'FruitPhone 16 Max',
 'Orchard Pip':'FruitPhone 13 mini','Orchard Studio':'FruitPhone 17 Pro','Orchard Veil':'FruitPhone Air',
 'Orchard phones':'FruitPhones','Orchard Folio M3':'FruitBook Pro M3','Orchard Folio':'FruitBook',
 'Studio Nova':'Fruit Mac Studio','Orchard Desktop':'MacFruit OS','Orchard OS':'FruitOS',
 'Orchard Cloud':'FruitCloud','Orchard desktops':'Fruit desktops','Orchard Maps':'Fruit Maps',
 'Cyan C12':'Cyami C12','Solara Nova S':'SunSong Orbit S25','Reed Dot 9':'Googie Pixl 9',
 'Solara Flex':'SunSong Z Flip','Axle Road G':'Motorolla Road G','Cyan Pico':'Cyami Pico',
 'Forma One 12':'OneMore 12','Reed Dot Pro':'Googie Pixl 10 Pro','Solara Nova Ultra':'SunSong Orbit Ultra',
 'Forma Open 2':'OneMore Open 2','Arc OS · Solara':'DroidOS · SunSong','Arc OS · Reed':'DroidOS · Googie',
 'Arc OS · Axle':'DroidOS · Motorolla','Arc OS · Cyan':'DroidOS · Cyami','Arc OS · Forma':'DroidOS · OneMore',
 'Arc OS':'DroidOS','Arc Link':'Droid Link','Arc Maps':'Googie Maps',
 'Harbor Office 4':'Macrosoft Office PC','Harbor OS':'WinBox 11','Chroma Air':'ChromeNote Air',
 'Beacon Ledger 14':'Lenofo ThinkBook 14','CloudDesk':'Chroma OS','Loop Buds':'AirBuds','DriveLink':'DashPlay',
 'Pocket battery':'SnapPack battery','Grip case':'SnapGrip case','App Grove':'Fruit Store','Arc Market':'Play Market'
}
for slot170 in [678,790,1549,1551,1579,1580,2198]:
 for src170,dst170 in names170.items():
  if src170 in src[slot170-1]:edit(slot170,src170,dst170)
after(593,"Object.assign(paths,{signal:'M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M11.5 20H12.5',bolt:'M14 2L4 14H11L10 22L20 10H13Z'});")
edit(1579,"const starterPhones=()", """Object.assign(handsetModels,{
 max17:['FruitPhone 17 Pro Max','FruitOS','fruit',192,3.19,1189,'#e8ab77','6.9″ OLED · triple camera · 6× zoom'],
 fold7:['SunSong Z Fold 7','DroidOS · SunSong','droid',192,3.12,1310,'#7c9bc1','8″ foldout OLED · 5× zoom'],
 lite:['Googie Pixl 9a','DroidOS · Googie','droid',64,1.79,319,'#bbd7d1','6.2″ OLED · portrait lens']
});
const starterPhones=()""")
edit(1579,'const pcTitles={',"""computerModels.miniM=['Fruit Mac mini M4','MacFruit OS','tower',64,2.43,649,'#a6adb8','10 cores · 16 GB RAM'];
computerModels.slate=['Macrosoft SurfaceBook','WinBox 11','book',96,2.54,959,'#93bacf','13″ convertible · 24 GB RAM'];
const pcTitles={""")
# Keep the global Settings entry in the pause/title menus only. A phone
# detail page participates in the normal back stack, not the settings modal.
edit(1577,"['gear','Settings',()=>show('settings',{tab:'general'})]", "['gear','Settings',()=>settings170()]")
edit(1579,"const terms151={Map:'maps orchard arc", "const terms151={Settings:'control center preferences wifi wi-fi wallpaper connection bluetooth display battery notifications focus accessories phone device clock storage',Map:'maps orchard arc googie fruit")
edit(1580,' if(o.app151)return native151', ''' $('panel').style.setProperty('--light170',.56+(u.data.light170??100)*.0044);
 if(o.settings170)return prefs170(u,o,status);
 if(o.app151)return native151''')
edit(1580,'function readPhonePrefs(x){return {', '''function readPhonePrefs(x){return {wifi170:x?.wifi170!==false,badges170:x?.badges170!==false,clock170:!!x?.clock170,light170:int(x?.light170,100,15,100),theme170:valid(x?.theme170,['auto','light','dark'],'auto'),''')
edit(1580,'account.copy={model:u.id,apps:apps.slice(),','account.copy={model:u.id,...backup170(u.data),apps:apps.slice(),')
edit(1580,"['paper','save','focus','dense','pin','widget']", "['paper','save','focus','dense','pin','widget',...keys170]")
edit(1580,'const netSpeed=u=>(plugAtHome()||techAt()?2.5:', 'const netSpeed=u=>(wifi170(u)?2.5:')
edit(1580,"plugAtHome()||techAt()?'Wi-Fi':", "wifi170(u)?'Wi-Fi':")
edit(1580,'n*(u.data.save?.56:1)','n*(u.data.save?.56:1)*(.72+.0028*(u.data.light170??100))')
edit(1580,'${usClock44(G.h)}${a.focus?', '${time170(u)}${a.focus?')
edit(1579,'<strong>${usClock44(G.h)}</strong><span>${days[mod', '<strong>${time170(handUnit())}</strong><span>${days[mod')
edit(1580,'next?usClock44(next.from):usClock44(G.h)', 'next?usClock44(next.from):time170(u)')
edit(1580,'function phoneIcon(icon,name,fn,count,tone,find){','function phoneIcon(icon,name,fn,count,tone,find){\n if(handUnit().data.badges170===false)count=0;')
edit(1580,"function quickDeviceLinks(u){return `<div class=\"stack phone-utilities\">", "function quickDeviceLinks(u){return `<div class=\"stack phone-utilities\">${tile('phone','Device settings',u.model.line+' · display, apps & network',()=>settings170())}")
edit(1580,"body+quickLinks36(),btn('Back',back)+btn('Devices'", "body+btn('Device settings',()=>settings170(),'fill',false,'gear')+quickLinks36(),btn('Back',back)+btn('Devices'")
edit(1579,"'leaf',false),desks=load(x?.desks,'harbor',true);", "'leaf',false),desks=load(x?.desks,'harbor',true);\n for(const [id,d] of Object.entries(desks))if(!Number.isInteger(x?.desks?.[id]?.wall170))d.wall170=int(x?.web?.desktop,0,0,3);")
edit(1579,'...(pc?{}:readPhonePrefs(x))','...(pc?{wall170:int(x?.wall170,0,0,3),icons170:x?.icons170!==false,clock170:!!x?.clock170,forecast170:x?.forecast170!==false}:readPhonePrefs(x))')
edit(1580,'wall=web43().desktop;', 'wall=u.data.wall170??web43().desktop;')
edit(1580,'${usClock44(G.h)}</button>`;\n const logo=fruit?', '${time170(u)}</button>`;\n const logo=fruit?')
edit(1580," const icons=['files','cloud','system',...u.data.apps];", " const icons=u.data.icons170===false?[]:['files','cloud','system',...u.data.apps];")
edit(1580,'${!frame&&!o.start83?`<button class="weather83"', '${!frame&&!o.start83&&u.data.forecast170!==false?`<button class="weather83"')
edit(1580,"system:['gear','System','#636e83'", "system:['gear',fruit?'System Settings':'Settings','#636e83'")
edit(1580,"openApp83(o,'system'))}>System</button>","openApp83(o,'system'))}>Settings</button>")
section(1580,'V.system83=()=>{','V.program83=o=>',part('settings170.js')+'\n')
edit(286,'</style>',part('settings170.css')+'\n</style>')
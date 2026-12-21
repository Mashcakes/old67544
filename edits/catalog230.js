// Download sizes in decimal GB. A restored app has the same footprint as
// a clean installation, even when the OS uses a different display name.
const sizes230={Tally:.046,'After Hours':.238,GameDay:.675,Sportsbook:.145,Soundwave:.39,Fitness:.294,Parking:.126,Explore:.813,Government:.118,Orders:.316,Lawyers:.093,Interests:.212,Fuel:.087,Vylo:.308,'Order taxi':.181,University:.294,Campus:.234,Plans:.065,'Fines & reports':.113,Court:.123,Work:.185,Parole:.117,'Gear & licenses':.112,Household:.159,Property:.426,Bank:.254,Vehicles:.349,Checklist:.03,Progress:.085,Beaches:.202,'City news':.181};
const programCost=name=>own(sizes230,name)?sizes230[name]:.175;
const size230=size=>size<=0?'0 GB':size<1?Math.round(size*1000)+' MB':Number(size.toFixed(2))+' GB';
const appMB230=(pc,key)=>pc?pcTitles[key][2]:programCost(key);
const maker230={Tally:'Abacus Works',artroom:'Polychroma',soundcut:'Roomtone Audio',contracts:'Workpad',lectures:'Westgate Learning',index:'Exchange Street',party:'Community Wire',racing:'North Quay Motor Park',Government:'Palmera County',Orders:'QuickCart',Bank:'Palmera Trust',Vylo:'Vylo Transit',GameDay:'Palm Sports',University:'Westgate College',Parole:'Palmera County',Court:'Palmera County',Property:'OpenDoor Realty',Parking:'Curbside',Soundwave:'Airwave',Work:'Workpad',Lawyers:'Counsel'};
const storeTitle230=u=>!u.pc?phoneMarket():osOf43(u)==='fruit'?'Orchard Store':u.model.line==='Chroma OS'?'Chroma Hub':'WinBox Store';
const title230=(u,k)=>u.pc?pcTitles[k][1]:appTitle151(k);
const link230=u=>u.pc?'Broadband':wifi170(u)?'Wi-Fi':planOn('plus')?'5G+':'LTE';
function launch230(key){
 const u=handUnit();if(!u.data.apps.includes(key))return launchDownload(key);
 if(u.data.found121>now())return show('phone');
 if(u.data.charge<1)return show('controlCenter');
 show('phone',{app230:key,hardware230:u.id})
}
function native230(o,u,status){
 const k=o.app230||o.sku230,info=!!o.sku230,app=pocketCatalog().find(e=>e[1]===k);
 if(!app||!info&&(!u.data.apps.includes(k)||o.hardware230!==u.id))return phonePanel(setupHandset(pocketCatalog()),{store:true,want:k});
 if(!info&&u.data.charge<1)return V.controlCenter({});
 const el=$('panel');el.classList.add('native151','soft230');
 const label=info?phoneMarket():appTitle151(k),body=info?about230(u,k):tally230(u,o);
 const home=()=>{while(current()?.id==='phone'&&ui.at(-2)?.id==='phone')ui.pop();home170()};
 return `${status}<header class="nativeNav151"><button aria-label="Go back" ${action(back)}>${ic('back',17)}Back</button><strong>${esc(label)}</strong><button aria-label="Put phone away" ${action(closeAll)}>${ic('close',18)}</button></header><div class="device-scroll">${body}</div><button class="phone-home" aria-label="Home screen" ${action(home)}><span></span></button>`
}
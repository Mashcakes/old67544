// Each alias still answers to its familiar name in search and in old saves.
Object.assign(paths,{grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',cloud:'M6 19a5 5 0 0 1-.7-9.95 7 7 0 0 1 13.5 1.8A4.1 4.1 0 0 1 18 19z',mist:'M3 8h18M6 12h13M3 16h18M8 20h7'});
const appNames151={Internet:'Rover',Parking:'Curbside',Orders:'QuickCart',Government:'City Hall',Bank:'Palmera Trust','City news':'Palmera Daily',Explore:'Postcard',Beaches:'Shoreline','Order taxi':'City Cab',University:'Westgate',Property:'OpenDoor',Lawyers:'Counsel',Vehicles:'Garage'};
const appTitle151=k=>appNames151[k]||k;
const terms151={Daybreak:'weather forecast wind tide rain temperature sunrise trails coast', 'App Grove':'fruit store apps market downloads', 'Arc Market':'clone store apps downloads',Transit:'palm link buses rail subway route'};
function keys151(n,t){return foldText([n,appTitle151(n),terms151[n],programNotes[n],t].filter(Boolean).join(' '))}
// Art is drawn at 48 units with the same corner mask as the current OS.
const marks151={
 'Order taxi':['#ffe270','#ffa811','<g fill="#282336"><path d="M7 24l5-10h24l5 10v9H7zM10 32h7v5h-7zm22 0h6v5h-6zM19 10h10v5H19z"/></g><path d="M12 23l3-6h18l3 6z" fill="#def7fa"/><circle cx="13" cy="28.5" r="2.3"/><circle cx="35" cy="28.5" r="2.3"/>'],
 Fitness:['#303855','#16192e','<g fill="none" stroke-width="4.7"><path d="M35 35A16 16 0 1 1 40 24" stroke="#ff6558"/><path d="M24 13A11 11 0 1 1 13 24" stroke="#58d2f5"/><path d="M28 28A6 6 0 1 1 28 20" stroke="#ccf157"/></g>'],
 Work:['#4fa4ef','#2e40a5','<rect x="7" y="14" width="34" height="24" rx="4" fill="#ccedff"/><rect x="18" y="9" width="12" height="11" rx="3" fill="none" stroke="white" stroke-width="3"/><path d="M7 16h34v8l-17 4-17-4z"/><path stroke="#3652a9" stroke-width="4" d="M24 25v5"/>'],
 Plans:['#f88b91','#de435f','<path d="M12 34v-7a8 8 0 1 1 8 8h-5l-5 4z" fill="#ffda8a"/><path d="M31 30a11 11 0 1 1 5-2l2 6z"/><path d="M21 19l4 4 8-9" fill="none" stroke="#df506f" stroke-width="3"/>'],
 University:['#123d64','#12223a','<path d="M12 22v10q13 10 25-1v-9l-13 6" fill="#efb25e"/><path d="M4 17l20-9 20 9-20 9"/><path d="M8 20v12" stroke="#ffbf72" stroke-width="3"/>'],
 Government:['#2f7f84','#143746','<path d="M9 20h30v3H9zm3 6h4v9h-4zm7 0h4v9h-4zm7 0h4v9h-4zm7 0h4v9h-4zM8 37h32v3H8z"/><path d="M14 18a10 9 0 1 1 20 0z" fill="#f7b55a"/><path d="M24 6v6" stroke="#f7b55a" stroke-width="3"/>'],
 Property:['#8ce0cf','#209e99','<path d="M5 22l19-15 19 15z" fill="#17454f"/><path d="M10 23v16h9V25h11v14h8V23z"/><path d="M19 26l9 3v13l-9-3z" fill="#ffe292"/>'],
 Vehicles:['#f67647','#b82437','<circle cx="24" cy="24" r="16" fill="#222630"/><path d="M11 22h26M24 22v15" stroke-width="5" stroke="#c9cdda"/><circle cx="24" cy="24" r="13" fill="none" stroke="#fbf7ef" stroke-width="3"/><circle cx="24" cy="24" r="5" fill="#343847"/>'],
 Fuel:['#1767bb','#1d2864','<path d="M10 9h20v29H10zM7 36h26v4H7z"/><path d="M14 14h12v7H14z" fill="#2a6c8b"/><path d="M34 13l5 6v11q-2 6-5 1v-5l-4-3" stroke="white" stroke-width="2.5" fill="none"/><path d="M21 23l-6 7h4l-1 5 6-7h-4" fill="#ff8f38"/>'],
 'App Grove':['#1ec5be','#1859bf','<path d="M10 31q-2-11 5-17 11 2 12 13-3 9-17 4" fill="#bdfff1"/><path d="M21 24q-1-14 15-16 2 12-10 17"/><path d="M13 33q12-12 25-8-3 15-18 14l-8 2 9-8z"/>'],
 'Arc Market':['#fcfcf5','#d0eef2','<path d="M9 32L19 10l8 1-9 24z" fill="#09b391"/><path d="M23 9L39 32l-9 4-13-20z" fill="#306de7"/><path d="M11 29h25l-4 9H15z" fill="#fc7350"/>'],
 Devices:['#93aabd','#31435e','<rect width="23" height="24" x="7" y="11" rx="4" fill="#e5f4ff"/><rect width="17" height="14" x="10" y="14" rx="2" fill="#5472b7"/><rect width="16" height="29" x="22" y="12" rx="4" fill="#142135"/><rect width="12" height="22" x="24" y="14" rx="3" fill="#57dae5"/><circle cx="30" cy="38.5" r="1"/>'],
 Camera:['#f6f8fa','#a3afc2','<rect x="6" y="13" width="36" height="24" rx="6" fill="#232635"/><path d="M14 14l3-5h14l3 5" fill="#232635"/><circle cx="24" cy="25" r="10" fill="#64788c"/><circle cx="24" cy="25" r="8" fill="#0a1726"/><circle cx="24" cy="25" r="5" fill="#254377"/><circle cx="21" cy="22" r="2.4" fill="#b1eefa"/><circle cx="36" cy="17" r="1.5" fill="#ffac58"/>'],
 Internet:['#57e5fe','#1f5deb','<circle cx="24" cy="24" r="16" stroke="#c7f8ff" stroke-width="2" fill="#028aff"/><path d="M36 11l-8 17-16 9 8-18z"/><path d="M36 11L20 19l8 9z" fill="#ff715d"/><circle cx="24" cy="24" r="2" fill="#fff6b6"/>'],
 Loop:['#ff7d60','#bf177f','<g fill="none" stroke-width="5.6"><circle cx="19" cy="23" r="10" stroke="#fff"/><circle cx="29" cy="25" r="10" stroke="#ffdd91"/><path d="M10 20a10 10 0 0117-3" stroke="#fff"/></g>'],
 'Beacon TV':['#332556','#100e2b','<path d="M8 16l16-7v30L8 32z" fill="#a069f4"/><path d="M15 12l25 11v3L15 37z" fill="#ff7e74"/><path d="M19 17l14 7-14 8z"/>'],
 Inventory:['#efbd55','#dd6851','<rect x="18" y="8" width="12" height="13" rx="5" fill="none" stroke="#603832" stroke-width="3"/><rect x="10" y="12" width="28" height="27" rx="8" fill="#f8e2b0"/><rect x="14" y="24" width="20" height="12" rx="3" fill="#b34739"/><path d="M15 27h17M28 27v3" stroke="#fcc776" stroke-width="2"/><path d="M24 14l5 5-5 4-5-4z" fill="#96613c"/>'],
 Life:['#b38aff','#633edd','<path d="M24 36C-2 19 15 3 24 16 34 3 49 19 24 36" fill="#ffd4f0"/><path d="M8 23h10l3-6 5 12 3-6h11" stroke="#8139b6" stroke-width="2.8" fill="none"/>'],
 Health:['#fff','#f1e3ea','<path d="M17.5 8h13v10H40v12H30v10H18V30H8V18h9.5z" fill="#ee385b"/>'],
 Safety:['#42d8b2','#007c71','<path d="M24 7q9 5 15 5c0 17-6 24-15 29C14 35 9 29 9 12q7 0 15-5"/><path d="M17 23l5 5 9-10" fill="none" stroke="#0b9a89" stroke-width="4"/>'],
 Parole:['#697fcc','#364178','<rect x="12" y="10" width="24" height="30" rx="4"/><path d="M18 21h12m-12 6h8m-8 6h5" stroke="#495487" stroke-width="2.6"/><rect x="18" y="7" width="12" height="7" rx="3" fill="#ffd088"/><circle cx="34" cy="33" r="8" fill="#5cd799"/><path d="M30 33l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.3"/>'],
 Settings:['#dce5f0','#838da4','<circle cx="24" cy="24" r="16" fill="#6c788c"/><circle cx="24" cy="24" r="13" fill="none" stroke="#f6fbff" stroke-width="6" stroke-dasharray="5.2 5"/><circle cx="24" cy="24" r="10" fill="#e2eaf9"/><circle cx="24" cy="24" r="6" fill="#59667f"/>'],
 Contacts:['#f4c490','#eb8d55','<rect x="9" y="6" width="29" height="36" rx="5" fill="#fff5df"/><circle cx="23" cy="18" r="6.5" fill="#d27651"/><path d="M12 35a11 10 0 0122 0" fill="#d27651"/><path d="M37 12v9" stroke="#75cbbb" stroke-width="5"/><path d="M37 24v9" stroke="#6678c9" stroke-width="5"/>'],
 Messages:['#50e187','#10ae64','<path d="M10 38l3-7C1 15 21 4 34 13c14 9 3 27-17 22z"/><g fill="#29bd74"><circle cx="17" cy="23" r="2"/><circle cx="24" cy="23" r="2"/><circle cx="31" cy="23" r="2"/></g>'],
 Map:['#fff5dc','#f7e6ba','<path d="M0 0h17v17H0zM33 22h16v27H28z" fill="#78dca1"/><path d="M0 48L16 24l3-24" fill="none" stroke="#50c8e5" stroke-width="9"/><path d="M-2 15l51 17" stroke="#fff" stroke-width="10"/><path d="M-2 15l51 17" stroke="#ffb546" stroke-width="5"/><path d="M28 36C24 32 16 23 16 18a12 12 0 0124 0q0 6-12 18" fill="#f24b44"/><circle cx="28" cy="18" r="5"/>'],
 Calendar:['#fff','#e7ebf1','<path d="M0 0h48v16H0z" fill="#f25b4b"/>'],
 Daybreak:['#54d6ff','#1b6bdf','<circle cx="18" cy="18" r="10" fill="#ffe265"/><path d="M13 36a7 7 0 010-14 11 11 0 0121 1 6.5 6.5 0 010 13z"/>'],
 Transit:['#34578c','#132b56','<rect x="10" y="6" width="28" height="31" rx="8"/><rect x="14" y="12" width="20" height="12" rx="3" fill="#254571"/><path d="M13 37l-3 4h5l3-4h12l3 4h5l-3-4" fill="#ffa84f"/><g fill="#0eb79d"><circle cx="17" cy="30" r="3"/><circle cx="31" cy="30" r="3"/></g>'],
 Bank:['#64e7d1','#0a957a','<path d="M9 18L24 8l15 10v2H9zm2 15h26v4H11zm3-11h4v9h-4zm8 0h4v9h-4zm8 0h4v9h-4z"/>'],
 Parking:['#348afe','#204cc4','<path d="M16 38V10h12a10 10 0 010 20h-5v8zm7-14h5a4 4 0 000-8h-5z" fill-rule="evenodd"/>'],
 Soundwave:['#ff5b58','#d82261','<path d="M9 21v7m6-14v19m6-24v30m6-23v16m6-20v24m6-15v6" stroke="white" stroke-width="3.9"/>'],
 Orders:['#ff9867','#f83548','<path d="M5 14h6l5 17h19l4-13H14"/><path d="M13 13l5 21h18" stroke="#fff" stroke-width="2" fill="none"/><g><circle cx="20" cy="38" r="3"/><circle cx="33" cy="38" r="3"/></g>'],
 'City news':['#44658e','#102341','<rect x="8" y="11" width="32" height="27" rx="4"/><path d="M12 17h24" stroke-width="4" stroke="#cc4d50"/><path d="M12 22h10v11H12z" fill="#517a94"/><path d="M26 23h9m-9 5h9m-9 5h7" stroke="#1d3a5c" stroke-width="2"/>'],
 'After Hours':['#6a3897','#1b0e37','<path d="M26 6a17 17 0 1016 25Q20 31 26 6" fill="#ffd582"/><path d="M34 6l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>'],
 GameDay:['#adf875','#35b77e','<path d="M24 6C34 9 40 16 40 24S32 39 24 42C16 39 8 33 8 24S16 8 24 6" fill="#124538"/><path d="M8 24h32M24 6v36M13 12q12 11 0 24M35 12q-12 11 0 24" stroke="#76e89b" stroke-width="2.3" fill="none"/>'],
 Explore:['#ffce8e','#f46655','<rect x="6" y="8" width="36" height="31" rx="3"/><path d="M9 12h30v22H9z" fill="#66bfdf"/><circle cx="17" cy="19" r="5" fill="#ffe16d"/><path d="M9 30l11-8 5 4 6-10 8 12v6H9z" fill="#268689"/>']
};
function ink151(name,base){
 const v=marks151[name];return v?`class="ink151" style="--top151:${v[0]};--base151:${v[1]}"`:base?`style="--logo:${base}"`:''
}
function logo151(name,icon='grid'){
 const def=marks151[name];if(!def)return ic(icon,23);
 const date=name==='Calendar'?`<text x="24" y="12" text-anchor="middle" font-size="10" font-weight="820">${days[(G.day-1)%7].slice(0,3).toUpperCase()}</text><text x="24" y="39" text-anchor="middle" font-size="${G.day>999?12:G.day>99?19:25}" font-weight="720" fill="#1e273b">${G.day}</text>`:'';
 return `<svg aria-hidden="true" class="logo151" viewBox="0 0 48 48" fill="white" stroke-linecap="round" stroke-linejoin="round">${def[2]}${date}</svg>`
}
function searchStore151(tags){
 return `<div class="find151">`+pocketCatalog().filter(([,n])=>!appOn(n)).map(([k,n])=>`<button hidden data-download151="${esc(n)}" data-find="${esc(keys151(n,tags[n]))}" ${action(()=>launchDownload(n))}><i ${ink151(n,'#324261')}>${logo151(n,k)}</i><span>${esc(appTitle151(n))}<small>${esc(n===appTitle151(n)?phoneMarket():n+' · '+phoneMarket())}</small></span><b>View</b></button>`).join('')+`</div>`
}
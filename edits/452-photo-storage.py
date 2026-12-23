# A data URL lives once in the save, independently of whether the original
# is on a phone, hosted, or also marked for offline use. Keep print indices.
edit(1580,'const maxRoll378=16; // Per family: ten uploads plus room for offline shots.', '''// Import ceiling only. A full account and ten local originals per model
// must survive reload, including devices that are currently on the shelf.
const maxRoll378=10*(1+Math.max(...['fruit','droid'].map(os=>Object.values(handsetModels).filter(m=>m[2]===os).length)));''')
edit(1580,'shot237,source378,synced378,wiped378:', 'shot237,source378,synced378,kept452:synced378?copies452(t.kept452,source378):[],wiped378:')
edit(1580,'const local378=(v,u)=>!u.pc&&!v.wiped378&&origin378(v)===u.id;', '''function copies452(raw,source){
 const valid=arr(raw).slice(0,Object.keys(handsetModels).length).filter(id=>typeof id==='string'&&own(handsetModels,id)&&handsetModels[id][2]===handsetModels[source][2]);
 return [...new Set(valid)]
}
const local378=(v,u)=>!u.pc&&(v.synced378?!!v.kept452?.includes(u.id):!v.wiped378&&origin378(v)===u.id);''')
edit(1580,'const localLimit378=u=>Math.min(allowance378(u),maxRoll378-collection378(u).filter(v=>!local378(v,u)).length);', '''// The photo reserve belongs to the actual handset, not its cloud tier.
const localLimit378=u=>u.pc?0:u.model.gb>=128?10:u.model.gb>=80?8:u.model.gb>=48?6:4;''')
edit(1580,'const all=net36().album,base=item.caption.slice(0,86);', '''if(u.pc||u.data!==handUnit().data||cameraRoll378(u).length>=localLimit378(u))return;
 const all=net36().album,base=item.caption.slice(0,86);''')
edit(1580,'all.unshift({...item,caption,source378:u.id,synced378:enabled378(u,true)&&photoSpace378(u)>0&&!issue375(u)});\n saveTimer=38', '''const v={...item,caption,source378:u.id,kept452:[],wiped378:false,synced378:enabled378(u,true)&&photoSpace378(u)>0&&!issue375(u)};
 all.unshift(v);saveTimer=38;return v''')
edit(1580,'function upload378(u,mobile=false){','function upload378(u,mobile=false,only=null){')
edit(1580,'const wait=waiting378(u).reverse().slice(0,photoSpace378(u));', 'const wait=waiting378(u).filter(v=>!only||only===v).reverse().slice(0,photoSpace378(u));')
edit(1580,'for(const v of wait)v.synced378=true;', 'for(const v of wait){v.synced378=true;v.kept452=[]}')
edit(1580,'for(const v of net36().album.slice())if(origin378(v)===id){if(v.synced378)v.wiped378=true;else forget378(v)}', '''for(const v of net36().album.slice()){
  if(v.kept452?.includes(id))v.kept452=v.kept452.filter(k=>k!==id);
  if(origin378(v)===id){if(v.synced378)v.wiped378=true;else forget378(v)}
 }''')
edit(1580,'forget378(item);delete o.i;back();','forget378(item);delete o.i;delete o.pick452;back();')
edit(1580,'capture378(u,{photo,caption,shot237:photoInfo237(o,u,strip,place)});useCharge', '''const saved452=capture378(u,{photo,caption,shot237:photoInfo237(o,u,strip,place)});
 if(!saved452)return lensHint121('No free photo slots · open camera roll');
 useCharge''')
edit(1580,"lensHint121('Saved to camera roll',1.1)","lensHint121(saved452.synced378?'Saved to '+osTitle43(osOf43(u))+' · No phone slot used':enabled378(u,true)&&!photoSpace378(u)?'Saved on phone · Cloud full':'Saved on phone',1.65)")
edit(1580,"visible378.length+' of '+limit+' pictures'", "cameraRoll378(u).length+' of '+limit+' on device'")
edit(1550,'A picture stays on its camera until it syncs.', 'A picture uses a phone slot until it uploads. The original then lives in FruitCloud or Droid Link. Choose Keep on phone for offline access. Remove download frees that slot again without deleting the hosted picture.')
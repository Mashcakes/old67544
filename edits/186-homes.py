# Make the extra floor plans available without replacing an existing save's
# custom furniture or generated upper floors. The same tile checks and
# footprint sizes apply to private rooms and to Build & Buy.
before(1975,part('plans186.js'))
edit(2453,'if(!l.layout67)l.layout67=living73[l.code73][1];','''if(!l.layout67){
   const a=l.front185,v=a?.house&&!l.up67&&a.v%7<3?plans186[a.v%7+1]:null;
   l.layout67=v?.spec||living73[l.code73][1];if(v)l.style73=v.name
  }''')
edit(2016,'<b>Floor plan</b><small id="plan-hint">11 × 8 tiles</small>', '''${btn('Layouts',()=>show('plans186'),'small',false,'home')}<small id="plan-hint">11 × 8 tiles</small>''')
edit(1964,'${garageTile158()}${careShortcuts()}', '''${garageTile158()}${inHome70()?`<div class="flex" style="margin:7px 0 11px">${btn('Thermostat',()=>show('climate182'),'small',false,'sun')}${btn('Outfits & laundry',()=>show('linen79'),'small',false,'shirt')}</div>`:''}${careShortcuts()}''')
edit(286,'</style>',part('floor186.css')+'\n</style>')
before(2649,part('rooms186.js'))
edit(2690,'col=home?walls[rm.wall]:th[0],w=', 'col=home?walls[rm.wall]:th[0],resident186=home||residential186(),w=')
edit(2693,'flat(a.x,.01,a.z,TILE-.012,TILE-.012,tint(floors[k],(i+j)%2?.98:1.03))','if(resident186)floor186(a,i,j,k);else flat(a.x,.01,a.z,TILE-.012,TILE-.012,tint(floors[k],(i+j)%2?.98:1.03))')
edit(2706,'if(!home)interiorTrim(theme,w,d,col);','if(resident186)trim186(w,d,col,home);else interiorTrim(theme,w,d,col);')
edit(2652,'if(interiorProp(f,w,z,c)){tr();return}', '''if(interiorProp(f,w,z,c)){tr();return}
if(!f.prop&&(p.lot===homeId()||residential186()))fixture186(f,k,w,z,c);''')
edit(2678,"if(k==='table'&&p.lot===homeId())kitchenTable();", "if(k==='table'&&(p.lot===homeId()||residential186()))kitchenTable();")
edit(2453,"const {side,type,v,trim,sash,paver,green,n,rows,h,depth,starter,house}=a;", "const {side,type,v,trim,sash,paver,green,n,rows,h,depth,starter,house}=a;\n if(close&&l.id===homeId()&&depth>6)washLine186(w,side);")
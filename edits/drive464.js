// Debug · the vehicle in use. Bounded editors over fields the garage, tire and
// body systems already own. Panel strain is never typed in: it must add up
// with condition, so the only body action is the full reset the shop uses.
// Service, hired and unsafe vehicles are shown but not edited.
function target464(){
 const mine=car();if(mine)return mine;
 if(p.lot)return null;
 let best=null,d=12;
 for(const c of G.cars){if(c.removed||c.deck88)continue;const n=dist(p,c);if(n<d){d=n;best=c}}
 return best
}
const locked464=c=>!!(c.ai||c.response||c.patrol||c.transient||c.serviceRide||c.hire71||c.stand||unsafe289(c)||G.rideJob&&tripCar()===c);
function repair464(c){
 c.hp=c.service=100;reset435(c);delete c.rubber295;delete c.pop385;
 if(c.own)storageFor(c).clean=100
}
function drive464(o,{quick,session}){
 const c=target464();
 if(!c)return group371('No vehicle here','Sit in a vehicle, or stand outdoors within 12 m of one. Stored vehicles are under Vehicles.',action371(btn('Open Vehicles',()=>{o.tab='auto';redraw()},'small',false,'car')));
 const mine=car()===c,lock=locked464(c),ev=electric(c),pedal=footPowered(c);
 const role=c.own?'Yours':c.loan?'On loan':c.stand?'Cab stand':c.ai?'In traffic':'Not yours';
 let h=group371(esc(vehicleTag(c)),`${mine?(G.rideJob?'Riding':'Driving'):'Standing '+Math.round(dist(p,c))+' m away'} · ${role} · ${Math.round(c.hp)}% condition${pedal?'':' · '+Math.round(c.fuel)+'% '+(ev?'charge':'fuel')}.`+(lock?' A service, hired or unsafe vehicle can be read here but not changed.':''));
 const cheat=group371('Session','',session('Unlimited fuel / charge','fuel')+session('No vehicle wear','condition'));
 if(lock)return h+cheat;
 c.mods??={engine:0,tires:0,armor:0,audio:0,spoiler:false};
 h+=group371('Condition & fuel','Applies to this vehicle now. Fuel use, wear and service intervals continue from the new values.',
  pack371(c,[['hp','Condition'],...(pedal?[]:[['fuel',ev?'Charge':'Fuel']]),['service','Service'],['km','Odometer',1e7],['tune','Tuning',3]])+
  action371(quick(ev?'Full charge':'Fill tank',()=>c.fuel=100,'bolt',pedal),quick('Full repair',()=>repair464(c),'tool',!!c.flooded||inSalt(c)),quick('Stop the car',()=>{c.s=0},'close',abs(c.s)<.05),quick(ev?'Drain battery':'Run it dry',()=>c.fuel=0,'battery225',pedal)));
 h+=group371('Upgrades','Garage parts on the same 0–3 scale as the workshop.',pack371(c.mods,[['engine','Engine',3],['tires','Tire compound',3],['armor','Armor',3],['audio','Audio',3]])+toggle('Spoiler',!!c.mods.spoiler,v=>{c.mods.spoiler=v;saveTimer=39;hudTimer=0}));
 if(four295(c)){
  const w=set295(c),alert=contact295(c);
  h+=group371('Tires',`Tread in %, pressure as a share of the door-placard value, leak per hour. 0.38 or less is flat. ${alert.unsafe?'The dash warning is on.':'No tire warning.'}`,
   corners295.map((n,i)=>pack371(w[i],[['life',n+' · tread'],['air',n+' · pressure',1,0,2],['leak',n+' · leak',1,0,2]])).join('')+
   action371(quick('New set',()=>{delete c.rubber295},'check'),quick('Slow leak · front left',()=>{w[0].leak=.25;w[0].at=now()},'water'),quick('Flat · rear right',()=>{w[3].air=.3;w[3].at=now()},'close'),quick('Worn set',()=>{for(const t of w)t.life=Math.min(t.life,22)},'clock')))
 }
 const dents=(c.panels290||[]).map((n,i)=>n?zones437[i]+' '+Math.round(n)+'%':'').filter(Boolean),bent=(c.skin435?.links||[]).map((n,i)=>n>.0001?corners295[i]:'').filter(Boolean);
 h+=group371('Body & alignment',c.hp>=100&&!dents.length?'No recorded panel damage.':`${dents.join(' · ')||'General wear'}${bent.length?' · bent mount: '+bent.join(', '):''}. Clearing it here skips the workshop, parts and invoice.`,
  action371(quick('Clear body damage',()=>{c.hp=100;reset435(c)},'tool',c.hp>=100&&!dents.length&&!bent.length),btn('Body & suspension',()=>{closeAll();show('vehicles')},'small',inFacility(),'car')));
 h+=group371('Paint & cabin',c.own?'':'Cabin care is tracked for owned vehicles only.',(c.own?pack371(storageFor(c),[['clean','Cleanliness']]):'')+swatch(paints,c.col,v=>{c.col=v;saveTimer=39;redraw(true)}));
 return h+cheat
}

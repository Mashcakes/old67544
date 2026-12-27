# NPCs continue their normal schedules during shifts, sleep and longer waits.
edit(1267,'G.h+=dt;lifeTick(dt,sleeping);','G.h+=dt;if(hours>=.5)syncNPCs();lifeTick(dt,sleeping);')
edit(1169,"let other=people().find(x=>x!==a&&x!==p&&x.where===a.where&&!x.ward&&!x.down&&!x.ride);", "let peers=people().filter(x=>x!==a&&x!==p&&x.where===a.where&&!x.ward&&!x.down&&!x.ride&&!G.house.includes(x.id));let other=peers.map(x=>({x,v:(G.rels[[a.id,x.id].sort().join(':')]?.trust||0)+rnd(0,52)})).sort((x,y)=>y.v-x.v)[0]?.x;")
edit(1169,'pair.met=true;independentBond', 'pair.met=true;pair.last=now();independentBond')
edit(1169,'if(!G.flags.motives)return;', 'if(!G.flags.motives&&!G.flags.autonomy&&!G.flags.biology)return;')
edit(1169,'for(let [n,def] of Object.entries(NEEDS)){','if(G.flags.motives)for(let [n,def] of Object.entries(NEEDS)){')
edit(1169,"if(a.need[n]<36&&G.flags.autonomy){a.need[n]=rnd(63,95);if(n==='food'&&a.purse>=8){a.purse-=8;b.nutrition=cl(b.nutrition+6,0,100)}}", "if(a.need[n]<36&&G.flags.autonomy){a.need[n]=rnd(63,95);if(n==='food'){let meal=Math.round((d?.student?7:9)*localPrice(a.where));if(a.purse>=meal){a.purse-=meal;b.nutrition=cl(b.nutrition+15,0,100)}else{a.need[n]=56;b.nutrition=cl(b.nutrition+5,0,100);stress(3,a)}}}")
# Remember platonic boundaries when a passerby becomes a saved acquaintance.
before(1654,"const friendKey=a=>'platonic_'+(a.wid??(a.source||a.f.name).replace(/[^a-zA-Z0-9]/g,'_').slice(0,25));")
edit(1654,"a.noContact||a.memory||r.justFriends", "a.noContact||a.memory||r.justFriends||!knownActor(a)&&G.cool[friendKey(a)]")
edit(1654,"if(!knownActor(a)&&!staff&&['number','flirt'].includes(reply))", "if(reply==='friends'&&!knownActor(a))G.cool[friendKey(a)]=1;\n if(!knownActor(a)&&!staff&&['number','flirt'].includes(reply))")
edit(1654,"line:staff?'Just let me know", "line:reply==='friends'?'Of course. Thanks for being honest with me.':staff?'Just let me know")
edit(849,"r.met=true;r.memories=1;", "r.justFriends=!!G.cool[friendKey(w)];r.met=true;r.memories=1;")
edit(1788,'if(!compatible({f:p.f},{f}))', "if(G.cool[friendKey(w)]||!compatible({f:p.f},{f}))")
edit(1506,"if(f.orientation!=='none')f.orientation=", "if(!current()?.arg?.choseInterest&&f.orientation!=='none')f.orientation=")
edit(1526,"orientations,v=>f.orientation=v", "orientations,v=>{o.choseInterest=true;f.orientation=v}")
# Don't repeatedly victimize the same shop or recruit an NPC mid-conversation.
edit(2432,"return !!a&&a!==p&&!a.gone", "return !!a&&a!==p&&a!==incoming?.a&&!a.gone")
edit(2432,"let store=entrances.find(l=>distanceToLot(p,l)<10", "let store=entrances.find(l=>G.cool['storeEvent'+l.id]!==G.day&&distanceToLot(p,l)<10")
edit(2432,"if(s.store)affectShelves(s.store);", "if(s.store){G.cool['storeEvent'+s.store.id]=G.day;affectShelves(s.store)}")
edit(2423,"const canHaveTheft=l=>l&&!l.private", "const canHaveTheft=l=>l&&G.cool['storeEvent'+l.id]!==G.day&&!l.private")
edit(2423,"affectShelves(l);queueReport(s.event)", "G.cool['storeEvent'+l.id]=G.day;affectShelves(l);queueReport(s.event)")
edit(2435,"return panel(esc(m.title),'Westgate Athletics · '+label", "return panel(m.rounds>3?esc(m.title.split(' · ')[0]):esc('Practice · '+sportNames[m.sport]),'Westgate Athletics · '+label")
before(286,"""
.listrow>div.portrait{flex:0 0 46px}
#panel[data-screen=timing]:has(#court-view) h1{font-size:clamp(21px,4.7vw,28px);line-height:1.04}
#panel[data-screen=timing] #court-view+#timing{margin:17px 0}
body:has(#overlay:not([hidden]) #court-view) #toast{display:none}
@media(min-width:1080px){body:has(#overlay:not([hidden]) #panel.narrow) #toast{top:28px;right:22px;left:auto;transform:none;width:min(270px,calc(50vw - 312px));justify-items:end}}
@media(max-width:600px){.listrow>div.portrait{flex-basis:38px;height:38px}.plan-invite .between{flex-wrap:wrap}.citations .listrow>.flex{justify-content:flex-start}}
""")

// Chat history lives with the simulated line. Do not copy local drafts,
// device links or preferences through cloud backups and trade-ins.
function media305(x){return {photo:text(x?.photo,'',90),site:text(x?.site,'',42),post:text(x?.post,'',40)}}
function load305(x,pc){
 const prefs=k=>[...new Set(arr(x?.[k]).filter(v=>typeof v==='string'&&v.length<=110))].slice(-24);
 const drafts=arr(x?.drafts).filter(v=>v?.to&&v?.by).slice(-16).map(v=>({by:text(v.by,'',30),to:text(v.to,'',30),body:text(v.body,'',160),...media305(v)}));
 return {pins:prefs('pins'),quiet:prefs('quiet'),relay:pc&&own(handsetModels,x?.relay)?x.relay:'',drafts}
}
function stamp305(v){
 if(!v?.peer305||!v?.owner305)return {};
 const out={peer305:text(v.peer305,'',30),owner305:text(v.owner305,'',30)};
 if(v.out){out.seen305=num(v.seen305,0,0,2400000);out.media305=media305(v.media305)}
 return out
}
const line305=v=>!v.owner305||v.owner305===p.id;
const unread305=()=>G.messages.filter(v=>line305(v)&&!v.read).length;
const signal305=()=>handUnit().data.found121<=now()&&handUnit().data.charge>=1;
const identity305=name=>p.id+':'+name;
const tagged305=(u,k,name)=>u.data.chat305[k].includes(identity305(name));
function tag305(u,k,name){
 const key=identity305(name),d=u.data.chat305,all=d[k];
 if(!all.includes(key)&&k==='pins'&&all.filter(v=>v.startsWith(p.id+':')).length>=4)return toast('Unpin a conversation first.');
 d[k]=(all.includes(key)?all.filter(v=>v!==key):[...all,key]).slice(-24);saveTimer=38;redraw(true)
}
function bridge305(u){
 const phone=handUnit();if(!u.pc)return signal305()?'':'Charge or recover your phone.';
 const os=phone.model.os,line=u.model.line;
 if(net269(u)==='Offline')return 'Connect this computer to relay texts.';
 if(!signal305())return 'Charge or recover the active phone.';
 if(line!=='WinBox 11'&&os!==osOf43(u))return line==='MacFruit OS'?'A FruitPhone is required.':'A DroidOS phone is required.';
 if(u.data.chat305.relay!==phone.id)return 'Link '+phone.model.n;
 return ''
}
function pair305(u){
 const a=u.data.chat305,phone=handUnit(),why=bridge305(u);
 if(why&&!why.startsWith('Link '))return toast(why);
 const disconnect=!why;
 confirmBox(disconnect?'Disconnect Messages?':'Link '+phone.model.n+'?',disconnect?'Only service notices will remain visible here. Drafts stay on this computer.':u.model.n+' will access personal texts and send through this phone while it is charged, connected and on your line. Device drafts stay separate.',()=>{
  if(handUnit().id!==phone.id||G.modern.pc!==u.id||!usable300(u))return back();
  a.relay=disconnect?'':phone.id;saveTimer=39;back()
 },disconnect?'Disconnect':'Link phone')
}
function person305(name){return people().find(a=>a!==p&&a.f.name===name)}
function known305(v){return !!v.peer305||!!person305(v.from)}
function visible305(u){const why=bridge305(u);return G.messages.filter(v=>line305(v)&&(!why||!known305(v)))}
function draft305(u,a){return u.data.chat305.drafts.find(t=>t.by===p.id&&t.to===a?.id)}
function saveDraft305(u,a,value){
 const d=u.data.chat305;d.drafts=d.drafts.filter(v=>v.by!==p.id||v.to!==a.id);
 if(value&&(value.body||value.photo||value.site||value.post))d.drafts.push({to:a.id,by:p.id,body:(value.body||'').slice(0,160),...media305(value)});
 d.drafts=d.drafts.slice(-16);saveTimer=38
}
function openThread305(a,link=''){
 const u=client305(current()?.arg||{});
 if(link&&canSend(a)&&!bridge305(u))saveDraft305(u,a,{body:draft305(u,a)?.body,post:link});
 const arg={from:a.f.name,pc:u.pc};if(current()?.id==='thread'&&u.pc)replace('thread',arg);else show('thread',arg)
}
const waiting305=a=>G.town.texts.find(v=>v.to===a.id&&v.owner===p.id);
const photo305=v=>v?.photo&&net36().album.find(t=>t.caption===v.photo);
const site305=v=>v?.site&&own(L,v.site)&&publicStop(L[v.site])?L[v.site]:null;
const link305=v=>v?.post&&feed43().find(t=>t.id===v.post&&!t.story&&!t.friends);
function canType305(a){
 if(!canSend(a))return 'Not available for messages right now.';
 if(G.cool['text_'+p.id+'_'+a.id]>now()&&!waiting305(a))return 'Give them a moment before texting again.';
 if(waiting305(a)&&G.messages.filter(t=>t.out&&t.owner305===p.id&&t.peer305===a.id&&!t.seen305).length>=3)return 'Delivered. Wait for a reply to keep chatting.';
 return ''
}
function transmit305(u,a,suggestion){
 if(client305(current().arg).data!==u.data||bridge305(u)||canType305(a))return redraw(true);
 const state=suggestion?{}:draft305(u,a),body=(suggestion||state?.body||'').trim().slice(0,160),media=media305(state);
 const photo=photo305(media),site=site305(media),post=link305(media);
 if(media.photo&&!photo||media.site&&!site||media.post&&!post)return toast('This attachment is no longer available. Remove it first.');
 if(!body&&!photo&&!site&&!post)return;
 const t=body||(photo?'Photo':site?site.n:'Shared a Loop post');
 const kind=/here for you|checking in|okay|thinking of you|sorry|hope|feel better/i.test(t)?'kind':photo||site||post||/thought|think of you|look at/i.test(t)?'share':'ask';
 G.messages.push({from:a.f.name,day:G.day,hour:G.h,t,owner305:p.id,peer305:a.id,out:true,read:true,media305:media,seen305:0});
 if(G.messages.length>60)G.messages.shift();
 if(!suggestion)saveDraft305(u,a);
 const pending=waiting305(a),busy=isOnDuty(a),late=G.h>=22||G.h<7;
 const wait=late?mod(7.5-G.h,24):busy?cl(mod((DEF[a.id]?.end||18)-G.h,24),.1,8):0;
 if(pending){pending.kind=kind;pending.at=Math.max(pending.at,now()+.035)}
 else G.town.texts.push({owner:p.id,to:a.id,at:now()+wait+rnd(.066,.31),kind});
 G.cool['text_'+p.id+'_'+a.id]=now()+.08;useHands('texting',1.36);useCharge(handUnit(),photo?.18:.037);
 current().arg.plus305=false;saveTimer=39;hudTimer=0;redraw()
}
function readBy305(a,v){
 let last;
 for(const t of G.messages)if(t.out&&t.peer305===a.id&&t.owner305===v.owner&&!t.seen305){t.seen305=Math.min(v.at,now());last=t}
 return last
}
function personal305(a,t,low,like){
 if(!t||low)return '';
 const s=t.t.toLowerCase(),m=t.media305||{},where=site305(m),friend=relation(a.id).trust>25,busy=isOnDuty(a);
 if(where)return 'Got the pin for '+where.n+'. '+(busy?'I’ll check it out after work.':friend?'We should go together sometime.':'Thanks for the directions!');
 if(m.photo)return friend?'Love this shot! Send me the next one too.':'Nice photo! Where was this?';
 if(m.post)return 'I saw that on Loop too. '+(friend?'You know what I like.':'Thanks for sending it!');
 if(/\b(thanks|thank you|thx)\b/.test(s))return friend?'Anytime. You’d do the same for me.':'No problem!';
 if(/\b(hang out|meet up|lunch|dinner|coffee|free later|weekend)\b/.test(s))return busy?'Still on the clock. Maybe after work?':friend?'I’d like that. Send me an invite when you pick a time.':'Maybe! Let’s talk about it when I see you.';
 if(/\b(weather|raining|sunny|forecast)\b/.test(s))return G.weather==='Rain'?'Still raining here. Staying in for now.':'Looks '+G.weather.toLowerCase()+' out here. How about your side of town?';
 if(/\b(sorry|my bad)\b/.test(s))return relation(a.id).tension>6?'Thanks for saying that. Can we talk about it in person?':'Don’t worry about it. We’re good.';
 if(/\b(hello|hi|hey|sup|howdy|morning)\b/.test(s))return busy?'Hey! On a quick break. What’s up?':friend?'Hey '+shortName(p)+'! I was just thinking about you.':'Hey! Just catching up on some '+like+'. How’s it going?';
 if(/\b(good night|night|gn)\b/.test(s))return G.h<11?'Just saw this. Hope you slept well!':'Night! Get some rest.';
 return ''
}

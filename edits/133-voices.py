# Read exactly one existing in-world cue. Voices never advance a conversation,
# mutate a character, pick a reply, simulate an activity, or generate text.
after(677,part('cues133.js'))
after(680,'const words133='+part('spoken132.json')+';\n'+part('bank133.js')+'\n'+part('speech133.js'))
edit(719,'motor80(c,T,active);','speechTick133(active);motor80(c,T,active);') if 'motor80(c,T,active);' in src[718] else edit(716,'motor80(c,T,active);','speechTick133(active);motor80(c,T,active);')
edit(719,'return {init,volume,play,tick,names,listen,','return {init,volume,play,tick,preview132,names,listen,')
edit(719,'const g=checkVoice109=graph98(ctx,master,d);', 'auditionPanel133=current();const g=checkVoice109=graph98(ctx,master,d);')
edit(719,"if(!await voices103())return toast('The vocal samples could not load.');if(source!==current())return;", "if(!await voices103())return toast('The vocal samples could not load.');if(source!==current()||opt.muted)return;")
edit(1535,"color:'Colors',motion:'Motion'", "color:'Colors',motion:'Motion & voice'")
edit(2423,"if(t==='plan'||t==='daily'){b+=expectingLink();", "if(t==='plan'||t==='daily'){if(t==='daily')b+=mercy96()?voiceService132():tile('music','Voice clinic','Therapy and register · Mercy General',()=>openMap('clinic'));b+=expectingLink();")
edit(1654,'if(farewell)toast(shortName(d.a)', 'if(farewell){farewell133={actor:d.a,line:farewell,until:worldTime+2.3}}\n if(farewell)toast(shortName(d.a)')
edit(1497,'G=g;p=G.people[G.active];','G=g;p=G.people[G.active];farewell133=null;')

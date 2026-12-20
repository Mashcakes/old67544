# The summary and the count are spans too. Keep the old avatar styling
# off the two lines of text in the Calendar and meetup inboxes.
edit(286,'.thread-row>span{', '.thread-row>span:first-child{')
edit(286,'.thread-row.unread>span{', '.thread-row.unread>span:first-child{')
# A follow-up already gets an immediate response. It must not also enqueue
# a check-in reply. Both sides belong to the current resident's line.
edit(1654,'function afterReply(m,kind){', '''function sentText(a,t){
 msg(a.f.name,t);Object.assign(G.messages.at(-1),{out:true,read:true,peer305:a.id,owner305:p.id,seen305:now()});useHands('texting',2.4)
}
function afterReply(m,kind){''')
edit(1654,"saveTimer=37;redraw(true);toast('Reply sent to '","Object.assign(G.messages.at(-1),{peer305:a.id,owner305:p.id});saveTimer=37;redraw(true);toast('Reply sent to '")
edit(1580,'plans=myPlans().length,updates=recentReplies();',"plans=myPlans().length,updates=bridge305(u)?'':recentReplies();")
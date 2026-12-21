// The fourth beat is a real handoff. The first two tasks affect what the
// next person inherits. The normal three priorities still grade the shift.
const tasks113={
 cooking:['counter','Last order','stir','The ticket lists a substitution, but the delivery bag has the regular order.','Read the ticket back','Remake it together','You match both labels and replace the bag.','The kitchen confirms the change.'],
 drive:['desk','Route change','notes','A delivery came back with a second address on the label.','Check the dispatch log','Call the next driver','The customer’s update is in the log.','A driver makes room on the afternoon route.'],
 logic:['desk','Booking conflict','desk','Two names are down for the last appointment.','Review the timestamps','Ask for a second desk','One of the bookings was moved yesterday.','A teammate offers to take the second visitor.'],
 body:['counter','Equipment check','packUp','The next group needs equipment that hasn’t come back.','Check returns','Arrange a swap','It’s in the returns bin.','A teammate lends you a set.'],
 art:['desk','Final proof','notes','A contributor is missing from the credits. The client is waiting.','Check the original notes','Review with a partner','You find the full name in the draft.','Your teammate confirms the spelling.'],
 mechanic:['counter','Second opinion','notes','The customer’s receipt doesn’t match the work order.','Reconcile the parts list','Ask for a joint review','A returned item was still on the bill.','You both sign off on the correction.'],
 cleaning:['shelf','Missing supplies','packUp','The last sealed box is missing from the shelf.','Check the stock card','Ask the other team','A second box arrived this morning.','The next crew shares a spare.'],
 social:['counter','A long wait','speaking','A visitor has been in the wrong line for half an hour.','Walk them through it','Call another desk','You sort the paperwork together.','A coworker takes the next person.']
};
function addTask113(s){
 const a=lead50(s.site),person=a&&a.lot===p.lot?shortName(a):'Shift desk';
 const email=s.site==='airwave'||s.site==='liveHall',t=(email?['stereo','Show notes','notes','The running order is missing the last performer.','Check the set list','Ask the sound team','The closer is listed on the back.','The engineer confirms the final cue.']:tasks113[s.k]||tasks113.social).slice();
 s.ticket113={person,task:t};s.tasks.splice(2,0,t)
}
function prepareTask113(s){
 const a=s.ticket113,t=a.task,load=p.workbook.load,win=s.calls.filter((v,i)=>v===s.brief.targets[i]).length;
 a.team=load>=54||win===0||s.brief.key===1||s.brief.key===3;
 const prefix=load>=54?'You’re tired. A colleague offers to help. ':win===0?'The team needs a quick hand. ':a.team?'Someone is shadowing you. ':'You have time to double-check. ';
 t[3]=prefix+t[3];
 if(a.team&&!win)t[6]+=' The queue grows.';
 if(!a.team&&win===2)t[7]+=' They have to leave their station.'
}
function handOff113(s,n){
 const o=s.ticket113,t=o.task;s.handled113=n===Number(o.team);
 const note=s.handled113?'Ready for handoff.':'Leave a note for the next team.';
 s.note113='Day '+s.day+' · '+t[1]+' — '+(t[6+n]||'Deferred.')+' '+note;
 if(s.handled113)stress(-3);else changeNeed({energy:-2});
 s.tasks[3][3]=note+' '+s.tasks[3][3]
}
const reasons149={
 Cars:'My first car had a door that only opened from the outside. Fixing it felt better than passing my road test.',
 Music:'I heard a band rehearsing through a kitchen wall. Three notes, over and over. I stayed until they got it right.',
 Art:'I started drawing the people at my bus stop. I still get the faces wrong, but I know every pair of shoes.',
 Cooking:'I wanted to make the soup we used to have on birthdays. Three tries later the whole kitchen smelled like home.',
 Sports:'I was always the last pick. One day somebody saved me a spot, so that’s what I do now.',
 Nature:'I had a bad week. Went down to the water at six in the morning and watched a heron outfish everybody.',
 Books:'I picked one up to kill time in a waiting room. Forgot to listen for my name.',
 Fashion:'Somebody taught me to put pockets in things. Suddenly I had opinions about every jacket I owned.',
 Travel:'I once got off a train one stop early. Best breakfast of my life. I still take the long way when I can.',
 Games:'My neighbor taught me on a rainy day. Swore the game was fair. Took me two years to beat her.',
 Dance:'I used to count every step. Then one night the song ended and I realized I’d forgotten to count.',
 Gardening:'Someone gave me a dying basil plant. Two good leaves came in and I was hooked.',
 Photography:'I found an old picture of our street. Half the shops are gone now. I don’t want to forget the rest.',
 Volunteering:'A stranger brought us groceries when things were tight. I still think about that.',
 Theater:'I held a door open in a school play. No lines, but I got to hear the audience laugh every night.',
 Wellness:'I kept telling myself I’d slow down tomorrow. One day I actually did.'
};
function work149(d,low){
 const a=d.a,def=DEF[a.id],where=L[a.job?.id]||L[def?.work];
 if(a.id==='vance'&&d.busy)return personalLine(a)||def.tip;
 if(a.role==='Staff')return low?'Somebody called out. I’ve been covering since this morning.':'Busy enough to make the time fly. What can I get you?';
 if(def?.student)return low?'I keep reading the same paragraph. I think that’s my cue to take a break.':(def.major?'I’m studying '+def.major+' at Westgate. ':'I’m at Westgate. ')+(d.r.trust>15?'I could use a study buddy, honestly.':'I’m learning which library chairs squeak.');
 if(a.f.background!=='new'&&tradeStories113[a.f.background])return history113(a);
 if(where)return (d.busy?'I’m on the clock at ':'I work at ')+where.n+'. '+(low?'It’s been a long shift. My feet are done.':d.busy?'I’ve got a minute before the next rush.':'The best part? I know half the neighborhood by name.');
 if(d.known)return history113(a);
 return low?'Mostly trying to catch a break between shifts. How about you?':'A little of everything. I’d love to find something closer to home.'
}
function joke149(d){
 if(!p.lot&&G.weather==='Rain')return ['Good news. I finally found a car wash that’s free.','Does it do the inside too, or did you remember to close the windows?','Laughed about the rain'];
 if(p.lot===homeId())return ['I cleaned the apartment. Nobody open that closet.','Too late. Your laundry just asked me for its own room.','Traded laundry jokes'];
 if(DEF[d.a.id]?.student||G.uni?.enrolled)return ['I made a study playlist. Two hours on the playlist, six minutes studying.','Six minutes? Look at you getting ahead.','Shared a study break'];
 if(p.f.background==='kitchen'||p.lot==='diner')return ['I tried to make dinner from scratch. The smoke alarm gave me a standing ovation.','Remind me to bring dessert. And dinner.','Laughed about dinner'];
 if(G.day%2===0||p.f.likes.includes('Sports'))return ['My favorite workout? Running late and jumping to conclusions.','You’re leaving out the part where we stretch the truth.','Traded workout jokes'];
 return ['I took the scenic route here. Twice. My GPS is still judging me.','Mine just sighs and says, fine, we’ll go your way.','Laughed about getting lost in Palmera']
}
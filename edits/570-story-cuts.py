# A seeded production is compiled once when a screen opens it. Keep the
# lineup, the advertised case, the two actors, the clock and the original
# release key. Never re-roll an outcome on frame, seek or re-tune.
after(1580,part('stories570.js')+'\n'+part('founders570.js'))
section(1580,' }else if(m.vault189==null){\n  // A bridge between the two cases', ' timeCut569(m)', '''  founders570(m)
 }else if(m.vault189==null)stories570(m);
 if(m.vault189===0||m.vault189===2)m.same570=true;''')
# A genre episode is one story. Don't prepend the unrelated case from
# the end of the deck, then forget about it as soon as we change rooms.
section(1580,' // Never repeat a case during a series.', ' const lead=intro.concat(card.slice(1,5))', ''' const card=deck[index].split('|');
 const intro=index===0?d.opening.split('|'):[];''')
section(1580,'const bridges192=[','function cut192(m){','')
edit(1580,'const mood=m.vault189!=null?moods193[m.vault189]:stories69[m.id].mood,act=beat>=m.at69?2:beat>=n*.34?1:0;', '''const mood=m.vault189!=null?moods193[m.vault189]:stories69[m.id].mood;
 const act=m.cut189?Number(beat>=m.cut189[0])+Number(beat>=m.cut189[1]):beat>=m.at69?2:beat>=n*.34?1:0;''')
# The radio booth and the motel dialogue are played in continuous time.
# Use reverse coverage, not a second, unrelated room for a reply.
edit(1580,"if(m.vault189===0){if(k===1)return inside('airwave',.01,-.53);return null}", "if(m.vault189===0)return null;")
edit(1580,"if(m.vault189===2)return k===1?inside('motel',.153):front('motel',k?-2.84:1.93);", "if(m.vault189===2)return inside('motel',.153);")
edit(1580,"if(m.id===1)return k===1?(m.ep===1?inside('freight',-.27):inside('library',.17)):pier();", "if(m.id===1){if(m.ep===2)return k===0?inside('library',.17):pier();return k===1?(m.ep===1?inside('freight',-.27):inside('library',.17)):pier()}")
edit(1580,'else{studio193(m,act,t);booth200(m,t)}', 'else{studio193(m,m.ep===1?1:0,t);booth200(m,t)}')
edit(1580,'walk=s.act===0&&i?', 'walk=m.same570?0:s.act===0&&i?')
edit(1580,'-.151*Number(s.act===2)*s.v', '-.151*Number(s.act===2&&!m.same570)*s.v')
# When the archive dialogue continues across all three shot groups,
# place breaks around the program instead of bisecting the conversation.
edit(1580,'const boundaries=news?[4]:m.cut189;', 'const boundaries=news?[4]:m.same570?m.series?[0]:[0,n]:m.cut189;')
edit(1580,'const heading=b?"Back to "+m.title:m.news100?', '''const heading=b?(b.boundary===m.beats69?'Up next · '+a.next:b.boundary?'Back to '+m.title:'Next · '+m.title):m.news100?''')

# Build 38: the 463 review exposed map directions hidden by phone notifications.
edit(286,'</style>',part('notice463.css')+'\n</style>')
# Collapse identical notices while visible. Keep the full wording and short queue,
# with a single line of notifications on a small touchscreen, newest first.
edit(729," $('toast').append(m);", """ const stack=$('toast');
 if([...stack.children].some(t=>t.textContent===m.textContent&&t.style.opacity!=='0'))return;
 stack.append(m);""")

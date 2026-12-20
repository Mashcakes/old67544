# Three chapters advance on the existing activity clock. The program, street
# scene and guide agree on where the party is, even on a late arrival.
after(1654,part('celebrations298.js'))
before(2493,part('lights298.js'))
edit(2776,'drawCommunityOfficer();','drawCommunityOfficer();if(!watching)outdoors298();')
edit(2707,'if(home){','if(home){\n if(!watching)festoon298(w,d);')
edit(2744,'syncPerspective();if(!watching&&myCall201())', 'syncPerspective();if(!watching&&p.q[0]?.live?.fair297&&view298(p.q[0]))return;if(!watching&&myCall201())')
edit(1549,'On site, use R to join the program.', 'On site, use R to join the program. From a holiday page, choose Decorate home. Put up lights or pennants from inside your home up to three weeks early. Your household keeps the kit after the holiday.')
edit(286,'</style>',part('decor298.css')+'\n</style>')

def swap669(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
# 669 · The title is one word. Same letter shapes as before, one line, with
# the sun going down through it: cream sky above, a waterline, orange below.
import re
n0=[n for n,row in enumerate(src) if 'id="wordmark"' in row];assert len(n0)==1
n1=next(n for n in range(n0[0],len(src)) if src[n].startswith('</svg>'));keep=[row for row in src[n0[0]:n1] if re.match(r'<path id="g[PALERA]"',row)]
W='<use href="#gP"/><use href="#gA" x="83"/><use href="#gL" x="176"/><use href="#gM" x="254"/><use href="#gE" x="366"/><use href="#gR" x="450"/><use href="#gA" x="540"/>'
src[n0[0]]='<svg id="wordmark" viewBox="0 0 700 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Palmera">'
body=['<defs>']+keep+['<path id="gM" d="M0 0H31L52 62 73 0H104V120H76V54L58 104H46L28 54V120H0Z"/>',f'<g id="palm669">{W}</g>',
'<linearGradient id="sky669" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ffe2b8"/></linearGradient>',
'<linearGradient id="sea669" x2="0" y2="1"><stop stop-color="#ff9a4c"/><stop offset=".55" stop-color="#ff6b3a"/><stop offset="1" stop-color="#d93f45"/></linearGradient>',
'<clipPath id="up669"><path d="M-20 -20H680V69Q600 61 520 69T360 69 200 69 40 69L-20 69Z"/></clipPath>',
'<clipPath id="low669"><path d="M-20 76L40 76Q120 68 200 76T360 76 520 76 680 76V140H-20Z"/></clipPath>','</defs>',
'<g transform="translate(34 47) rotate(-3.500) skewX(-9)">',
'<use href="#palm669" transform="translate(-3 9)" fill="#140d1b" stroke="#140d1b" stroke-width="6"/>','<use href="#palm669" transform="translate(-1.500 4)" fill="#7d2431"/>',
'<g clip-path="url(#up669)"><use href="#palm669" fill="url(#sky669)"/></g>','<g clip-path="url(#low669)"><use href="#palm669" fill="url(#sea669)"/></g>','</g>']
for i in range(n0[0]+1,n1):src[i]=''
src[n0[0]+1]='\n'.join(body)
swap669('<div class="edition"><b>★</b> PALMERA CITY <b>★</b></div>','')
swap669('<title>OUT ON PAROLE — Palmera City</title>','<title>Palmera</title>')
swap669("PALMERA CITY / ID 0816","PALMERA / ID 0816")
swap669("$('scratch').setAttribute('d',d);","$('scratch')?.setAttribute('d',d);")

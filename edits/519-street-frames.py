# 519 · Stabilise the clear-weather horizon. Keep the live renderer and all
# the city's geometry. Only immediate, non-reflected triangles consume a
# scratch point. Canvas faces and mirror clipping can retain their arrays.
section(2336,'// Adapt the far fog edge','function horizon139(){',part('cadence519.js'))
edit(1496,'strike515=flinch515=null;', 'strike515=flinch515=null;reset519();')
edit(1536,'Shorten distant scenery when frames slow down.', 'Ease the far horizon in sustained slow frames. Turn off for full distance. Weather still affects visibility.')
edit(1475,'city traffic life settings teleport travel weather forecast rain town calendar bias autonomy accident clock change day schedules events', 'city traffic life settings teleport travel weather forecast rain town calendar bias autonomy accident clock change day schedules events fps frame time performance visibility')
edit(1475,'html=`<div class="debug-split"><div><h3>Location</h3>', 'html=panel519()+`<div class="debug-split"><div><h3>Location</h3>')
edit(3148,'pace139(ts-lastFrame);', 'const sample519=pace139(ts-lastFrame);')
edit(3151,'if(!ui.length&&!document.hidden){const game=liveMatch();', 'if(sample519)timing519.mark=performance.now();\nif(!ui.length&&!document.hidden){const game=liveMatch();')
after(3151,'if(sample519)timing519.sim=performance.now()-timing519.mark;')
edit(3156,'drawWorld();renderDelay=', '''if(sample519)timing519.mark=performance.now();
drawWorld();
if(sample519&&!ui.length&&!p.lot){timing519.draw=performance.now()-timing519.mark;timing519.pending=true}
renderDelay=''')
# Preserve the exact colour, winding, glow and vertex order, without allocating
# one array per face just to walk it twice. Static meshes take the old path.
line(2306,'''function quad(a,b,c,d,col,k=1,e=0){
 if(!stream68||plane122||!glReady)return polygon([a,b,c,d],col,k,e);
 const shade=rgb(col),r=shade[0]*k,g=shade[1]*k,l=shade[2]*k,t=veil304||e;
 triangle68(a,b,c,r,g,l,t);triangle68(a,c,d,r,g,l,t)
}''')
before(2300,'''const points519=Array.from({length:64},()=>[0,0,0]);
// The caller finishes all faces of one primitive before the next starts.
function point519(i,x,y,z){
 if(stream68&&!plane122&&glReady&&i<points519.length)out507=points519[i];
 return pt(x,y,z)
}''')
# Give adjacent rings of an oval disjoint locations. Don't pool wheel bands:
# they can be re-used across other, nested drawing operations.
def points519(n,keys,anchor=''):
    text=src[n-1];i=text.index(anchor) if anchor else 0
    for k in keys:
        i=text.index('pt(',i)
        call='point519('+str(k)+','
        text=text[:i]+call+text[i+3:];i+=len(call)
    line(n,text)
points519(2307,range(4),'function flat(')
points519(2310,range(4),'let l=pt(')
points519(2311,range(4,8),'L=pt(')
points519(2317,['i'],'let ps=[];')
points519(2320,range(4),'for(let i=0;i<n;i++)')
points519(2323,['2*i','2*i+1'],'let a=[],b=[];')
points519(2330,['2*i','2*i+1'],'for(let i=0;i<n;i++)')
points519(2334,['2*i+(j&1)'],'let prev=null;')
points519(2453,range(4),'function panel185(')
points519(2453,range(4),'function facadeType(')

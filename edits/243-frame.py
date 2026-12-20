# Keep every AI tick, collision test, visibility range and mesh. All city
# indices fit the 256-cell stride (same grid as the moving broad phase).
edit(533,'dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)', 'dist=(a,b)=>{const x=a.x-b.x,z=a.z-b.z;return Math.sqrt(x*x+z*z)}')
edit(2247,'solidGrid={}', 'solidGrid=[]')
for n in (2383,2842):edit(n,"solidGrid[i+','+j]",'solidGrid[(i+96)*256+j+96]')
edit(2387,"solidGrid[Math.floor(x/32)+','+Math.floor(z/32)]",'solidGrid[(Math.floor(x/32)+96)*256+Math.floor(z/32)+96]')
edit(2842,'for(let [x,z] of [[A.cs,A.sn],[A.sn,-A.cs],[B.cs,B.sn],[B.sn,-B.cs]]){', '''for(let axis=0;axis<4;axis++){
  const side=axis<2?A:B,x=axis&1?side.sn:side.cs,z=axis&1?-side.cs:side.sn;''')
edit(2842,'for(let fleet of others?[others]:[G.cars,police])for(let b of fleet){','for(let j=0;j<(others?1:2);j++)for(const b of others||(j?police:G.cars)){')
edit(2842,'const table=new Map(),used=[],scratch=[];', 'const table=new Map(),used=[],scratch=[],empty=[];')
edit(2842,'for(let i=Math.floor((x-r)/32);i<=right;i++)for(let j=bottom;j<=top;j++){', '''const left=Math.floor((x-r)/32);
  if(left===right&&bottom===top)return table.get(left*256+bottom)||empty;
  for(let i=left;i<=right;i++)for(let j=bottom;j<=top;j++){''')
edit(2842,'if(peopleToo)for(const g of [G.officers||[],walkers,Object.values(G.people)])for(const a of g)if(!a.lot&&!a.ride&&!(a===p&&live134()))crowd139.add(a);', '''if(peopleToo){
  for(const a of G.officers||[])if(!a.lot&&!a.ride)crowd139.add(a);
  for(const a of walkers)if(!a.lot&&!a.ride)crowd139.add(a);
  for(const k in G.people){const a=G.people[k];if(!a.lot&&!a.ride&&(a!==p||!live134()))crowd139.add(a)}
 }''')
# Static vertex layouts are immutable. Share each one between world, mirrors
# and off-screen photos; unbind before streaming actors or drawing lights.
before(2255,'let arrays243=null;')
edit(2277,'dynamicBuffer=gl.createBuffer();','dynamicBuffer=gl.createBuffer();arrays243=gl.getExtension("OES_vertex_array_object");')
edit(2357,'let packed=false;', 'let packed=false,bound243=false;')
edit(2357,'  gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);','''  if(arrays243&&stat&&m.va243){
   arrays243.bindVertexArrayOES(m.va243);bound243=true;
   gl.drawElements(gl.TRIANGLES,range139(m),gl.UNSIGNED_SHORT,0);continue
  }
  if(bound243){arrays243.bindVertexArrayOES(null);bound243=false}
  if(stat&&arrays243&&(m.va243=arrays243.createVertexArrayOES())){
   arrays243.bindVertexArrayOES(m.va243);bound243=true;
   gl.enableVertexAttribArray(loc.pos);gl.enableVertexAttribArray(loc.col);gl.enableVertexAttribArray(loc.glow)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);''')
edit(2357,' if(packed)gl.uniform1f(loc.units139,1);', ' if(bound243)arrays243.bindVertexArrayOES(null);\n if(packed)gl.uniform1f(loc.units139,1);')
# A closed preview used to retain its game through observer callbacks.
edit(1580,'function mount209(root){\n observer209?.disconnect();cancelAnimationFrame(request209);', '''let surface243=null;
function detach243(root){
 if(root&&root!==surface243)return;
 observer209?.disconnect();observer209=null;surface243=null;
 if(request209)cancelAnimationFrame(request209);request209=0
}
function mount209(root){
 detach243();surface243=root;''')
edit(1580,"if(el.classList.contains('vod191'))el.replaceChildren();", "if(el.classList.contains('vod191')){detach243(el);el.replaceChildren()}")
edit(1580,"if(m.menu191==='episodes')mount209(el);", "if(m.menu191==='episodes')mount209(el);else detach243(el);")
edit(1441,'el.dataset.screen=u.id;', 'detach243(el);el.dataset.screen=u.id;')
edit(1450,'leavePreview();ui=[];', "detach243($('panel'));leavePreview();ui=[];")
for n in (1492,1497):edit(n,'resetLook();', '''detach243();handlers=[];resetLook();''')
edit(2250,'rgbCache.set(c,r);','if(rgbCache.size>=8192)rgbCache.delete(rgbCache.keys().next().value);rgbCache.set(c,r);')
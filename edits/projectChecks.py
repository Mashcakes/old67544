"""Stage 343: the Project section of the debug menu and the zips it saves.
Run after `npm run build`:   python3 -u edits/projectChecks.py
Checks the menu's claims against the files actually downloaded, and those against the workspace.
"""
import json, hashlib, zipfile, re
from check import *
TOP='out-on-parole-project/'
info=json.loads(Path('dist/out-on-parole-project.json').read_text())
mb=lambda n:f'{n/1048576:.1f} MB'
def ok(name,cond,detail=''):
 print('PASS' if cond else 'FAIL','·',name,detail,flush=True)
 if not cond:errors.append(name)
def panel(page):return re.sub(r'\s+',' ',page.inner_text('#panel'))
picture=lambda rel:rel.startswith('art/') or re.fullmatch(r'before\d*\.png',rel) or re.fullmatch(r'edits/[^/]+\.(png|jpe?g)',rel,re.I)

# 1. Hosted game, before a life is chosen: the first debug page leads to the section.
page=openGame((1280,720),debug=True);asked=[];page.on('request',lambda r:asked.append(r.url.split('city.test/')[-1]))
sim(page,"show('debug',{})");page.wait_for_timeout(300)
ok('first debug page offers Project files','Project files' in panel(page))
page.get_by_role('button',name='Project files',exact=False).first.click();page.wait_for_timeout(1200)
text=panel(page);full=info['packs'][0]
ok('claims shown match the build record',all(s in text for s in [info['label'].replace('Version ',''),f"{full['files']:,}",mb(full['unpacked']),mb(full['bytes'])]+[g['name'] for g in full['groups']]),text[:0])
ok('both downloads are offered',all(f"Download · {mb(k['bytes'])}" in text for k in info['packs']))
page.screenshot(path='/tmp/project343.png')  # not into edits/: the zips must match the workspace

# 2. Each download: the saved file is the published one, and holds what the menu said.
names={}
for k in info['packs']:
 with page.expect_download(timeout=90000) as d:page.get_by_role('button',name=f"Download · {mb(k['bytes'])}",exact=True).click()
 got=Path(d.value.path()).read_bytes();z=zipfile.ZipFile(d.value.path());items=[i for i in z.infolist() if not i.is_dir()]
 ok(f"{k['id']}: saved as {k['name']}",d.value.suggested_filename==k['name'])
 ok(f"{k['id']}: size and SHA-256 as claimed",len(got)==k['bytes'] and hashlib.sha256(got).hexdigest()==k['sha256'] and got==Path('dist',k['file']).read_bytes(),f"{len(got):,} bytes")
 ok(f"{k['id']}: archive is sound",z.testzip() is None and all(i.filename.startswith(TOP) for i in items))
 ok(f"{k['id']}: file count and unpacked size as claimed",len(items)==k['files'] and sum(i.file_size for i in items)==k['unpacked'],f"{len(items):,} files, {sum(i.file_size for i in items):,} bytes")
 rels=names[k['id']]={i.filename[len(TOP):] for i in items}
 wrong=[r for r in rels if r!='PROJECT-DOWNLOAD.txt' and (not Path(r).is_file() or z.read(TOP+r)!=Path(r).read_bytes())]
 ok(f"{k['id']}: every file is byte-identical to the workspace file",not wrong,str(wrong[:5]))
 banned=[r for r in rels if re.search(r'(^|/)(node_modules|dist|__pycache__|Repo Archive|Latest Build \(standalone\)|\.agon-env)(/|$)',r) or r.endswith('.vite-source-tags.js')]
 ok(f"{k['id']}: no dependency folders, build output, caches or platform files",not banned,str(banned[:5]))
 need=['palmera.html','package.json','package-lock.json','index.html','vite.config.ts','README.md','REFERENCE.md','.gitignore','vercel.json','edits/assemble.py','edits/342-service.py','edits/343-project.py','edits/project343.js','scripts/portable.mjs','scripts/project-zip.mjs','src/App.tsx','public/palmera-fm.mp3','Memory/HANDOFF.md','Memory/PROMPTS.md','Memory/log/stages-299-onward.md','Older Builds/pre build 0.1a/1797255460527_aml1ovxpi.html','PROJECT-DOWNLOAD.txt']
 ok(f"{k['id']}: the files a build needs, and the Memory notes, are in it",all(n in rels for n in need),str([n for n in need if n not in rels]))
 page.wait_for_timeout(400);ok(f"{k['id']}: the menu reports the checksum matched",'checksum matches' in panel(page))
env=[l.split('\t')[0] for l in Path('ENVIRONMENT-MANIFEST.tsv').read_text().splitlines() if l and not l.startswith(('#','path\t'))]
env=[r for r in env if not r.startswith(('dist/','Latest Build')) and r!='.vite-source-tags.js']
ok('everything: holds every working-environment file in the manifest',all(r in names['full'] for r in env),str([r for r in env if r not in names['full']][:5])+f' of {len(env)}')
ok('build essentials: only pictures the build never reads are left out',names['full']-names['lean']=={r for r in names['full'] if picture(r)} and names['lean']<=names['full'],f"{len(names['full']-names['lean'])} left out")

# 3. A cut-off archive is refused, not saved.
page.route('**/out-on-parole-project.zip',lambda r:r.fulfill(body=Path('dist/out-on-parole-project.zip').read_bytes()[:5000000],content_type='application/zip'))
saved=[];page.on('download',lambda d:saved.append(d))
page.get_by_role('button',name=f"Download · {mb(full['bytes'])}",exact=True).click();page.wait_for_timeout(2500)
ok('a cut-off archive is refused','Could not save the complete project' in panel(page) and not saved)
page.close()

# 4. A host that answers every path with the page shell: no archive is claimed.
page=openGame((1280,720),debug=True)
page.route('**/out-on-parole-project.json',lambda r:r.fulfill(body=Path('dist/index.html').read_text(),content_type='text/html'))
sim(page,"show('project343')");page.wait_for_timeout(900)
ok('a page shell in place of the record is not mistaken for an archive','No project archive was published' in panel(page) and 'Download ·' not in panel(page))
page.close()

# 5. In a game: the Project tab, on a desktop and on a phone, with nothing spilling out of the panel.
for size,touch,name in [((1280,720),False,'project343tab'),((390,844),True,'project343phone')]:
 page=openGame(size,touch,debug=True)
 sim(page,"startWorld(newState(profile({gender:'woman'}),'free',opt.flags));rate=0;show('debug',{tab:'project343'})");page.wait_for_timeout(1300)
 fit=page.evaluate("(()=>{const b=document.querySelector('#panel .box');const r=b.getBoundingClientRect();return [r.left>=0,r.right<=innerWidth+1,[...b.querySelectorAll('button')].every(x=>{const q=x.getBoundingClientRect();return q.left>=r.left-1&&q.right<=r.right+1})]})()")
 ok(f'Project tab at {size[0]}x{size[1]}','project files' in panel(page).lower() and mb(full['bytes']) in panel(page) and fit==[True,True,True],str(fit));page.screenshot(path=f'/tmp/{name}.png');page.close()

# 6. The offline copy says where the project is and asks the network for nothing.
page=openGame((1280,720),debug=True);asked=[]
page.route('https://city.test/offline.html',lambda r:r.fulfill(body=Path('dist/out-on-parole.html').read_text().replace('poster();initGL();','window.probe=(s)=>eval(s);poster();initGL();'),content_type='text/html; charset=utf-8'))
page.goto('https://city.test/offline.html',timeout=90000);page.wait_for_timeout(1500);page.on('request',lambda r:asked.append(r.url))
sim(page,"show('project343')");page.wait_for_timeout(900);text=panel(page)
ok('offline copy explains and offers no project download',sim(page,'standalone206')==True and 'downloaded from the hosted game' in text and 'Download ·' not in text and not [u for u in asked if 'project' in u],str([u[-40:] for u in asked][:3]))
page.close();browser.close();pl.stop()
print('ERRORS',json.dumps(errors,indent=1) if errors else 'none');sys.exit(1 if errors else 0)

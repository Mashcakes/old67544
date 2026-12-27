from pathlib import Path
src=Path('1797255460527_aml1ovxpi.html').read_text().splitlines()
def setlines(a,b,s):
    src[a-1]=s
    for i in range(a,b):src[i]=''
def line(n,s):src[n-1]=s
def edit(n,a,b):
    assert a in src[n-1], (n,a)
    src[n-1]=src[n-1].replace(a,b)
def after(n,t):src[n-1]+='\n'+t
def before(n,t):src[n-1]=t+'\n'+src[n-1]
def part(n):return Path('edits/'+n).read_text().strip()
for patch in sorted(Path('edits').glob('[0-9]*-*.py'),key=lambda p:(int(p.name.split('-')[0]),p.name)):
    exec(compile(patch.read_text(),str(patch),'exec'))
Path('palmera.html').write_text('\n'.join(src)+'\n')

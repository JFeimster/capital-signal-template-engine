from pathlib import Path
import json,re,zipfile,sys
root=Path(__file__).resolve().parents[1]
p=root/'plugin'/'capital-signal-studio'
m=json.loads((p/'plugin.json').read_text(encoding='utf-8'))
c=json.loads((p/'mcp.json').read_text(encoding='utf-8'))
assert m['$schema']=='https://agent-plugins.org/schemas/1.0.0/plugin.schema.json'
assert m['name']==p.name and re.fullmatch(r'\d+\.\d+\.\d+',m['version'])
ui=m['extensions']['com.openai']['interface']
assert 0<len(ui['shortDescription'])<=30 and ui['category']=='Productivity'
for key in ('logo','composerIcon'):
    f=(p/ui[key]).resolve()
    assert f.is_relative_to(p.resolve()) and f.is_file()
assert c['$schema']=='https://agent-plugins.org/schemas/1.0.0/mcp.schema.json'
s=c['mcpServers']['capital-signal']
assert s['type']=='streamable-http' and s['url']=='https://capital-signal-template-engine.vercel.app/api/mcp'
assert set(s)=={'type','url'}  # OAuth discovery; no packaged credentials or unverified client IDs
skills=sorted(p.glob('skills/*/SKILL.md'))
required_skills={'article-to-campaign','brand-management','campaign-generation','campaign-planning','community-to-campaign','newsletter-to-campaign','offer-to-campaign','video-to-campaign','site-brand-assets'}
assert required_skills <= {f.parent.name for f in skills}, 'Missing required plugin skills'
assert {f.parent for f in skills} == set((p/'skills').iterdir()), 'Every skill directory must contain SKILL.md'
for f in skills:
    t=f.read_text(encoding='utf-8')
    assert t.startswith('---\nname: '+f.parent.name+'\ndescription: ') and '\n---\n' in t
    assert 0<len(t.encode())<1048576
files=sorted(f for f in p.rglob('*') if f.is_file())
expected_files={p/'README.md',p/'plugin.json',p/'mcp.json',p/'assets'/'icon.svg',*skills}
assert set(files)==expected_files, 'Unexpected or missing package files'
assert all(not f.is_symlink() and f.resolve().is_relative_to(p.resolve()) for f in p.rglob('*')), 'Unsafe package path'
out=Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'/'capital-signal-studio-plugin.zip'
out.parent.mkdir(parents=True,exist_ok=True)
assert not out.resolve().is_relative_to(p.resolve())
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    for f in files:z.write(f,f.relative_to(p).as_posix())
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None and set(z.namelist())=={f.relative_to(p).as_posix() for f in files}
print('Validated portable package:',out,'files:',len(files),'skills:',len(skills))

"""Validate and package the hosted ChatGPT plugin; direct MCP stays outside it."""
from pathlib import Path
import json, re, sys, zipfile

root = Path(__file__).resolve().parents[1]
p = root / 'plugin' / 'capital-signal-studio'
m = json.loads((p / 'plugin.json').read_text(encoding='utf-8'))
cm = json.loads((p / '.codex-plugin/plugin.json').read_text(encoding='utf-8'))
app = json.loads((p / '.app.json').read_text(encoding='utf-8'))

assert m['$schema'] == 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json'
assert m['name'] == cm['name'] == p.name
assert m['version'] == cm['version'] and re.fullmatch(r'\d+\.\d+\.\d+', m['version'])
ext = m['extensions']['com.openai']
assert ext['apps'] == cm['apps'] == './.app.json'
assert cm['skills'] == './skills'
assert app == {'apps': {'dev-6b1c1d23b81c81919d2e1fc04ebf7c3c': {'id': 'asdk_app_6b1c1d23b81c81919d2e1fc04ebf7c3c'}}}, 'Hosted Tunnel binding changed'

def validate_hosted_manifest(value):
    if isinstance(value, dict):
        for key, item in value.items():
            normalized = re.sub(r'[^a-z0-9]', '', key.lower())
            assert normalized not in ('mcpservers', 'mcpserver', 'mcp'), 'Direct MCP declarations are not allowed in hosted manifests'
            if normalized == 'requireslocalexecutor':
                assert item is False, 'Hosted plugin must not require a local executor'
            validate_hosted_manifest(item)
    elif isinstance(value, list):
        for item in value:
            validate_hosted_manifest(item)

for manifest in (m, cm):
    validate_hosted_manifest(manifest)
for ui in (ext['interface'], cm['interface']):
    assert 0 < len(ui['shortDescription']) <= 30 and ui['category'] == 'Productivity'
    for key in ('logo', 'composerIcon'):
        f = (p / ui[key]).resolve()
        assert f.is_relative_to(p.resolve()) and f.is_file()

# Keep the separately documented direct remote MCP configuration validated.
c = json.loads((root / 'integrations/codex/mcp.json').read_text(encoding='utf-8'))
assert c['$schema'] == 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json'
assert c['mcpServers'] == {'capital-signal': {'type': 'streamable-http', 'url': 'https://capital-signal-template-engine.vercel.app/api/mcp'}}

skills = sorted(p.glob('skills/*/SKILL.md'))
required_skills = {'article-to-campaign','brand-management','campaign-generation','campaign-planning','community-to-campaign','newsletter-to-campaign','offer-to-campaign','video-to-campaign','site-brand-assets'}
assert required_skills <= {f.parent.name for f in skills}, 'Missing required plugin skills'
assert {f.parent for f in skills} == set((p / 'skills').iterdir()), 'Every skill directory must contain SKILL.md'
for f in skills:
    t = f.read_text(encoding='utf-8')
    assert t.startswith('---\nname: ' + f.parent.name + '\ndescription: ') and '\n---\n' in t
    assert 0 < len(t.encode()) < 1048576
files = sorted(f for f in p.rglob('*') if f.is_file())
expected_files = {p/'README.md', p/'plugin.json', p/'.app.json', p/'.codex-plugin/plugin.json', p/'assets/icon.svg', *skills}
# Only approved support contracts may accompany the Site Brand Assets skill.
references = p/'skills/site-brand-assets/references'
contracts = {references/'brand-profile.schema.json', references/'asset-registry.schema.json'}
for contract in contracts:
    schema = json.loads(contract.read_text(encoding='utf-8'))
    assert schema['$schema'] == 'https://json-schema.org/draft/2020-12/schema'
expected_files |= contracts | {references/'capital-signal-design-guide.md'}
assert set(files) == expected_files, 'Unexpected or missing hosted files (direct MCP files must remain outside the package)'
assert all(not f.is_symlink() and f.resolve().is_relative_to(p.resolve()) for f in p.rglob('*')), 'Unsafe package path'
out = Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'/'capital-signal-studio-plugin.zip'
out.parent.mkdir(parents=True, exist_ok=True)
assert not out.resolve().is_relative_to(p.resolve())
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(f, f.relative_to(p).as_posix())
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None and set(z.namelist()) == {f.relative_to(p).as_posix() for f in files}
print('Validated hosted plugin:', out, 'version:', m['version'], 'files:', len(files), 'skills:', len(skills))

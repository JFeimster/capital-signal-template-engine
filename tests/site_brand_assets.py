"""Offline contract and hosted-package regression tests; no rendering or network."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

from jsonschema import Draft202012Validator, ValidationError

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / 'plugin/capital-signal-studio'
REF = PLUGIN / 'skills/site-brand-assets/references'

class SiteBrandAssetsTests(unittest.TestCase):
    def test_contracts(self):
        brand = json.loads((REF/'brand-profile.schema.json').read_text())
        registry = json.loads((REF/'asset-registry.schema.json').read_text())
        for schema in (brand, registry):
            Draft202012Validator.check_schema(schema)
        b = Draft202012Validator(brand)
        a = Draft202012Validator(registry)
        profile = dict(schemaVersion=1, brandId='demo', brandName='Demo', siteUrl=None,
                       designDirection='Capital Signal', palette={'accent':'#00FF66'},
                       typography=None, logoSources=[], visualGuidelines=[], evidence=[])
        b.validate(profile)
        with self.assertRaises(ValidationError):
            b.validate(dict(profile, palette={'accent':'green'}))
        record = dict(assetId='hero-01', version=1, status='proposed', action='generate',
                      page='/', placement='hero', purpose='demo', source=dict(kind='inferred',
                      reference=None, rights='unknown'), derivedFrom=[], targetWidth=1920,
                      targetHeight=1080, actualWidth=None, actualHeight=None, filename=None,
                      sha256=None, format='webp', altText='Demo', brief='Original artwork')
        payload = dict(schemaVersion=1, brandId='demo', assets=[record])
        a.validate(payload)
        for invalid in (dict(record, status='published'), dict(record, targetWidth=0), dict(record, sha256='invented')):
            with self.assertRaises(ValidationError):
                a.validate(dict(payload, assets=[invalid]))

    def test_hosted_package_and_rejections(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            shutil.copytree(PLUGIN, root/'plugin/capital-signal-studio')
            (root/'scripts').mkdir()
            shutil.copy(ROOT/'scripts/package-plugin.py', root/'scripts/package-plugin.py')
            (root/'integrations/codex').mkdir(parents=True)
            shutil.copy(ROOT/'integrations/codex/mcp.json', root/'integrations/codex/mcp.json')
            p = root/'plugin/capital-signal-studio'
            out = root/'package.zip'
            cmd = [sys.executable, str(root/'scripts/package-plugin.py'), str(out)]
            subprocess.run(cmd, check=True, capture_output=True)
            with zipfile.ZipFile(out) as z:
                names = set(z.namelist())
                self.assertEqual(sum(n.endswith('/SKILL.md') for n in names), 9)
                self.assertIn('skills/site-brand-assets/references/asset-registry.schema.json', names)
                self.assertIn('skills/site-brand-assets/references/capital-signal-design-guide.md', names)
                self.assertNotIn('mcp.json', names)
                self.assertNotIn('.mcp.json', names)
            manifest = p/'.codex-plugin/plugin.json'
            original = manifest.read_text()
            for extra in ({'mcpServers':'./.mcp.json'}, {'requires_local_executor':True}):
                manifest.write_text(json.dumps(dict(json.loads(original), **extra)))
                self.assertNotEqual(subprocess.run(cmd, capture_output=True).returncode, 0)
            manifest.write_text(original)
            (p/'mcp.json').write_text('{}')
            self.assertNotEqual(subprocess.run(cmd, capture_output=True).returncode, 0)

if __name__ == '__main__':
    unittest.main()

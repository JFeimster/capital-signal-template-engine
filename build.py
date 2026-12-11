from pathlib import Path
import base64,json
r=Path(__file__).resolve().parent
reg=json.loads((r/'registry.json').read_text())
for a in reg['assets']:
 p=r/a['path'];a['data']='data:image/'+('png' if p.suffix=='.png' else 'webp')+';base64,'+base64.b64encode(p.read_bytes()).decode()
(r/'registry.js').write_text('window.CS_REGISTRY='+json.dumps(reg,separators=(',',':'))+';')
s=(r/'index.html').read_text().replace('<link rel="stylesheet" href="style.css">','<style>'+(r/'style.css').read_text()+'</style>').replace('<script src="registry.js"></script>','<script>'+(r/'registry.js').read_text()+'</script>').replace('<script src="app.js"></script>','<script>'+(r/'app.js').read_text()+'</script>')
s=s.replace('<script src="content-campaign.js"></script>','<script>'+(r/'content-campaign.js').read_text()+'</script>')
s=s.replace('<script src="campaign.js"></script>','<script>'+(r/'campaign.js').read_text()+'</script>')
(r/'standalone.html').write_text(s)

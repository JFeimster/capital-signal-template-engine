from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import zipfile,io,json
root=Path(__file__).resolve().parents[1];out=root/'test-output';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':1000},accept_downloads=True); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'standalone.html').read_text());page.wait_for_function("document.getElementById('notice').textContent==='Preview ready'");page.screenshot(path=str(out/'preview.png'),full_page=True)
 for name in ['editorial','cover','product','funding','partner']:
  page.locator(f'.family[data-id={name}]').click();page.wait_for_timeout(150)
  for key in ['social','square','story','linkedin','youtube']:
   page.select_option('#platform',key);page.wait_for_timeout(80);assert page.locator('#canvas').evaluate('(c)=>c.width>0 && c.height>0')
 page.locator('.family[data-id=editorial]').click();page.select_option('#platform','social');page.fill('#headline','AI tools for business funding');page.wait_for_timeout(150)
 with page.expect_download() as d:page.click('#export')
 d.value.save_as(out/'single.png');assert Image.open(out/'single.png').size==(1200,628)
 with page.expect_download() as d:page.click('#batch')
 d.value.save_as(out/'campaign.zip');z=zipfile.ZipFile(out/'campaign.zip');assert z.testzip() is None;print('ZIP',z.namelist());assert len(z.namelist())==4
 for n in z.namelist():
  if n.endswith('.png'): print(n,Image.open(io.BytesIO(z.read(n))).size)
 with page.expect_download() as d:page.click('#save')
 d.value.save_as(out/'config.json');page.fill('#headline','changed');page.locator('#loadFile').set_input_files(out/'config.json');page.wait_for_timeout(150);assert page.input_value('#headline')=='AI tools for business funding'
 page.locator('#upload').set_input_files(str(root/'assets'/'founder.webp'));page.wait_for_function("document.getElementById('image').value==='custom'");assert not errors,errors
 print('PASS: five families, 25 previews, PNG, ZIP, JSON round trip, image upload; no browser errors');b.close()

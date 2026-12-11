import json, zipfile, io, os
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox'], executable_path=os.environ.get('CHROME_PATH') or None)
    page=browser.new_page(accept_downloads=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(os.environ.get('STUDIO_URL','http://127.0.0.1:8000'))
    page.wait_for_function("document.querySelector('#notice').textContent==='Preview ready'")
    for b in page.locator('.family').all():
        b.click()
        page.wait_for_function("document.querySelector('#notice').textContent==='Preview ready'")
        assert page.locator('#canvas').evaluate('(c)=>c.width>0&&c.height>0')
    page.locator('[data-id=editorial]').click()
    page.locator('#platform').select_option('social')
    for fmt in ['png','jpeg']:
        page.locator('#format').select_option(fmt)
        with page.expect_download() as d: page.locator('#export').click()
        im=Image.open(d.value.path()); assert im.size==(1200,628) and im.format==('PNG' if fmt=='png' else 'JPEG')
    page.locator('#workspaceName').fill('Regression campaign')
    page.locator('#contentJSON').fill('{"type":"article","title":"Regression headline"}')
    page.locator('#contentImport').click()
    assert page.locator('#headline').input_value()=='Regression headline'
    page.locator('#workspaceSave').click()
    page.locator('#headline').fill('Revision two')
    page.locator('#workspaceSave').click()
    page.locator('#historySelect').select_option('1')
    page.locator('#historyRestore').click()
    assert page.locator('#headline').input_value()=='Regression headline'
    for pack,count in [('distribution',5),('covers',5)]:
        page.locator('#packSelect').select_option(pack)
        with page.expect_download(timeout=120000) as d: page.locator('#packExport').click()
        with zipfile.ZipFile(d.value.path()) as z:
            assert z.testzip() is None
            m=json.loads(z.read('manifest.json'));assert len(m['outputs'])==count
            for o in m['outputs']:
                im=Image.open(io.BytesIO(z.read(o['filename'])));assert im.size==(o['width'],o['height'])
    page.locator('#contentJSON').fill(json.dumps({'type':'community','title':'Community campaign test','url':'https://www.distilledfunding.com/'}))
    page.locator('#contentCampaignBuild').click()
    assert page.locator('#packSelect').input_value()=='community'
    assert page.locator('#headline').input_value()=='Community campaign test'
    with page.expect_download() as d: page.locator('#requestExport').click()
    request=json.loads(d.value.path().read_text())
    assert len(request['outputs'])==3 and request['configuration']['format']=='jpeg'
    page.locator('[data-id=carousel]').click()
    with page.expect_download(timeout=120000) as d: page.locator('#exportCarousel').click()
    with zipfile.ZipFile(d.value.path()) as z: assert z.testzip() is None and len(z.namelist())>=4
    assert not errors,errors
    browser.close()
print('Browser regression and export checks passed')

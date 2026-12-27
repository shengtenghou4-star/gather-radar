"""Optional local QA. Run with an existing Python Playwright installation and Edge."""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
marker='PRIVATE_CANARY_917'
with sync_playwright() as sp:
 b=sp.chromium.launch(channel='msedge',headless=True,timeout=60000)
 p=b.new_page(locale='zh-CN',viewport={'width':1220,'height':970})
 p.set_default_timeout(5500)
 errors=[];requests=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
 p.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http','ws')) else None)
 p.goto((root/'index.html').as_uri())
 print('startup',errors,flush=True)
 def click(s):p.locator(s).first.click()
 def download(s):
  with p.expect_download() as obj:click(s)
  return json.loads(obj.value.path().read_text(encoding='utf8'))
 def upload(data):
  p.set_input_files('#upload',dict(name=marker+'.json',mimeType='application/json',buffer=data))
 def stored():
  return p.evaluate('() => [JSON.stringify(localStorage),JSON.stringify(sessionStorage)]')
 for width in [360,1220]:
  p.set_viewport_size({'width':width,'height':970})
  for code in 'zh-TW en ja ko es fr de pt ru ar zh-CN'.split():
   p.select_option('#lang',code)
   assert p.evaluate('document.documentElement.lang')==code
   assert p.evaluate('document.documentElement.scrollWidth')<=width+1,(width,code)
   assert 'undefined' not in p.inner_text('body')
  if '--preview' in sys.argv:
   p.screenshot(path='preview-'+str(width)+'.png',full_page=True)
 print('languages and viewports OK',flush=True)
 assert p.locator('article').count()==5
 p.select_option('#topic','tech');p.select_option('#format','online')
 assert '开源' in p.locator('article h2').first.inner_text()
 click('[data-fav]');click('[data-tab=saved]');assert p.locator('article').count()==1
 for group in ['closed','past','unknown']:
  click('[data-tab='+group+']')
  assert p.locator('article').count()==1 and p.locator('article details').count()==0
 rows=download('#template')
 rows[0]['title']=marker+' <img src=x onerror=alert(1)>'
 upload(json.dumps(rows).encode())
 p.get_by_text(marker).wait_for()
 assert p.locator('img').count()==0
 safe=download('#export')
 assert safe==dict(format='gather-radar/1',counts=dict(open=1,past=0,unknown=1,closed=0))
 click('[data-fav]');click('[data-tab=saved]');assert p.locator('article').count()==1
 upload(json.dumps([{**rows[0],'contact':marker}]).encode())
 p.locator('#toast').wait_for(state='visible')
 assert download('#export')==safe
 click('#add');p.fill('#name','Fictional reading');click('#confirm')
 assert p.locator('article').count()==2
 click('[data-del]'); assert p.locator('article').count()==1
 p.once('dialog',lambda d:d.accept());click('#clear')
 assert marker not in p.content() and p.locator('article').count()==0
 click('#demo')

 assert stored()==['{}','{}']
 click('#stat');click('#opt');click('#close')
 download('#export')
 click('#stat');stats=download('#snapshot')
 assert set(stats)=={'product','version','counts'} and stats['counts']==[1,0,1]
 assert marker not in str(stored()) and marker not in str(stats)
 click('#opt');click('#close')
 assert stored()==['{}','{}']
 assert p.evaluate('() => indexedDB.databases()')==[]
 p.reload()
 assert marker not in p.content()
 assert not errors and not requests,(errors,requests)
 print('browser and privacy tests passed; external HTTP requests 0',flush=True)
 b.close()

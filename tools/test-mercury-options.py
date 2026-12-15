"""Check the Mercury customization API in an isolated page. Requires Python Playwright."""
import os
from base64 import b64encode
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LOGO = 'data:image/png;base64,' + b64encode((ROOT / 'docs/studio.png').read_bytes()).decode()
HTML = """<!doctype html><meta charset="utf-8">
<style>body{margin:0}header{margin:120px auto;width:630px;padding:30px}</style>
<header data-mercury-scope>
<mercury-card text="MTSK" intro="none" trigger="tap" quality="low"
  color="#39abcc" background="#010203" reflection="high"
  radius="80" strength="4" scatter-strength="2" speed="2" recovery="3"
  font="Georgia" weight="400" spacing="12" switch="no" droplets="no"
  href="https://example.test/path?a=1&amp;b=2"></mercury-card></header>"""


def check(browser, fallback):
    page = browser.new_page(viewport={"width": 1000, "height": 660}, reduced_motion="no-preference")
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(12000)
    if fallback:
        page.add_init_script("""const context = HTMLCanvasElement.prototype.getContext
          HTMLCanvasElement.prototype.getContext = function(type, ...args) {
            return type === 'webgl2' ? null : context.call(this, type, ...args)
          }""")
    page.context.route("https://example.test/**", lambda route: route.fulfill(body=HTML, content_type="text/html"))
    page.goto("https://example.test/")
    page.add_script_tag(path=ROOT / 'mercury.js')
    card = page.locator('mercury-card')
    canvas = page.frame_locator('iframe').locator('canvas')
    canvas.wait_for()
    f = page.frames[1]
    wait, read = f.wait_for_function, f.evaluate

    def change(**fields):
        card.evaluate("""(el, fields) => {
          for (const [key, value] of Object.entries(fields)) {
            if (value === null) el.removeAttribute(key)
            else el.setAttribute(key, value)
          }
        }""", fields)

    wait("typeof amount!=='undefined' && amount>0")
    assert read("""name==='MTSK' && singleTap && dot.hidden && width===630 &&
      options.radius===80 && options.strength===4 && options.scatter===2 &&
      options.speed===2 && options.recovery===3 && options.intro==='none' &&
      options.color==='#39abcc' && tint[2]>tint[1] && tint[1]>tint[0] &&
      options.reflection===1.35 && baseColor[1]===2/255 &&
      !options.droplets && !options.switch && amount===letters.length &&
      options.font==='Georgia' && options.weight===400 && options.spacing===12""")
    assert read("visit.href==='https://example.test/path?a=1&b=2' && !visit.hidden")
    # A srcdoc URL reports a null URL origin. The same-origin gallery still
    # needs to be able to request exports from its own active frame.
    for mime in ('image/png', 'image/jpeg'):
        assert card.evaluate("""(el, type) => new Promise(resolve => {
          const win=el.querySelector('iframe').contentWindow
          const timer=setTimeout(()=>resolve(false),8000)
          function receive(e) {
            if(e.source!==win || e.origin!==location.origin || e.data?.id!==7)return
            removeEventListener('message',receive)
            clearTimeout(timer)
            resolve(e.data.blob?.type===type && e.data.blob.size>1000)
          }
          addEventListener('message',receive)
          win.postMessage({channel:'dimensional',action:'capture',type,id:7},location.origin)
        })""", mime)
    with page.context.expect_page() as opened:
        f.locator('#visit').press('Enter')
    popup = opened.value
    popup.wait_for_url('https://example.test/path?a=1&b=2')
    popup.close()
    change(interactive='no', quality='high', color=None, background=None, reflection='low', droplets='yes')
    wait("!options.interactive && width>=1260 && options.reflection===.62 && amount===letters.length+48")
    assert read("getComputedStyle(visit).pointerEvents==='none' && cv.tabIndex===-1 && dot.hidden && !metalColor && baseColor[0]<0")
    change(href='javascript:alert(1)', switch='yes')
    wait("visit.hidden && !visit.hasAttribute('href') && options.switch")
    canvas.click()
    assert read("!hold && !pointer && letters.every(p=>!p.time) && dot.hidden")
    change(interactive='yes', href=None, quality='auto', intro='fade')
    wait("!dot.hidden && options.quality==='auto' && fade && fade.effect.getTiming().duration===950")
    f.locator('#metal').click()
    wait("finish===1")
    change(intro='assemble', finish='copper', speed='.5')
    wait("finish===2 && options.intro==='assemble' && letters.some(p=>p.time>clock)")
    card.evaluate("el=>el.replay()")
    assert read("letters.some(p=>p.time>clock) && !cv.getAnimations().length")
    change(intro='none', logo=LOGO)
    wait("logo && options.intro==='none' && letters.length>0")
    change(logo=None, text="🌙" * 25)
    wait("!logo && Array.from(name).length===24 && letters.length>0")
    change(text='MTSK', font='monospace', weight=700, spacing=-3, speed=1, recovery=2.26)
    wait("name==='MTSK' && options.font==='monospace' && options.spacing===-3 && options.weight===700")
    before = read('letters.length')
    change(spacing=60)
    wait(f"options.spacing===60 && letters.length!=={before}")
    change(font=None, spacing=None, weight=None, box='viewport', strength=0, radius=100)
    wait("!options.font && options.strength===0 && sectionScatter")
    # Use identical steps and the real particle model at the gap between T and S.
    def push(radius, strength):
        change(radius=radius, strength=strength)
        wait(f"options.radius==={radius} && options.strength==={strength}")
        return read("""() => {
          restart();pointer=true;px=py=0
          for(let i=0;i<6;i++) typography(1/60,true,true)
          pointer=false
          const distances=letters.map(p=>Math.hypot(p.x-p.a,p.y-p.h))
          return [distances.filter(d=>d>.001).length,distances.reduce((x,y)=>x+y,0)]
        }""")

    assert push(100, 0) == [0, 0]
    narrow, wide, strong = push(10, 1), push(90, 1), push(90, 6)
    assert wide[0] > narrow[0] and strong[1] > wide[1]*1.5, (narrow, wide, strong)
    layer = page.locator('canvas[data-mercury-scatter]')
    read('restart()')
    canvas.hover()
    wait("pointer && spill && letters.some(p=>Math.abs(p.y)>1.1)")
    assert layer.evaluate("""c => {
      const pixels=c.getContext('2d').getImageData(0,0,c.width,Math.floor(c.height*.21)).data
      return c.clientWidth===innerWidth && c.clientHeight===innerHeight &&
        getComputedStyle(c).pointerEvents==='none' && pixels.some((v,i)=>i%4===3 && v>40)
    }""")
    page.mouse.move(1, 1)
    layer.wait_for(state="detached")
    change(box='no', strength=1, radius=None)
    wait("options.strength===1 && !options.radius")
    canvas.click()
    wait("burst && clock-burstStart>.08")
    assert layer.evaluate("el=>el.clientWidth===690")
    change(box='yes')
    wait("!burst && letterScale===1 && !sectionScatter")
    assert not layer.count()
    change(**{'strength': 999, 'radius': -6, 'scatter-strength': 99, 'speed': 99, 'recovery': -10,
              'color': 'red', 'font': '<script>', 'quality': 'unknown', 'href': 'data:text/html,hello'})
    wait("options.strength===20 && options.radius===1 && options.scatter===5 && options.speed===4 && options.recovery===.4")
    assert read("!options.color && !options.font && !options.href && options.quality==='auto' && !gl?.getError()")
    assert not errors, errors
    print("Customization passed", read('cv.dataset.renderer'), "T/S particles", narrow[0], wide[0],
          "displacement", round(wide[1]), round(strong[1]), flush=True)
    page.close()


if __name__ == '__main__':
    with sync_playwright() as playwright:
        engine = os.environ.get('BROWSER', 'chromium')
        browser = getattr(playwright, engine).launch(
            executable_path=os.getenv("CHROMIUM_PATH") if engine == 'chromium' else None)
        for fallback in (False, True):
            check(browser, fallback)
        browser.close()

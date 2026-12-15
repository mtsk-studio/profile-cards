"""Exercise the published file in isolation. Run with Python Playwright and Chromium."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = (ROOT / "mercury.js").read_bytes()
EXAMPLE = """<!doctype html><meta charset=utf-8>
<meta name="viewport" content="width=device-width">
<script defer src="./mercury.js"></script>
<mercury-card text="MTSK" mode="text"></mercury-card>
<mercury-card text="A &amp; B" finish="gold"></mercury-card>"""


def check(browser, fallback):
    page = browser.new_page(has_touch=True, reduced_motion="reduce")
    failed = []
    page.on("pageerror", lambda error: failed.append(str(error)))

    def serve(route):
        # Deny every other resource, including any accidental gallery dependencies.
        url = route.request.url
        if url == "https://example.test/":
            route.fulfill(content_type="text/html", body=EXAMPLE)
        elif url == "https://example.test/mercury.js":
            route.fulfill(content_type="application/javascript", body=BUNDLE)
        else:
            failed.append(url)
            route.abort()

    page.route("**/*", serve)
    if fallback:
        page.add_init_script("""
          const get = HTMLCanvasElement.prototype.getContext
          HTMLCanvasElement.prototype.getContext = function(type, ...args) {
            return type === 'webgl2' ? null : get.call(this, type, ...args)
          }
        """)
    page.goto("https://example.test/")
    page.wait_for_function("document.querySelectorAll('mercury-card iframe').length === 2")
    first, second = page.frames[1:]
    for frame in (first, second):
        frame.wait_for_function("typeof amount !== 'undefined' && amount > 0")
    assert second.evaluate("name === 'A & B' && finish === 1 && !bare")
    canvas = first.locator("canvas")
    if fallback:
        assert canvas.get_attribute("data-renderer") == "canvas2d"
    box = canvas.bounding_box()
    x = box["x"] + box["width"] * 0.27
    y = box["y"] + box["height"] * 0.55
    page.mouse.move(x, y)
    first.wait_for_function("pointer && !paused && letters.some(p => Math.abs(p.x-p.a) > .01)")
    page.mouse.down()
    page.mouse.move(x + 25, y, steps=4)
    assert first.evaluate("hold")
    page.mouse.up()
    page.touchscreen.tap(x, y)
    page.touchscreen.tap(x, y)
    first.wait_for_function("letters.some(p => p.time > clock + .5)")
    assert second.evaluate("!pointer && paused && finish === 1")
    page.locator("mercury-card").first.evaluate("card => {card.text='Hello';card.finish='copper'}")
    first.wait_for_function("name === 'Hello' && finish === 2")
    card = page.locator("mercury-card").first
    card.evaluate("""el => {
        el.text = 'NOVA'
        el.style.width = '240px'
        el.style.setProperty('--mercury-ratio', '1')
    }""")
    first.wait_for_function("innerWidth===240 && innerHeight===240 && name==='NOVA' && cv.dataset.lines==='2'")
    for w, h in [(240, 480), (700, 140), (350, 152), (350, 700)]:
        card.evaluate("(el, [w,h])=>Object.assign(el.style,{width:w+'px',height:h+'px'})", [w,h])
        first.wait_for_function("""([w,h])=>cv.clientWidth===w && cv.clientHeight===h &&
          Math.abs(typesetAspect-w/h)<.005 && !dirty""", arg=[w,h])
    card.evaluate("""el=>{
        el.setAttribute('layout','vertical')
        el.setAttribute('align','right')
        el.setAttribute('padding','10')
    }""")
    first.wait_for_function("cv.dataset.lines==='4' && place.x===1 && place.inset===.1")
    assert first.evaluate("letters.every(p=>Math.abs(p.a)<asp && Math.abs(p.h)<1) && letters.some(p=>p.a>.3)")
    box = canvas.bounding_box()
    page.touchscreen.tap(box["x"]+250,box["y"]+140)
    page.touchscreen.tap(box["x"]+250,box["y"]+140)
    first.wait_for_function("settleAt>clock+2.5")
    card.evaluate("""el=>{
        el.setAttribute('layout','horizontal')
        el.setAttribute('valign','bottom')
    }""")
    first.wait_for_function("cv.dataset.lines==='1' && place.y===-1 && letters.every(p=>p.h<0)")
    card.evaluate("""el=>{
        el.removeAttribute('layout')
        el.text = 'ABCDEFGHIJKLMNOPQRSTUVWX'
    }""")
    first.wait_for_function("name.length===24 && +cv.dataset.lines>3")
    assert first.evaluate("letters.length>300 && letters.every(p=>Math.abs(p.a)<asp && Math.abs(p.h)<1)")
    assert second.evaluate("name==='A & B' && finish===1 && !place.x && !place.y")
    # The isolated frame keeps its normal bounds. The host only draws a
    # temporary, pointer-transparent cloud over the designated section.
    card.evaluate("""el=>{
        el.parentElement.setAttribute('data-mercury-scope','')
        el.box='no'
        el.setAttribute('trigger','double')
        el.text='404'
        el.style.height='140px'
    }""")
    first.wait_for_function("name==='404' && innerHeight===140 && !dirty && typesetAspect>2")
    layer = page.locator('canvas[data-mercury-scatter]')
    canvas.tap()
    first.wait_for_function("""letters.some(p=>Math.hypot(p.a-mx,p.h-my)>.43 &&
        Math.hypot(p.x-p.a,p.y-p.h)>.004)""")
    assert layer.count()==0 and first.evaluate("!burst && letterScale===1")
    page.wait_for_timeout(360)
    box = canvas.bounding_box()
    x,y = box["x"]+box["width"]/2,box["y"]+box["height"]/2
    page.touchscreen.tap(x,y)
    page.touchscreen.tap(x,y)
    first.wait_for_function("burst && clock-burstStart>.35")
    assert layer.count()==1
    assert layer.evaluate("""c=>{
        const ctx=c.getContext('2d'), w=c.width, h=c.height
        const pixels=ctx.getImageData(Math.floor(.55*w),0,Math.floor(.45*w),h).data
        return getComputedStyle(c).pointerEvents==='none' && pixels.some((v,i)=>i%4===3 && v>40)
    }""")
    card.evaluate("el=>el.trigger='tap'")
    assert ' Tap or press Enter' in canvas.get_attribute("aria-label")
    canvas.tap()
    first.wait_for_function("burst && clock-burstStart<.35")
    assert layer.count()==1
    layer.wait_for(state='detached',timeout=12000)
    assert first.evaluate("!burst && letterScale===1 && !gl?.getError()")
    card.evaluate("el=>el.box='yes'")
    canvas.tap()
    first.wait_for_function("letters.some(p=>p.time>clock+.2)")
    assert layer.count()==0
    card.evaluate("el=>el.box='no'")
    canvas.tap()
    layer.wait_for()
    renderer = canvas.get_attribute("data-renderer")
    card.evaluate("el=>el.remove()")
    assert layer.count()==0
    assert not failed, failed
    print("Mercury passed:", renderer)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for force_fallback in (False, True):
            check(browser, force_fallback)
        browser.close()

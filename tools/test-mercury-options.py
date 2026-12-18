"""Check the Mercury customization API in an isolated page. Requires Python Playwright."""
import os
from base64 import b64encode
from pathlib import Path

from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeoutError

ROOT = Path(__file__).resolve().parents[1]
LOGO = 'data:image/png;base64,' + b64encode((ROOT / 'docs/studio.png').read_bytes()).decode()
HTML = """<!doctype html><meta charset="utf-8">
<style>body{margin:0}header{margin:120px auto;width:630px;padding:30px}</style>
<header data-mercury-scope>
<mercury-card text="MTSK" intro="none" trigger="tap" quality="low"
  color="#39abcc" background="#010203" reflection="high"
  radius="80" strength="4" scatter-strength="2" speed="2" recovery="3"
  scatter-start="0.3" scatter-steps="5" scatter-reset="1800" link-delay="350" scroll="yes"
  font="Georgia" weight="400" spacing="12" switch="no" droplets="no"
  href="https://example.test/path?a=1&amp;b=2"></mercury-card></header>"""


def check(browser, fallback):
    page = browser.new_page(viewport={"width": 1000, "height": 660}, reduced_motion="no-preference")
    errors = []
    warnings = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda message: warnings.append(message.text) if message.type == 'warning' else None)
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
      options.scatterStart===.3 && options.scatterSteps===5 && options.scatterReset===1800 &&
      options.linkDelay===350 && options.scroll && cv.style.touchAction==='pan-y' &&
      options.speed===2 && options.recovery===3 && options.intro==='none' &&
      options.color==='#39abcc' && tint[2]>tint[1] && tint[1]>tint[0] &&
      options.reflection===1.35 && baseColor[1]===2/255 &&
      !options.droplets && !options.switch && amount===letters.length &&
      options.font==='Georgia' && options.weight===400 && options.spacing===12"""), read("({name,singleTap,width,options,touchAction:cv.style.touchAction,amount,letters:letters.length})")
    assert read("visit.href==='https://example.test/path?a=1&b=2' && !visit.hidden")
    # A srcdoc URL reports a null URL origin. The same-origin gallery still
    # needs to be able to request exports from its own active frame.
    if os.environ.get('MERCURY_SKIP_CAPTURE_PROBE') == '1':
        print('Skipping srcdoc capture probe by request.', flush=True)
    else:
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
    def delayed_popup(action):
        try:
            with page.context.expect_page(timeout=2600) as opened:
                action()
            target=opened.value
        except PlaywrightTimeoutError:
            targets=[candidate for candidate in page.context.pages if candidate is not page]
            if targets:
                target=targets[-1]
            else:
                state=read("({pendingLink,linkTimer,hidden:linkStatus.hidden,text:linkStatus.textContent})")
                assert not state['hidden'] and 'blocked' in state['text'], state
                with page.context.expect_page(timeout=2600) as opened:
                    f.locator('#visit').click()
                target=opened.value
        target.wait_for_url('https://example.test/path?a=1&b=2')
        target.close()
        page.bring_to_front()
        wait("shown && !document.hidden")

    def synth_taps(count):
        f.evaluate("""count=>{
          for(let i=0;i<count;i++){
            const now=performance.now(),x=315,y=90
            pressStart={id:-1,x,y,mx:0,my:0,time:now}
            finishTap({type:'pointerup',pointerType:'mouse',clientX:x,clientY:y})
          }
        }""", count)

    # A third nearby tap inside link-delay cancels the pending navigation.
    change(**{'link-delay': '900'})
    wait("options.linkDelay===900")
    synth_taps(3)
    page.wait_for_timeout(1000)
    assert len(page.context.pages)==1 and read("!pendingLink && linkStatus.hidden")
    # The second tap opens after the delay; a third tap after that cannot undo it.
    change(**{'link-delay': '350'})
    wait("options.linkDelay===350")
    delayed_popup(lambda: synth_taps(2))
    synth_taps(1)
    page.wait_for_timeout(400)
    assert len(page.context.pages)==1, ([p.url for p in page.context.pages], read("({pendingLink,linkTimer,previousTap,linkStatus:linkStatus.hidden})"))
    # Zero delay keeps immediate double-tap navigation.
    change(**{'link-delay': '0'})
    wait("options.linkDelay===0")
    delayed_popup(lambda: canvas.dblclick())
    # A drag after the second tap cancels its timer.
    change(**{'link-delay': '1000'})
    wait("options.linkDelay===1000")
    synth_taps(2)
    rect=canvas.bounding_box();x,y=rect['x']+rect['width']/2,rect['y']+rect['height']/2
    page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+48,y,steps=3);page.mouse.up()
    page.wait_for_timeout(1100)
    assert len(page.context.pages)==1 and not read("pendingLink")
    # Both supported color spellings normalize to the same full RGB value.
    change(color='#d97')
    wait("options.color==='#dd9977'")
    change(color='red')
    wait("!options.color")
    assert any('Invalid color "red"' in text and '#RGB or #RRGGBB' in text for text in warnings), warnings
    # Setting scroll back to its default restores full two-axis Mercury input.
    change(scroll='no')
    wait("!options.scroll && cv.style.touchAction==='none'")
    change(interactive='no', quality='high', color=None, background=None, reflection='low', droplets='yes')
    wait("!options.interactive && width>=1260 && options.reflection===.62 && amount===letters.length+48")
    assert read("getComputedStyle(visit).pointerEvents==='auto' && cv.tabIndex===-1 && dot.hidden && !metalColor && baseColor[0]<0")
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
    change(finish='rose-gold', color=None)
    wait("finish===3 && !options.color && metals[finish]==='Rose gold'")
    assert read("colors[3].every((c,i)=>Math.abs(c-rgbArray('#d9777f').map(v=>.015+.985*pow(v,2.1))[i])<1e-12)")
    f.locator('#metal').click()
    wait("finish===0")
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
    layer_info=layer.evaluate("""c => {
      const pixels=c.getContext('2d').getImageData(0,0,c.width,Math.floor(c.height*.21)).data
      return {size:[c.clientWidth,c.clientHeight,innerWidth,innerHeight],pointer:getComputedStyle(c).pointerEvents,
        visible:pixels.some((v,i)=>i%4===3 && v>40)}
    }""")
    assert layer_info['size'][0]==layer_info['size'][2] and layer_info['size'][1]==layer_info['size'][3] and layer_info['pointer']=='none' and layer_info['visible'], layer_info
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
    change(**{'href': None, 'scatter-strength': '1', 'scatter-start': '.3',
              'scatter-steps': '5', 'scatter-reset': '300', 'link-delay': '350'})
    wait("!options.href && options.scatter===1 && options.scatterStart===.3 && options.scatterSteps===5 && options.scatterReset===300")
    ramp = read("""() => {
      clearTaps()
      const energies=Array.from({length:5},(_,i)=>scatterEnergy(performance.now()+i*10))
      const reach=surfaceData(0,0,energies[0]).reach
      const replay=[]
      burst={replay:(x,y,power)=>{replay.push(power);return true}}
      for(const power of energies)explode(false,0,0,power)
      burst=null
      const restarted=scatterEnergy(lastScatterTap+options.scatterReset+1)
      return {energies,reach,replay,restarted}
    }""")
    expected=[.3,.475,.65,.825,1]
    assert all(abs(actual-want)<1e-9 for actual,want in zip(ramp['energies'],expected)), ramp
    assert ramp['energies'][0]<.4*ramp['energies'][-1] and abs(ramp['reach']-.3)<1e-9
    assert ramp['replay']==ramp['energies'] and abs(ramp['restarted']-.3)<1e-9, ramp
    # Compare the actual host-page spray footprint at the same age for tap 1
    # and tap 5. viewport gives the droplets room to show the ramp visually.
    change(box='viewport', trigger='tap', quality='low', **{'scatter-strength':'1',
          'scatter-start':'.3', 'scatter-steps':'5', 'scatter-reset':'5000'})
    wait("sectionScatter && options.quality==='low' && options.scatter===1 && options.scatterStart===.3 && options.scatterSteps===5")
    read('restart()')
    canvas.click()
    page.wait_for_timeout(350)
    def spray_area():
        return page.locator('canvas[data-mercury-scatter]').evaluate("""c=>{
          const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data
          let minx=c.width,miny=c.height,maxx=0,maxy=0
          for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(a[(y*c.width+x)*4+3]>40){
            minx=Math.min(minx,x);miny=Math.min(miny,y);maxx=Math.max(maxx,x);maxy=Math.max(maxy,y)
          }
          return Math.max(0,maxx-minx)*Math.max(0,maxy-miny)
        }""")
    first_area=spray_area()
    for _ in range(4):
        canvas.click()
        page.wait_for_timeout(40)
    page.wait_for_timeout(350)
    fifth_area=spray_area()
    assert first_area < fifth_area*.4, (first_area,fifth_area,first_area/max(1,fifth_area))
    print('Scatter footprint first/full:',round(100*first_area/max(1,fifth_area)),'% alpha-bounds',flush=True)
    change(**{'strength': 999, 'radius': -6, 'scatter-strength': 99, 'scatter-start': 9,
              'scatter-steps': 0, 'scatter-reset': 99999, 'link-delay': 9999, 'scroll': 'yes',
              'speed': 99, 'recovery': -10,
              'color': 'red', 'font': '<script>', 'quality': 'unknown', 'href': 'data:text/html,hello'})
    wait("options.strength===20 && options.radius===1 && options.scatter===5 && options.scatterStart===1 && options.scatterSteps===1 && options.scatterReset===5000 && options.linkDelay===1500 && options.scroll && options.speed===4 && options.recovery===.4")
    assert read("!options.color && !options.font && !options.href && options.quality==='auto' && cv.style.touchAction==='pan-y' && !gl?.getError()")
    assert any('Invalid color "red"' in text for text in warnings), warnings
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

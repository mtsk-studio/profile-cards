"""Exercise the Mercury editor and links offline with Python Playwright."""
from pathlib import Path
from urllib.parse import urlparse, unquote
import os

from playwright.sync_api import sync_playwright

DOCS = Path(__file__).resolve().parents[1] / "docs"
DESTINATION = "https://target.test/demo?x=1&y=2"


def serve(route):
    url = urlparse(route.request.url)
    if url.hostname == "target.test":
        return route.fulfill(content_type="text/html", body="<title>Destination</title>")
    path = (DOCS / (unquote(url.path).lstrip("/") or "index.html")).resolve()
    if url.hostname == "gallery.test" and path.is_relative_to(DOCS) and path.is_file():
        return route.fulfill(path=path)
    route.abort()


def check(browser, mobile):
    context = browser.new_context(viewport={"width": 390 if mobile else 1366, "height": 768},
                                  has_touch=True, reduced_motion="reduce" if mobile else "no-preference")
    context.route("**/*", serve)
    page = context.new_page()
    page.set_default_timeout(12500)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto("https://gallery.test/#demo3", wait_until="domcontentloaded")
    page.frame_locator("#stage iframe").locator("canvas").wait_for()
    stage = page.locator("#stage iframe").element_handle().content_frame()
    stage.wait_for_function("typeof letters !== 'undefined' && letters.length>0")
    click = page.tap if mobile else page.click
    click("#embed")
    stage.wait_for_function("suspended && !raf")
    sample = page.locator("#sample iframe").element_handle().content_frame()
    wait, read = sample.wait_for_function, sample.evaluate
    wait("typeof amount !== 'undefined' && amount>0")
    assert read("options.intro==='none'")
    assert page.evaluate("""()=>['#copy','#close','#playIntro'].every(id=>{
      const box=document.querySelector(id).getBoundingClientRect()
      return box.top>=0 && box.bottom<=innerHeight && box.width>0
    })""")
    # Default play, replay while in motion, changed intro and manual opt-in
    # with reduced motion. Check real visible changes, not just button labels.
    for _ in range(2):
        click("#playIntro")
        wait("options.intro==='assemble' && clock<.65 && letters.some(p=>Math.abs(p.a-p.x)>1)")
    page.select_option("#intro", "fade")
    wait("options.intro==='fade'")
    for _ in range(2):
        click("#playIntro")
        wait("parseFloat(getComputedStyle(cv).opacity)<.65")
    page.select_option("#intro", "none")
    wait("options.intro==='none' && getComputedStyle(cv).opacity==='1'")
    if mobile:
        page.select_option("#intro", "assemble")
        wait("options.intro==='assemble' && paused && !previewing && letters.every(p=>p.a===p.x)")
        click("#playIntro")
        wait("previewing && letters.some(p=>p.time>clock)")
        wait("paused && !previewing && !raf && clock>3")
    page.select_option("#quality", "high")
    wait("options.quality==='high' && !dirty && cv.width>=cv.clientWidth*1.95")
    assert not read("gl?.getError()")
    click("#typeStyle summary")
    click("#fontToggle")
    page.locator("#families").wait_for()
    page.fill("#font", "ar")
    names = page.locator("#families [role=option]").all_text_contents()
    assert names[:2] == ["Arial", "Arial Black"] and all("ar" in name.lower() for name in names)
    page.press("#font", "ArrowDown")
    page.press("#font", "ArrowDown")
    page.press("#font", "Enter")
    wait("options.font==='Arial Black'")
    page.fill("#font", "geo")
    click("#families [role=option]")
    wait("options.font==='Georgia'")
    page.fill("#font", "Test Family")
    page.locator("#fontMessage").wait_for()
    page.press("#font", "Enter")
    wait("options.font==='Test Family'")
    click("#fontToggle")
    page.press("#font", "Escape")
    assert not page.is_visible("#families") and page.is_visible("#embedDialog")
    click("#sizing summary")
    page.select_option("#shape", "1")
    wait("Math.abs(asp-1)<.02")
    click("#resetSize")
    wait("asp>3.4")
    click("#navigation summary")
    page.fill("#href", "javascript:alert(1)")
    page.locator("#linkHint.invalid").wait_for()
    assert read("visit.hidden")
    page.fill("#href", DESTINATION)
    page.locator("#href").blur()
    wait("!visit.hidden")
    assert 'href="https://target.test/demo?x=1&amp;y=2"' in page.input_value("#snippet")

    def open_link(selector):
        locator = sample.locator(selector)
        with context.expect_page() as popup:
            locator.tap() if mobile else locator.click()
        target = popup.value
        target.wait_for_url(DESTINATION)
        assert target.evaluate('window.opener===null')
        target.close()
        page.bring_to_front()
        # Firefox can finish the popup transition after bring_to_front returns.
        page.wait_for_function("document.hasFocus() && !document.hidden")
        wait("shown && !document.hidden")

    open_link("#visit")
    open_link("canvas")
    # A double tap must not also open a link.
    canvas = sample.locator("canvas")
    if mobile:
        rect = canvas.bounding_box()
        for _ in range(2):
            page.touchscreen.tap(rect['x']+rect['width']/2, rect['y']+rect['height']/2)
    else:
        canvas.dblclick()
    wait("letters.some(p=>p.time>clock+.25)")
    page.wait_for_timeout(430)
    assert len(context.pages) == 1
    page.select_option("#trigger", "tap")
    wait("singleTap")
    canvas.tap() if mobile else canvas.click()
    wait("letters.some(p=>p.time>clock+.25)")
    page.wait_for_timeout(420)
    assert len(context.pages) == 1
    open_link("#visit")
    page.uncheck("#interactive")
    wait("visit.classList.contains('cover')")
    open_link("#visit")
    click("#resetAll")
    wait("options.quality==='auto' && !options.href && !options.font && options.interactive")
    click("#close")
    stage.wait_for_function("!suspended")
    assert not errors, errors
    print('Editor passed', 'mobile' if mobile else 'desktop', flush=True)
    context.close()


if __name__ == '__main__':
    with sync_playwright() as playwright:
        engine = os.environ.get('BROWSER', 'chromium')
        browser = getattr(playwright, engine).launch(
            executable_path=os.getenv("CHROMIUM_PATH") if engine == 'chromium' else None)
        for touch in (False, True):
            check(browser, touch)
        browser.close()

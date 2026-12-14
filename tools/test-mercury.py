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
    assert not failed, failed
    print("Mercury passed:", canvas.get_attribute("data-renderer"))
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for force_fallback in (False, True):
            check(browser, force_fallback)
        browser.close()

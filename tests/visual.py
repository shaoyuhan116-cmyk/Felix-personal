from playwright.sync_api import sync_playwright
import os, hashlib, json
URL=os.getenv("APP_URL","http://127.0.0.1:4173")
passed=[]
def check(n, cond):
    assert cond, n
    passed.append(n)
with sync_playwright() as p:
    args=["--no-sandbox","--enable-unsafe-swiftshader","--use-angle=swiftshader"]
    b=p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None,args=args)
    page=b.new_page(viewport={"width":1440,"height":900})
    page.goto(URL,wait_until="networkidle")
    page.wait_for_selector('[data-renderer="webgl"]')
    canvas=page.locator(".particles")
    first=canvas.evaluate("e=>e.toDataURL()")
    page.mouse.move(700,300)
    page.wait_for_timeout(250)
    check("Canvas particles change over time",first!=canvas.evaluate("e=>e.toDataURL()"))
    orb=page.locator(".orb-host canvas")
    before=orb.screenshot()
    page.mouse.move(1250,750)
    page.wait_for_timeout(350)
    check("3D view changes with pointer",before!=orb.screenshot())
    page.get_by_role("button",name="暂停动效").click()
    page.wait_for_timeout(200)
    before=canvas.evaluate("e=>e.toDataURL()")
    page.wait_for_timeout(250)
    check("Particle pause stops simulation",before==canvas.evaluate("e=>e.toDataURL()"))
    for width in [375,768,1024,1440]:
        page.set_viewport_size({"width":width,"height":900})
        page.wait_for_timeout(200)
        check(f"{width}px no horizontal overflow",page.evaluate("document.documentElement.scrollWidth<=innerWidth"))
    b.close()
    b=p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None,args=["--no-sandbox","--disable-webgl"])
    page=b.new_page(viewport={"width":1280,"height":800})
    page.goto(URL,wait_until="networkidle")
    check("WebGL disabled shows fallback",page.locator('[data-renderer="fallback"] .orb-fallback').is_visible())
    page.get_by_role("button",name="进入终端").click()
    check("Terminal works without WebGL",page.locator("#command-input").evaluate("e=>document.activeElement===e"))
    b.close()
print(json.dumps({"passed":passed,"count":len(passed)},ensure_ascii=False,indent=2))

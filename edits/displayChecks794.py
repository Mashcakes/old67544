"""Regression: HUD vs device styles, actual wheel/touch input and the TV remote."""
from cityChecks349 import open_city, pl, browser, errors


def run(touch):
    page, q = open_city(touch)
    panel = page.locator('#panel')
    try:
        q('''enter349('home');G.flags.motives=G.flags.autonomy=G.flags.biology=false;
        net36().plan.beacon.until=10000;
        window.contrast794=(ink,base,overlay='rgba(0,0,0,0)')=>{
          const rgb=c=>c.match(/[0-9.]+/g).map(Number);
          const layer=rgb(overlay),alpha=layer[3]??1;
          const luminance=c=>.05+c.slice(0,3).reduce((s,v,i)=>{
            v=Number(v)/255;return s+(v<.04045?v/12.92:((v+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]
          },0);
          const r=luminance(rgb(ink))/luminance(rgb(base).map((v,i)=>v*(1-alpha)+layer[i]*alpha));return Math.max(r,1/r)
        };
        window.check794=(night,glass)=>{
          closeAll();opt.glass689=glass;skin689();handUnit().data.theme170=night?'dark':'light';show('phone');openRides('share');
          const bg=s=>getComputedStyle($('panel').querySelector(s)).backgroundColor;
          const header=bg('.top106'),box=bg('.trip-field'),el=$('destination-search'),style=getComputedStyle(el);
          // Drive and Activity share a class, not a background. Include each chip's actual fill.
          const controls=[...$('panel').querySelectorAll('.top106 :is(.brand106,button,button svg)')];
          return [style.colorScheme,style.backgroundColor,fit349(),Math.min(
            ...controls.map(e=>contrast794(getComputedStyle(e).color,header,getComputedStyle(e.closest('button')||e).backgroundColor)),
            contrast794(style.color,box),contrast794(getComputedStyle(el,'::placeholder').color,box))]
        };
        window.screen794=(kind)=>{closeAll();const f=roomFurniture().find(f=>screenKeys82.includes(f.k));f.k=kind;
          power482(f,true);show('screen82',{index:roomFurniture().indexOf(f),channel:-1})};
        window.offset794=()=>Math.round(scrollPane794().scrollTop);0''')
        for night in (False, True):
            for glass in (False, True):
                state = q(f'check794({str(night).lower()},{str(glass).lower()})')
                assert state[:3] == ['dark' if night else 'light', 'rgba(0, 0, 0, 0)', 0] and state[3] >= 4.5, state
                panel.locator('#destination-search').fill('Westgate')
                assert q("$('ride-list').innerText.includes('Westgate')")
        print('PASS · Vylo text, icons, search and both HUD styles', touch)
        if touch:
            page.set_viewport_size({'width': 660, 'height': 320})
            cdp = page.context.new_cdp_session(page)

        def scroll():
            page.wait_for_timeout(250)
            x, y, h = q('''const a=scrollPane794().getBoundingClientRect();[a.x+a.width*.54,a.y+a.height*.8,a.height*.43]''')
            if touch:
                for i in range(9):
                    cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart' if not i else 'touchMove',
                             'touchPoints': [{'x': x, 'y': y-h*i/8}]})
                page.wait_for_timeout(80)
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            else:
                page.mouse.move(x, y)
                page.mouse.wheel(0, 510)
            page.wait_for_function('document.querySelector("#panel").scrollTop>10')
            page.wait_for_timeout(180)
            return q('offset794()')

        for kind in ('tv', 'vista82'):
            q(f"screen794('{kind}');0")
            launch = panel.locator('.apps82 button').first
            launch.tap() if touch else launch.click()
            before = scroll()
            q("open190(current().arg,program43('a0_0_0'));0")
            scroll()
            page.keyboard.press('Home')
            if touch:
                panel.locator('#season190').select_option('1')
            else:
                for _ in range(3):
                    page.keyboard.press('ArrowDown')
                assert q("document.activeElement.getAttribute('aria-label')") == 'Next season'
                page.keyboard.press('Enter')
                page.keyboard.press('ArrowDown')
                page.keyboard.press('ArrowUp')
                assert q("document.activeElement.getAttribute('aria-label')") == 'Previous season'
            s = q('''const r=$('season190').getBoundingClientRect();
              [$('season190').value,!!$('panel').querySelector('.episode190 button.thumb190:enabled'),
               r.top>=$('panel').querySelector('.top190').getBoundingClientRect().bottom,fit349(),gl.getError()]''')
            assert s == ['1', True, True, 0, 0], s
            panel.locator('.back190').click()
            assert abs(q('offset794()')-before) <= 1
            for app in ('GameDay', 'Soundwave'):
                q(f"screen794('{kind}');0")
                button = panel.get_by_role('button', name=app, exact=True).first
                button.tap() if touch else button.click()
                scroll()
                saved = q('ui.at(-2).scroll')
                assert q('back();offset794()') == round(saved)
        print('PASS · Palm and Vista, seasons, guide, GameDay, Soundwave and Back', touch)
    finally:
        page.close()


if __name__ == '__main__':
    try:
        run(False)
        run(True)
        assert not errors, errors
    finally:
        browser.close()
        pl.stop()

"""Run after obtaining a temporary test-user session with lovable auth-session.
Checks private profile access and real account editing; never run against an owner's account.
"""
import asyncio
import json
import re
from pathlib import Path
from uuid import uuid4
from playwright.async_api import async_playwright, expect
from lovable_playwright_defaults import signed_in_context

ROOT = Path('/dev-server')
SHOTS = Path('/tmp/browser/profiles/screenshots')
SHOTS.mkdir(parents=True, exist_ok=True)
expect.set_options(timeout=15000)

async def main():
    session = json.loads(Path('/root/.cache/lovable-auth/session.json').read_text())
    assert session['email'].startswith('agent-test+'), 'Use a temporary test user, not a real account'
    env = dict(re.findall(r'^(\w+)="([^"]*)"', (ROOT / '.env').read_text(), re.M))
    endpoint = env['VITE_SUPABASE_URL'] + '/rest/v1/profiles'
    public_headers = {'apikey': env['VITE_SUPABASE_PUBLISHABLE_KEY']}
    private_headers = {**public_headers, 'Authorization': 'Bearer ' + session['access_token']}
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await signed_in_context(browser, viewport={'width':1280, 'height':1800})
        page = await context.new_page()
        page.on('pageerror', lambda e: print('PAGEERROR:', e))
        page.on('console', lambda m: m.type == 'error' and print('CONSOLE ERROR:', m.text))
        try:
            await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
            await page.get_by_role('button', name='Account', exact=True).click()
            await expect(page.get_by_text('Signed in as ', exact=False)).to_be_visible()
            await page.get_by_label('Display name', exact=True).fill('  Profile Test  ')
            await page.get_by_role('button', name='Save profile', exact=True).click()
            await expect(page.get_by_text('Profile saved.', exact=True)).to_be_visible()
            await expect(page.get_by_label('Display name', exact=True)).to_have_value('Profile Test')
            await page.locator('form').filter(has=page.get_by_label('Display name')).screenshot(path=str(SHOTS/'desktop.png'))
            await page.reload(wait_until='domcontentloaded')
            await page.get_by_role('button', name='Account', exact=True).click()
            await expect(page.get_by_label('Display name')).to_have_value('Profile Test')
            print('check ok: display name saves and survives reload')
            own = await context.request.get(endpoint+'?select=user_id,display_name', headers=private_headers)
            assert own.ok
            rows = await own.json()
            assert rows == [{'user_id':session['user_id'], 'display_name':'Profile Test'}]
            anonymous = await context.request.get(endpoint+'?select=display_name', headers=public_headers)
            assert anonymous.status in (401,403), 'Signed-out visitors must not read profiles'
            forged = await context.request.post(endpoint, headers=private_headers, data={'user_id':str(uuid4()), 'display_name':'Forbidden'})
            assert forged.status == 403 and (await forged.json())['code'] == '42501'
            print('check ok: profile belongs to user; anonymous reads and forged ownership are denied')
            await page.set_viewport_size({'width':390, 'height':844})
            await page.get_by_label('Display name').fill('Phone Profile')
            await page.get_by_role('button', name='Save profile', exact=True).click()
            await expect(page.get_by_text('Profile saved.', exact=True)).to_be_visible()
            await page.locator('form').filter(has=page.get_by_label('Display name')).screenshot(path=str(SHOTS/'phone.png'))
            await page.get_by_label('Display name').fill('')
            await page.get_by_role('button', name='Save profile', exact=True).click()
            await expect(page.get_by_text('Profile saved.', exact=True)).to_be_visible()
            await page.reload(wait_until='domcontentloaded')
            await page.get_by_role('button', name='Account', exact=True).click()
            await expect(page.get_by_label('Display name')).to_have_value('')
            print('check ok: phone saves; optional display name can be cleared')
            await page.get_by_role('button', name='Sign out', exact=True).click()
            await expect(page.get_by_role('heading', name='Sign in to VEXNOVA LABS')).to_be_visible()
            await expect(page.get_by_label('Display name')).to_have_count(0)
            print('check ok: sign-out hides private profile')
        except Exception:
            print('FAILED at', page.url)
            print(await page.locator('body').aria_snapshot())
            await page.screenshot(path=str(SHOTS/'failure.png'))
            raise
        finally:
            await browser.close()

asyncio.run(main())

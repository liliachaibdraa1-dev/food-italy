"""App icons: the lemon from the site header on the site's green. Run by hand when the icon changes: python3 scripts/build-app-icons.py (needs google-chrome)."""
import re, subprocess, tempfile, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
svg = re.search(r'image/svg\+xml,([^"]+)', (root / 'index.html').read_text()).group(1)
paths = re.findall(r"<path d='([^']+)'/", svg.replace('%3C', '<').replace('%3E', '>'))[1:]
lemon = ''.join(f'<path d="{p}"/>' for p in paths)
def icon(size, scale, frame):
    k = 512 * scale / 48; off = (512 - 48 * k) / 2
    ring = '<rect x="22" y="22" width="468" height="468" fill="none" stroke="#c9973f" stroke-width="8"/>' if frame else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="{size}" height="{size}"><path fill="#1f3a2e" d="M0 0h512v512H0z"/>{ring}<g fill="#fbf4e4" transform="translate({off} {off}) scale({k})">{lemon}</g></svg>'
for name, size, scale, frame in [('icon-192', 192, .72, True), ('icon-512', 512, .72, True), ('maskable-512', 512, .54, False), ('apple-touch-icon', 180, .66, False)]:
    with tempfile.TemporaryDirectory() as t:
        page = pathlib.Path(t) / 'i.html'
        page.write_text(f'<style>body{{margin:0}}svg{{display:block}}</style>{icon(size, scale, frame)}')
        subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--hide-scrollbars', f'--window-size={size},{size}', f'--screenshot={root}/public/icons/{name}.png', str(page)], check=True, capture_output=True)

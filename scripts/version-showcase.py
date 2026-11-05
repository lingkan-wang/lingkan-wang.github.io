"""Give the static homepage showcase assets content-based cache keys."""
from pathlib import Path
from hashlib import sha256
import json
import re

ROOT = Path(__file__).resolve().parents[1]
page = ROOT / 'index.html'
html = page.read_text()
versions = {}
for name in ['latest-work.css', 'work-showcase-data.js', 'latest-work.js']:
    digest = sha256((ROOT / 'assets' / name).read_bytes()).hexdigest()[:12]
    versions[name] = digest
    pattern = r'((?:href|src)="assets/' + re.escape(name) + r')(?:\?[^\"]*)?(\")'
    html, count = re.subn(pattern, lambda match: match.group(1) + '?v=' + digest + match.group(2), html)
    if count != 1:
        raise SystemExit('Expected one homepage link for ' + name)
page.write_text(html)
(ROOT / 'assets/showcase-versions.json').write_text(json.dumps(versions, indent=2) + '\n')
print(json.dumps(versions))

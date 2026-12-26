import hashlib
import json
from pathlib import Path
import tempfile
import zipfile

root = Path(__file__).resolve().parent.parent
manifest = 'release-prep/inventory.json'
inventory = json.loads((root / manifest).read_text(encoding='utf8'))
data = {}
for name in sorted([*inventory, manifest]):
    file = root / name
    if (file.resolve() != file or not file.is_relative_to(root)
            or file.relative_to(root).as_posix() != name
            or file.stat().st_nlink != 1):
        raise ValueError(name)
    body = file.read_bytes().replace(b'\r\n', b'\n')
    if name != manifest and hashlib.sha256(body).hexdigest() != inventory[name]:
        raise ValueError('Source changed since staging: ' + name)
    data[name] = body
target = Path(tempfile.mkdtemp(prefix='designkit-zip-')) / 'DesignKit.zip'
with zipfile.ZipFile(target, 'x') as archive:
    for name, body in data.items():
        archive.writestr(zipfile.ZipInfo(name), body, compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(target) as archive:
    if archive.namelist() != list(data) or any(archive.read(n) != b for n, b in data.items()):
        raise ValueError('Archive mismatch')
print(target)
print(hashlib.sha256(target.read_bytes()).hexdigest())

from pathlib import Path
import zipfile
c=Path(".")
root=c/"offline-1.5.0"
zipname=c/'DesignKit-1.5.0-offline.zip'
with zipfile.ZipFile(zipname,'x',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(root.rglob('*'), key=lambda p: p.as_posix().lower()):
  if not p.is_file():continue
  assert p.suffix in ['.tsv','.md','.html','.txt','.jpg','.mp4']
  info=zipfile.ZipInfo(p.relative_to(root).as_posix(),date_time=(2026,12,27,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED
  z.writestr(info,p.read_bytes())
with zipfile.ZipFile(zipname) as z:
 assert z.testzip() is None

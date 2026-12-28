"""Build a reproducible one-file ZIP with Python 3 and Node.js."""
from pathlib import Path
from subprocess import check_output
from zipfile import ZipFile, ZipInfo
import sys

root = Path(__file__).resolve().parent
target = root / 'download' / 'Mossware-CSV-Check.zip'
page = check_output(['node', str(root / 'portable.cjs')])
name = 'Mossware-CSV-Check.html'
if sys.argv[1:] == ['--check']:
    with ZipFile(target) as archive:
        if archive.namelist() != [name] or archive.read(name) != page:
            raise SystemExit('Rebuild the browser download with python3 package.py')
elif not sys.argv[1:]:
    target.parent.mkdir(exist_ok=True)
    entry = ZipInfo(name)
    entry.create_system = 3
    entry.external_attr = 0o100644 << 16
    with ZipFile(target, 'w') as archive:
        archive.writestr(entry, page)
else:
    raise SystemExit('Usage: python3 package.py [--check]')

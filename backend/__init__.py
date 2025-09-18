# Allow `import services` to resolve to `backend.services`
import sys as _sys
from . import services as _services  # noqa: F401
_sys.modules.setdefault('services', _services)

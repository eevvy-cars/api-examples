import json
import os
import sys
from pathlib import Path
from http.client import HTTPSConnection

routes = json.loads((Path(__file__).resolve().parents[1] / "requests.json").read_text())
name = sys.argv[1] if len(sys.argv) > 1 else "usage"
key = os.environ.get("EEVVY_KEY")
if not key or name not in routes:
    sys.exit("Set EEVVY_KEY and choose a request from requests.json")

conn = HTTPSConnection("api.eevvy.co.uk", timeout=15)
try:
    conn.request("GET", routes[name], headers={"Authorization": f"Bearer {key}"})
    response = conn.getresponse()
    if not 200 <= response.status < 300:
        sys.exit(f"Request failed with HTTP {response.status}")
    print(json.dumps(json.load(response), indent=2))
except (OSError, ValueError):
    sys.exit("Could not retrieve JSON from eevvy")
finally:
    conn.close()

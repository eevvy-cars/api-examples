# eevvy EV API examples

Compare a Tesla Model Y with an MG4, find cars by range or estimate what a home charge costs. Each example sends one request and prints the JSON response.

[API reference](https://api.eevvy.co.uk/docs) · [Try without a key](https://api.eevvy.co.uk/explore) · [Postman](postman/) · [AI assistants](mcp/)

## Start with your balance

[Create a free key](https://api.eevvy.co.uk/my-account). In Bash, run these commands from the repository root. Paste your key at the hidden prompt.

```bash
read -rs -p "eevvy key: " EEVVY_KEY
export EEVVY_KEY
echo
sh curl/usage.sh
```

Checking your balance is free. Use curl 7.76 or later. Keep the key on your server and out of browser code, URLs and commits. Run `unset EEVVY_KEY` when finished.

## Compare two cars

Choose one command. Each uses the same two example vehicles and needs no third-party packages.

```bash
node javascript/ev.mjs compare  # Node.js 20+
python3 python/ev.py compare   # Python 3.9+
php php/ev.php compare         # PHP 8+ with cURL
```

## Try a different question

Replace `compare` with any name below. Leave it out to check your balance.

| Request | What you get |
| --- | --- |
| `models` | Find the Tesla Model Y |
| `vehicles` | Find a UK 2025 Model Y version |
| `vehicle` | Look up a specific version by ID |
| `search` | Find Teslas with at least 300 miles of rated range |
| `compare` | Compare a Model Y with an MG4 |
| `charge` | Estimate charging from 20% to 80% at 7p per kWh |
| `costs` | Estimate costs for 10,000 miles a year at 24p per kWh |
| `similar` | Find alternatives to a Model Y |
| `ratings` | Check UK test results for a Kia EV4 |
| `charging` | Look up UK charging price data |
| `grants` | Check a UK grant listing |
| `changes` | See catalogue changes |
| `usage` | Check your remaining requests |

Edit [requests.json](requests.json) to change the inputs. For example, change `tariff_pence=7` to `tariff_pence=12` and run `node javascript/ev.mjs charge` again. For another car, use the URL-encoded `unique_code` from a vehicle search.

## Access and errors

Free includes 500 requests per month for non-commercial use. Some tools are limited to [sample vehicles](https://api.eevvy.co.uk/docs#examples) or require a [paid plan](https://api.eevvy.co.uk/pricing). Check the [API reference](https://api.eevvy.co.uk/docs) for current limits and fields.

- **401** — check the key in your terminal.
- **403** — check your plan and the vehicle or filter you selected.
- **429** — check your balance and wait before retrying.

[OpenAPI specification](https://api.eevvy.co.uk/openapi.json) · [API usage terms](https://api.eevvy.co.uk/docs#use)

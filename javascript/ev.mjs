import { readFileSync } from "node:fs";

const routes = JSON.parse(readFileSync(new URL("../requests.json", import.meta.url), "utf8"));
const name = process.argv[2] ?? "usage";
const key = process.env.EEVVY_KEY;
if (name === "--help" || !Object.hasOwn(routes, name)) {
  console.log("Example: node --env-file=.env javascript/ev.mjs compare");
  console.log("Available requests:", Object.keys(routes).join(", "));
  process.exit(name === "--help" ? 0 : 1);
}

if (!key) {
  console.error("Add EEVVY_KEY to .env and run node --env-file=.env javascript/ev.mjs " + name);
  process.exit(1);
}

try {
  const response = await fetch("https://api.eevvy.co.uk" + routes[name], {
    headers: { Authorization: "Bearer " + key },
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    console.error("Request failed with HTTP", response.status);
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify(await response.json(), null, 2));
  }
} catch {
  console.error("Could not retrieve JSON from eevvy");
  process.exitCode = 1;
}

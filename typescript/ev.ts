import routes from "../requests.json" with { type: "json" };

type Example = keyof typeof routes;

function isExample(name: string): name is Example {
  return Object.hasOwn(routes, name);
}

async function request(example: Example, key: string): Promise<unknown> {
  const response = await fetch("https://api.eevvy.co.uk" + routes[example], {
    headers: { Authorization: `Bearer ${key}` },
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}`);
  }
  return response.json();
}

const name = process.argv[2] ?? "usage";
const key = process.env.EEVVY_KEY;

if (name === "--help" || !isExample(name)) {
  console.log("Example: node --env-file=.env typescript/ev.ts compare");
  console.log("Available requests:", Object.keys(routes).join(", "));
  process.exitCode = name === "--help" ? 0 : 1;
} else if (!key) {
  console.error("Set EEVVY_KEY in .env and run with node --env-file=.env");
  process.exitCode = 1;
} else {
  try {
    const result = await request(name, key);
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Request failed");
    process.exitCode = 1;
  }
}

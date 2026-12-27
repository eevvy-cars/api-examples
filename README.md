# eevvy EV API

Search UK electric cars, compare their range and estimate charging costs.

[Try it without a key](https://api.eevvy.co.uk/explore)

## Compare two EVs with TypeScript

1. [Get a free API key](https://api.eevvy.co.uk/my-account).
2. In your local copy of this repo, copy `.env.example` to `.env` and add your key after `EEVVY_KEY=`.
3. Run the [TypeScript example](typescript/ev.ts) with Node.js 24 or newer.

```sh
node --env-file=.env typescript/ev.ts compare
```

You’ll get specs for a Tesla Model Y and an MG4 in one JSON response. For a home charging estimate, replace `compare` with `charge`.

Keep your key private. The `.env` file is ignored by Git.

## More examples

- [All 13 requests and other languages](EXAMPLES.md)
- [Postman](postman/)
- [AI assistants](mcp/)
- [API documentation](https://api.eevvy.co.uk/docs)

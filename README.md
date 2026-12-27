# eevvy EV API

Search UK electric cars, compare their range and estimate charging costs.

[Try it without a key](https://api.eevvy.co.uk/explore)

## Compare a Tesla Model Y and an MG4

1. [Get a free API key](https://api.eevvy.co.uk/my-account).
2. In your local copy of this repo, copy `.env.example` to `.env` and add your key after `EEVVY_KEY=`.
3. Run this from the project folder with Node.js 22 or newer.

```sh
node --env-file=.env javascript/ev.mjs compare
```

You’ll get both cars’ specs in one JSON response. For a home charging estimate, replace `compare` with `charge`.

Keep your key private. The `.env` file is ignored by Git.

## More examples

- [All 13 requests and other languages](EXAMPLES.md)
- [Postman](postman/)
- [AI assistants](mcp/)
- [API documentation](https://api.eevvy.co.uk/docs)

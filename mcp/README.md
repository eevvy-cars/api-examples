# Ask an assistant about EVs

On a [paid plan](https://api.eevvy.co.uk/pricing), add a remote MCP connector in a compatible assistant. Use Streamable HTTP and this address.

```text
https://api.eevvy.co.uk/mcp
```

Choose OAuth and sign in to eevvy. Check the assistant name before granting read access. Keep your API key out of the chat.

> Compare the 2025 Tesla Model Y with the 2024 MG4. Which has the longer official range? Estimate the cost of driving each 10,000 miles at 24p per kWh.

Each successful tool call uses one request. A question can trigger several calls. [Setup and permissions](https://api.eevvy.co.uk/docs#mcp)

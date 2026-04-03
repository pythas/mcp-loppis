# mcp-loppis

MCP server for searching Blocket, Sweden's largest second-hand marketplace.

## Tools

- **`blocket_options`** — returns all valid filter values (locations, categories, sort orders)
- **`search_blocket`** — search for listings with optional filters for region, category, sort, and pagination
- **`get_blocket_ad`** — fetch full details for a single ad by ID

## Usage

Run directly with npx:

```sh
npx @pythas/mcp-loppis
```

Or add to your MCP client config:

```json
{
  "mcpServers": {
    "loppis": {
      "command": "npx",
      "args": ["-y", "@pythas/mcp-loppis"]
    }
  }
}
```

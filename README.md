# Pet Urn Capacity & Ashes Volume Calculator (Library + MCP Server)

Zero-dependency pet cremation urn capacity calculator (1 cu in/lb + 10% + 3 cu in safety margin, flame & aquamation) with stdio MCP server.

- Full interactive guide & reference: https://whitedoeurns.com/pages/pet-urn-size-guide
- License: MIT
- Zero runtime dependencies (Node.js 18+ ESM + stdio Model Context Protocol server)

## Quick Start

```js
import * as tool from '@ripleysnest/pet-urn-capacity';
```

## MCP Server (`stdio`)

Add to any MCP client (`Claude Desktop`, `Cursor`, `VS Code`, `Codex`):

```json
{
  "mcpServers": {
    "pet-urn-capacity-mcp": {
      "command": "npx",
      "args": ["-y", "@ripleysnest/pet-urn-capacity"]
    }
  }
}
```

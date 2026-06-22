// Simple HTTP/SSE Multiplexing server for MCP
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { SSEServerTransport } = require("@modelcontextprotocol/sdk/server/sse.js");
const express = require("express");
const { spawn } = require("child_process");

const app = express();
const port = process.env.PORT || 3000;

// Setup remote tools: GitHub + E2B + Fetch
// GitHub: GITHUB_TOKEN from env
// E2B: E2B_API_KEY from env

console.log("Remote MCP Hub Running on port " + port);

app.get("/health", (req, res) => {
  res.send("MCP Hub v2 OK");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

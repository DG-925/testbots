// Builds a discord.js Client. If HTTPS_PROXY is set (e.g. in a sandbox or corporate network),
// both REST calls and the gateway websocket are routed through it. Without a proxy this is a plain Client.
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;

if (proxy) {
  // Must run before discord.js loads, because @discordjs/ws captures ws.WebSocket at import time.
  const ws = require('ws');
  const { HttpsProxyAgent } = require('https-proxy-agent');
  const agent = new HttpsProxyAgent(proxy);
  const Base = ws.WebSocket;
  class ProxiedWebSocket extends Base {
    constructor(url, protocols, opts = {}) {
      super(url, protocols, { ...opts, agent });
    }
  }
  ws.WebSocket = ProxiedWebSocket;
}

const { Client, GatewayIntentBits } = require('discord.js');

function createClient() {
  const options = { intents: [GatewayIntentBits.Guilds] };
  if (proxy) {
    const { ProxyAgent } = require('undici');
    options.rest = { agent: new ProxyAgent(proxy) };
  }
  return new Client(options);
}

module.exports = { createClient };

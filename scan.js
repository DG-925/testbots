// One-shot: log in, scan the server in GUILD_ID, print the tree and save JSON, then exit.
require('dotenv').config();
const { createClient } = require('./client');
const fs = require('node:fs');
const { scanGuild, formatReport } = require('./scanner');

const { DISCORD_TOKEN, GUILD_ID } = process.env;
const client = createClient();

client.once('clientReady', async () => {
  try {
    const guild = await client.guilds.fetch(GUILD_ID);
    const report = await scanGuild(guild);
    console.log(formatReport(report));
    const file = `scan-${GUILD_ID}.json`;
    fs.writeFileSync(file, JSON.stringify(report, null, 2));
    console.log(`\nSaved full report to ${file}`);
  } catch (err) {
    console.error('Scan failed:', err.message);
    process.exitCode = 1;
  } finally {
    client.destroy();
  }
});

client.login(DISCORD_TOKEN);

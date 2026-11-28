// Usage:
//   node topics.js christmas   set the Christmas channel topics (saves current topics first)
//   node topics.js restore     put the previous topics back from topics-backup.json
require('dotenv').config();
const { createClient } = require('./client');
const fs = require('node:fs');

const mode = process.argv[2];
if (!['christmas', 'restore'].includes(mode)) {
  console.error('Usage: node topics.js christmas|restore');
  process.exit(1);
}
const BACKUP = 'topics-backup.json';
const { DISCORD_TOKEN, GUILD_ID } = process.env;
const client = createClient();

client.once('clientReady', async () => {
  try {
    const guild = await client.guilds.fetch(GUILD_ID);
    const channels = await guild.channels.fetch();
    let targets;
    if (mode === 'christmas') {
      targets = require('./christmas-topics');
      if (!fs.existsSync(BACKUP)) {
        const backup = {};
        for (const id of Object.keys(targets)) if (channels.get(id)) backup[id] = channels.get(id).topic ?? '';
        fs.writeFileSync(BACKUP, JSON.stringify(backup, null, 2));
        console.log(`Saved current topics to ${BACKUP}`);
      }
    } else {
      targets = JSON.parse(fs.readFileSync(BACKUP, 'utf8'));
    }
    let ok = 0, skipped = 0, failed = 0;
    for (const [id, topic] of Object.entries(targets)) {
      const c = channels.get(id);
      if (!c) { console.log(`missing  ${id}`); failed++; continue; }
      if ((c.topic ?? '') === topic) { skipped++; continue; }
      try {
        await c.setTopic(topic || null, `Christmas topics (${mode})`);
        console.log(`set      ${c.name}`);
        ok++;
      } catch (err) {
        console.log(`FAILED   ${c.name}: ${err.message}`);
        failed++;
      }
    }
    console.log(`\nDone: ${ok} updated, ${skipped} already correct, ${failed} failed`);
  } finally {
    client.destroy();
  }
});

client.login(DISCORD_TOKEN);

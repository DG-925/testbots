// Usage:
//   node roles.js christmas   rename roles to the Christmas names (saves current names first)
//   node roles.js restore     put the previous role names back from roles-backup.json
require('dotenv').config();
const { createClient } = require('./client');
const fs = require('node:fs');

const mode = process.argv[2];
if (!['christmas', 'restore'].includes(mode)) {
  console.error('Usage: node roles.js christmas|restore');
  process.exit(1);
}
const BACKUP = 'roles-backup.json';
const { DISCORD_TOKEN, GUILD_ID } = process.env;
const client = createClient();

client.once('clientReady', async () => {
  try {
    const guild = await client.guilds.fetch(GUILD_ID);
    const roles = await guild.roles.fetch();
    let targets;
    if (mode === 'christmas') {
      targets = require('./christmas-roles');
      if (!fs.existsSync(BACKUP)) {
        const backup = {};
        for (const id of Object.keys(targets)) if (roles.get(id)) backup[id] = roles.get(id).name;
        fs.writeFileSync(BACKUP, JSON.stringify(backup, null, 2));
        console.log(`Saved current role names to ${BACKUP}`);
      }
    } else {
      targets = JSON.parse(fs.readFileSync(BACKUP, 'utf8'));
    }
    let ok = 0, skipped = 0, failed = 0;
    for (const [id, name] of Object.entries(targets)) {
      const role = roles.get(id);
      if (!role) { console.log(`missing  ${id}`); failed++; continue; }
      if (role.name === name) { skipped++; continue; }
      const old = role.name;
      try {
        await role.setName(name, `Christmas roles (${mode})`);
        console.log(`renamed  ${old}  ->  ${name}`);
        ok++;
      } catch (err) {
        console.log(`FAILED   ${old}: ${err.message}`);
        failed++;
      }
    }
    console.log(`\nDone: ${ok} renamed, ${skipped} already correct, ${failed} failed`);
  } finally {
    client.destroy();
  }
});

client.login(DISCORD_TOKEN);

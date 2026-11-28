# testbots — Discord channel scanner

A discord.js v14 bot that scans every channel (and its active threads) in a server.

## Setup
```bash
npm install
cp .env.example .env   # then fill in DISCORD_TOKEN and GUILD_ID
```

## Usage
- `npm run scan`: one-shot scan. Prints the channel tree and writes `scan-<GUILD_ID>.json`.
- `npm start`: runs the bot and registers a `/scan` slash command in the server
  (only members with Manage Channels can use it by default; the reply is ephemeral).

If `HTTPS_PROXY` is set, REST and gateway traffic are routed through that proxy automatically.

Never commit `.env`. It is gitignored.

## Christmas theme
- `node rename.js christmas`: renames every channel to the names in `christmas-names.js`.
  The first run saves the original names to `names-backup.json`.
- `node rename.js restore`: puts the original names back.
- `node topics.js christmas`: sets the Christmas channel topics from `christmas-topics.js`
  (the first run saves the old topics to `topics-backup.json`).
- `node topics.js restore`: puts the old topics back.
- `node roles.js christmas` / `node roles.js restore`: Christmas role names from `christmas-roles.js`
  (old names saved in `roles-backup.json`).

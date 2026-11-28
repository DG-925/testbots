// Long-running bot: registers a /scan slash command in GUILD_ID.
require('dotenv').config();
const { createClient } = require('./client');
const { SlashCommandBuilder, PermissionFlagsBits, AttachmentBuilder } = require('discord.js');
const { scanGuild, formatReport } = require('./scanner');

const { DISCORD_TOKEN, GUILD_ID } = process.env;
const client = createClient();

const scanCommand = new SlashCommandBuilder()
  .setName('scan')
  .setDescription('Scan and list every channel in this server')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

client.once('clientReady', async () => {
  console.log(`Logged in as ${client.user.tag}`);
  const guild = await client.guilds.fetch(GUILD_ID);
  await guild.commands.set([scanCommand]);
  console.log(`Registered /scan in ${guild.name}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== 'scan') return;
  await interaction.deferReply({ ephemeral: true });
  const text = formatReport(await scanGuild(interaction.guild));
  if (text.length <= 1900) {
    await interaction.editReply('```\n' + text + '\n```');
  } else {
    const file = new AttachmentBuilder(Buffer.from(text), { name: 'channel-scan.txt' });
    await interaction.editReply({ content: 'Scan complete:', files: [file] });
  }
});

client.login(DISCORD_TOKEN);

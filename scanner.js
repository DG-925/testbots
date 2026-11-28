const { ChannelType, PermissionFlagsBits } = require('discord.js');

const TYPE_NAMES = Object.fromEntries(
  Object.entries(ChannelType).filter(([, v]) => typeof v === 'number').map(([k, v]) => [v, k])
);

/** Fetch every channel (and active thread) in a guild and return a structured report. */
async function scanGuild(guild) {
  const channels = await guild.channels.fetch();
  const me = await guild.members.fetchMe();
  let threads = [];
  try {
    const active = await guild.channels.fetchActiveThreads();
    threads = [...active.threads.values()];
  } catch { /* missing permission – skip threads */ }

  const describe = (c) => ({
    id: c.id,
    name: c.name,
    type: TYPE_NAMES[c.type] ?? String(c.type),
    position: c.rawPosition ?? 0,
    topic: c.topic ?? null,
    nsfw: c.nsfw ?? false,
    botCanView: c.permissionsFor(me)?.has(PermissionFlagsBits.ViewChannel) ?? false,
  });

  const all = [...channels.values()].filter(Boolean);
  const categories = all
    .filter((c) => c.type === ChannelType.GuildCategory)
    .sort((a, b) => a.rawPosition - b.rawPosition);

  const childrenOf = (parentId) =>
    all.filter((c) => c.type !== ChannelType.GuildCategory && (c.parentId ?? null) === parentId)
      .sort((a, b) => a.rawPosition - b.rawPosition)
      .map((c) => ({
        ...describe(c),
        threads: threads.filter((t) => t.parentId === c.id).map(describe),
      }));

  const counts = {};
  for (const c of all) counts[TYPE_NAMES[c.type]] = (counts[TYPE_NAMES[c.type]] ?? 0) + 1;

  return {
    guild: { id: guild.id, name: guild.name, memberCount: guild.memberCount },
    scannedAt: new Date().toISOString(),
    totals: { channels: all.length, activeThreads: threads.length, byType: counts },
    uncategorized: childrenOf(null),
    categories: categories.map((cat) => ({ ...describe(cat), channels: childrenOf(cat.id) })),
  };
}

/** Render a report as a readable text tree. */
function formatReport(r) {
  const icon = { GuildText: '#', GuildVoice: '🔊', GuildAnnouncement: '📢', GuildNews: '📢', GuildStageVoice: '🎙', GuildForum: '🗂', GuildMedia: '🖼' };
  const line = (c, indent) =>
    `${indent}${icon[c.type] ?? '•'} ${c.name} (${c.type}, ${c.id})${c.botCanView ? '' : ' [bot cannot view]'}`;
  const out = [
    `Server: ${r.guild.name} (${r.guild.id}) — ${r.guild.memberCount} members`,
    `Channels: ${r.totals.channels}, active threads: ${r.totals.activeThreads}`,
    `By type: ${Object.entries(r.totals.byType).map(([k, v]) => `${k}=${v}`).join(', ')}`,
    '',
  ];
  const emit = (list, indent) => {
    for (const c of list) {
      out.push(line(c, indent));
      for (const t of c.threads ?? []) out.push(line(t, indent + '    ↳ '));
    }
  };
  emit(r.uncategorized, '');
  for (const cat of r.categories) {
    out.push(`📁 ${cat.name.toUpperCase()} (${cat.id})`);
    emit(cat.channels, '   ');
  }
  return out.join('\n');
}

module.exports = { scanGuild, formatReport };

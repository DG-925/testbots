// Christmas names for Yoda's Family, keyed by channel ID.
const SC = { a:'ᴀ',b:'ʙ',c:'ᴄ',d:'ᴅ',e:'ᴇ',f:'ꜰ',g:'ɢ',h:'ʜ',i:'ɪ',j:'ᴊ',k:'ᴋ',l:'ʟ',m:'ᴍ',n:'ɴ',o:'ᴏ',p:'ᴘ',q:'ǫ',r:'ʀ',s:'ꜱ',t:'ᴛ',u:'ᴜ',v:'ᴠ',w:'ᴡ',x:'x',y:'ʏ',z:'ᴢ' };
const sc = (s) => [...s.toLowerCase()].map((c) => SC[c] || c).join('');
// Bold sans letters for categories: the server uppercases category names, which breaks small-caps r and i.
const bold = (s) => [...s.toUpperCase()].map((c) => (c >= 'A' && c <= 'Z' ? String.fromCodePoint(0x1d5d4 + c.charCodeAt(0) - 65) : c)).join('');
const cat = (emo, words) => `${emo} ${bold(words)} ${emo}`;
const ch = (emo, words) => `${emo}・${sc(words)}`;

module.exports = {
  // Categories
  '1452281813140639776': cat('⛄', 'server stats'),
  '1337155038996598898': cat('🎅', 'yoda servers (info)'),
  '1337166359335010324': cat('🎄', 'community'),
  '1522273858126745772': cat('🎁', 'games'),
  '1337155038996598899': cat('🔔', 'voice channels'),
  '1337175792140025876': cat('🌟', 'movie night'),
  '1337661998573289513': cat('📜', 'server logs'),
  '1349163884296011878': cat('🗝️', 'admin'),
  // Server stats (voice)
  '1452281817251057685': ch('❄️', 'all members: 87'),
  '1452281825014583347': ch('🦌', 'bots: 24'),
  '1452281820971532434': ch('🧝', 'members: 63'),
  // Info
  '1337163173777772554': ch('🔔', 'announcements'),
  '1337163117305663540': ch('🎀', 'rules'),
  '1337162228020936784': ch('🎅', 'welcome'),
  '1337660843843915806': ch('🎁', 'boosters'),
  '1348084112220749917': ch('🧁', 'birthdays'),
  '1337661084823453798': ch('⭐', 'level-up'),
  '1522558553951440936': ch('🧦', 'roles'),
  // Community
  '1337166988069306398': ch('☃️', 'general'),
  '1522274210569781390': ch('📯', 'news'),
  '1337166964485001246': ch('🎊', 'memes'),
  '1337167232337313882': ch('🍪', 'cooking'),
  '1337168122083541013': ch('🎶', 'music'),
  '1337657063253475412': ch('🧝', 'bot-commands'),
  '1522427991890858024': ch('🌟', 'horoscope'),
  '1435347323457896488': ch('🖍️', 'art'),
  '1354199988334366881': ch('💝', 'girls-only'),
  // Games
  '1522287178468823122': ch('🎁', 'free-games'),
  '1337167795951108126': ch('🛷', 'gaming-chat'),
  '1520861314648637450': ch('⚔️', 'brawldex'),
  '1502698267211989032': ch('🍿', 'moviedex'),
  '1522276426097758238': ch('✉️', 'wordle'),
  '1522275622502662174': ch('🕯️', 'counting'),
  // Voice
  '1427421751385788491': ch('🔥', 'general #1'),
  '1522285255695011861': ch('☕', 'general #2'),
  '1522277567279792310': ch('🎮', 'gaming'),
  '1337168016667971746': ch('🎼', 'karaoke'),
  '1337169087704338503': ch('🦌', 'tal3a re7eton'),
  '1392919468312891616': ch('⛄', 'the gang'),
  '1337187743440048200': ch('💋', 'love birds'),
  '1337195719232327780': ch('🎀', 'girls only'),
  '1337195949310611550': ch('🌙', 'afk'),
  // Movie night
  '1337175828882264167': ch('🍿', 'movie night'),
  '1337175940899541034': ch('📽️', 'movies-recommendation'),
  // Logs
  '1337164660000166060': ch('❄️', 'discord-logs'),
  '1337662250546368512': ch('❄️', 'server-logs'),
  '1337662484961693696': ch('❄️', 'message-logs'),
  '1337662674619727882': ch('❄️', 'voice-logs'),
  '1337662846380675163': ch('❄️', 'member-logs'),
  '1337662969131176007': ch('❄️', 'command-logs'),
  '1545274785532084224': ch('❄️', 'invite-tracker'),
  // Admin
  '1349164060096073758': ch('🔔', 'admin vc'),
  '1373091623642206350': ch('🗝️', 'admin-chat'),
};

// bot.js | Node.js 22.12+ | discord.js v14 | Windows
require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const WebSocket = require('ws');

const token = process.env.DISCORD_TOKEN?.trim();
if (!token || token === 'YOUR_BOT_TOKEN') {
    console.error('Set DISCORD_TOKEN in .env before starting.');
    process.exit(1);
}

// Patch WebSocket send to intercept the IDENTIFY payload (op 2)
// and inject VR properties before it hits Discord's gateway
const _originalSend = WebSocket.prototype.send;
WebSocket.prototype.send = function(data, ...args) {
    try {
        const parsed = JSON.parse(data);
        if (parsed.op === 2 && parsed.d?.properties) {
            parsed.d.properties = {
                os:      'Quest',
                browser: 'Discord VR',
                device:  'Quest 3',
            };
            data = JSON.stringify(parsed);
        }
    } catch (_) {}
    return _originalSend.call(this, data, ...args);
};

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
    ]
});

client.once('ready', async () => {
    console.log(`logged in as ${client.user.tag} — VR identify sent`);
    await client.user.setPresence({
        status: 'online',
        activities: [{ name: 'Virtual Reality', type: ActivityType.Playing }],
    });
});

client.login(token).catch(() => {
    console.error('Discord login failed. Check your token and network connection.');
    process.exit(1);
});

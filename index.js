const { Client, GatewayIntentBits, Partials } = require('discord.js');
const express = require('express');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildBans,
    GatewayIntentBits.GuildModeration
  ],
  partials: [Partials.Channel]
});

const GUILD_ID = 'SUNUCU_ID';
const VOICE_CHANNEL_ID = 'SES_KANAL_ID';
const PORT = process.env.PORT || 3000;

const app = express();
app.get('/', (req,res) => res.send('Bot çalışıyor 😎'));
app.listen(PORT, () => console.log(`Web server ${PORT} portunda açık`));

client.once('ready', async () => {
  console.log(`Bot açıldı: ${client.user.tag}`);
  client.user.setStatus('idle');
  const guild = client.guilds.cache.get(GUILD_ID);
  const voiceChannel = guild.channels.cache.get(VOICE_CHANNEL_ID);
  if(voiceChannel){
    voiceChannel.join().then(() => console.log('Bot ses kanalına girdi ve AFK kaldı'))
                .catch(err => console.log('Ses kanalına girerken hata:', err));
  }
});

client.login(process.env.BOT_TOKEN);

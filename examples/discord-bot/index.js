const { Client, GatewayIntentBits } = require('discord.js');
const { Memory } = require('aimemoryapi');
require('dotenv').config();

const client = new Client({ 
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  // Ignore messages from bots
  if (message.author.bot) return;

  // Simple command: !aimemory <message>
  if (message.content.startsWith('!aimemory ')) {
    const userMessage = message.content.slice('!aimemory '.length);
    
    try {
      // Initialize memory for the user in this guild/channel
      const memory = new Memory({ 
        userId: message.author.id,
        guildId: message.guild.id,
        channelId: message.channel.id
      });
      
      const result = await memory.chat(userMessage);
      await message.reply(result.reply);
    } catch (error) {
      console.error(error);
      await message.reply('Sorry, I encountered an error processing your request.');
    }
  }
});

// Login to Discord
client.login(process.env.DISCORD_TOKEN);
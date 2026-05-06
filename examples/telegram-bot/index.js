const Telegraf = require('telegraf');
const { Memory } = require('aimemoryapi');
require('dotenv').config();

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);

// Handle text messages
bot.on('text', async (ctx) => {
  try {
    // Initialize memory for the user in this chat
    const memory = new Memory({ 
      userId: ctx.from.id,
      chatId: ctx.chat.id
    });
    
    const result = await memory.chat(ctx.message.text);
    ctx.reply(result.reply);
  } catch (error) {
    console.error(error);
    ctx.reply('Sorry, I encountered an error processing your request.');
  }
});

bot.launch();
console.log('Telegram bot started');
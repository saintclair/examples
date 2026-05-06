const { App } = require('@slack/bolt');
const { Memory } = require('aimemoryapi');
require('dotenv').config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

// Listen for messages
app.message(async ({ message, say }) => {
  // Ignore messages from bots
  if (message.subtype && message.subtype === 'bot_message') return;

  try {
    // Initialize memory for the user in this workspace
    const memory = new Memory({ 
      userId: message.user,
      workspaceId: message.team 
    });
    
    const result = await memory.chat(message.text);
    await say(result.reply);
  } catch (error) {
    console.error(error);
    await say('Sorry, I encountered an error processing your request.');
  }
});

(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('⚡️ Slack bot is running!');
})();
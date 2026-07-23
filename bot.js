require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  endpoints: "/slack/events",
});


// Listen for messages that contain "hello"
app.message("hello", async ({ message, say }) => {
  await say(`Hello, <@${message.user}>!`);
});


// log all messages
app.event("message", async ({ event }) => {
  console.log(`Received a message: ${event.text}`);
});








// Start the app
(async () => {
  await app.start(process.env.PORT || 3000);
  console.log("⚡️ Slack bot is running! on port 3000");
})();
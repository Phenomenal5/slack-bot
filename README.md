# Slack Bot

This project is a simple Slack bot built with Node.js and the Slack Bolt framework. It responds to messages that contain `hello` and logs messages received from Slack through the Events API.

## Objective

- Respond to messages in a Slack channel.
- Recognize a greeting command/message like `hello`.
- Log messages using the Slack Events API.

## Technologies Used

- Node.js
- Slack Bolt for JavaScript
- dotenv
- Slack API

## Project Structure

```text
slack-bot/
|-- bot.js
|-- package.json
|-- package-lock.json
|-- .env
`-- README.md
```

## Slack App Setup

1. Create a Slack app at https://api.slack.com/apps.
2. Add the required OAuth scopes:
   - `chat:write`
   - `channels:history`
3. Enable the Events API.
4. Subscribe to message events.
5. Install the app to your Slack workspace.
6. Copy the bot OAuth token and signing secret.

## Environment Variables

Create a `.env` file in the project root and add your Slack credentials:

```env
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
PORT=3000
```

The `.env` file should not be committed because it contains private credentials.

## Installation

Install the project dependencies:

```bash
npm install
```

## Running the Bot

Start the bot with:

```bash
node bot.js
```

By default, the bot runs on port `3000` and listens for Slack events at:

```text
/slack/events
```

If you are testing locally, expose your local server with a tool like ngrok and use the public URL as your Slack Events API request URL:

```text
https://your-ngrok-url/slack/events
```

## Bot Features

- When a user sends a message containing `hello`, the bot replies with a greeting.
- Every message event received by the bot is logged in the terminal.

## Useful Resources

- Slack API Documentation: https://api.slack.com
- Bolt for JavaScript Getting Started: https://slack.dev/bolt-js/tutorial/getting-started
- Slack Events API Guide: https://api.slack.com/apis/connections/events-api

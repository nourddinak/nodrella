# Get a Telegram message when your website is down

> Set up a free Telegram bot that messages you when your website stops answering, checked every minute from your own servers.

You need a Nodrella dashboard. If you do not have one yet, [install it first](../../#install): it takes one command on a small VPS.

## 1. Make a Telegram bot

1. In Telegram, open a chat with **@BotFather** and send `/newbot`.
2. Choose a name. BotFather answers with a token that looks like `123456:ABC...`. Keep it private: anyone who has it can send messages as your bot.
3. Open your new bot and send it any message. A bot cannot write to you first.

## 2. Find your chat ID

Open this address in your browser, with your own token in it:

```text
https://api.telegram.org/bot<your-token>/getUpdates
```

Look for `"chat":{"id":` and copy the number after it. To alert a group, add the bot to the group, send a message there and use that chat's number. It starts with a minus sign.

## 3. Connect it

In Nodrella, open **Integrations**, then **Telegram**. Paste the token and the chat ID, save, and send a test. The message arrives in a second or two.

The token is stored encrypted on your server.

## 4. Add your website

1. Open **Uptime** and press **Add check**.
2. Enter the address, such as `https://example.com`.
3. Under **Check from**, press **Everywhere** to check it from the dashboard and all your servers.

A location counts your site as down after 2 failed checks in a row, so one lost request does not wake you. If only some locations cannot reach it, you get a warning instead of a critical alert. When the site is back, the incident closes by itself.

## Fewer messages

- The **Telegram** card sends every alert to one chat for everybody. To have quiet hours, use **My Telegram alerts** in **Integrations** instead: it follows your own rules for severity, servers and hours.
- Turn on **maintenance mode** for a server or app before you deploy, and its alerts pause.

Running Node.js apps? [Monitor PM2 on several servers](../monitor-pm2-on-multiple-servers/) in the same dashboard.

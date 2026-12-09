# Deploy the chat function (free)

1. Create a free Cloudflare account (no card needed): https://dash.cloudflare.com/sign-up
2. Install Node, then in this `worker` folder run:
   npx wrangler login
   npx wrangler deploy
3. Wrangler prints a URL like https://kimwei-chat.<your-subdomain>.workers.dev
4. In index.html change `window.CHAT_ENDPOINT = "";` to that URL, then push the site.
5. If your site URL is not https://adrielpkw.github.io, edit ALLOWED_ORIGINS in worker.js.

Free allocation: 10,000 Workers AI neurons per day. When it runs out (or on any error)
the site automatically falls back to its built-in answers.
Test: curl -X POST <url> -H "Origin: https://adrielpkw.github.io" -H "Content-Type: application/json" -d '{"question":"What AI tools does he use?","lang":"en"}'

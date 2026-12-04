# Free chatbot API deployment

The portfolio remains a GitHub Pages site. This Worker hosts only the `/api/chat` endpoint and uses Cloudflare Workers Free plus Groq's Free tier. The API key is stored as a Cloudflare Worker secret; never put it in this repository or in browser code.

## Deploy

1. Create or sign in to a Cloudflare account and keep the account on the Workers Free plan.
2. From this directory, install Wrangler if needed and authenticate:

   ```powershell
   npx wrangler@latest login
   ```

3. Deploy the Worker:

   ```powershell
   npx wrangler@latest deploy
   ```

4. Add the Groq API key as a Worker secret:

   ```powershell
   npx wrangler@latest secret put GROQ_API_KEY
   ```

   Paste the key only into Wrangler's hidden prompt. Do not paste it into chat or commit it.

5. Check the deployed `https://<worker-url>/healthz` route. The `workers.dev` URL is printed by Wrangler after deployment.
6. Set `API_URL` in the portfolio's `chatbot.js` to `https://<worker-url>/api/chat`, then publish the portfolio branch through GitHub Pages.

The Worker enforces an approximate limit of 10 requests per minute per client in each Cloudflare location. Cloudflare documents that its free request allowance is 100,000 requests per day and that free-plan excess requests are rejected at the limit. Groq's Free tier applies model-specific rate limits; it does not bill token usage unless the account is upgraded to a paid tier. If Groq's free quota is exhausted, the chatbot will return a temporary error until quota is available again.

The Worker uses no Cloudflare Paid-plan features. Observability log persistence is disabled to keep the Worker configuration within the no-cost requirement.


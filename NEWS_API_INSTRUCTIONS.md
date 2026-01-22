# News API Integration Setup

To get real-time news working on your site, you need to set up the following environment variables in your deployment dashboard (Netlify/Vercel/Replit).

## Required API Keys

1. **NEWSAPI_KEY**: b81f0c0506424bb38f04cb9972c9b40c
2. **GNEWS_KEY**: a8a44468c53aa66146d410e7430a9700
3. **MEDIASTACK_KEY**: b0e09a4185af18f25187268225d6e3f8
4. **CURRENTS_KEY**: C5sWfzeGgBmuTwmnsRme_sSc5T1_jQSLmXlQVbSD-sxmabup

## How to Set Up on Netlify
1. Go to **Site Settings** > **Environment variables**.
2. Click **Add a variable**.
3. Add each key and its corresponding value from the list above.
4. Trigger a new deploy of your site.

## Architecture
- **Backend**: A Node.js/Express server (`server.js`) handles the requests to the 4 APIs.
- **Frontend**: Fetches news from `/api/news` to keep your API keys secure.
- **Normalisation**: Data from all 4 sources is merged, sorted by date, and cleaned before being sent to the browser.

/**
 * Crawler policy: the one list robots.txt, the SEO health check and the docs use.
 *
 * Checked against each vendor's own documentation on 2026-12-21:
 *  - Google      https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
 *                https://developers.google.com/crawling/docs/google-extended
 *  - Cloudflare  https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt
 *  - Bing        Bing Webmaster Guidelines (Bingbot; Copilot uses the Bing index)
 *  - OpenAI      https://developers.openai.com/api/docs/bots
 *  - Anthropic   https://support.claude.com/en/articles/8896518
 *  - Perplexity  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
 *  - Apple       https://support.apple.com/119829
 *  - DuckDuckGo  https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot
 *
 * Search / answer crawlers put pages into search indexes and AI answers with a
 * link back. They are always allowed. Training crawlers (and the Google-Extended
 * / Applebot-Extended tokens) only decide whether content may be used to train
 * models; blocking them does not remove a site from Google Search, AI Overviews,
 * Bing/Copilot, ChatGPT search, Claude search or Perplexity.
 */

/** Search engines and AI search / user-triggered retrieval. Must never be blocked. */
export const SEARCH_BOTS = [
  { ua: 'Googlebot', owner: 'Google', use: 'Google Search, AI Overviews, AI Mode' },
  { ua: 'Bingbot', owner: 'Microsoft', use: 'Bing, Microsoft Copilot, DuckDuckGo and Yahoo results' },
  { ua: 'OAI-SearchBot', owner: 'OpenAI', use: 'ChatGPT search index' },
  { ua: 'ChatGPT-User', owner: 'OpenAI', use: 'pages a ChatGPT user asks about' },
  { ua: 'Claude-SearchBot', owner: 'Anthropic', use: 'Claude search index' },
  { ua: 'Claude-User', owner: 'Anthropic', use: 'pages a Claude user asks about' },
  // Cloudflare's training-crawler rule blocks PerplexityBot; a Cloudflare custom rule
  // ("Allow PerplexityBot (search indexer) from Perplexity IPs") skips it for the IPs in
  // https://www.perplexity.ai/perplexitybot.json. Update that rule if Perplexity's list changes.
  { ua: 'PerplexityBot', owner: 'Perplexity', use: 'Perplexity search index', edgeAllowedByIpOnly: true },
  { ua: 'Perplexity-User', owner: 'Perplexity', use: 'pages a Perplexity user asks about' },
  { ua: 'Applebot', owner: 'Apple', use: 'Siri, Spotlight and Safari suggestions' },
  { ua: 'DuckDuckBot', owner: 'DuckDuckGo', use: 'DuckDuckGo results' },
  { ua: 'DuckAssistBot', owner: 'DuckDuckGo', use: 'DuckDuckGo AI answers' },
  { ua: 'Amzn-SearchBot', owner: 'Amazon', use: 'Alexa / Rufus search' },
  { ua: 'MistralAI-User', owner: 'Mistral', use: 'pages a Le Chat user asks about' },
  { ua: 'meta-webindexer', owner: 'Meta', use: 'Meta AI search' },
];

/** Model-training crawlers and tokens. Controlled by site.crawlers.allowAiTraining. */
export const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Amazonbot', 'MistralAI-Training'];

/**
 * Google-Extended is a robots.txt token (not a crawler). It covers Gemini model
 * training AND grounding in Google AI products outside Search (e.g. the Gemini
 * app). It does not affect Google Search or AI Overviews. Controlled separately
 * by site.crawlers.allowGoogleExtended because it changes Gemini-app answers.
 */
export const GOOGLE_EXTENDED = 'Google-Extended';

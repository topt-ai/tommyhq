import { MetadataRoute } from 'next';

// AI assistants and AI search crawlers are explicitly welcome, so tools like
// ChatGPT, Claude, Perplexity and Google's AI features can read and cite the site.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_CRAWLERS, allow: '/' },
    ],
    sitemap: 'https://www.tommyhq.com/sitemap.xml',
  };
}

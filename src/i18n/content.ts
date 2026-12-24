export const CONTACT_EMAIL = 'hi@fogapps.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const BLOG_URL = 'https://blog.wh1isper.top/';
export const GITHUB_URL = 'https://github.com/Wh1isper';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/zhongsheng-ji-07aa432a6/';
export const X_URL = 'https://x.com/wh1isper_';
export const DOMAIN_DISPLAY = 'fogapps.com';
export const SITE_ORIGIN = 'https://fogapps.com';
export const TOOLS_ORIGIN = 'https://tools.fogapps.com';
export const TOOLS_DOMAIN_DISPLAY = 'tools.fogapps.com';
export const CAMUS_QUOTE = 'Il faut imaginer Sisyphe heureux.';

export type CapabilityId = 'ai' | 'web' | 'systems';

export const CAPABILITY_ITEMS: readonly { id: CapabilityId; index: string }[] = [
  { id: 'ai', index: '01' },
  { id: 'web', index: '02' },
  { id: 'systems', index: '03' },
] as const;

export const FEATURED_TOOLS: readonly {
  key: 'data' | 'jwt' | 'tokenizer';
  path: '/data' | '/jwt' | '/tokenizer';
}[] = [
  { key: 'data', path: '/data' },
  { key: 'jwt', path: '/jwt' },
  { key: 'tokenizer', path: '/tokenizer' },
] as const;

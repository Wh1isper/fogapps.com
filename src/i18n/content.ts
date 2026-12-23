import type { Locale } from './locale';

export const CONTACT_EMAIL = 'hi@fogapps.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const GITHUB_URL = 'https://github.com/Wh1isper';
export const DOMAIN_DISPLAY = 'fogapps.com';
export const TOOLS_DOMAIN_DISPLAY = 'tools.fogapps.com';
export const CAMUS_QUOTE = 'Il faut imaginer Sisyphe heureux.';

export const FEATURED_TOOLS = [
  { path: '/data', en: 'JSON / YAML', zh: '格式转换' },
  { path: '/jwt', en: 'JWT', zh: 'JWT' },
  { path: '/tokenizer', en: 'Tokenizer', zh: '分词器' },
] as const;

export function buildToolsUrl(path: '/' | typeof FEATURED_TOOLS[number]['path'], locale: Locale): string {
  return `https://${TOOLS_DOMAIN_DISPLAY}${path}?lang=${locale}`;
}

export type CapabilityId = 'ai' | 'web' | 'systems';

export interface CapabilityCard {
  id: CapabilityId;
  index: string;
  title: string;
  body: string;
}

export interface SiteCopy {
  htmlLang: string;
  title: string;
  description: string;
  nav: {
    skipToContent: string;
    languageGroupLabel: string;
    cityLabel: string;
    toolsLink: string;
  };
  toolsSpotlight: {
    title: string;
    summary: string;
    allToolsButton: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    bio: string;
    copyButton: string;
    copiedButton: string;
    copyAriaLabel: string;
    copiedAnnouncement: string;
    copyFailedAnnouncement: string;
    githubButton: string;
    stampAriaLabel: string;
  };
  capabilities: {
    regionLabel: string;
    items: readonly [CapabilityCard, CapabilityCard, CapabilityCard];
  };
  footer: {
    note: string;
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    htmlLang: 'en',
    title: 'Wh1isper — Indie AI & Full-Stack Engineer | fogapps.com',
    description:
      "Hey, I'm Wh1isper — an independent developer and AI engineer in Shenzhen working across Python, TypeScript, and Rust. Browse my code on GitHub or email hi@fogapps.com.",
    nav: {
      skipToContent: 'Skip to content',
      languageGroupLabel: 'Switch language',
      cityLabel: 'Shenzhen',
      toolsLink: 'Tools',
    },
    toolsSpotlight: {
      title: 'Developer tools',
      summary: 'Convert data, inspect JWTs, and count tokens right in your browser.',
      allToolsButton: 'All tools',
    },
    hero: {
      headlineLine1: "Hey, I'm Wh1isper.",
      headlineLine2: 'Indie AI & full-stack engineer.',
      bio: 'Based in Shenzhen. I work across Python, TypeScript, and Rust — whatever fits the problem. Most of what I build lives on GitHub; if you have something interesting to ship, send me an email.',
      copyButton: 'Copy',
      copiedButton: 'Copied!',
      copyAriaLabel: 'Copy email address hi@fogapps.com',
      copiedAnnouncement: 'Copied hi@fogapps.com to clipboard.',
      copyFailedAnnouncement: 'Copy failed. Email address is hi@fogapps.com.',
      githubButton: 'GitHub',
      stampAriaLabel: 'Nudge pixel Sisyphus',
    },
    capabilities: {
      regionLabel: 'What I work on',
      items: [
        {
          id: 'ai',
          index: '01',
          title: 'AI & Agents',
          body: 'LLM apps, agent workflows, and tool integrations built to work reliably in real daily use.',
        },
        {
          id: 'web',
          index: '02',
          title: 'Full-Stack & MVPs',
          body: 'End-to-end web products from API to UI — shipped quickly on a codebase that stays pleasant to work in.',
        },
        {
          id: 'systems',
          index: '03',
          title: 'Internal Tools',
          body: 'Custom dashboards, workflows, and ops software shaped around how your team actually works.',
        },
      ],
    },
    footer: {
      note: 'Shenzhen · UTC+8',
    },
  },
  zh: {
    htmlLang: 'zh-CN',
    title: 'Wh1isper — 独立开发者 & AI 工程师 | fogapps.com',
    description:
      '你好，我是 Wh1isper。现居深圳的独立开发者，做 AI 与全栈工程，平时写 Python、TypeScript 和 Rust。大部分代码都在 GitHub 上，有想推进的项目欢迎发邮件至 hi@fogapps.com。',
    nav: {
      skipToContent: '跳至正文',
      languageGroupLabel: '切换语言',
      cityLabel: '深圳',
      toolsLink: '工具',
    },
    toolsSpotlight: {
      title: '开发者工具',
      summary: '转格式、解析 JWT、统计 Token，数据留在你的浏览器里。',
      allToolsButton: '全部工具',
    },
    hero: {
      headlineLine1: '你好，我是 Wh1isper。',
      headlineLine2: '独立开发者，做 AI 与全栈工程。',
      bio: '现居深圳，平时写 Python、TypeScript 和 Rust，按场景选趁手的工具。大部分代码都在 GitHub 上，如果有想推进的项目，直接发邮件聊。',
      copyButton: '复制',
      copiedButton: '已复制!',
      copyAriaLabel: '复制邮箱地址 hi@fogapps.com',
      copiedAnnouncement: '已复制邮箱地址 hi@fogapps.com 到剪贴板。',
      copyFailedAnnouncement: '自动复制失败，请手动使用 hi@fogapps.com。',
      githubButton: 'GitHub',
      stampAriaLabel: '轻推像素西西弗斯',
    },
    capabilities: {
      regionLabel: '合作方向',
      items: [
        {
          id: 'ai',
          index: '01',
          title: 'AI 与 Agent 工程',
          body: '大模型应用、Agent 工作流与工具集成，面向真实业务场景稳定运行。',
        },
        {
          id: 'web',
          index: '02',
          title: 'Web 全栈与 MVP',
          body: '从后端接口到前端交互端到端交付，快速上线，也保持代码清晰易维护。',
        },
        {
          id: 'systems',
          index: '03',
          title: '内部业务系统',
          body: '贴合团队实际流程定制管理后台、审批与自动化工具，让日常协作更顺畅。',
        },
      ],
    },
    footer: {
      note: '深圳 · UTC+8',
    },
  },
};

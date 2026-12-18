import type { Locale } from './locale';

export const CONTACT_EMAIL = 'hi@fogapps.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const GITHUB_URL = 'https://github.com/Wh1isper';
export const GITHUB_DISPLAY = 'github.com/Wh1isper';
export const DOMAIN_DISPLAY = 'fogapps.com';

export type StickerId = 'fog' | 'sisyphus' | 'terminal';

export interface FeedEntry {
  id: 'ai' | 'web' | 'systems';
  author: string;
  tag: string;
  body: string;
}

export interface StickerCopy {
  id: StickerId;
  ariaLabel: string;
  quote: string;
  subline: string;
}

export interface SiteCopy {
  htmlLang: string;
  title: string;
  description: string;
  nav: {
    skipToContent: string;
    languageGroupLabel: string;
    githubButton: string;
    emailButton: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: readonly [string, string, string];
    bioLine1: string;
    bioLine2: string;
    copyButton: string;
    copiedButton: string;
    copyAriaLabel: string;
    copiedAnnouncement: string;
    copyFailedAnnouncement: string;
    githubButton: string;
  };
  window: {
    channelName: string;
    cityLabel: string;
    statusLabel: string;
    entries: readonly FeedEntry[];
    closerAuthor: string;
    closerTag: string;
    closerBeforeGithub: string;
    closerGithubText: string;
    closerBetween: string;
    closerAfterEmail: string;
  };
  stickers: Record<StickerId, StickerCopy>;
  footer: {
    location: string;
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    htmlLang: 'en',
    title: 'Wh1isper — AI Engineer & Independent Developer | fogapps.com',
    description:
      'Wh1isper builds AI applications, agent workflows, full-stack web MVPs, and custom internal systems solo. No portfolio deck—read the code on GitHub or email hi@fogapps.com.',
    nav: {
      skipToContent: 'Skip to content',
      languageGroupLabel: 'Switch language',
      githubButton: 'GitHub',
      emailButton: 'hi@fogapps.com',
    },
    hero: {
      eyebrow: 'Wh1isper · AI Engineer & Indie Dev',
      headlineLines: ['Ship real AI', '& web software,', 'solo.'],
      bioLine1: 'Independent AI & full-stack engineer in Shenzhen.',
      bioLine2: 'No portfolio deck. Read the code on GitHub.',
      copyButton: 'Copy',
      copiedButton: 'Copied!',
      copyAriaLabel: 'Copy email address hi@fogapps.com',
      copiedAnnouncement: 'Copied hi@fogapps.com to clipboard.',
      copyFailedAnnouncement: 'Copy failed. Email address is hi@fogapps.com.',
      githubButton: 'GitHub',
    },
    window: {
      channelName: 'fogapps',
      cityLabel: 'SZ',
      statusLabel: 'Open for work',
      entries: [
        {
          id: 'ai',
          author: 'AI & Agents',
          tag: '01',
          body: 'Production LLM apps, multi-step agent workflows, tool use & eval loops built to hold up past the demo.',
        },
        {
          id: 'web',
          author: 'Full-Stack / MVP',
          tag: '02',
          body: "Zero-to-one web products, API to UI, shipped fast on a clean codebase you won't have to rewrite.",
        },
        {
          id: 'systems',
          author: 'Internal Systems',
          tag: '03',
          body: 'Bespoke ops dashboards, approvals & workflow tools shaped around how your team actually runs.',
        },
      ],
      closerAuthor: 'Wh1isper',
      closerTag: 'open',
      closerBeforeGithub: '139+ public repos on ',
      closerGithubText: 'GitHub',
      closerBetween: ' (Python, TS). Building something interesting? Email ',
      closerAfterEmail: '.',
    },
    stickers: {
      fog: {
        id: 'fog',
        ariaLabel: 'Pixel fog mascot',
        quote: 'fogapps.com',
        subline: 'Small footprint, fast ship.',
      },
      sisyphus: {
        id: 'sisyphus',
        ariaLabel: 'Pixel Sisyphus easter egg',
        quote: 'Il faut imaginer Sisyphe heureux.',
        subline: 'Keep pushing. Keep shipping.',
      },
      terminal: {
        id: 'terminal',
        ariaLabel: 'Pixel terminal spark',
        quote: '139+ repos & counting.',
        subline: 'Git history beats a pitch deck.',
      },
    },
    footer: {
      location: 'Shenzhen · UTC+8',
    },
  },
  zh: {
    htmlLang: 'zh-CN',
    title: 'Wh1isper — 独立开发者 & AI 工程师 | fogapps.com',
    description:
      'Wh1isper，坐标深圳的独立开发者与 AI 工程师，专注 AI 应用与 Agent 工程、Web 全栈 MVP 快速交付与内部业务系统定制。不摆作品集，直接去 GitHub 看代码，或发邮件至 hi@fogapps.com。',
    nav: {
      skipToContent: '跳至正文',
      languageGroupLabel: '切换语言',
      githubButton: 'GitHub',
      emailButton: '发邮件',
    },
    hero: {
      eyebrow: 'Wh1isper · 独立开发者 & AI 工程师',
      headlineLines: ['AI 与全栈，', '把靠谱软件', '独立交付。'],
      bioLine1: '坐标深圳，专注 Python 与 TypeScript 工程交付。',
      bioLine2: '不摆作品集，直接去 GitHub 看真实代码。',
      copyButton: '复制',
      copiedButton: '已复制!',
      copyAriaLabel: '复制邮箱地址 hi@fogapps.com',
      copiedAnnouncement: '已复制邮箱地址 hi@fogapps.com 到剪贴板。',
      copyFailedAnnouncement: '自动复制失败，请手动使用 hi@fogapps.com。',
      githubButton: 'GitHub',
    },
    window: {
      channelName: '合作频道',
      cityLabel: '深圳',
      statusLabel: '可接单',
      entries: [
        {
          id: 'ai',
          author: 'AI 与 Agent',
          tag: '01',
          body: '面向生产的 LLM 应用、多步 Agent 工作流、工具调用与评测体系，不做一次性 Demo。',
        },
        {
          id: 'web',
          author: 'Web 全栈 / MVP',
          tag: '02',
          body: '从接口到界面完整上线，代码干净可维护，帮想法快速验证落地。',
        },
        {
          id: 'systems',
          author: '内部业务系统',
          tag: '03',
          body: '贴合团队真实流程定制后台、看板与自动化工具，把繁琐流转直接跑顺。',
        },
      ],
      closerAuthor: 'Wh1isper',
      closerTag: '在线',
      closerBeforeGithub: '在 ',
      closerGithubText: 'GitHub',
      closerBetween: ' 写了 139+ 个公开仓库。有靠谱的想法或系统要做？直接发邮件到 ',
      closerAfterEmail: ' 聊。',
    },
    stickers: {
      fog: {
        id: 'fog',
        ariaLabel: '像素云朵彩蛋',
        quote: 'fogapps.com',
        subline: '轻巧上线，少点废话。',
      },
      sisyphus: {
        id: 'sisyphus',
        ariaLabel: '西西弗斯像素彩蛋',
        quote: 'Il faut imaginer Sisyphe heureux.',
        subline: '推石上山，乐在其中。',
      },
      terminal: {
        id: 'terminal',
        ariaLabel: '像素终端彩蛋',
        quote: '139+ 个公开仓库。',
        subline: '代码比 PPT 诚实。',
      },
    },
    footer: {
      location: '深圳 · UTC+8',
    },
  },
};

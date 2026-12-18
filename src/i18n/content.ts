import type { Locale } from './locale';

export const CONTACT_EMAIL = 'hi@fogapps.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const GITHUB_URL = 'https://github.com/Wh1isper';
export const DOMAIN_DISPLAY = 'fogapps.com';

export type StampSceneId = 'fog' | 'sisyphus' | 'stack';
export type CapabilityId = 'ai' | 'web' | 'systems';

export interface StampSceneCopy {
  id: StampSceneId;
  code: string;
  caption: string;
  subline?: string;
}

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
  };
  stamp: {
    nextButton: string;
    cycleAriaLabel: string;
    scenes: readonly [StampSceneCopy, StampSceneCopy, StampSceneCopy];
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
    },
    stamp: {
      nextButton: 'Next',
      cycleAriaLabel: 'Cycle pixel scene',
      scenes: [
        {
          id: 'fog',
          code: 'FOG',
          caption: 'Fog in the domain, clear code inside.',
        },
        {
          id: 'sisyphus',
          code: 'CAMUS',
          caption: '"Il faut imaginer Sisyphe heureux."',
          subline: 'Keep pushing, keep shipping.',
        },
        {
          id: 'stack',
          code: 'STACK',
          caption: 'Python, TypeScript, Rust — whatever gets it shipped.',
        },
      ],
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
      '嗨，我是 Wh1isper，坐标深圳的独立开发者，写 AI 应用、Web 全栈和贴合团队习惯的内部系统。平时代码放在 GitHub 上，有想做的项目欢迎发邮件至 hi@fogapps.com。',
    nav: {
      skipToContent: '跳至正文',
      languageGroupLabel: '切换语言',
      cityLabel: '深圳',
    },
    hero: {
      headlineLine1: '嗨，我是 Wh1isper。',
      headlineLine2: '写 AI、Web 和靠谱的小系统。',
      bio: '坐标深圳的独立开发者。Python、TypeScript、Rust 都写，看什么顺手用什么。平时折腾的代码都放在 GitHub 上，有想做的项目直接发邮件聊就好。',
      copyButton: '复制',
      copiedButton: '已复制!',
      copyAriaLabel: '复制邮箱地址 hi@fogapps.com',
      copiedAnnouncement: '已复制邮箱地址 hi@fogapps.com 到剪贴板。',
      copyFailedAnnouncement: '自动复制失败，请手动使用 hi@fogapps.com。',
      githubButton: 'GitHub',
    },
    stamp: {
      nextButton: '换一个',
      cycleAriaLabel: '切换像素小场景',
      scenes: [
        {
          id: 'fog',
          code: 'FOG',
          caption: '域名带雾，代码写得挺清楚。',
        },
        {
          id: 'sisyphus',
          code: 'CAMUS',
          caption: '"Il faut imaginer Sisyphe heureux."',
          subline: '推石上山，乐在其中。',
        },
        {
          id: 'stack',
          code: 'STACK',
          caption: 'Python、TS、Rust 都写，顺手哪个用哪个。',
        },
      ],
    },
    capabilities: {
      regionLabel: '平时做什么',
      items: [
        {
          id: 'ai',
          index: '01',
          title: 'AI 与 Agent 工程',
          body: '把大模型、Agent 工作流和工具调用做成真能天天用的产品，不止停留在 Demo。',
        },
        {
          id: 'web',
          index: '02',
          title: 'Web 全栈 / MVP',
          body: '从接口到页面一手落地，帮新想法快点跑起来，代码也留得干净好改。',
        },
        {
          id: 'systems',
          index: '03',
          title: '内部业务系统',
          body: '按团队平时的真实习惯定制后台、审批和自动化工具，少点折腾，把事跑顺。',
        },
      ],
    },
    footer: {
      note: '深圳 · UTC+8',
    },
  },
};

import type { Locale } from './locale';

export const CONTACT_EMAIL = 'hi@fogapps.com';
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const GITHUB_URL = 'https://github.com/Wh1isper';
export const GITHUB_DISPLAY = 'github.com/Wh1isper';
export const DOMAIN_DISPLAY = 'fogapps.com';

export interface ServiceArea {
  index: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
}

export interface SiteCopy {
  htmlLang: string;
  title: string;
  description: string;
  nav: {
    skipToContent: string;
    languageGroupLabel: string;
  };
  hero: {
    role: string;
    name: string;
    lead: string;
    note: string;
    emailCta: string;
    copyEmail: string;
    copied: string;
    copiedAnnouncement: string;
    copyFailedAnnouncement: string;
    githubCta: string;
  };
  services: {
    index: string;
    label: string;
    heading: string;
    intro: string;
    items: readonly ServiceArea[];
  };
  work: {
    index: string;
    label: string;
    heading: string;
    body: string;
    cardSubtitle: string;
    cardAction: string;
  };
  contact: {
    index: string;
    label: string;
    heading: string;
    body: string;
    emailLabel: string;
    sendEmail: string;
    copyEmail: string;
    copied: string;
    githubLabel: string;
    githubAction: string;
  };
  footer: {
    note: string;
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    htmlLang: 'en',
    title: 'Wh1isper — Independent Developer & AI Engineer | fogapps.com',
    description:
      'Wh1isper is an independent developer and AI engineer building AI applications, agent workflows, full-stack web MVPs, and custom internal business systems.',
    nav: {
      skipToContent: 'Skip to content',
      languageGroupLabel: 'Language selection',
    },
    hero: {
      role: 'Independent Developer · AI Engineer',
      name: 'Wh1isper',
      lead: 'Building practical AI systems, fast full-stack web products, and tailored internal software—end to end, from architecture to production.',
      note: 'Independent engineering practice hosted at fogapps.com. Working directly with founders and teams who value clarity, velocity, and maintainable code.',
      emailCta: 'Email hi@fogapps.com',
      copyEmail: 'Copy email',
      copied: 'Copied',
      copiedAnnouncement: 'Copied hi@fogapps.com to clipboard.',
      copyFailedAnnouncement:
        'Unable to copy automatically. Email address is hi@fogapps.com.',
      githubCta: 'GitHub',
    },
    services: {
      index: '01',
      label: 'Collaboration',
      heading: 'Three areas of focus',
      intro:
        'Direct engineering engagements where clear system boundaries and durable execution matter more than process overhead.',
      items: [
        {
          index: '01',
          title: 'AI Applications & Agent Engineering',
          summary:
            'Production LLM applications, tool-using agent workflows, retrieval pipelines, and evaluation harnesses engineered for reliability beyond demos.',
          capabilities: [
            'Agent Workflows',
            'LLM Integration',
            'Eval & Reliability',
          ],
        },
        {
          index: '02',
          title: 'Full-Stack Web & Fast MVP Delivery',
          summary:
            'End-to-end web products covering interface craft, backend APIs, data modeling, and deployment—shipping quickly without throwaway debt.',
          capabilities: [
            'Full-Stack Architecture',
            'Rapid MVP',
            'Production Launch',
          ],
        },
        {
          index: '03',
          title: 'Custom Internal Business Systems',
          summary:
            'Tailored internal tools, operational dashboards, and workflow automation modeled closely around how your team actually operates.',
          capabilities: [
            'Internal Tools',
            'Workflow Automation',
            'System Integration',
          ],
        },
      ],
    },
    work: {
      index: '02',
      label: 'Engineering',
      heading: 'Real code over curated case studies',
      body: 'This site intentionally avoids a portfolio gallery, marketing write-ups, or client logo walls. The clearest evidence of engineering judgment lives in actual repositories, commit history, and architectural trade-offs—public on GitHub.',
      cardSubtitle: 'Public repositories, tools, and engineering work',
      cardAction: 'Inspect code on GitHub',
    },
    contact: {
      index: '03',
      label: 'Contact',
      heading: 'Start a direct conversation',
      body: 'Have a concrete technical problem, MVP scope, or internal workflow to build? Send a concise email with context and timeline—direct mail is the fastest path to a clear reply.',
      emailLabel: 'Email',
      sendEmail: 'Send email',
      copyEmail: 'Copy',
      copied: 'Copied',
      githubLabel: 'GitHub',
      githubAction: 'Open profile',
    },
    footer: {
      note: 'Minimal static architecture on Cloudflare.',
    },
  },
  zh: {
    htmlLang: 'zh-CN',
    title: 'Wh1isper — 独立开发者 & AI 工程师 | fogapps.com',
    description:
      'Wh1isper，独立开发者与 AI 工程师，专注于 AI 应用与 Agent 工程、Web 全栈与 MVP 快速交付，以及内部业务系统定制。',
    nav: {
      skipToContent: '跳至正文',
      languageGroupLabel: '切换显示语言',
    },
    hero: {
      role: '独立开发者 · AI 工程师',
      name: 'Wh1isper',
      lead: '专注打造务实的 AI 应用、敏捷的 Web 全栈产品与贴合业务的内部系统——从架构设计到生产交付，端到端推进。',
      note: '个人技术站点托管于 fogapps.com。直接与重视工程清晰度、代码质量与交付效率的创始人及团队合作。',
      emailCta: '发送邮件 hi@fogapps.com',
      copyEmail: '复制邮箱',
      copied: '已复制',
      copiedAnnouncement: '已复制邮箱地址 hi@fogapps.com 到剪贴板。',
      copyFailedAnnouncement:
        '无法自动复制，请手动使用邮箱地址 hi@fogapps.com。',
      githubCta: 'GitHub',
    },
    services: {
      index: '01',
      label: '合作方向',
      heading: '三类核心工程服务',
      intro:
        '聚焦清晰的系统边界与直接的工程落地，减少中间沟通损耗，交付可长期演进的软件系统。',
      items: [
        {
          index: '01',
          title: 'AI 应用与 Agent 工程',
          summary:
            '面向生产环境的 LLM 应用开发、多步 Agent 工作流编排、工具调用集成与评测稳定性建设，注重可控落地而非概念演示。',
          capabilities: ['Agent 工作流', 'LLM 工程化', '评测与稳定性'],
        },
        {
          index: '02',
          title: 'Web 全栈 / MVP 快速交付',
          summary:
            '覆盖前端交互、后端接口、数据建模与云端部署的完整交付，以干净可扩展的架构快速验证产品，避免推倒重来的技术债。',
          capabilities: ['全栈架构', 'MVP 快速落地', '生产部署'],
        },
        {
          index: '03',
          title: '内部业务系统定制',
          summary:
            '围绕团队真实流程定制后台管理系统、运营看板与自动化流转工具，打通内部数据链路，提升业务协作效率。',
          capabilities: ['内部工具', '流程自动化', '业务系统集成'],
        },
      ],
    },
    work: {
      index: '02',
      label: '代码与实践',
      heading: '以真实代码代替案例包装',
      body: '本站刻意不设作品集陈列、包装过的案例介绍或客户 Logo 墙。评估工程能力与代码品味最直接的方式，是在 GitHub 上查看真实的代码仓库、提交记录与技术实现。',
      cardSubtitle: '开源仓库、工程工具与日常代码实践',
      cardAction: '前往 GitHub 查看代码',
    },
    contact: {
      index: '03',
      label: '联系与合作',
      heading: '直接沟通你的需求',
      body: '如果你有明确的技术问题、产品 MVP 计划或内部系统定制需求，欢迎直接发邮件简述背景与预期周期，我会尽快回复。',
      emailLabel: '电子邮箱',
      sendEmail: '发邮件',
      copyEmail: '复制',
      copied: '已复制',
      githubLabel: 'GitHub',
      githubAction: '打开主页',
    },
    footer: {
      note: '极简静态架构 · Cloudflare 托管。',
    },
  },
};

export interface Messages {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterDescription: string;
  };
  nav: {
    skipToContent: string;
    languageLabel: string;
    followBrowser: string;
    cityLabel: string;
    toolsLink: string;
    loadError: string;
    retry: string;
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
  toolsSpotlight: {
    regionLabel: string;
    title: string;
    summary: string;
    allToolsButton: string;
    featured: {
      data: string;
      jwt: string;
      tokenizer: string;
    };
  };
  capabilities: {
    regionLabel: string;
    items: {
      ai: { title: string; body: string };
      web: { title: string; body: string };
      systems: { title: string; body: string };
    };
  };
  notFound: {
    title: string;
    description: string;
    backButton: string;
  };
  footer: {
    note: string;
    blogLink: string;
  };
}

const en: Messages = {
  seo: {
    title: 'Wh1isper — Indie AI & Full-Stack Engineer | fogapps.com',
    description:
      "Hey, I'm Wh1isper — an independent developer and AI engineer in Shenzhen working across Python, TypeScript, and Rust. Browse my code on GitHub or email hi@fogapps.com.",
    ogTitle: 'Wh1isper — Indie AI & Full-Stack Engineer',
    ogDescription:
      'AI applications, agent workflows, full-stack web MVPs, and custom internal tools. Based in Shenzhen.',
    twitterDescription:
      'Indie AI & full-stack engineer in Shenzhen. Code on GitHub, inquiries at hi@fogapps.com.',
  },
  nav: {
    skipToContent: 'Skip to content',
    languageLabel: 'Switch language',
    followBrowser: 'Follow browser ({language})',
    cityLabel: 'Shenzhen',
    toolsLink: 'Tools',
    loadError: 'Could not load language pack. Please try again.',
    retry: 'Retry',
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
  toolsSpotlight: {
    regionLabel: 'Developer tools',
    title: 'Developer tools',
    summary:
      'Browser-local utilities for JSON/YAML/TOML, JWT/JOSE, tokens, and agent traces — your inputs stay on this device.',
    allToolsButton: 'All tools',
    featured: {
      data: 'Data',
      jwt: 'JWT',
      tokenizer: 'Tokenizer',
    },
  },
  capabilities: {
    regionLabel: 'What I work on',
    items: {
      ai: {
        title: 'AI & Agents',
        body: 'LLM apps, agent workflows, and tool integrations built to work reliably in real daily use.',
      },
      web: {
        title: 'Full-Stack & MVPs',
        body: 'End-to-end web products from API to UI — shipped quickly on a codebase that stays pleasant to work in.',
      },
      systems: {
        title: 'Internal Tools',
        body: 'Custom dashboards, workflows, and ops software shaped around how your team actually works.',
      },
    },
  },
  notFound: {
    title: 'Nothing here.',
    description:
      "This path doesn't exist on fogapps.com. Head back to the main page to reach Wh1isper.",
    backButton: 'Back to fogapps.com',
  },
  footer: {
    note: 'Shenzhen · UTC+8',
    blogLink: 'Blog',
  },
};

export default en;

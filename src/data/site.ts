// Site-wide facts in one place.
export const SITE = {
  title: 'The Solo Founder Handbook',
  tagline: "AI engineering for people who've never shipped software",
  url: 'https://solofounderhandbook.com',
  owner: 'Patois Labs, LLC',
  ownerUrl: 'https://patoislabs.com',
  repo: 'https://github.com/solofounderhandbook/handbook',
  // Staleness banners: yellow after this many months, red after the second.
  staleWarnMonths: 4,
  staleAlertMonths: 6,
};

export const PARTS = [
  { id: 'start', n: 0, title: 'Start here', blurb: 'How the handbook works, and the one rule behind all of it: trust, but verify.' },
  { id: 'setup', n: 1, title: 'Your setup', blurb: 'Pick your AI coding agent, your tools, your computer setup and your habits before you write a line.' },
  { id: 'ai', n: 2, title: 'AI engineering', blurb: 'What models really know, how agents work, and how to give them your knowledge and your tools.' },
  { id: 'build', n: 3, title: 'Build', blurb: 'From the vision prompt to a working proof of concept, tested by you and then by your agent.' },
  { id: 'security', n: 4, title: 'Security', blurb: 'The guardrails that keep you, your users and your API bill safe.' },
  { id: 'ship', n: 5, title: 'Ship', blurb: 'Hosting, domains, app stores and the services that get you live for very little money.' },
  { id: 'business', n: 6, title: 'Business', blurb: 'Forming the company, licensing, pricing and life after launch.' },
  { id: 'advanced', n: 7, title: 'Going further', blurb: 'Deep research agents, voice agents, fine-tuning, images and video, and the big idea behind it all.' },
] as const;

// Choices on the "Choose your path" page. Keys match skipIfKnows / productTypes in lessons.
// "Where are you starting from?" Pick one level; each level stands for the skills it implies,
// which hide lessons whose skipIfKnows lists one of them. Most readers should pick the first.
export const LEVELS = [
  { id: 'zero', label: "I'm starting from zero", hint: "I've never written code or used an AI coding tool. That's who this handbook is for.", knows: [] as string[] },
  { id: 'tried', label: "I've tried an AI coding tool", hint: 'I used Claude Code, Codex, Cursor or similar to make something small.', knows: ['coding-agent'] },
  { id: 'shipped', label: "I've built and launched software before", hint: "I use Git and the terminal, and I've put a website or app online.", knows: ['coding-agent', 'terminal', 'git', 'deployed'] },
] as const;

// Extra things a founder may already have, shown as simple checkboxes.
export const KNOWS = [
  { id: 'company', label: 'I already have a company (an LLC or similar)' },
] as const;

export const PRODUCT_TYPES = [
  { id: 'unsure', label: "Not sure yet", hint: "That's fine. You'll see every lesson, and you can change this any time." },
  { id: 'web', label: 'A website or web app', hint: 'People open it in a web browser, on a computer or a phone. The most common choice.' },
  { id: 'mobile', label: 'A phone app', hint: 'People download it from the App Store or Google Play.' },
  { id: 'desktop', label: 'A computer program', hint: 'People install it on their Windows or Mac computer.' },
  { id: 'api', label: 'A service other software connects to', hint: 'No screen of its own: other apps send it requests and get answers back (called an API).' },
  { id: 'local', label: 'A tool just for me', hint: 'It runs on my own computer and nobody else uses it.' },
] as const;

// What goes inside the product. These shape the first-week route, not the hiding.
export const NEEDS = [
  { id: 'ai-inside', label: 'AI does the work inside my product (answers, writes, sorts, decides)' },
  { id: 'voice', label: 'It talks: a voice or phone agent' },
  { id: 'sensitive', label: "It handles health, money or children's data" },
  { id: 'local-first', label: 'I want to run AI on my own computer and avoid subscriptions' },
] as const;

// The first-week route: lessons in this order, kept when "when" matches the reader's answers
// (any listed need or product), dropped when the reader already knows a listed skill.
export const FIRST_WEEK: { slug: string; when?: string[]; unlessKnows?: string[]; why: string }[] = [
  { slug: 'welcome', why: 'How the handbook works and the one rule behind it.' },
  { slug: 'storytelling', why: 'Your why: the short story every solo founder needs, practiced out loud.' },
  { slug: 'start-here', unlessKnows: ['coding-agent'], why: 'Get a coding agent running and let it install the rest.' },
  { slug: 'plans-and-costs', why: 'What you pay for and what can surprise you.' },
  { slug: 'choosing-your-agent', unlessKnows: ['coding-agent'], why: 'Pick one agent with four questions.' },
  { slug: 'asking-ai', why: 'Ask AI the way you used to search the web, only better.' },
  { slug: 'trust-but-verify', why: 'How to check work you cannot fully read.' },
  { slug: 'how-llms-work', when: ['ai-inside', 'voice'], unlessKnows: ['llm-basics'], why: 'What the model in your product can and cannot do.' },
  { slug: 'prompting', when: ['ai-inside', 'voice'], why: 'Getting reliable answers out of a model.' },
  { slug: 'local-ai', when: ['local-first'], why: 'What runs on a machine you own, and what it costs.' },
  { slug: 'vibe-coding-101', why: 'Watch and run a whole build, prompt by prompt.' },
  { slug: 'your-first-poc', why: 'Build the smallest version that proves your idea.' },
  { slug: 'security-basics', when: ['sensitive'], why: 'The rules that apply before you touch real data.' },
  { slug: 'voice-and-ai-apis', when: ['voice'], why: 'The voice services, what they cost, what to ask first.' },
  { slug: 'evals', when: ['ai-inside', 'voice'], why: 'Prove the AI part works with numbers, not vibes.' },
  { slug: 'protecting-your-api-bill', when: ['ai-inside', 'voice'], why: 'Stop one user from running up your bill.' },
];


export const OSES = [
  { id: 'windows', label: 'Windows' },
  { id: 'mac', label: 'Mac' },
  { id: 'linux', label: 'Linux' },
] as const;

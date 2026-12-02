// The chapters, in order: the thesis, then work, then studies. Home list, hover previews and prev/next navigation all read from here.
export type Chapter = {
  slug: string;       // URL: /<slug>/
  key: string;        // Kandinsky marker key (see public/k.js)
  title: string;      // concept title
  project: string;    // project name
  line: string;       // one line under the title
  note?: string;      // small tag, e.g. "now"
  preview: { img?: string; caption: string };
};

export const chapters: Chapter[] = [
  { slug: 'aei', key: 'aei', group: 'thesis', title: 'thesis', project: 'agent–environment interaction',
    line: 'hci, inverted: the agent acts, the person writes the rules',
    preview: { caption: 'every project below is part of this. i design the world an agent acts in, and make its rules readable to a person.' } },
  { slug: 'bitrouter', key: 'bitrouter', group: 'work', title: 'judgment', project: 'bitrouter',
    line: 'picks a model for every call an agent makes',
    preview: { img: '/fig/bitrouter-plan.svg', caption: '$33,000 in grants · cornell & flashbots accelerator. the operator writes the rules in a yaml file, and the router learns within them.' } },
  { slug: 'spareinference', key: 'spare', group: 'work', title: 'trust', project: 'spareinference.ai', note: 'now',
    line: 'a market for idle model capacity that sellers can take back',
    preview: { img: '/fig/spare-budget.webp', caption: "the bitrouter team's cloud product. sellers' own traffic comes first. buyers get a price cap, a budget and a receipt for every request." } },
  { slug: 'aimo', key: 'aimo', group: 'work', title: 'companionship', project: 'aimo',
    line: 'an ai companion that lives with you',
    preview: { img: '/fig/aimo-face.webp', caption: 'a companion designed to live with a person. the hardware stayed a render. amico, its open-source runtime, shipped.' } },
  { slug: 'x402-flash', key: 'x402', group: 'study', title: 'agency', project: 'x402-flash',
    line: 'agents that pay their own way',
    preview: { caption: "finalist & winner, coinbase developer platform track · ethglobal new york. the agent pays from a deposit, so the response doesn't wait for settlement." } },
  { slug: 'fightlens', key: 'fight', group: 'study', title: 'perception', project: 'fightlens',
    line: 'an agent that sees who struck whom',
    preview: { img: '/fig/fightlens-hud.webp', caption: '1st place · real-time video agents hack, nyc. every estimate points back to an exchange you can replay.' } },
];

export const neighbours = (slug: string) => {
  const i = chapters.findIndex((c) => c.slug === slug);
  return { prev: chapters[i - 1], next: chapters[i + 1] };
};

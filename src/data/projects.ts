// The six chapters, in order. Home list, hover previews and prev/next navigation all read from here.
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
  { slug: 'spareinference', key: 'spare', title: 'trust', project: 'spareinference.ai', note: 'now',
    line: 'a market for spare capacity, safe to take back',
    preview: { img: '/fig/F07-Eng-E.webp', caption: 'one reclaim, four request states, four rules. sellers can take capacity back; buyers keep what they were promised.' } },
  { slug: 'fightlens', key: 'fight', title: 'perception', project: 'fightlens',
    line: 'an agent that sees who struck whom',
    preview: { caption: '1st place, nvidia prize · vast data hackathon. names each exchange: who attacked, where it landed, how it ended.' } },
  { slug: 'x402-flash', key: 'x402', title: 'agency', project: 'x402-flash',
    line: 'agents that pay their own way',
    preview: { caption: 'finalist & coinbase cdp award · ethglobal new york. the agent pays from a buffer and never waits for settlement.' } },
  { slug: 'bitrouter', key: 'bitrouter', title: 'judgment', project: 'bitrouter',
    line: "choosing a model on the person's terms",
    preview: { img: '/fig/F05-Design-R.webp', caption: '$33,000 in grants · cornell & flashbots accelerator. rules live in files the person owns; the router adapts inside them.' } },
  { slug: 'aimo', key: 'aimo', title: 'companionship', project: 'aimo',
    line: 'an ai companion that lives with you',
    preview: { img: '/fig/aimo-face.webp', caption: 'a companion designed to live with a person. the hardware stayed a render; amico, its open-source runtime, shipped.' } },
  { slug: 'aei', key: 'aei', title: 'thoughts', project: 'agent–environment interaction',
    line: 'who does the agent work for?',
    preview: { img: '/fig/F02-Loop.webp', caption: 'the loop drawn as one strip: follow it once and you cross to the other face.' } },
];

export const neighbours = (slug: string) => {
  const i = chapters.findIndex((c) => c.slug === slug);
  return { prev: chapters[i - 1], next: chapters[i + 1] };
};

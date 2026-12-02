// Each chapter and the about page as raw markdown for agents: /<page>/index.md
import type { APIRoute } from 'astro';

const sources = import.meta.glob('../../pagedata/*/agent.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const PAGES = ['aei', 'bitrouter', 'spareinference', 'aimo', 'x402-flash', 'fightlens', 'about'];

export function getStaticPaths() {
  return PAGES.map((page) => ({ params: { page } }));
}

export const GET: APIRoute = ({ params }) => {
  const md = sources[`../../pagedata/${params.page}/agent.md`] ?? '';
  const footer = `\n\n---\nhuman page: https://kelsenliu.com/${params.page}/ · whole site: https://kelsenliu.com/index.md · index: https://kelsenliu.com/llms.txt\n`;
  return new Response(md.trim() + footer, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};

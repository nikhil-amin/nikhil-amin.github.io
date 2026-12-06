/**
 * Certifications, programmes & skill badges — verifiable on Credly where possible.
 *
 *  - `kind`: 'certification', 'programme' or 'badge' (shown next to the issuer).
 *  - `issueDate`: ISO YYYY-MM-DD; entries are listed newest first.
 *  - `credly` (optional): the badge id from its Credly URL
 *    (https://www.credly.com/badges/<id>/public_url).
 *  - `image` (optional): badge artwork in assets/badges/ with its pixel size;
 *    without it a numbered seal is shown.
 *  - `credentialId` (optional): the ID printed on a certificate that has no Credly page.
 *  - `includes` (optional): skill badges earned as part of a programme,
 *    each `{ title, credly }`, listed on the card with their own Credly links.
 */

export const credlyProfile = 'https://www.credly.com/users/nikhil-amin-073';
export const credlyBadgeUrl = (id) => `https://www.credly.com/badges/${id}/public_url`;

export const certificates = [
  {
    kind: 'certification',
    title: 'Claude Certified Developer — Foundations',
    issuer: 'Anthropic',
    issueDate: '2026-10-04',
    credly: '92f27013-4d0b-4c0e-9c62-3e15ce2beb2d',
    image: { src: 'claude-certified-developer.webp', w: 320, h: 320 },
    description: 'Build, integrate and ship production applications and agents on Claude using the Claude API, Claude Code, custom tools and MCP servers.',
  },
  {
    kind: 'certification',
    title: 'Claude Certified Associate — Foundations',
    issuer: 'Anthropic',
    issueDate: '2026-09-20',
    credly: 'fa851066-4424-4d3b-b330-828b699480cc',
    image: { src: 'claude-certified-associate.webp', w: 320, h: 320 },
    description: 'Apply Claude to everyday business tasks, evaluate and refine its output, choose the right products and models, and use Claude responsibly.',
  },
  {
    kind: 'badge',
    title: 'Reinvention with Agentic AI',
    issuer: 'Accenture',
    issueDate: '2026-05-13',
    credly: '73fb1c8b-37d4-4b7a-80b3-827306fb76d9',
    image: { src: 'accenture-agentic-ai.png', w: 204, h: 204 },
    description: 'Demonstrated understanding and practical expertise in applying agentic AI to real-world challenges, through hands-on workshops and insights from global experts.',
  },
  {
    kind: 'programme',
    title: 'Gen AI Academy',
    issuer: 'Google Cloud × Hack2skill',
    issueDate: '2025-06-18',
    credentialId: '2025H2S04GENAI-A400043',
    image: { src: 'gc-genai-academy.jpg', w: 440, h: 400 },
    description: 'Completed a curated set of Generative AI courses, gaining practical skills with Vertex AI, Gemini APIs, Imagen, Streamlit and Multimodal RAG.',
    includes: [
      { title: 'Explore Generative AI with the Vertex AI Gemini API', credly: '7ba58f6f-0b89-4a38-9726-de962d990d15' },
      { title: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG', credly: '76dd98b8-6590-4644-b77e-aa12c973e8ac' },
      { title: 'Develop GenAI Apps with Gemini and Streamlit', credly: '3798de39-22aa-4236-bdd2-881ea97fed3d' },
      { title: 'Build Real World AI Applications with Gemini and Imagen', credly: '966f8063-b4b9-4336-832c-447ef731db46' },
      { title: 'Prompt Design in Vertex AI', credly: 'e8483418-927b-4979-9c1b-2bfacc7bd01e' },
    ],
  },
];

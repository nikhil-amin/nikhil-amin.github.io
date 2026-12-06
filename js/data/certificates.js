/**
 * Certifications & skill badges — all verifiable on Credly.
 *
 *  - `kind`: 'certification' or 'badge' (shown next to the issuer).
 *  - `issueDate`: ISO YYYY-MM-DD; entries are listed newest first.
 *  - `credly`: the badge id from its Credly URL
 *    (https://www.credly.com/badges/<id>/public_url).
 *  - `image` (optional): badge artwork in assets/badges/ with its pixel size;
 *    without it a numbered seal is shown.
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
    kind: 'badge',
    title: 'Explore Generative AI with the Vertex AI Gemini API',
    issuer: 'Google Cloud',
    issueDate: '2025-06-15',
    credly: '7ba58f6f-0b89-4a38-9726-de962d990d15',
    image: { src: 'gc-explore-genai-gemini-api.webp', w: 520, h: 347 },
    description: 'Explored the capabilities of the Vertex AI Gemini API for generating text, images, and code using multimodal prompts.',
  },
  {
    kind: 'badge',
    title: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG',
    issuer: 'Google Cloud',
    issueDate: '2025-06-14',
    credly: '76dd98b8-6590-4644-b77e-aa12c973e8ac',
    image: { src: 'gc-inspect-rich-documents.webp', w: 520, h: 346 },
    description: 'Learned to use Gemini in Vertex AI for multimodal prompts and build AI apps with document search using RAG.',
  },
  {
    kind: 'badge',
    title: 'Develop GenAI Apps with Gemini and Streamlit',
    issuer: 'Google Cloud',
    issueDate: '2025-05-31',
    credly: '3798de39-22aa-4236-bdd2-881ea97fed3d',
    image: { src: 'gc-genai-streamlit.webp', w: 520, h: 346 },
    description: 'Learned to integrate Gemini models with Streamlit to create interactive, real-world generative AI applications.',
  },
  {
    kind: 'badge',
    title: 'Build Real World AI Applications with Gemini and Imagen',
    issuer: 'Google Cloud',
    issueDate: '2025-05-24',
    credly: '966f8063-b4b9-4336-832c-447ef731db46',
    image: { src: 'gc-gemini-imagen.webp', w: 520, h: 347 },
    description: 'Gained hands-on experience building AI-powered apps using Gemini for text and Imagen for image generation in a real-world context.',
  },
  {
    kind: 'badge',
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud',
    issueDate: '2025-05-22',
    credly: 'e8483418-927b-4979-9c1b-2bfacc7bd01e',
    image: { src: 'gc-prompt-design.webp', w: 520, h: 346 },
    description: 'Learned how to craft effective prompts to guide generative AI models in Vertex AI for accurate and optimized outputs.',
  },
];

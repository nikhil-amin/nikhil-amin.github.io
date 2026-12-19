/**
 * Writing index — Medium articles.
 *
 * `series` must match one of the keys in `blogSeries`.
 * `chapter` is optional and only used by the Jai Veeru series.
 */

const MEDIUM = 'https://medium.com/@aminnikhil073/';

export const blogSeries = [
  {
    key: 'jai-veeru', label: 'Jai Veeru Java Adventures', short: 'Ch.', unit: 'chapters',
    dek: 'Jai and Veeru take on phantom threads, singleton paradoxes, circuit breakers and the Log4j curse.',
  },
  {
    key: 'ai-cloud', label: 'AI & Cloud', short: 'AI', unit: 'articles',
    dek: 'Notes from building with Gemini, Imagen, Vertex AI and multimodal RAG on Google Cloud.',
  },
];

export const blogs = [
  // — Jai Veeru Java Adventures —
  { series: 'jai-veeru', chapter: 1, date: '2025-03-30', title: 'The Tale of Two Threads', url: `${MEDIUM}chapter-1-the-tale-of-two-threads-7e91d437e90d` },
  { series: 'jai-veeru', chapter: 2, date: '2025-03-31', title: 'The Time Traveler’s Bug', url: `${MEDIUM}chapter-2-the-time-travelers-bug-05583918ba1a` },
  { series: 'jai-veeru', chapter: 3, date: '2025-04-01', title: 'The Phantom Thread — Jai Veeru vs The Virtual Thread Mystery', url: `${MEDIUM}chapter-3-the-phantom-thread-jai-veeru-vs-the-virtual-thread-mystery-1073c1682b14` },
  { series: 'jai-veeru', chapter: 4, date: '2025-04-02', title: 'The Singleton Paradox — Jai Veeru vs The Multiverse of Objects', url: `${MEDIUM}chapter-4-the-singleton-paradox-jai-veeru-vs-the-multiverse-of-objects-72ef255d2426` },
  { series: 'jai-veeru', chapter: 5, date: '2025-04-03', title: 'The Lost Code — Jai Veeru vs The Ghost in the Repository', url: `${MEDIUM}chapter-5-the-lost-code-jai-veeru-vs-the-ghost-in-the-repository-926fd52eaa25` },
  { series: 'jai-veeru', chapter: 6, date: '2025-04-04', title: 'The Echo of Events — Jai Veeru vs The Microservices Mayhem', url: `${MEDIUM}chapter-6-the-echo-of-events-jai-veeru-vs-the-microservices-mayhem-f6e7b49c4779` },
  { series: 'jai-veeru', chapter: 7, date: '2025-04-05', title: 'The Encrypted Enigma — Jai Veeru vs The Key of Secrets', url: `${MEDIUM}chapter-7-the-encrypted-enigma-jai-veeru-vs-the-key-of-secrets-3a75157edfbd` },
  { series: 'jai-veeru', chapter: 8, date: '2025-04-06', title: 'The Reactive Reckoning — Jai Veeru vs The Concurrency Conundrum', url: `${MEDIUM}chapter-8-the-reactive-reckoning-jai-veeru-vs-the-concurrency-conundrum-3334b5d8cfed` },
  { series: 'jai-veeru', chapter: 9, date: '2025-04-07', title: 'The Log of Doom — Jai Veeru vs The Log4j Curse', url: `${MEDIUM}chapter-9-the-log-of-doom-jai-veeru-vs-the-log4j-curse-519219890028` },
  { series: 'jai-veeru', chapter: 10, date: '2025-04-08', title: 'The Circuit Breaker Conundrum — Jai Veeru vs The Cascade of Failures', url: `${MEDIUM}chapter-10-the-circuit-breaker-conundrum-jai-veeru-vs-the-cascade-of-failures-f4f9659cf569` },
  { series: 'jai-veeru', chapter: 11, date: '2025-04-09', title: 'The Token Trap — Jai Veeru vs The Stolen Identity', url: `${MEDIUM}chapter-11-the-token-trap-jai-veeru-vs-the-stolen-identity-e7782ea5968f` },
  { series: 'jai-veeru', chapter: 12, date: '2025-04-10', title: 'The MFA Showdown — Jai Veeru vs The Last Line of Defense', url: `${MEDIUM}chapter-12-the-mfa-showdown-jai-veeru-vs-the-last-line-of-defense-6d3d4e8441a7` },
  { series: 'jai-veeru', chapter: 13, date: '2025-04-11', title: 'The API Fortress — Jai Veeru vs The Invisible Invaders', url: `${MEDIUM}chapter-13-the-api-fortress-jai-veeru-vs-the-invisible-invaders-1e534db108af` },
  { series: 'jai-veeru', chapter: 14, date: '2025-04-12', title: 'The Lazy Loader — Jai Veeru vs The Resource-Hungry Singleton', url: `${MEDIUM}chapter-14-the-lazy-loader-jai-veeru-vs-the-resource-hungry-singleton-eeaada645d3a` },
  { series: 'jai-veeru', chapter: 15, date: '2025-04-13', title: 'The Bytecode Betrayal — Jai Veeru vs The Mysterious JVM Execution', url: `${MEDIUM}chapter-15-the-bytecode-betrayal-jai-veeru-vs-the-mysterious-jvm-execution-719475ed7ac3` },
  { series: 'jai-veeru', chapter: 16, date: '2025-04-14', title: 'The Cache Clash — Jai Veeru vs The Memory Mirage', url: `${MEDIUM}chapter-16-the-cache-clash-jai-veeru-vs-the-memory-mirage-e27188482738` },

  // — AI & Cloud —
  { series: 'ai-cloud', date: '2025-05-22', title: 'Learning Prompt Design in Vertex AI: My Journey with Google’s Skill Badge', url: `${MEDIUM}learning-prompt-design-in-vertex-ai-my-journey-with-googles-skill-badge-d89c960b75e3` },
  { series: 'ai-cloud', date: '2025-05-24', title: 'Building Real-World AI Applications with Gemini and Imagen', url: `${MEDIUM}building-real-world-ai-applications-with-gemini-and-imagen-d2a4cb5ba165` },
  { series: 'ai-cloud', date: '2025-05-31', title: 'Building Real-World AI Applications with Gemini and Streamlit: My Journey with Google Cloud', url: `${MEDIUM}building-real-world-ai-applications-with-gemini-and-streamlit-my-journey-with-google-clouds-a430cae00866` },
  { series: 'ai-cloud', date: '2025-06-14', title: 'Building Real-World AI Applications with Gemini: Multimodal RAG in Action', url: `${MEDIUM}building-real-world-ai-applications-with-gemini-and-imagen-multimodal-rag-in-action-2bc2e87c9966` },
  { series: 'ai-cloud', date: '2025-06-15', title: 'Exploring Generative AI with the Gemini API in Vertex AI — My Experience with Google Cloud’s Skill Badge', url: `${MEDIUM}exploring-generative-ai-with-the-gemini-api-in-vertex-ai-my-experience-with-google-clouds-skill-553481ac1e08` },
];

import { KNOWLEDGE_BASE, type KnowledgeChunk } from '../data/knowledgeBase';

const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS = [
  'openai/gpt-oss-120b',                        // 120B MoE reasoning model
  'llama-3.3-70b-versatile',                    // proven reliable fallback
  'openai/gpt-oss-20b',                         // lighter/faster fallback
  'meta-llama/llama-4-scout-17b-16e-instruct',  // Llama 4 Scout
];

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const GEMINI_INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const GEMINI_EMBEDDING_MODEL = 'gemini-embedding-001';
const GEMINI_GENERATION_MODELS: Array<{ id: string; thinkingLevel?: 'low' | 'minimal' }> = [
  { id: 'gemini-3.5-flash-lite' },
  { id: 'gemini-3.5-flash', thinkingLevel: 'low' },
  { id: 'gemini-3.8-flash', thinkingLevel: 'low' },
];

const EMBEDDING_DIM = 768;
const EMBEDDING_TIMEOUT_MS = 3500;
const REQUEST_TIMEOUT_MS = 14000;

const STORAGE_KEY_AI = 'portfolio_ai_api_key';
const STORAGE_KEY_LEGACY_GEMINI = 'portfolio_gemini_api_key';
const STORAGE_KEY_EMBED_CACHE = 'portfolio_rag_embeddings_v1';

export type AiProvider = 'groq' | 'gemini';

export interface RetrievedChunk {
  chunk: KnowledgeChunk;
  score: number;
  cosineScore: number;
  keywordScore: number;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface RagAnswer {
  answer: string;
  sources: RetrievedChunk[];
  retrievalMode: 'vector' | 'tfidf' | 'keyword';
  provider: AiProvider;
  model: string;
  interactionId?: string;
}

interface CachedEmbeddings {
  hash: string;
  vectors: Record<string, number[]>;
}

let memoryEmbeddingCache: CachedEmbeddings | null = null;

// __GROQ_API_KEY__ is injected by vite.config.ts define — supports both
// VITE_GROQ_API_KEY and GROQ_API_KEY Vercel env var names
declare const __GROQ_API_KEY__: string;

function readEnvGroqKey(): string {
  // 1. VITE_GROQ_API_KEY (standard Vite prefix)
  const viteKey = import.meta.env.VITE_GROQ_API_KEY;
  if (typeof viteKey === 'string' && viteKey.trim()) return viteKey.trim();
  // 2. GROQ_API_KEY (without prefix — injected via vite define at build time)
  try {
    if (typeof __GROQ_API_KEY__ === 'string' && __GROQ_API_KEY__.trim()) {
      return __GROQ_API_KEY__.trim();
    }
  } catch { /* not defined */ }
  return '';
}

function readEnvGeminiKey(): string {
  const val = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof val === 'string' ? val.trim() : '';
}

export function detectProvider(apiKey: string): AiProvider {
  return apiKey.trim().startsWith('gsk_') ? 'groq' : 'gemini';
}

export function hasEnvApiKey(): boolean {
  return Boolean(readEnvGroqKey() || readEnvGeminiKey());
}

export function getCustomApiKey(): string {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(STORAGE_KEY_AI)?.trim() ?? '';
}

export function saveCustomApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  const trimmed = key.trim();
  if (trimmed) {
    window.localStorage.setItem(STORAGE_KEY_AI, trimmed);
  } else {
    window.localStorage.removeItem(STORAGE_KEY_AI);
  }
}

/**
 * Resolve active API key:
 * 1. Explicit UI override (portfolio_ai_api_key)
 * 2. VITE_GROQ_API_KEY from .env
 * 3. Legacy browser Gemini key (only when no Groq key is set)
 * 4. VITE_GEMINI_API_KEY from .env
 */
export function getActiveApiKey(): string {
  const custom = getCustomApiKey();
  if (custom) return custom;

  const envGroq = readEnvGroqKey();
  if (envGroq) return envGroq;

  if (typeof window !== 'undefined') {
    const legacy = window.localStorage.getItem(STORAGE_KEY_LEGACY_GEMINI)?.trim();
    if (legacy) return legacy;
  }

  return readEnvGeminiKey();
}

export function getActiveProvider(): AiProvider {
  const key = getActiveApiKey();
  return key ? detectProvider(key) : 'groq';
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should',
  'can', 'could', 'may', 'might', 'must', 'of', 'in', 'to', 'for', 'with',
  'on', 'at', 'from', 'by', 'about', 'as', 'into', 'like', 'through',
  'after', 'over', 'between', 'out', 'against', 'during', 'without',
  'before', 'under', 'around', 'among', 'and', 'or', 'but', 'if', 'what',
  'which', 'who', 'whom', 'this', 'that', 'these', 'those', 'am', 'me',
  'my', 'him', 'his', 'he', 'you', 'your', 'i', 'it', 'its', 'tell',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function hashKnowledgeBase(chunks: KnowledgeChunk[]): string {
  const raw = chunks.map((c) => `${c.id}:${c.title}:${c.content}`).join('|');
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

function computeKeywordScore(query: string, chunk: KnowledgeChunk): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 0;

  const haystack = `${chunk.title} ${chunk.category} ${chunk.keywords.join(' ')} ${chunk.content}`.toLowerCase();
  let hits = 0;
  for (const token of tokens) {
    if (chunk.keywords.some((kw) => kw.includes(token) || token.includes(kw))) {
      hits += 1.6;
    } else if (haystack.includes(token)) {
      hits += 1;
    }
  }
  return Math.min(1, hits / Math.max(1.8, tokens.length * 1.25));
}

// Precompute IDF weights across KNOWLEDGE_BASE for instant local TF-IDF cosine retrieval
const chunkTokensList = KNOWLEDGE_BASE.map((chunk) =>
  tokenize(`${chunk.title} ${chunk.category} ${chunk.keywords.join(' ')} ${chunk.content}`)
);

const docFreq = new Map<string, number>();
for (const tokens of chunkTokensList) {
  const unique = new Set(tokens);
  for (const term of unique) {
    docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
  }
}

function toTfIdfVector(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const t of tokens) {
    tf.set(t, (tf.get(t) ?? 0) + 1);
  }
  const vec = new Map<string, number>();
  const totalDocs = KNOWLEDGE_BASE.length;
  for (const [term, count] of tf.entries()) {
    const df = docFreq.get(term) ?? 0;
    const idf = Math.log((totalDocs + 1) / (df + 1)) + 1;
    vec.set(term, (count / Math.max(1, tokens.length)) * idf);
  }
  return vec;
}

function sparseCosine(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const [k, v] of a.entries()) {
    normA += v * v;
    const bv = b.get(k);
    if (bv !== undefined) dot += v * bv;
  }
  for (const v of b.values()) {
    normB += v * v;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

const chunkTfIdfVectors = chunkTokensList.map((tokens) => toTfIdfVector(tokens));

function retrieveWithLocalTfIdf(query: string, topK: number): RetrievedChunk[] {
  const queryVec = toTfIdfVector(tokenize(query));
  const scored: RetrievedChunk[] = KNOWLEDGE_BASE.map((chunk, idx) => {
    const cosineScore = sparseCosine(queryVec, chunkTfIdfVectors[idx]);
    const keywordScore = computeKeywordScore(query, chunk);
    const score = Math.min(1, cosineScore * 0.55 + keywordScore * 0.45);
    return { chunk, score, cosineScore, keywordScore };
  }).sort((a, b) => b.score - a.score);

  // If query is conversational (e.g., "hi"), include overview + skills so assistant has grounding
  if (scored[0] && scored[0].score < 0.08) {
    const fallbackIds = new Set(['overview', 'skills-tech', 'experience-elgi', 'project-estr']);
    return KNOWLEDGE_BASE.filter((c) => fallbackIds.has(c.id))
      .slice(0, topK)
      .map((chunk, i) => ({
        chunk,
        score: Math.max(0.25, 0.55 - i * 0.08),
        cosineScore: 0,
        keywordScore: 0,
      }));
  }

  return scored.slice(0, topK);
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function formatChunkForEmbedding(chunk: KnowledgeChunk): string {
  return `${chunk.category} — ${chunk.title}\n${chunk.content}`;
}

async function embedSingleText(
  text: string,
  taskType: 'RETRIEVAL_DOCUMENT' | 'RETRIEVAL_QUERY',
  apiKey: string,
  title?: string
): Promise<number[]> {
  const response = await fetchWithTimeout(
    `${GEMINI_API_BASE}/${GEMINI_EMBEDDING_MODEL}:embedContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        model: `models/${GEMINI_EMBEDDING_MODEL}`,
        content: { parts: [{ text }] },
        taskType,
        ...(taskType === 'RETRIEVAL_DOCUMENT' && title ? { title } : {}),
        outputDimensionality: EMBEDDING_DIM,
      }),
    },
    EMBEDDING_TIMEOUT_MS
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini embedding error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as { embedding?: { values?: number[] } };
  const values = data.embedding?.values;
  if (!values || values.length === 0) {
    throw new Error('Gemini embedding response returned empty vector.');
  }
  return values;
}

async function batchEmbedKnowledgeBase(
  chunks: KnowledgeChunk[],
  apiKey: string
): Promise<Record<string, number[]>> {
  const requests = chunks.map((chunk) => ({
    model: `models/${GEMINI_EMBEDDING_MODEL}`,
    content: { parts: [{ text: formatChunkForEmbedding(chunk) }] },
    taskType: 'RETRIEVAL_DOCUMENT',
    title: chunk.title,
    outputDimensionality: EMBEDDING_DIM,
  }));

  const response = await fetchWithTimeout(
    `${GEMINI_API_BASE}/${GEMINI_EMBEDDING_MODEL}:batchEmbedContents`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({ requests }),
    },
    EMBEDDING_TIMEOUT_MS
  );

  if (response.ok) {
    const data = (await response.json()) as {
      embeddings?: Array<{ values?: number[] }>;
    };
    if (data.embeddings && data.embeddings.length === chunks.length) {
      const vectors: Record<string, number[]> = {};
      chunks.forEach((chunk, idx) => {
        const vals = data.embeddings?.[idx]?.values;
        if (vals && vals.length > 0) {
          vectors[chunk.id] = vals;
        }
      });
      if (Object.keys(vectors).length === chunks.length) {
        return vectors;
      }
    }
  }

  const entries = await Promise.all(
    chunks.map(async (chunk) => {
      const vec = await embedSingleText(
        formatChunkForEmbedding(chunk),
        'RETRIEVAL_DOCUMENT',
        apiKey,
        chunk.title
      );
      return [chunk.id, vec] as const;
    })
  );
  return Object.fromEntries(entries);
}

async function getKnowledgeEmbeddings(apiKey: string): Promise<Record<string, number[]>> {
  const kbHash = hashKnowledgeBase(KNOWLEDGE_BASE);

  if (memoryEmbeddingCache && memoryEmbeddingCache.hash === kbHash) {
    return memoryEmbeddingCache.vectors;
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY_EMBED_CACHE);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedEmbeddings;
        if (parsed.hash === kbHash && parsed.vectors) {
          memoryEmbeddingCache = parsed;
          return parsed.vectors;
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }

  const vectors = await batchEmbedKnowledgeBase(KNOWLEDGE_BASE, apiKey);
  const payload: CachedEmbeddings = { hash: kbHash, vectors };
  memoryEmbeddingCache = payload;

  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY_EMBED_CACHE, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }

  return vectors;
}

/** Pre-warm Gemini embeddings only when using Gemini provider. */
export function warmKnowledgeEmbeddings(): void {
  const apiKey = getActiveApiKey();
  if (!apiKey || detectProvider(apiKey) !== 'gemini') return;
  void getKnowledgeEmbeddings(apiKey).catch(() => {
    // Fallback TF-IDF handles retrieval cleanly
  });
}

/**
 * Retrieve top-K relevant knowledge chunks:
 * - Instant local TF-IDF cosine + keyword scoring (<1ms) when using Groq
 * - Gemini semantic embeddings + cosine similarity (with TF-IDF fallback) when using Gemini
 */
export async function retrieveRelevantChunks(
  query: string,
  apiKey: string,
  provider: AiProvider,
  topK = 4
): Promise<{ chunks: RetrievedChunk[]; mode: 'vector' | 'tfidf' }> {
  if (provider === 'groq') {
    return { chunks: retrieveWithLocalTfIdf(query, topK), mode: 'tfidf' };
  }

  try {
    const [chunkVectors, queryVector] = await Promise.all([
      getKnowledgeEmbeddings(apiKey),
      embedSingleText(query, 'RETRIEVAL_QUERY', apiKey),
    ]);

    const scored: RetrievedChunk[] = KNOWLEDGE_BASE.map((chunk) => {
      const vec = chunkVectors[chunk.id] ?? [];
      const cosineScore = Math.max(0, cosineSimilarity(queryVector, vec));
      const keywordScore = computeKeywordScore(query, chunk);
      const score = cosineScore * 0.85 + keywordScore * 0.15;
      return { chunk, score, cosineScore, keywordScore };
    }).sort((a, b) => b.score - a.score);

    return { chunks: scored.slice(0, topK), mode: 'vector' };
  } catch {
    return { chunks: retrieveWithLocalTfIdf(query, topK), mode: 'tfidf' };
  }
}

function buildSystemInstruction(retrieved: RetrievedChunk[]): string {
  const contextBlock = retrieved
    .map(
      (item, idx) =>
        `[Source ${idx + 1}: ${item.chunk.title} (${item.chunk.category})]\n${item.chunk.content}`
    )
    .join('\n\n');

  return [
    'You are "Karthik\'s AI", a friendly, concise portfolio assistant representing Karthikraja S (Karthikraja Sivakumar).',
    'Answer the visitor\'s question strictly using the RETRIEVED PORTFOLIO CONTEXT below and the ongoing conversation.',
    'Rules:',
    '1. Only state facts present in the retrieved context. Never fabricate companies, degrees, dates, projects, or metrics.',
    '2. If the visitor greets you (e.g. "hi", "hello"), greet them warmly and briefly mention what they can ask about Karthikraja (skills, ELGI internship, Eat-Sleep-Train-Repeat project, education, or contact).',
    '3. If the visitor asks something not covered in the retrieved context, clearly say you do not have that specific detail in Karthikraja\'s portfolio knowledge base and invite them to reach out directly at karthikraja200226@gmail.com.',
    '4. Keep answers clear, well-structured, and concise (use short paragraphs or bullet points when helpful).',
    '5. Refer to Karthikraja in the third person ("Karthikraja" or "he") unless directly quoting his story.',
    '',
    '=== RETRIEVED PORTFOLIO CONTEXT ===',
    contextBlock,
    '=== END CONTEXT ===',
  ].join('\n');
}

function parseProviderError(providerName: string, status: number, rawBody: string): string {
  try {
    const parsed = JSON.parse(rawBody) as { error?: { message?: string } };
    if (parsed.error?.message) {
      if (status === 401 || status === 403) {
        return `${providerName} authentication error: ${parsed.error.message}`;
      }
      if (status === 429) {
        return `${providerName} rate limit reached. Please wait a moment and try again.`;
      }
      return parsed.error.message;
    }
  } catch {
    // Fall through
  }
  return `${providerName} API request failed with status ${status}.`;
}

function isRetryableFailure(status: number, rawBody: string): boolean {
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  const lower = rawBody.toLowerCase();
  return (
    lower.includes('high demand') ||
    lower.includes('unavailable') ||
    lower.includes('overloaded') ||
    lower.includes('decommissioned') ||
    lower.includes('not found')
  );
}

async function askWithGroq(
  question: string,
  history: ChatTurn[],
  chunks: RetrievedChunk[],
  mode: 'vector' | 'tfidf',
  apiKey: string
): Promise<RagAnswer> {
  const systemInstruction = buildSystemInstruction(chunks);
  const messages = [
    { role: 'system', content: systemInstruction },
    ...history.slice(-8).map((turn) => ({
      role: turn.role,
      content: turn.text,
    })),
    { role: 'user', content: question },
  ];

  let lastError = 'Groq API request failed. Please try again.';

  for (const model of GROQ_MODELS) {
    try {
      const response = await fetchWithTimeout(
        GROQ_CHAT_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.35,
            max_tokens: 700,
          }),
        },
        REQUEST_TIMEOUT_MS
      );

      if (!response.ok) {
        const rawBody = await response.text();
        lastError = parseProviderError('Groq', response.status, rawBody);
        if (isRetryableFailure(response.status, rawBody)) {
          continue;
        }
        throw new Error(lastError);
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };

      const answerText = data.choices?.[0]?.message?.content?.trim() ?? '';
      if (!answerText) {
        lastError = `Groq (${model}) returned an empty response.`;
        continue;
      }

      return {
        answer: answerText,
        sources: chunks,
        retrievalMode: mode,
        provider: 'groq',
        model,
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        lastError = `Groq (${model}) request timed out.`;
        continue;
      }
      if (err instanceof Error && err.message.startsWith('Groq authentication error:')) {
        throw err;
      }
      if (err instanceof Error) {
        lastError = err.message;
      }
    }
  }

  throw new Error(lastError);
}

interface InteractionOutput {
  type?: string;
  text?: string;
  content?: string | Array<{ type?: string; text?: string }>;
}

interface InteractionResponse {
  id?: string;
  outputs?: InteractionOutput[];
}

function extractTextFromOutputs(outputs?: InteractionOutput[]): string {
  if (!outputs || outputs.length === 0) return '';
  const parts: string[] = [];
  for (const out of outputs) {
    if (out.type === 'thought') continue;
    if (typeof out.text === 'string' && out.text.trim()) {
      parts.push(out.text);
      continue;
    }
    if (typeof out.content === 'string' && out.content.trim()) {
      parts.push(out.content);
      continue;
    }
    if (Array.isArray(out.content)) {
      for (const item of out.content) {
        if (item.type !== 'thought' && typeof item.text === 'string' && item.text.trim()) {
          parts.push(item.text);
        }
      }
    }
  }
  return parts.join('\n').trim();
}

function buildFallbackInputWithHistory(question: string, history: ChatTurn[]): string {
  const recent = history.slice(-6);
  if (recent.length === 0) return question;
  const transcript = recent
    .map((t) => `${t.role === 'assistant' ? 'Assistant' : 'Visitor'}: ${t.text}`)
    .join('\n');
  return `Recent conversation:\n${transcript}\n\nVisitor's latest question: ${question}`;
}

async function askWithGemini(
  question: string,
  history: ChatTurn[],
  chunks: RetrievedChunk[],
  mode: 'vector' | 'tfidf',
  apiKey: string,
  previousInteractionId?: string
): Promise<RagAnswer> {
  const systemInstruction = buildSystemInstruction(chunks);
  let lastError = 'Gemini is temporarily unavailable. Please try again in a moment.';

  for (const modelCfg of GEMINI_GENERATION_MODELS) {
    const basePayload = {
      model: modelCfg.id,
      system_instruction: systemInstruction,
      generation_config: {
        temperature: 0.35,
        max_output_tokens: 2048,
        ...(modelCfg.thinkingLevel ? { thinking_level: modelCfg.thinkingLevel } : {}),
      },
    };

    try {
      let response = await fetchWithTimeout(
        GEMINI_INTERACTIONS_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            ...basePayload,
            input: previousInteractionId
              ? question
              : buildFallbackInputWithHistory(question, history),
            ...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
          }),
        },
        REQUEST_TIMEOUT_MS
      );

      if (!response.ok && previousInteractionId && response.status === 400) {
        response = await fetchWithTimeout(
          GEMINI_INTERACTIONS_URL,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
            },
            body: JSON.stringify({
              ...basePayload,
              input: buildFallbackInputWithHistory(question, history),
            }),
          },
          REQUEST_TIMEOUT_MS
        );
      }

      if (!response.ok) {
        const rawBody = await response.text();
        lastError = parseProviderError('Gemini', response.status, rawBody);
        if (isRetryableFailure(response.status, rawBody)) {
          continue;
        }
        throw new Error(lastError);
      }

      const data = (await response.json()) as InteractionResponse;
      const answerText = extractTextFromOutputs(data.outputs);

      if (!answerText) {
        lastError = 'Gemini returned an empty response.';
        continue;
      }

      return {
        answer: answerText,
        sources: chunks,
        retrievalMode: mode,
        provider: 'gemini',
        model: modelCfg.id,
        interactionId: data.id,
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        lastError = `${modelCfg.id} timed out due to high demand.`;
        continue;
      }
      if (err instanceof Error && err.message.startsWith('Gemini authentication error:')) {
        throw err;
      }
      if (err instanceof Error) {
        lastError = err.message;
      }
    }
  }

  throw new Error(lastError);
}

/**
 * Run the full RAG pipeline:
 * 1. Retrieve the most relevant portfolio knowledge chunks
 * 2. Generate a grounded response using Groq (default when gsk_ key is set) or Gemini
 */
export async function askPortfolioRag(
  question: string,
  history: ChatTurn[],
  previousInteractionId?: string,
  explicitApiKey?: string
): Promise<RagAnswer> {
  const apiKey = (explicitApiKey ?? getActiveApiKey()).trim();
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }

  const provider = detectProvider(apiKey);
  const { chunks, mode } = await retrieveRelevantChunks(question, apiKey, provider, 4);

  if (provider === 'groq') {
    return askWithGroq(question, history, chunks, mode, apiKey);
  }
  return askWithGemini(question, history, chunks, mode, apiKey, previousInteractionId);
}

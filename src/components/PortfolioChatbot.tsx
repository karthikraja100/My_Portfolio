import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  RotateCcw,
  KeyRound,
  Check,
  Database,
  AlertCircle,
} from 'lucide-react';
import {
  askPortfolioRag,
  getActiveApiKey,
  getActiveProvider,
  getCustomApiKey,
  hasEnvApiKey,
  saveCustomApiKey,
  warmKnowledgeEmbeddings,
  type AiProvider,
  type ChatTurn,
  type RetrievedChunk,
} from '../services/ragService';

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: RetrievedChunk[];
  retrievalMode?: 'vector' | 'tfidf' | 'keyword';
  modelUsed?: string;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  'Who is Karthikraja?',
  'Tell me about his ELGI internship',
  'What is Eat-Sleep-Train-Repeat?',
  'What skills are in his Tech Arsenal?',
];

const INITIAL_MESSAGE: UiMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm **Karthik's AI** powered by RAG. Ask me anything about Karthikraja's experience, projects, skills, education, or how to reach him.",
};

/** Render simple bold (**text**), URLs, emails, and bullet lists safely. */
function renderFormattedLine(line: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('http://') || part.startsWith('https://')) {
      const cleanUrl = part.replace(/[.,;!?]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fuchsia-300 underline decoration-fuchsia-400/50 hover:text-fuchsia-200 break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-fuchsia-300 underline decoration-fuchsia-400/50 hover:text-fuchsia-200 break-all"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13.5px] leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        const isBullet = /^[-*•]\s+/.test(trimmed);
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-fuchsia-400 flex-shrink-0" />
              <span>{renderFormattedLine(trimmed.replace(/^[-*•]\s+/, ''))}</span>
            </div>
          );
        }
        return <p key={i}>{renderFormattedLine(trimmed)}</p>;
      })}
    </div>
  );
}

const PortfolioChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyPanel, setShowKeyPanel] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState(() => getCustomApiKey());
  const [keySavedFlash, setKeySavedFlash] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const interactionIdRef = useRef<string | undefined>(undefined);

  const nextMessageId = (prefix: string) => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    return `${prefix}-${id}`;
  };

  const hasActiveKey = Boolean(getActiveApiKey());
  const activeProvider: AiProvider = getActiveProvider();

  useEffect(() => {
    if (isOpen) {
      warmKnowledgeEmbeddings();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    saveCustomApiKey(apiKeyDraft);
    interactionIdRef.current = undefined;
    setKeySavedFlash(true);
    setTimeout(() => {
      setKeySavedFlash(false);
      setShowKeyPanel(false);
    }, 800);
  };

  const handleClearChat = () => {
    interactionIdRef.current = undefined;
    setMessages([INITIAL_MESSAGE]);
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isLoading) return;

    if (!getActiveApiKey()) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId('err'),
          role: 'assistant',
          text: "The AI service is temporarily unavailable. Please reach out to Karthikraja directly at karthikraja200226@gmail.com.",
          isError: true,
        },
      ]);
      return;
    }

    const userMsg: UiMessage = {
      id: nextMessageId('user'),
      role: 'user',
      text: question,
    };

    const historyForRag: ChatTurn[] = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await askPortfolioRag(question, historyForRag, interactionIdRef.current);
      if (result.interactionId) {
        interactionIdRef.current = result.interactionId;
      }
      const botMsg: UiMessage = {
        id: nextMessageId('bot'),
        role: 'assistant',
        text: result.answer,
        sources: result.sources.filter((s) => s.score > 0.15).slice(0, 3),
        retrievalMode: result.retrievalMode,
        modelUsed: result.model,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const message =
        err instanceof Error && err.message === 'MISSING_API_KEY'
          ? 'Please configure your Groq or Gemini API key first.'
          : err instanceof Error
          ? err.message
          : 'Something went wrong while contacting the AI service.';

      if (err instanceof Error && err.message === 'MISSING_API_KEY') {
        setShowKeyPanel(true);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId('err'),
          role: 'assistant',
          text: message,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[90] flex flex-col items-end">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="Karthikraja Portfolio RAG Chatbot"
            className="
              mb-4 w-[calc(100vw-2.5rem)] sm:w-[400px]
              h-[520px] max-h-[75vh]
              rounded-3xl border border-white/15
              bg-[#0C0C0C]/95 backdrop-blur-xl
              shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(182,0,168,0.18)]
              flex flex-col overflow-hidden
            "
          >
            {/* Header */}
            <div
              className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2"
              style={{
                background:
                  'linear-gradient(135deg, rgba(182,0,168,0.18) 0%, rgba(118,33,176,0.12) 60%, rgba(12,12,12,0.9) 100%)',
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-md flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #B600A8, #7621B0)',
                  }}
                >
                  <Bot size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold tracking-wide text-white truncate">
                      Ask Karthik&apos;s AI
                    </h3>
                    <span
                      className="inline-block w-2 h-2 rounded-full flex-shrink-0 bg-emerald-400"
                      title={hasActiveKey ? `${activeProvider.toUpperCase()} API connected` : 'API key required'}
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-widest text-slate-400 truncate">
                    Groq RAG · Personal Knowledge
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setShowKeyPanel((prev) => !prev)}
                  title="Configure Groq or Gemini API Key"
                  aria-label="Configure API Key"
                  className={`p-2 rounded-xl transition-colors ${
                    showKeyPanel
                      ? 'bg-fuchsia-500/20 text-fuchsia-300'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <KeyRound size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chatbot"
                  aria-label="Close chatbot"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* API Key Settings Drawer — only shown when admin clicks key icon */}
            <AnimatePresence>
              {showKeyPanel && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleSaveApiKey}
                  className="overflow-hidden border-b border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-[11.5px] text-slate-300 leading-snug">
                      {hasEnvApiKey()
                        ? 'Using API key from .env (paste a Groq gsk_... or Gemini AIza... key below to override).'
                        : 'Add VITE_GROQ_API_KEY to .env or paste a Groq (gsk_...) / Gemini (AIza...) key below.'}
                    </p>
                    <a
                      href="https://console.groq.com/keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-fuchsia-300 hover:text-fuchsia-200 underline whitespace-nowrap"
                    >
                      Get key
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="password"
                      value={apiKeyDraft}
                      onChange={(e) => setApiKeyDraft(e.target.value)}
                      placeholder="gsk_... or AIza..."
                      className="
                        flex-1 min-w-0 rounded-xl bg-black/50 border border-white/15
                        px-3 py-1.5 text-xs text-white placeholder:text-slate-500
                        focus:outline-none focus:border-fuchsia-400
                      "
                    />
                    <button
                      type="submit"
                      className="
                        px-3 py-1.5 rounded-xl text-xs font-medium text-white
                        flex items-center gap-1 transition-opacity hover:opacity-90
                      "
                      style={{
                        background: 'linear-gradient(123deg, #B600A8, #7621B0)',
                      }}
                    >
                      {keySavedFlash ? <Check size={13} /> : null}
                      {keySavedFlash ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'text-white rounded-br-sm shadow-md'
                        : msg.isError
                        ? 'bg-rose-500/10 border border-rose-500/30 text-rose-200 rounded-bl-sm'
                        : 'bg-white/[0.05] border border-white/10 text-[#D7E2EA] rounded-bl-sm'
                    }`}
                    style={
                      msg.role === 'user'
                        ? {
                            background: 'linear-gradient(123deg, #B600A8 0%, #7621B0 100%)',
                          }
                        : undefined
                    }
                  >
                    {msg.isError && (
                      <div className="flex items-center gap-1.5 text-rose-300 text-xs font-semibold mb-1">
                        <AlertCircle size={13} />
                        <span>Request Notice</span>
                      </div>
                    )}
                    <FormattedMessage text={msg.text} />
                  </div>

                  {/* Retrieved RAG Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 max-w-[92%]">
                      <span
                        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-500"
                        title={msg.modelUsed ? `Answered by ${msg.modelUsed}` : undefined}
                      >
                        <Database size={10} />
                        {msg.retrievalMode === 'keyword' ? 'Context:' : 'RAG Match:'}
                      </span>
                      {msg.sources.map((src) => (
                        <span
                          key={src.chunk.id}
                          title={`Similarity score: ${Math.round(src.score * 100)}%`}
                          className="text-[10.5px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {src.chunk.title} · {Math.round(src.score * 100)}%
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Starter Question Chips */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="
                        text-left text-xs px-3 py-1.5 rounded-full
                        bg-white/[0.04] hover:bg-white/[0.1]
                        border border-white/10 hover:border-fuchsia-400/40
                        text-slate-300 hover:text-white
                        transition-all duration-200
                      "
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white/[0.05] border border-white/10 px-3.5 py-2.5 flex items-center gap-2 text-xs text-slate-300">
                    <Sparkles size={13} className="text-fuchsia-400 animate-pulse" />
                    <span>Retrieving context &amp; thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 bg-black/40 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Karthikraja..."
                disabled={isLoading}
                className="
                  flex-1 min-w-0 rounded-full bg-white/[0.05] border border-white/15
                  px-4 py-2.5 text-xs sm:text-sm text-[#D7E2EA] placeholder:text-slate-500
                  focus:outline-none focus:border-fuchsia-400/70
                  disabled:opacity-60
                "
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="
                  w-10 h-10 rounded-full flex items-center justify-center text-white
                  transition-all duration-200 hover:scale-105 active:scale-95
                  disabled:opacity-40 disabled:hover:scale-100 flex-shrink-0
                "
                style={{
                  background: 'linear-gradient(123deg, #B600A8 0%, #7621B0 100%)',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Close AI chatbot' : 'Open AI chatbot'}
        aria-expanded={isOpen}
        className="
          group relative flex items-center gap-2.5
          px-4 py-3.5 sm:px-5 sm:py-3.5
          rounded-full text-white font-medium tracking-wider uppercase text-xs sm:text-sm
          shadow-[0_8px_30px_rgba(182,0,168,0.4)]
          border border-white/25
          cursor-pointer
        "
        style={{
          background: 'linear-gradient(123deg, #18011F 7%, #B600A8 45%, #7621B0 85%, #BE4C00 100%)',
          fontFamily: "'Kanit', sans-serif",
        }}
      >
        <span className="relative flex items-center justify-center">
          {!isOpen && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-fuchsia-300 opacity-40 animate-ping" />
          )}
          {isOpen ? <X size={18} /> : <Sparkles size={18} />}
        </span>
        <span className={isOpen ? 'hidden sm:inline' : 'inline'}>
          {isOpen ? 'Close' : 'Ask AI'}
        </span>
      </motion.button>
    </div>
  );
};

export default PortfolioChatbot;

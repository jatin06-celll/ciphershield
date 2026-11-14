import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, Shield, Cpu, RefreshCw, Terminal, ChevronRight } from 'lucide-react';
import api from '../lib/api';

const QUICK_PROMPTS = [
  'Why is a 4×4 matrix better than 2×2?',
  'How do I achieve >48% avalanche effect?',
  'Explain Shannon Entropy in 8-bit ciphers',
  'What attacks does dual S-Box SPN prevent?'
];

export default function AICopilotDrawer({ activeContext = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'model',
      text: 'Greetings. I am **CipherShield Copilot**, your AI Cryptographic Auditor powered by **Gemini 3.8 Flash**.\n\nAsk me anything about cipher matrix invertibility, rounds optimization, avalanche sensitivity, or SPN defense.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (userText) => {
    const query = (userText || input).trim();
    if (!query || loading) return;

    const userMsg = { id: Date.now().toString(), sender: 'user', text: query };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', {
        messages: updated.filter(m => m.id !== 'welcome').map(m => ({ sender: m.sender, text: m.text })),
        context: activeContext
      });


      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'model',
          text: res.data.reply
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'model',
          text: `⚠️ **Error communicating with Copilot:** ${err.response?.data?.error || err.message}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 text-black font-semibold shadow-lg shadow-cyan-500/25 border border-white/20 hover:shadow-cyan-500/40 transition-all cursor-pointer"
        >
          <div className="relative">
            <Bot size={20} className="text-black" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-950"></span>
            </span>
          </div>
          <span className="text-sm tracking-wide font-mono font-bold">AI COPILOT</span>
        </motion.button>
      </div>

      {/* Slide-over Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-6 z-50 w-96 md:w-[440px] h-[580px] max-h-[85vh] flex flex-col rounded-2xl bg-gray-950/95 backdrop-blur-xl border border-cyan-500/30 shadow-2xl shadow-cyan-950/50 overflow-hidden font-sans"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Shield size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm flex items-center gap-1.5">
                    CipherShield Copilot
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                      Gemini 3.8 Flash
                    </span>
                  </h3>
                  <p className="text-[11px] text-gray-400">Live Cryptographic Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'model' && (
                    <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0 mt-0.5 text-cyan-400">
                      <Cpu size={13} />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed break-words ${
                      m.sender === 'user'
                        ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                        : 'bg-white/[0.06] border border-white/10 text-gray-200 rounded-tl-none space-y-1.5'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-cyan-400 text-xs px-2 py-1">
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Analyzing cryptographic principles...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02]">
              <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1.5 flex items-center gap-1">
                <Sparkles size={11} className="text-cyan-400" /> Suggested Prompts
              </p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    disabled={loading}
                    onClick={() => handleSend(prompt)}
                    className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/40 transition-all text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-white/10 bg-white/[0.02] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about rounds, matrix size, avalanche..."
                className="flex-1 bg-black/50 border border-white/10 focus:border-cyan-400 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-black font-semibold transition-all cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

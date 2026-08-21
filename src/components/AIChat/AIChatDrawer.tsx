import React, { useState, useRef, useEffect } from 'react';
import { Language, ChatMessage } from '../../types';
import { aiService } from '../../services/aiService';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, X, Send, Bot, User, CheckCircle2, ArrowRight, RefreshCw, BookOpen, AlertTriangle } from 'lucide-react';

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onNavigateTab: (tab: string) => void;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({
  isOpen,
  onClose,
  language,
  onNavigateTab
}) => {
  const t = TRANSLATIONS[language];
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-init',
      sender: 'assistant',
      text: language === 'gu'
        ? `નમસ્તે! હું તમારો ShikshaAI શિક્ષણ સહાયક છું (IBM Granite LLM). આજે હું તમને કેવી રીતે મદદ કરી શકું?`
        : `Hello! I am your ShikshaAI Teaching Assistant powered by IBM Granite LLM. How can I assist your classroom today?`,
      timestamp: 'Just now',
      structuredCard: {
        title: 'Suggested Quick Prompts',
        type: 'action',
        content: [
          'Create a Grade 6 lesson plan for Fractions',
          'Which students need additional support?',
          'Explain photosynthesis in Gujarati',
          'Generate a 5-question science quiz'
        ]
      }
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const response = await aiService.askAssistant(textToSend, language);
      setMessages(prev => [...prev, response]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="gradient-shiksha text-white p-4 sm:p-5 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-white shadow-inner">
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight">ShikshaAI Assistant</h3>
              <p className="text-[11px] text-indigo-100 font-medium">Your intelligent teaching companion • IBM Granite LLM</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message History Container */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 text-xs font-bold ${
                  msg.sender === 'user' ? 'bg-indigo-600' : 'gradient-shiksha'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-amber-300" />}
              </div>

              <div className={`max-w-[85%] space-y-2`}>
                <div
                  className={`p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-sm'
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-200 shadow-sm'
                  }`}
                >
                  <p className="leading-relaxed font-medium">{msg.text}</p>

                  {/* Structured Output Cards */}
                  {msg.structuredCard && (
                    <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 space-y-2">
                      <h4 className="font-bold text-[11px] uppercase tracking-wider text-indigo-900 border-b border-slate-200 pb-1 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{msg.structuredCard.title}</span>
                      </h4>

                      {/* Action quick prompts */}
                      {msg.structuredCard.type === 'action' && Array.isArray(msg.structuredCard.content) && (
                        <div className="space-y-1.5 mt-2">
                          {msg.structuredCard.content.map((prompt: string, pIdx: number) => (
                            <button
                              key={pIdx}
                              onClick={() => handleSend(prompt)}
                              className="w-full text-left p-2 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-900 font-semibold transition-all flex items-center justify-between text-[11px]"
                            >
                              <span>“{prompt}”</span>
                              <ArrowRight className="w-3 h-3 text-indigo-600 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Student list card */}
                      {msg.structuredCard.type === 'student_list' && Array.isArray(msg.structuredCard.content) && (
                        <div className="space-y-2 mt-2">
                          {msg.structuredCard.content.map((st: any, sIdx: number) => (
                            <div key={sIdx} className="p-2 bg-white rounded-lg border border-red-100 text-[11px]">
                              <div className="flex items-center justify-between font-bold text-slate-900">
                                <span>{st.name} ({st.score})</span>
                                <span className="text-red-600 font-bold">Needs Support</span>
                              </div>
                              <p className="text-[10px] text-slate-500 mt-0.5">{st.issue}</p>
                              <button
                                onClick={() => {
                                  onClose();
                                  onNavigateTab('teacher-dash');
                                }}
                                className="mt-1 text-[10px] font-bold text-indigo-600 hover:underline flex items-center gap-0.5"
                              >
                                View Student Diagnostic →
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Lesson breakdown card */}
                      {msg.structuredCard.type === 'lesson' && msg.structuredCard.content && (
                        <div className="space-y-2 mt-2 text-[11px] text-slate-700">
                          <p><strong>અર્થ:</strong> {msg.structuredCard.content.definition}</p>
                          <div className="p-2 bg-white rounded border border-indigo-100 font-mono text-[10px]">
                            {msg.structuredCard.content.equation}
                          </div>
                          <p><strong>વર્ગખંડ પ્રવૃત્તિ:</strong> {msg.structuredCard.content.classroomActivity}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <span className="text-[9px] text-slate-400 font-medium px-1 block">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
              <span>IBM Granite LLM is generating response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask ShikshaAI (e.g., 'Create lesson plan')..."
              className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || loading}
              className="gradient-shiksha text-white p-2.5 rounded-xl shadow-md disabled:opacity-40 hover:opacity-90 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

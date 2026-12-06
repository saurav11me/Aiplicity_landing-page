import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquarePlus,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CHATBOT_QUICK_QUESTIONS,
  ChatbotActionLink,
  generateChatbotReply,
  OFFICIAL_SUPPORT_EMAIL,
} from '../utils/chatbotEngine';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  splitEmailOrPhone,
  submitContactInquiry,
} from '../utils/contactSubmit';

interface AiplicityChatbotProps {
  onNavigate: (path: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  links?: ChatbotActionLink[];
  suggestions?: string[];
  showLeadFormPrompt?: boolean;
}

const INITIAL_BOT_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: `Hi! Ask me anything about Aiplicity's websites, apps, WhatsApp & AI automation, marketing, pricing, or our 5 products (CRM, Scrnr, SEO Platform, YatraSathi, EduVerb). For detailed project help, reach us anytime at ${OFFICIAL_SUPPORT_EMAIL}.`,
  suggestions: CHATBOT_QUICK_QUESTIONS.slice(0, 4),
};

export const AiplicityChatbot: React.FC<AiplicityChatbotProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_BOT_MESSAGE]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Inline quick lead capture inside chatbot
  const [leadMode, setLeadMode] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadNotes, setLeadNotes] = useState('');
  const [leadError, setLeadError] = useState('');
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmittedRef, setLeadSubmittedRef] = useState('');
  const [leadSubmittedPayload, setLeadSubmittedPayload] =
    useState<ContactSubmissionPayload | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [isOpen, messages, leadMode, leadSubmittedRef]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(OFFICIAL_SUPPORT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked on insecure context
    }
  };

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    setLeadMode(false);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = generateChatbotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.answer,
      links: reply.links,
      suggestions: reply.suggestions,
      showLeadFormPrompt: reply.showLeadFormPrompt,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(inputValue);
  };

  const handleLeadFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (leadName.trim().length < 2) {
      setLeadError('Please enter your name (at least 2 characters).');
      return;
    }
    const { email, phone } = splitEmailOrPhone(leadContact);
    const digits = (phone || '').replace(/\D/g, '').length;
    if (!email && digits < 7) {
      setLeadError('Please enter a valid email address or mobile number.');
      return;
    }
    if (leadNotes.trim().length < 5) {
      setLeadError('Please share a brief question or project note (5+ chars).');
      return;
    }

    setLeadError('');
    setLeadSubmitting(true);
    const payload: ContactSubmissionPayload = {
      fullName: leadName.trim(),
      email,
      phone,
      contact: leadContact.trim(),
      selectedService: 'Aiplicity Chatbot Inquiry',
      projectNotes: leadNotes.trim(),
      sourcePage:
        typeof window !== 'undefined'
          ? `Chatbot (${window.location.pathname})`
          : 'Chatbot',
    };
    try {
      const res = await submitContactInquiry(payload);
      setLeadSubmittedPayload(payload);
      setLeadSubmittedRef(res.referenceId);
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-3.5 sm:bottom-5 sm:right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Aiplicity AI Assistant"
          className="mb-3 w-[calc(100vw-28px)] sm:w-[400px] h-[min(590px,78vh)] rounded-3xl bg-white border border-[#DCE5FA] shadow-[0_28px_70px_-15px_rgba(9,15,46,0.38)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#090F2E] via-[#131F5A] to-[#231955] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src="/favicon-32x32.png"
                  alt="Aiplicity AI"
                  className="w-6 h-6 object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold leading-tight flex items-center gap-1.5">
                  <span className="truncate">Aiplicity AI</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                </div>
                <p className="text-[11px] text-blue-200 truncate">
                  Q&amp;A · Services, SaaS &amp; Support
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLeadMode((prev) => !prev);
                  setLeadSubmittedRef('');
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  leadMode
                    ? 'bg-white text-[#090F2E]'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>{leadMode ? 'Back to Chat' : 'Send Lead'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Aiplicity assistant"
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Persistent Support Email Strip for More Help */}
          <div className="bg-[#F4F7FF] border-b border-[#E2EAF8] px-4 py-2 flex items-center justify-between gap-2 text-[11.5px] shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <Mail className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
              <span className="text-slate-600 shrink-0">Need more help?</span>
              <a
                href={`mailto:${OFFICIAL_SUPPORT_EMAIL}`}
                className="font-bold text-[#090F2E] hover:text-[#0066FF] truncate underline-offset-2 hover:underline"
              >
                {OFFICIAL_SUPPORT_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-[#DCE5FA] text-[10.5px] font-semibold text-[#0066FF] hover:bg-[#EEF5FF] shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Body: Lead Inquiry Mode or Chat Conversation */}
          {leadMode ? (
            <div className="flex-1 overflow-y-auto p-4 bg-[#FAFBFD]">
              {leadSubmittedRef ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3 mt-2">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                  <div className="inline-block font-mono text-[11px] font-bold text-[#0066FF] bg-white px-3 py-1 rounded-full border border-[#DCE5FA]">
                    Reference: {leadSubmittedRef}
                  </div>
                  <h4 className="text-base font-extrabold text-[#090F2E]">
                    Message Sent to Our Team
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Thank you, <strong>{leadName}</strong>. Your inquiry has been routed to{' '}
                    <strong>{OFFICIAL_SUPPORT_EMAIL}</strong>.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    {leadSubmittedPayload && (
                      <a
                        href={buildMailtoInquiryUrl(
                          leadSubmittedPayload,
                          leadSubmittedRef
                        )}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#DCE5FA] px-3.5 py-2 text-xs font-bold text-[#0066FF]"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email Directly</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setLeadSubmittedRef('');
                        setLeadNotes('');
                        setLeadMode(false);
                      }}
                      className="rounded-xl bg-[#090F2E] text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      Back to Chat
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadFormSubmit} noValidate className="space-y-3">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#090F2E]">
                      Send Question Directly to {OFFICIAL_SUPPORT_EMAIL}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Leave your details below and we&apos;ll reply on email or WhatsApp.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#090F2E] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Rohan Kulkarni"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#090F2E] mb-1">
                      Work Email or WhatsApp Number *
                    </label>
                    <input
                      type="text"
                      value={leadContact}
                      onChange={(e) => setLeadContact(e.target.value)}
                      placeholder="you@company.com / +91..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#090F2E] mb-1">
                      How can we help? *
                    </label>
                    <textarea
                      rows={3}
                      value={leadNotes}
                      onChange={(e) => setLeadNotes(e.target.value)}
                      placeholder="Website, mobile app, WhatsApp automation, CRM, Scrnr, SEO, or pricing..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>

                  {leadError && (
                    <p role="alert" className="text-xs font-semibold text-rose-600">
                      {leadError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full aiplicity-btn-primary text-white text-xs font-bold py-3 rounded-xl cursor-pointer disabled:opacity-60"
                  >
                    {leadSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAFBFD]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white rounded-br-sm'
                          : 'bg-white border border-[#E2EAF8] text-[#090F2E] rounded-bl-sm shadow-2xs'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[92%]">
                        {msg.links.map((link) => (
                          <button
                            key={link.path + link.label}
                            type="button"
                            onClick={() => {
                              onNavigate(link.path);
                              setIsOpen(false);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF5FF] hover:bg-[#090F2E] text-[#0066FF] hover:text-white border border-[#DCE5FA] text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.showLeadFormPrompt && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setLeadMode(true)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#090F2E] text-white text-[11px] font-bold hover:opacity-90 cursor-pointer"
                        >
                          <MessageSquarePlus className="w-3 h-3" />
                          <span>Send Inquiry Here</span>
                        </button>
                        <a
                          href={`mailto:${OFFICIAL_SUPPORT_EMAIL}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[#090F2E] text-[11px] font-semibold hover:border-[#0066FF]"
                        >
                          <Mail className="w-3 h-3 text-[#0066FF]" />
                          <span>Email {OFFICIAL_SUPPORT_EMAIL}</span>
                        </a>
                      </div>
                    )}

                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => askQuestion(suggestion)}
                            className="text-left px-2.5 py-1 rounded-xl bg-white hover:bg-[#EEF5FF] border border-slate-200 hover:border-[#0066FF] text-[11px] font-medium text-slate-700 transition-colors cursor-pointer"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Composer */}
              <form
                onSubmit={handleChatSubmit}
                className="border-t border-slate-200/80 bg-white p-2.5 flex items-center gap-2 shrink-0"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about services, CRM, Scrnr, pricing..."
                  className="flex-1 min-w-0 rounded-xl bg-[#F8FAFF] border border-slate-200 px-3 py-2 text-xs text-[#090F2E] focus:outline-none focus:border-[#0066FF] focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-9 h-9 rounded-xl aiplicity-btn-primary text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          window.setTimeout(() => inputRef.current?.focus(), 120);
        }}
        aria-label={isOpen ? 'Close Aiplicity AI assistant' : 'Open Aiplicity AI assistant'}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-full bg-[#090F2E] hover:bg-[#141F56] text-white border border-[#2C3E8C] shadow-[0_18px_40px_-10px_rgba(9,15,46,0.55)] pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 sm:py-2 transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <span className="relative w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
          <img
            src="/favicon-32x32.png"
            alt=""
            className="w-5 h-5 object-contain"
          />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#090F2E]" />
        </span>
        <span className="text-xs sm:text-[13px] font-bold whitespace-nowrap flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#38BDF8] hidden sm:inline" />
          <span className="sm:hidden">{isOpen ? 'Close' : 'Ask AI'}</span>
          <span className="hidden sm:inline">{isOpen ? 'Close Chat' : 'Ask Aiplicity'}</span>
        </span>
      </button>
    </div>
  );
};

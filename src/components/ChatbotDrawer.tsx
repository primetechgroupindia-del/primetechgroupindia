import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Mic,
  MicOff,
  Minimize2,
  RefreshCw,
} from "lucide-react";
import { ChatMessage } from "../types";
import { PrimeTechLogo } from "./PrimeTechLogo";

interface ChatbotDrawerProps {
  darkMode: boolean;
}

export const ChatbotDrawer: React.FC<ChatbotDrawerProps> = ({ darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-0",
      sender: "bot",
      text: "Hello! I am Prime AI, the technical assistant for Prime Tech Group. How can I assist you with IoT projects, Patent Filings, or Research Paper Services today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    "Contact details for Prashant Raut & Roshan Raut?",
    "How to file a patent with Prime Tech Group?",
    "Tell me about ESP32 IoT prototypes.",
    "How to check IEEE paper plagiarism?",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, history: messages.slice(-10).map(({ sender, text }) => ({ sender, text })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "Thank you for reaching out to Prime Tech Group!",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const botMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "I could not answer just now. Please try again, or contact our team on WhatsApp or the Contact page.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Real voice typing, shown only in browsers that support it
  const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const handleVoice = () => {
    if (listening) return;
    const rec = new Recognition();
    rec.lang = "en-IN";
    rec.onresult = (e: any) => setInput(e.results[0][0].transcript);
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Ask Prime AI"
          className="fixed bottom-6 right-6 z-40 bg-[#0B1E3B] hover:bg-blue-900 border border-white/20 text-white px-4 py-3 rounded-full shadow-lg flex items-center space-x-2 transition"
        >
          <Bot className="w-5 h-5" />
          <span className="font-bold text-sm hidden sm:inline">Ask Prime AI</span>
        </button>
      )}

      {/* Chat Drawer Window */}
      {isOpen && (
        <div
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[500px] rounded-3xl shadow-2xl border flex flex-col overflow-hidden transition-all ${
            darkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          {/* Header */}
          <div className="bg-slate-900 border-b border-slate-800 p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <PrimeTechLogo size={36} />
              <div>
                <h4 className="font-extrabold text-sm flex items-center space-x-1">
                  <span>Prime AI Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h4>
                <p className="text-xs text-slate-300">Prime Tech Group • Online</p>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="p-2 bg-slate-900 border-b border-slate-800 flex space-x-1.5 overflow-x-auto scrollbar-none text-xs">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-200 border border-blue-500/20 whitespace-nowrap hover:bg-blue-500/20 transition font-medium"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] p-3 rounded-2xl space-y-1 ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : darkMode
                      ? "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700"
                      : "bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200"
                  }`}
                >
                  <p className="leading-relaxed text-sm whitespace-pre-wrap">{msg.text}</p>
                  <span className="text-xs opacity-70 block text-right">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-slate-800 text-slate-400 text-xs flex items-center space-x-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  <span>Prime AI is processing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-slate-800 bg-slate-900 flex items-center space-x-2">
            {Recognition && (
            <button
              onClick={handleVoice}
              title="Voice typing"
              className={`p-2 rounded-xl transition ${
                listening ? "bg-red-600 text-white animate-pulse" : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            )}

            <input
              type="text"
              placeholder={listening ? "Listening to voice input..." : "Ask Prime AI anything..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-transparent text-sm outline-none px-2 text-white placeholder-slate-500"
            />

            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

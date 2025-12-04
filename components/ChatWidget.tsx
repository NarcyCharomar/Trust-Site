import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o assistente virtual da Trust Network. Como posso ajudar com nossas soluções de VoIP ou Call Center hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // Construct history for context
      // Note: For a simple widget, we might just send the last few messages or just the prompt with context
      // Here we use a fresh chat session for simplicity but in a real app you might maintain chat history object
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: AI_SYSTEM_INSTRUCTION,
        }
      });

      // Send history + new message
      // We manually build history to send to chat if needed, but for this lightweight version
      // we will just rely on the new message in a fresh session context or maintain a persistent chat object.
      // To keep it robust without complex state management for the `chat` object across renders, 
      // we'll treat it as a single turn with history context if we wanted, but let's just use sendMessage for the immediate query.
      // Better approach for React:
      
      // 1. We should ideally keep the `chat` instance in a ref, but to keep it simple and stateless regarding the connection:
      const response = await chat.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || "Desculpe, não consegui processar sua resposta." }]);

    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Desculpe, estou com dificuldades de conexão no momento. Por favor, tente novamente mais tarde ou contacte-nos via WhatsApp." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-trust-green text-trust-navy p-4 rounded-full shadow-lg hover:shadow-trust-green/50 hover:scale-110 transition-all duration-300 animate-bounce"
        >
          <MessageSquare size={28} />
        </button>
      )}

      {isOpen && (
        <div className="bg-trust-navy border border-gray-700 rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col h-[500px] overflow-hidden">
          {/* Header */}
          <div className="bg-trust-blue p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Bot size={24} className="text-trust-green" />
              <div>
                <h3 className="font-bold text-sm">Trust Assistant</h3>
                <span className="text-xs text-green-300 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    msg.role === 'user'
                      ? 'bg-trust-blue text-white rounded-br-none'
                      : 'bg-slate-800 text-gray-200 border border-gray-700 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 rounded-lg rounded-bl-none border border-gray-700">
                  <Loader2 size={16} className="animate-spin text-trust-green" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-trust-navy border-t border-gray-700 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Digite sua dúvida..."
              className="flex-1 bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-trust-green"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-trust-green text-trust-navy p-2 rounded-lg hover:bg-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

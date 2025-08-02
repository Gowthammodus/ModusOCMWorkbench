import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { IconProps } from '../types';

// Icons
const ChatBubbleIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72.372a3.375 3.375 0 01-3.197-3.197l.372-3.72a2.122 2.122 0 012.193-1.98c.184 0 .365.018.54.054a3.375 3.375 0 003.197-3.197l-.372-3.72a2.122 2.122 0 01-1.98-2.193c-.036.175-.054.356-.054.54z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75v1.5a3.375 3.375 0 003.375 3.375h1.5a3.375 3.375 0 003.375-3.375v-1.5A3.375 3.375 0 009.75 6h-1.5A3.375 3.375 0 004.5 9.75z" />
  </svg>
);

const SendIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

interface Message {
    role: 'user' | 'model';
    text: string;
}

interface ChatBotProps {
  theme?: 'light' | 'dark';
  initialMessage?: string;
  systemInstruction?: string;
  title?: string;
  HeaderIcon?: React.FC<IconProps>;
  height?: string;
}

const ChatBot: React.FC<ChatBotProps> = ({ 
    theme = 'light', 
    initialMessage = "Hello! I'm the Williams Racing AI Assistant. How can I help you today?", 
    systemInstruction = "You are a helpful AI assistant for the Williams Racing Workbench. You can answer questions about Formula 1, the Williams Racing team, and help users understand the features of this application. Keep your responses concise and helpful.",
    title = "AI Assistant",
    HeaderIcon = ChatBubbleIcon,
    height = "h-[500px]"
}) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!process.env.API_KEY) {
            console.error("API_KEY environment variable not set.");
            setMessages([
              { role: 'model', text: "Welcome! The AI Assistant is currently offline due to a configuration issue. Please check the API key." }
            ]);
            return;
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chatRef.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction,
            },
        });

        setMessages([
            { role: 'model', text: initialMessage }
        ]);
    }, [systemInstruction, initialMessage]);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading || !chatRef.current) return;

        const userMessage: Message = { role: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await chatRef.current.sendMessage({ message: inputValue });
            const modelMessage: Message = { role: 'model', text: response.text };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            const errorMessage: Message = { role: 'model', text: "Sorry, I encountered an error. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const isLight = theme === 'light';

    return (
        <div className={`${isLight ? 'bg-white text-slate-800 ring-1 ring-black/5' : 'bg-transparent text-[#F2F1E6]'} rounded-lg shadow-lg flex flex-col ${height} overflow-hidden`}>
            {/* Header */}
            <header className={`flex items-center p-4 border-b flex-shrink-0 ${isLight ? 'bg-white/80 border-slate-200' : 'bg-transparent border-[#91CB7E]/20'}`}>
                <HeaderIcon className={`w-6 h-6 mr-3 ${isLight ? 'text-[#005859]' : 'text-[#91CB7E]'}`} />
                <h3 className={`font-bold text-lg ${isLight ? 'text-[#005859]' : 'text-[#91CB7E]'}`}>{title}</h3>
            </header>

            {/* Messages */}
            <div className="flex-grow p-4 overflow-y-auto">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'model' && <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${isLight ? 'bg-[#005859] text-white' : 'bg-[#91CB7E] text-[#003a3d]'}`}>AI</div>}
                            <div className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl ${
                                msg.role === 'user' 
                                ? (isLight ? 'bg-[#005859] text-white rounded-br-none' : 'bg-[#91CB7E] text-[#003a3d] rounded-br-none') 
                                : (isLight ? 'bg-slate-200 text-slate-800 rounded-bl-none' : 'bg-[#005859] text-[#F2F1E6] rounded-bl-none')
                            }`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${isLight ? 'bg-[#005859] text-white' : 'bg-[#91CB7E] text-[#003a3d]'}`}>AI</div>
                            <div className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl rounded-bl-none ${isLight ? 'bg-slate-200 text-slate-800' : 'bg-[#005859] text-[#F2F1E6]'}`}>
                                <div className="flex items-center space-x-1">
                                    <span className={`w-2 h-2 rounded-full animate-pulse [animation-delay:-0.3s] ${isLight ? 'bg-slate-400' : 'bg-slate-400'}`}></span>
                                    <span className={`w-2 h-2 rounded-full animate-pulse [animation-delay:-0.15s] ${isLight ? 'bg-slate-400' : 'bg-slate-400'}`}></span>
                                    <span className={`w-2 h-2 rounded-full animate-pulse ${isLight ? 'bg-slate-400' : 'bg-slate-400'}`}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Form */}
            <footer className={`p-4 border-t flex-shrink-0 ${isLight ? 'bg-white/80 border-slate-200' : 'bg-transparent border-[#91CB7E]/20'}`}>
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ask me anything..."
                        className={`flex-grow border rounded-full py-2 px-4 text-sm focus:outline-none focus:ring-2 ${
                            isLight 
                            ? 'bg-slate-100 border-slate-300 text-slate-800 placeholder-slate-400 focus:ring-[#005859]' 
                            : 'bg-[#005859] border-[#91CB7E]/30 text-[#F2F1E6] placeholder-slate-400 focus:ring-[#91CB7E]'
                        }`}
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading || !inputValue.trim()} className={`p-2.5 rounded-full enabled:hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${
                        isLight
                        ? 'bg-[#005859] text-white enabled:hover:bg-[#003a3d]'
                        : 'bg-[#91CB7E] text-[#003a3d] enabled:hover:bg-[#91CB7E]/80'
                    }`}>
                        <SendIcon className="w-5 h-5" />
                    </button>
                </form>
            </footer>
        </div>
    );
};

export default ChatBot;
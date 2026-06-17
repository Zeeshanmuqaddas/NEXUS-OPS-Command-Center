import { useState, useRef, useEffect, FormEvent } from 'react';
import { Send, Bot, User, Loader2, Mic } from 'lucide-react';
import { swarmAgents, infrastructureData, recentIncidents } from '../data';

interface Message {
  role: 'user' | 'agent';
  text: string;
}

export function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'agent', text: 'NEXUS-OPS Command Center online. Swarm Orchestrator ready.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev + (prev ? ' ' : '') + transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch (e) {
          console.error("Error starting recognition", e);
        }
      } else {
        alert("Speech recognition is not supported in this browser.");
      }
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    // Build context string
    const context = `
Agents: ${JSON.stringify(swarmAgents)}
Recent Infra Stats: ${JSON.stringify(infrastructureData[infrastructureData.length - 1])}
Active Incidents: ${JSON.stringify(recentIncidents)}
    `;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, context }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
         setMessages(prev => [...prev, { role: 'agent', text: data.text }]);
      } else {
         setMessages(prev => [...prev, { role: 'agent', text: 'Error interacting with AI core.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'agent', text: 'Connection to Orchestrator failed.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 border-t border-glass-border">
      <div className="px-4 py-3 flex items-center gap-2 border-b border-glass-border bg-black/20">
        <Bot className="w-4 h-4 text-neon-blue" />
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">NEXUS-OPS Command</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-neon-purple/20 text-neon-purple' : 'bg-neon-blue/20 text-neon-blue'}`}>
              {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div className={`text-xs p-2 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-neon-purple/10 text-white rounded-tr-none' : 'bg-black/60 text-neutral-300 border border-neutral-800 rounded-tl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center shrink-0 bg-neon-blue/20 text-neon-blue">
               <Loader2 className="w-3.5 h-3.5 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-glass-border bg-black/20">
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={toggleListening}
            className={`p-2 rounded-lg transition-colors border ${isListening ? 'bg-neon-red/20 border-neon-red text-neon-red animate-pulse shadow-[0_0_10px_rgba(255,0,85,0.4)]' : 'bg-black/50 border-neutral-800 text-neutral-400 hover:text-neon-blue hover:border-neon-blue/50'}`}
            title="Voice Command"
          >
            <Mic className="w-4 h-4" />
          </button>
          
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Command Orchestrator..."
              className="w-full bg-black/50 border border-neutral-800 rounded-lg pl-3 pr-10 py-2 text-xs text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-neutral-500 hover:text-neon-blue transition-colors disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

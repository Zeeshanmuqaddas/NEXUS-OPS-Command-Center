import { Bell, Search, Hexagon } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 glass-panel rounded-none border-t-0 border-l-0 border-r-0 flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input 
            type="text" 
            placeholder="Query Swarm Intelligence..." 
            className="w-full bg-black/50 border border-glass-border rounded-full pl-9 pr-4 py-1.5 text-sm text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <LLMStatus model="GPT-4o" status="ACTIVE" load={42} />
          <LLMStatus model="Claude 3.5" status="ACTIVE" load={60} />
          <LLMStatus model="Gemini 1.5" status="STANDBY" load={0} />
        </div>
        
        <div className="w-px h-6 bg-glass-border"></div>
        
        <button className="relative text-neutral-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-neon-red rounded-full shadow-[0_0_8px_#ff0055]"></span>
        </button>

        <div className="flex items-center gap-2 pl-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple p-[1px]">
            <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center">
              <Hexagon className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function LLMStatus({ model, status, load }: { model: string, status: string, load: number }) {
  const isStandby = status === 'STANDBY';
  return (
    <div className="flex flex-col gap-1 items-end">
      <div className="flex items-center gap-1.5">
        <div className={`w-1.5 h-1.5 rounded-full ${isStandby ? 'bg-neutral-600' : 'bg-neon-blue shadow-[0_0_5px_#00f3ff]'}`}></div>
        <span className="text-xs font-mono text-neutral-300">{model}</span>
      </div>
      <div className="w-20 h-1 bg-neutral-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${isStandby ? 'bg-neutral-600' : 'bg-neon-blue'}`} 
          style={{ width: `${load}%` }}
        />
      </div>
    </div>
  );
}

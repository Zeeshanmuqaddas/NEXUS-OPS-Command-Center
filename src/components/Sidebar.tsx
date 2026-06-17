import { Activity, ShieldAlert, Cpu, Network, Database, Layers, Lock, TerminalSquare } from 'lucide-react';
import { AgentChat } from './AgentChat';

export function Sidebar() {
  const navItems = [
    { icon: Network, label: 'Swarm Command', active: true },
    { icon: Activity, label: 'Infrastructure', active: false },
    { icon: Layers, label: 'ML Pipelines', active: false },
    { icon: Lock, label: 'Compliance', active: false },
    { icon: ShieldAlert, label: 'Incident Response', active: false },
    { icon: Database, label: 'Memory & RAG', active: false },
    { icon: TerminalSquare, label: 'System Logs', active: false },
  ];

  return (
    <aside className="w-80 h-screen glass-panel rounded-none border-t-0 border-b-0 border-l-0 flex flex-col z-20 sticky top-0">
      <div className="p-6 flex items-center gap-3 border-b border-glass-border shrink-0">
        <Cpu className="w-8 h-8 text-neon-blue" />
        <div>
          <h1 className="text-xl font-bold text-white tracking-widest uppercase">Nexus-Ops</h1>
          <p className="text-[10px] text-neon-blue uppercase tracking-widest font-mono">Autonomous Swarm</p>
        </div>
      </div>
      
      <div className="shrink-0 py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                item.active 
                ? 'bg-white/10 text-neon-blue shadow-[inset_2px_0_0_#00f3ff]' 
                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <AgentChat />

      <div className="p-4 border-t border-glass-border mt-auto shrink-0">
        <div className="glass-panel p-3 bg-black/40 border border-neutral-800">
          <div className="text-xs text-neutral-400 mb-2 uppercase tracking-wide font-mono">System Health</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_#00ff66]"></div>
            <span className="text-sm text-white">All Systems Nominal</span>
          </div>
          <div className="text-[10px] text-neutral-500 font-mono mt-1">Uptime: 99.999%</div>
        </div>
      </div>
    </aside>
  );
}

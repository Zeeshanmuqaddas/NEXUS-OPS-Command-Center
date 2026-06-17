import { Activity } from 'lucide-react';
import { motion } from 'motion/react';

export function SwarmTopology() {
  return (
    <div className="glass-panel p-5 relative overflow-hidden h-64 flex flex-col">
      <div className="flex items-center justify-between z-10 mb-2">
        <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2 text-white">
          <Activity className="w-4 h-4 text-neon-purple" />
          Agent Collaboration Graph
        </h2>
        <div className="flex gap-2">
           <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-neon-blue/30 text-neon-blue bg-neon-blue/10">MCP SYNC</span>
        </div>
      </div>
      
      <div className="flex-1 relative w-full h-full flex items-center justify-center p-4">
        {/* Connection Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <motion.line x1="50%" y1="50%" x2="20%" y2="80%" stroke="var(--color-neon-blue)" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="3 3" animate={{ strokeDashoffset: -20 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
          <motion.line x1="50%" y1="50%" x2="80%" y2="80%" stroke="var(--color-neon-purple)" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="3 3" animate={{ strokeDashoffset: -20 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
          <motion.line x1="50%" y1="50%" x2="25%" y2="25%" stroke="var(--color-neon-green)" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="3 3" animate={{ strokeDashoffset: -20 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
          <motion.line x1="50%" y1="50%" x2="75%" y2="25%" stroke="white" strokeOpacity={0.1} strokeWidth={1} strokeDasharray="3 3" />
        </svg>

        {/* Orchestrator Node (Center) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10">
          <div className="w-14 h-14 rounded bg-black border border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-neon-blue/10 animate-pulse"></div>
            <Activity className="w-6 h-6 text-neon-blue" />
          </div>
          <span className="text-[10px] font-mono bg-black/60 px-1 rounded text-white border border-white/10">Orchestrator</span>
        </div>

        {/* Specialized Nodes */}
        {/* Node 1 */}
        <div className="absolute top-[25%] left-[25%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
          <div className="w-10 h-10 rounded-full bg-black border border-neon-green/50 flex items-center justify-center shadow-[0_0_10px_rgba(0,255,102,0.1)]">
            <div className="w-2 h-2 rounded-full bg-neon-green"></div>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">Compliance</span>
        </div>

        {/* Node 2 */}
        <div className="absolute bottom-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
           <div className="w-10 h-10 rounded-full bg-black border border-neon-blue/50 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-neon-blue animate-ping"></div>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">DevOps Guard</span>
        </div>

        {/* Node 3 */}
        <div className="absolute bottom-[20%] right-[20%] translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
           <div className="w-10 h-10 rounded-lg bg-black border border-neon-purple flex items-center justify-center shadow-[0_0_10px_rgba(188,19,254,0.2)] relative overflow-hidden">
             <div className="absolute inset-0 bg-neon-purple/20"></div>
            <div className="w-2 h-2 bg-neon-purple uppercase font-mono text-[8px] text-white flex items-center justify-center rounded-sm"></div>
          </div>
          <span className="text-[9px] font-mono text-neutral-400 mt-1">Healing Mesh</span>
        </div>

         {/* Node 4 */}
         <div className="absolute top-[25%] right-[25%] translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
           <div className="w-10 h-10 rounded-full bg-black border border-neutral-700 flex items-center justify-center opacity-50">
            <div className="w-2 h-2 rounded-full bg-neutral-500"></div>
          </div>
          <span className="text-[9px] font-mono text-neutral-500">SecDefense [IDLE]</span>
        </div>
      </div>
    </div>
  );
}

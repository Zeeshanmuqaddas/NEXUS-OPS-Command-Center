import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { infrastructureData, swarmAgents, recentIncidents, liveLogs } from '../data';
import { Terminal, Shield, Activity, GitMerge, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { SwarmTopology } from './SwarmTopology';
import { SystemLogsPanel } from './SystemLogsPanel';

export function DashboardGrid() {
  return (
    <div className="p-6 grid grid-cols-12 gap-6 pb-20">
      {/* Top row: Metrics & Swarm Status */}
      <div className="col-span-12 xl:col-span-8 flex flex-col gap-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Infra Chart Panel */}
          <div className="glass-panel p-5 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-neon-blue" />
                Live Telemetry
              </h2>
              <div className="flex gap-4">
                <span className="text-xs font-mono text-neon-blue flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-neon-blue inline-block shadow-[0_0_5px_#00f3ff]"></span> CPU</span>
                <span className="text-xs font-mono text-neon-purple flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-neon-purple inline-block shadow-[0_0_5px_#bc13fe]"></span> MEM</span>
              </div>
            </div>
            <div className="h-44 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={infrastructureData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-neon-blue)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-neon-blue)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-neon-purple)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-neon-purple)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(16,20,24,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
                    labelStyle={{ color: '#fff', fontSize: '12px', marginBottom: '4px' }}
                  />
                  <Area type="monotone" dataKey="cpu" stroke="var(--color-neon-blue)" strokeWidth={2} fillOpacity={1} fill="url(#colorCpu)" />
                  <Area type="monotone" dataKey="memory" stroke="var(--color-neon-purple)" strokeWidth={2} fillOpacity={1} fill="url(#colorMem)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <SwarmTopology />
        </div>

        {/* Swarm Agents List */}
        <div className="glass-panel p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2">
              <GitMerge className="w-4 h-4 text-neon-purple" />
              Active AI Swarm Units
            </h2>
            <span className="text-xs bg-white/10 px-2 py-1 rounded text-white font-mono">Total Nodes: {swarmAgents.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="pb-2 pl-2 text-xs text-neutral-400 font-mono tracking-wider">ID / NAME</th>
                  <th className="pb-2 text-xs text-neutral-400 font-mono tracking-wider">ROLE</th>
                  <th className="pb-2 text-xs text-neutral-400 font-mono tracking-wider">STATUS</th>
                  <th className="pb-2 text-xs text-neutral-400 font-mono tracking-wider">LOAD</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {swarmAgents.map((agent, i) => (
                  <tr key={i} className="border-b border-glass-border/50 hover:bg-white/5 transition-colors group">
                    <td className="py-3 pl-2">
                      <div className="flex flex-col">
                        <span className="text-white font-medium group-hover:text-neon-blue transition-colors">{agent.name}</span>
                        <span className="text-[10px] text-neutral-500 font-mono">{agent.id}</span>
                      </div>
                    </td>
                    <td className="py-3 text-neutral-300">{agent.role}</td>
                    <td className="py-3">
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-sm flex items-center w-max gap-1.5 border
                        ${agent.status === 'ACTIVE' ? 'bg-neon-green/10 text-neon-green border-neon-green/20' : 
                          agent.status === 'HEALING' ? 'bg-neon-purple/10 text-neon-purple border-neon-purple/20' : 
                          'bg-neon-red/10 text-neon-red border-neon-red/20'}
                      `}>
                        <div className={`w-1.5 h-1.5 rounded-full ${agent.status === 'ACTIVE' ? 'bg-neon-green' : agent.status === 'HEALING' ? 'bg-neon-purple' : 'bg-neon-red'}`}></div>
                        {agent.status}
                      </span>
                    </td>
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden w-24">
                          <div 
                            className={`h-full ${agent.load > 85 ? 'bg-neon-red' : agent.load > 60 ? 'bg-neon-purple' : 'bg-neon-blue'}`}
                            style={{ width: `${agent.load}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-neutral-400 w-8 text-right">{agent.load}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SystemLogsPanel with increased height for chart */}
        <div className="h-[450px]">
          <SystemLogsPanel />
        </div>
      </div>

      {/* Right Column: Threats & Logs */}
      <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
        
        {/* Incident Response */}
        <div className="glass-panel p-5 flex-1 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-red/10 blur-[50px] pointer-events-none rounded-full translate-x-10 -translate-y-10" />
          <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2 mb-4 text-white">
            <Shield className="w-4 h-4 text-neon-red" />
            Active Incidents
          </h2>
          <div className="space-y-3">
            {recentIncidents.map((inc, i) => (
              <div key={i} className="p-3 bg-black/40 border border-neutral-800 rounded flex flex-col gap-2 relative overflow-hidden group hover:border-neutral-700 transition-colors">
                {inc.severity === 'CRITICAL' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-red" />}
                {inc.severity === 'HIGH' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500" />}
                {inc.severity === 'LOW' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue" />}
                
                <div className="flex justify-between items-start pl-2">
                  <div>
                    <div className="text-xs font-mono text-neutral-400 mb-0.5">{inc.id}</div>
                    <div className="text-sm text-white font-medium">{inc.service}</div>
                  </div>
                  <span className="text-[10px] text-neutral-500 whitespace-nowrap">{inc.time}</span>
                </div>
                <div className="pl-2 flex items-center gap-2">
                  <span className="text-xs bg-white/5 text-neutral-300 px-1.5 py-0.5 rounded">{inc.status}</span>
                  {inc.status === 'AI Remediated' && <CheckCircle2 className="w-3.5 h-3.5 text-neon-green" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Terminal */}
        <div className="glass-panel p-5 flex flex-col h-[300px]">
          <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2 mb-4 text-neutral-300">
            <Terminal className="w-4 h-4 text-neutral-400" />
            Global Context Stream
          </h2>
          <div className="flex-1 bg-neutral-950 border border-neutral-800 rounded font-mono text-xs p-3 overflow-y-auto space-y-2 relative shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
             {liveLogs.map((log, i) => {
               // Make some text pop based on words
               const isRed = log.includes('DDoS') || log.includes('crash');
               const isGreen = log.includes('complete') || log.includes('passed');
               const textColor = isRed ? 'text-neon-red' : isGreen ? 'text-neon-green' : 'text-neutral-400';
               return (
                 <div key={i} className="flex gap-2 font-mono break-words leading-relaxed">
                   <span className="text-neutral-600 select-none">&gt;</span>
                   <span className={textColor}>
                    {log}
                   </span>
                 </div>
               );
             })}
             <div className="animate-pulse text-neutral-600 font-mono mt-2">_</div>
          </div>
        </div>

      </div>
    </div>
  );
}

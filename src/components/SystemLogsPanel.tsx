import { useState } from 'react';
import { Terminal, Filter, Bug, Info, AlertTriangle, ListFilter, XCircle, Activity, SlidersHorizontal } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { telemetryLogs, logTrendData } from '../data';

export function SystemLogsPanel() {
  const [filter, setFilter] = useState<string | null>(null);
  const [expandedLog, setExpandedLog] = useState<string | null>(null);
  const [threshold, setThreshold] = useState<number>(50);

  const filteredLogs = filter 
    ? telemetryLogs.filter(log => log.level === filter)
    : telemetryLogs;

  const toggleExpand = (id: string) => {
    setExpandedLog(prev => prev === id ? null : id);
  };

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'ERROR': return 'text-neon-red border-neon-red/20 bg-neon-red/10';
      case 'WARN': return 'text-amber-400 border-amber-400/20 bg-amber-400/10';
      case 'INFO': return 'text-neon-blue border-neon-blue/20 bg-neon-blue/10';
      case 'TRACE': return 'text-neutral-400 border-neutral-700 bg-neutral-900';
      default: return 'text-white border-white/20 bg-white/10';
    }
  };

  const getLevelIcon = (level: string) => {
    switch(level) {
      case 'ERROR': return <XCircle className="w-3.5 h-3.5" />;
      case 'WARN': return <AlertTriangle className="w-3.5 h-3.5" />;
      case 'INFO': return <Info className="w-3.5 h-3.5" />;
      case 'TRACE': return <Bug className="w-3.5 h-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="glass-panel p-5 flex flex-col h-full col-span-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2 text-white">
          <Terminal className="w-4 h-4 text-neon-blue" />
          Observability Agent Telemetry
        </h2>
        <div className="flex items-center justify-end gap-2">
          <Filter className="w-3.5 h-3.5 text-neutral-400" />
          <div className="flex gap-1.5">
            {['ERROR', 'WARN', 'INFO', 'TRACE'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(prev => prev === f ? null : f)}
                className={`text-[10px] px-2 py-0.5 rounded font-mono uppercase tracking-wider transition-colors border
                  ${filter === f 
                    ? getLevelColor(f) 
                    : 'text-neutral-500 border-neutral-800 bg-transparent hover:text-white'}
                `}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-32 mb-4 w-full">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-mono text-neutral-500 flex items-center gap-1 uppercase tracking-wider">
            <Activity className="w-3 h-3" /> Event Frequency Trend
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3 h-3 text-neutral-500" />
            <label className="text-[10px] font-mono text-neutral-500 uppercase">SLA Threshold:</label>
            <input 
              type="range" 
              min="0" 
              max="100" 
              step="5"
              value={threshold} 
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-20 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neon-red"
            />
            <span className="text-[10px] font-mono text-neon-red font-bold w-6 text-right">
              {threshold}
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={logTrendData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorError" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-neon-red)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--color-neon-red)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorWarn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={9} tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={9} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(16,20,24,0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}
              itemStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
              labelStyle={{ color: '#fff', fontSize: '11px', marginBottom: '2px' }}
            />
            <ReferenceLine 
              y={threshold} 
              stroke="var(--color-neon-red)" 
              strokeDasharray="3 3" 
              label={{ position: 'insideTopLeft', value: 'SLA BREACH', fill: 'var(--color-neon-red)', fontSize: 9, fontFamily: 'monospace' }} 
            />
            <Area type="monotone" dataKey="error" stackId="1" stroke="var(--color-neon-red)" strokeWidth={2} fillOpacity={1} fill="url(#colorError)" name="ERROR" />
            <Area type="monotone" dataKey="warn" stackId="2" stroke="#fbbf24" strokeWidth={2} fillOpacity={1} fill="url(#colorWarn)" name="WARN" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex-1 bg-[#090b0e] border border-[#161a20] rounded-lg overflow-y-auto shadow-inner p-2 space-y-1.5">
        {filteredLogs.map(log => (
          <div 
            key={log.id} 
            className="flex flex-col border border-[#1c2229] rounded bg-[#0c1015] hover:border-[#2a3441] transition-colors"
          >
            <div 
              className="px-3 py-2 flex items-center gap-3 cursor-pointer select-none"
              onClick={() => log.stackTrace && toggleExpand(log.id)}
            >
              <span className="text-[10px] font-mono text-neutral-500 shrink-0 w-16">{log.timestamp}</span>
              
              <span className={`text-[9px] flex items-center gap-1 font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm border shrink-0 w-20 justify-center ${getLevelColor(log.level)}`}>
                {getLevelIcon(log.level)}
                {log.level}
              </span>
              
              <span className="text-xs font-mono text-neutral-400 shrink-0 w-32 truncate">
                [{log.source}]
              </span>
              
              <span className="text-xs text-neutral-300 font-mono truncate flex-1 block">
                {log.message}
              </span>

              {log.stackTrace && (
                <span className="text-[10px] px-1.5 py-0.5 bg-neutral-900 border border-neutral-700 rounded text-neutral-500 font-mono shrink-0">
                  {expandedLog === log.id ? 'COLLAPSE' : 'STACK TRACE'}
                </span>
              )}
            </div>

            {log.stackTrace && expandedLog === log.id && (
              <div className="px-3 py-2 bg-black border-t border-[#1c2229]">
                <pre className="text-[10px] text-neon-red/90 font-mono overflow-x-auto whitespace-pre-wrap">
                  {log.stackTrace}
                </pre>
              </div>
            )}
          </div>
        ))}
        {filteredLogs.length === 0 && (
          <div className="h-20 flex items-center justify-center text-neutral-500 text-xs font-mono">
             No telemetry matches current filters.
          </div>
        )}
      </div>
    </div>
  );
}

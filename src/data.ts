export const infrastructureData = [
  { time: '10:00', cpu: 45, memory: 60, gpu: 30 },
  { time: '10:05', cpu: 55, memory: 65, gpu: 40 },
  { time: '10:10', cpu: 85, memory: 80, gpu: 90 }, // Spike
  { time: '10:15', cpu: 40, memory: 60, gpu: 35 },
  { time: '10:20', cpu: 50, memory: 62, gpu: 45 },
  { time: '10:25', cpu: 48, memory: 64, gpu: 42 },
];

export const swarmAgents = [
  { id: 'agt-11x', name: 'Orchestrator', status: 'ACTIVE', load: 88, role: 'Alpha Lead' },
  { id: 'agt-42a', name: 'AutoML DevOps', status: 'ACTIVE', load: 45, role: 'Pipeline Gen' },
  { id: 'agt-99b', name: 'Resilient Infra', status: 'HEALING', load: 92, role: 'Self-Heal' },
  { id: 'agt-03c', name: 'Compliance', status: 'ACTIVE', load: 12, role: 'Audit' },
  { id: 'agt-77d', name: 'SecDefense', status: 'BLOCKING', load: 78, role: 'Cyber Threat' },
];

export const recentIncidents = [
  { id: 'INC-8492', service: 'auth-cluster-02', severity: 'HIGH', status: 'AI Remediated', time: '2 mins ago' },
  { id: 'INC-8491', service: 'db-replica-eu', severity: 'CRITICAL', status: 'Failover Active', time: '15 mins ago' },
  { id: 'INC-8490', service: 'ml-inference-q', severity: 'LOW', status: 'Auto-scaled', time: '1 hr ago' },
];

export const telemetryLogs = [
  {
    id: 'T-1049',
    timestamp: '13:14:02',
    level: 'ERROR',
    source: 'Resilient Infra',
    message: 'Primary DB connection timeout in eu-west-1.',
    stackTrace: 'Error: Connection timeout\n    at Pool.query (/nexus/node_modules/pg/lib/pool.js:200:23)\n    at Object.fetchUser (/nexus/src/db/queries.ts:45:12)\n    at AuthController.login (/nexus/src/api/auth.ts:102:29)',
  },
  {
    id: 'T-1050',
    timestamp: '13:14:05',
    level: 'WARN',
    source: 'SecDefense',
    message: 'High rate of 401s detected from single IP proxy.',
    stackTrace: null,
  },
  {
    id: 'T-1051',
    timestamp: '13:14:10',
    level: 'INFO',
    source: 'Orchestrator',
    message: 'Failover triggered. Rerouting auth traffic to us-east-1.',
    stackTrace: null,
  },
  {
    id: 'T-1052',
    timestamp: '13:14:11',
    level: 'INFO',
    source: 'Orchestrator',
    message: 'Traffic successfully rerouted. Latency nominal.',
    stackTrace: null,
  },
  {
    id: 'T-1053',
    timestamp: '13:14:15',
    level: 'TRACE',
    source: 'Memory & RAG',
    message: 'Vector embedding generated for 2048 tokens.',
    stackTrace: 'Object.executeEmbedding (/app/rag/embeddings.ts:10)\n    at ModelContext.process (/app/rag/mcp.ts:40)',
  }
];

export const logTrendData = [
  { time: '13:00', error: 2, warn: 10, info: 45, trace: 120 },
  { time: '13:05', error: 5, warn: 15, info: 50, trace: 130 },
  { time: '13:10', error: 85, warn: 40, info: 60, trace: 150 },
  { time: '13:15', error: 12, warn: 20, info: 90, trace: 180 },
  { time: '13:20', error: 3, warn: 8, info: 55, trace: 140 },
  { time: '13:25', error: 1, warn: 5, info: 40, trace: 110 },
];

export const liveLogs = [
  "[SYS] Agent 'SecDefense' intercepted 450 DDoS requests. Block mapping applied.",
  "[OPS] 'Resilient Infra' detected node crash. Spinning up backup on Azure-East.",
  "[LLM] consensus reached: OpenAI GPT-4 + Claude 3 Opus. Action: Deploy.",
  "[AUDIT] GDPR policy validation passed for 'user-data-lake' migration.",
  "[SYS] Neural mesh synchronization complete. Swarm latency 12ms."
];

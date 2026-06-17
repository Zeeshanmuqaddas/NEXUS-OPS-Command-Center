import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { DashboardGrid } from './components/DashboardGrid';

export default function App() {
  return (
    <div className="flex h-screen bg-[#07090b] overflow-hidden text-neutral-300 selection:bg-neon-blue/30">
      <Sidebar />
      <div className="flex-1 flex flex-col relative z-10 w-full overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/5 blur-[100px] rounded-full pointer-events-none" />
        
        <Topbar />
        <main className="flex-1 overflow-y-auto relative z-10">
          <DashboardGrid />
        </main>
      </div>
    </div>
  );
}

import React, { useState, useMemo, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Generator } from './components/Generator';
import { History as HistoryView } from './components/History';
import { JackpotHistory } from './components/JackpotHistory';
import { GameType, Draw } from './lib/mockData';
import { analyzeDraws } from './lib/analysisEngine';
import { LayoutDashboard, Wand2, History as HistoryIcon, Settings, Menu, X, ChevronRight, Loader2, Trophy } from 'lucide-react';
import { cn } from './lib/utils';
import { Button } from './components/ui/Button';

type ViewType = 'dashboard' | 'generator' | 'history' | 'jackpot-history';

export default function App() {
  const [game, setGame] = useState<GameType>('mega645');
  const [view, setView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [drawCount, setDrawCount] = useState<number>(10);

  useEffect(() => {
    async function fetchDraws() {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/vietlott/${game}`);
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        setDraws(data);
      } catch (error) {
        console.error('Error fetching draws:', error);
        // Fallback or error state could be handled here
      } finally {
        setIsLoading(false);
      }
    }
    fetchDraws();
  }, [game]);

  const analysis = useMemo(() => {
    if (!draws.length) return null;
    return analyzeDraws(draws.slice(0, drawCount), game);
  }, [draws, game, drawCount]);

  const navItems = [
    { id: 'dashboard', label: 'Bảng Điều Khiển', icon: LayoutDashboard },
    { id: 'generator', label: 'AI Tạo Số', icon: Wand2 },
    { id: 'history', label: 'Lịch Sử Quay Thưởng', icon: HistoryIcon },
    { id: 'jackpot-history', label: 'Thống Kê Jackpot 1', icon: Trophy },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-blue-900">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white">
            V
          </div>
          My Jackpot
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-10 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 hidden md:flex items-center gap-3 font-bold text-2xl tracking-tight text-blue-900">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-red-200">
            V
          </div>
          My Jackpot
        </div>

        <div className="px-4 py-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Chọn Trò Chơi</div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setGame('mega645')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                game === 'mega645' ? "bg-white text-red-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              Mega 6/45
            </button>
            <button
              onClick={() => setGame('power655')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                game === 'power655' ? "bg-white text-red-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              Power 6/55
            </button>
          </div>
        </div>

        <div className="px-4 py-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Số Kỳ Phân Tích</div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {[10, 20, 50, 100].map((count) => (
              <button
                key={count}
                onClick={() => setDrawCount(count)}
                className={cn(
                  "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                  drawCount === count ? "bg-white text-red-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                )}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Menu</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                  isActive 
                    ? "bg-red-50 text-red-700" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-red-600" : "text-slate-400 group-hover:text-slate-600")} />
                {item.label}
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-red-400" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
            Cài Đặt
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 tracking-tight">
            {view === 'dashboard' && 'Bảng Thống Kê'}
            {view === 'generator' && 'AI Tạo Số May Mắn'}
            {view === 'history' && 'Lịch Sử Quay Thưởng'}
            {view === 'jackpot-history' && 'Thống Kê Các Kỳ Nổ Jackpot 1'}
          </h1>
          <p className="text-slate-500 mt-1">
            {game === 'mega645' ? 'Mega 6/45' : 'Power 6/55'} • Phân tích thời gian thực ({view === 'jackpot-history' ? draws.length : drawCount} kỳ gần nhất)
          </p>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500">
              <Loader2 className="w-10 h-10 animate-spin text-red-600 mb-4" />
              <p className="text-lg font-medium">Đang tải kết quả mới nhất...</p>
            </div>
          ) : !analysis ? (
            <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 text-center">
              Không thể tải dữ liệu. Vui lòng thử lại sau.
            </div>
          ) : (
            <>
              {view === 'dashboard' && <Dashboard analysis={analysis} latestDraw={draws[0]} drawCount={drawCount} />}
              {view === 'generator' && <Generator game={game} analysis={analysis} />}
              {view === 'history' && (
                <HistoryView draws={draws.slice(0, drawCount)} />
              )}
              {view === 'jackpot-history' && (
                <JackpotHistory draws={draws} />
              )}
            </>
          )}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-0 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

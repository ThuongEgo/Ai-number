import React from 'react';
import { Draw } from '../lib/mockData';
import { NumberBall } from './ui/NumberBall';
import { Trophy } from 'lucide-react';

interface JackpotHistoryProps {
  draws: Draw[];
}

export function JackpotHistory({ draws }: JackpotHistoryProps) {
  const jackpotWinners = draws.filter(draw => draw.hasJackpotWinner);

  if (jackpotWinners.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center shadow-sm">
        <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">Chưa có dữ liệu nổ Jackpot 1</h3>
        <p className="text-slate-500">Trong khoảng thời gian này chưa có người trúng giải Jackpot 1.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {jackpotWinners.map((draw) => (
        <div key={draw.id} className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200 p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Trophy className="w-24 h-24 text-amber-600" />
          </div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2 uppercase tracking-wider">
                  <Trophy className="w-3 h-3" />
                  Nổ Jackpot 1
                </div>
                <h3 className="text-lg font-bold text-slate-900">Kỳ quay: {draw.id.split('-')[1]}</h3>
                <p className="text-sm text-slate-600">Ngày: {draw.date}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Giá Trị Giải Thưởng</p>
                <p className="text-2xl font-bold text-red-600 drop-shadow-sm">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(draw.jackpot)}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-6">
              {draw.numbers.map((num, i) => (
                <NumberBall key={i} number={num} size="lg" className="bg-white text-red-700 border-amber-300 shadow-sm" />
              ))}
              {draw.specialNumber && (
                <div className="flex items-center gap-3 ml-2">
                  <div className="w-px h-10 bg-amber-200" />
                  <NumberBall number={draw.specialNumber} size="lg" className="bg-yellow-400 text-yellow-900 border-none shadow-md" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

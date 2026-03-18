import React from 'react';
import { Draw } from '../lib/mockData';
import { NumberBall } from './ui/NumberBall';

interface HistoryProps {
  draws: Draw[];
}

export function History({ draws }: HistoryProps) {
  return (
    <div className="space-y-4">
      {draws.map((draw) => (
        <div key={draw.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Kỳ quay: {draw.id.split('-')[1]}</h3>
              <p className="text-sm text-slate-500">Ngày: {draw.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Jackpot</p>
              <p className="text-xl font-bold text-red-600">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(draw.jackpot)}
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {draw.numbers.map((num, i) => (
              <NumberBall key={i} number={num} size="lg" />
            ))}
            {draw.specialNumber && (
              <div className="flex items-center gap-3 ml-2">
                <div className="w-px h-10 bg-slate-200" />
                <NumberBall number={draw.specialNumber} size="lg" className="bg-yellow-400 text-yellow-900 border-none shadow-md" />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { AnalysisResult } from '../lib/analysisEngine';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { NumberBall } from './ui/NumberBall';
import { Draw } from '../lib/mockData';
import { Trophy, Calendar } from 'lucide-react';

interface DashboardProps {
  analysis: AnalysisResult;
  latestDraw?: Draw;
  drawCount: number;
}

export function Dashboard({ analysis, latestDraw, drawCount }: DashboardProps) {
  return (
    <div className="space-y-6">
      {latestDraw && (
        <Card className="bg-gradient-to-br from-red-600 to-red-800 text-white border-none shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Trophy className="w-32 h-32" />
          </div>
          <CardContent className="p-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-medium mb-3 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  Kỳ Quay Mới Nhất
                </div>
                <h2 className="text-2xl font-bold mb-1">Kỳ {latestDraw.id.split('-').pop()}</h2>
                <div className="flex items-center gap-2 text-red-100 text-sm">
                  <Calendar className="w-4 h-4" />
                  {latestDraw.date}
                </div>
              </div>
              <div className="text-left md:text-right bg-black/20 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                <p className="text-red-100 text-xs uppercase tracking-widest font-semibold mb-1">Giá Trị Jackpot</p>
                <p className="text-3xl font-bold text-yellow-400 drop-shadow-sm">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(latestDraw.jackpot)}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              {latestDraw.numbers.map((num, i) => (
                <NumberBall 
                  key={i} 
                  number={num} 
                  size="lg" 
                  className="bg-white text-red-700 border-none shadow-md" 
                />
              ))}
              {latestDraw.specialNumber && (
                <div className="flex items-center gap-3 ml-2">
                  <div className="w-px h-10 bg-red-400/50" />
                  <NumberBall 
                    number={latestDraw.specialNumber} 
                    size="lg" 
                    className="bg-yellow-400 text-yellow-900 border-none shadow-md" 
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Tỷ Lệ Chẵn / Lẻ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analysis.evenOddRatio.even} / {analysis.evenOddRatio.odd}
            </div>
            <p className="text-xs text-slate-500 mt-1">Tổng số chẵn so với số lẻ</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Về Nhiều Nhất</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 flex-wrap">
              {analysis.hotNumbers.slice(0, 5).map(num => (
                <NumberBall key={num} number={num} size="sm" isHot />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Về Ít Nhất</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 flex-wrap">
              {analysis.coldNumbers.slice(0, 5).map(num => (
                <NumberBall key={num} number={num} size="sm" isCold />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Tổng Số Kỳ Đã Phân Tích</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{drawCount}</div>
            <p className="text-xs text-slate-500 mt-1">Kết quả gần đây</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tần Suất Xuất Hiện</CardTitle>
            <CardDescription>Số lần mỗi số xuất hiện trong {drawCount} kỳ gần nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysis.frequencyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="number" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    interval="preserveStartEnd"
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {analysis.frequencyChartData.map((entry, index) => {
                      const num = parseInt(entry.number);
                      const isHot = analysis.hotNumbers.includes(num);
                      const isCold = analysis.coldNumbers.includes(num);
                      return (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={isHot ? '#f97316' : isCold ? '#2563eb' : '#dc2626'} 
                        />
                      );
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Phân Bổ Tổng</CardTitle>
            <CardDescription>Phân bổ tổng các số trong một kỳ quay</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysis.sumDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="range" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#dc2626" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bản Đồ Nhiệt</CardTitle>
          <CardDescription>Biểu diễn trực quan các số về nhiều (cam), về ít (xanh) và bình thường (đỏ)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 justify-center">
            {analysis.stats.map(stat => (
              <div key={stat.number} className="flex flex-col items-center gap-1">
                <NumberBall 
                  number={stat.number} 
                  isHot={stat.isHot} 
                  isCold={stat.isCold} 
                />
                <span className="text-[10px] text-slate-400 font-mono">{stat.frequency}x</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

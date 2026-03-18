import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { NumberBall } from './ui/NumberBall';
import { generatePredictions, PredictionOptions, ScoredSet } from '../lib/predictionEngine';
import { AnalysisResult } from '../lib/analysisEngine';
import { GameType } from '../lib/mockData';
import { Sparkles, RefreshCw, Trophy } from 'lucide-react';

interface GeneratorProps {
  game: GameType;
  analysis: AnalysisResult;
}

export function Generator({ game, analysis }: GeneratorProps) {
  const [dob, setDob] = useState('');
  const [favoriteNumber, setFavoriteNumber] = useState('');
  const [predictions, setPredictions] = useState<ScoredSet[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate a slight delay for effect
    setTimeout(() => {
      const options: PredictionOptions = {
        dob: dob || undefined,
        favoriteNumber: favoriteNumber ? parseInt(favoriteNumber) : undefined,
      };
      const results = generatePredictions(game, analysis, options, 1000);
      setPredictions(results.slice(0, 4)); // Top 1 best + 3 suggestions
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <Card className="border-red-100 shadow-md">
        <CardHeader className="bg-red-50/50 rounded-t-xl border-b border-red-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-600" />
            <CardTitle className="text-red-900">Công Cụ AI Dự Đoán</CardTitle>
          </div>
          <CardDescription>
            Tạo các bộ số tối ưu dựa trên 13 quy tắc thống kê và dữ liệu cá nhân của bạn.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Ngày Sinh (Tùy chọn)</label>
              <Input 
                type="date" 
                value={dob} 
                onChange={(e) => setDob(e.target.value)} 
                className="w-full"
              />
              <p className="text-xs text-slate-500">Dùng cho các quy tắc thần số học cá nhân</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Số Yêu Thích (Tùy chọn)</label>
              <Input 
                type="number" 
                min="1" 
                max={game === 'mega645' ? 45 : 55}
                value={favoriteNumber} 
                onChange={(e) => setFavoriteNumber(e.target.value)} 
                placeholder="VD: 7"
                className="w-full"
              />
              <p className="text-xs text-slate-500">Sẽ được ưu tiên khi tạo số</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-slate-50 rounded-b-xl border-t border-slate-100 py-4">
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            size="lg"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Đang phân tích 1000+ tổ hợp...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Tạo Số May Mắn
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {predictions.length > 0 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Đề Xuất Hàng Đầu
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            {predictions.map((pred, index) => (
              <Card key={index} className={index === 0 ? "border-amber-200 bg-amber-50/30 shadow-md" : ""}>
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {index === 0 ? "🏆 Tốt Nhất" : `Gợi ý #${index}`}
                    </span>
                    <div className="flex gap-2 sm:gap-3">
                      {pred.numbers.map((num, i) => (
                        <NumberBall 
                          key={i} 
                          number={num} 
                          size="lg"
                          isHot={analysis.hotNumbers.includes(num)}
                          isCold={analysis.coldNumbers.includes(num)}
                          className={index === 0 ? "border-amber-400 text-amber-900 bg-white" : ""}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="w-full md:w-64 bg-slate-100 rounded-lg p-4 text-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-slate-700">Điểm AI</span>
                      <span className="font-bold text-red-600">{pred.score}/100</span>
                    </div>
                    <div className="space-y-1 text-xs text-slate-500">
                      <div className="flex justify-between">
                        <span>Độ khớp tần suất:</span>
                        <span>{pred.breakdown.frequency} điểm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mẫu quy tắc:</span>
                        <span>{pred.breakdown.rules} điểm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phân bổ:</span>
                        <span>{pred.breakdown.distribution} điểm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cá nhân hóa:</span>
                        <span>{pred.breakdown.personalization} điểm</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

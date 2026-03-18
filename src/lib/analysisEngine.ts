import { Draw, GameType } from './mockData';

export interface NumberStats {
  number: number;
  frequency: number;
  lastSeen: number; // days or draws ago
  isHot: boolean;
  isCold: boolean;
}

export interface AnalysisResult {
  stats: NumberStats[];
  hotNumbers: number[];
  coldNumbers: number[];
  evenOddRatio: { even: number; odd: number };
  sumDistribution: { range: string; count: number }[];
  frequencyChartData: { number: string; count: number }[];
}

export function analyzeDraws(draws: Draw[], game: GameType): AnalysisResult {
  const maxNumber = game === 'mega645' ? 45 : 55;
  const numberCounts = new Array(maxNumber + 1).fill(0);
  const lastSeenMap = new Map<number, number>();
  let totalEven = 0;
  let totalOdd = 0;
  const sumCounts = new Map<string, number>();

  draws.forEach((draw, index) => {
    const sum = draw.numbers.reduce((a, b) => a + b, 0);
    const rangeStart = Math.floor(sum / 20) * 20;
    const range = `${rangeStart}-${rangeStart + 19}`;
    sumCounts.set(range, (sumCounts.get(range) || 0) + 1);

    draw.numbers.forEach(num => {
      numberCounts[num]++;
      if (!lastSeenMap.has(num)) {
        lastSeenMap.set(num, index); // index 0 is the most recent draw
      }
      if (num % 2 === 0) totalEven++;
      else totalOdd++;
    });
  });

  const stats: NumberStats[] = [];
  for (let i = 1; i <= maxNumber; i++) {
    stats.push({
      number: i,
      frequency: numberCounts[i],
      lastSeen: lastSeenMap.get(i) ?? draws.length,
      isHot: false,
      isCold: false,
    });
  }

  // Sort by frequency to determine hot/cold
  const sortedByFreq = [...stats].sort((a, b) => b.frequency - a.frequency);
  const hotCount = Math.floor(maxNumber * 0.2); // Top 20%
  const coldCount = Math.floor(maxNumber * 0.2); // Bottom 20%

  for (let i = 0; i < hotCount; i++) {
    stats[sortedByFreq[i].number - 1].isHot = true;
  }
  for (let i = maxNumber - 1; i >= maxNumber - coldCount; i--) {
    stats[sortedByFreq[i].number - 1].isCold = true;
  }

  const hotNumbers = stats.filter(s => s.isHot).map(s => s.number);
  const coldNumbers = stats.filter(s => s.isCold).map(s => s.number);

  const sumDistribution = Array.from(sumCounts.entries())
    .map(([range, count]) => ({ range, count }))
    .sort((a, b) => parseInt(a.range.split('-')[0]) - parseInt(b.range.split('-')[0]));

  const frequencyChartData = stats.map(s => ({
    number: s.number.toString(),
    count: s.frequency,
  }));

  return {
    stats,
    hotNumbers,
    coldNumbers,
    evenOddRatio: { even: totalEven, odd: totalOdd },
    sumDistribution,
    frequencyChartData,
  };
}

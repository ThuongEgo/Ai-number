export type GameType = 'mega645' | 'power655';

export interface Draw {
  id: string;
  date: string;
  numbers: number[];
  specialNumber?: number | null;
  jackpot: number;
  hasJackpotWinner?: boolean;
}

function generateRandomNumbers(max: number, count: number): number[] {
  const nums = new Set<number>();
  while (nums.size < count) {
    nums.add(Math.floor(Math.random() * max) + 1);
  }
  return Array.from(nums).sort((a, b) => a - b);
}

function generateMockDraws(game: GameType, count: number): Draw[] {
  const maxNumber = game === 'mega645' ? 45 : 55;
  const draws: Draw[] = [];
  let currentDate = new Date();
  
  for (let i = 0; i < count; i++) {
    draws.push({
      id: `${game}-${1000 + i}`,
      date: currentDate.toISOString().split('T')[0],
      numbers: generateRandomNumbers(maxNumber, 6),
      jackpot: Math.floor(Math.random() * 100000000000) + 10000000000, // Random jackpot
      hasJackpotWinner: Math.random() > 0.85, // 15% chance of winning for mock data
    });
    // Subtract 2 or 3 days for the previous draw
    currentDate.setDate(currentDate.getDate() - (Math.random() > 0.5 ? 2 : 3));
  }
  
  return draws;
}

export const mega645Data = generateMockDraws('mega645', 100);
export const power655Data = generateMockDraws('power655', 100);

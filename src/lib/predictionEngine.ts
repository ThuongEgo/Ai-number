import { AnalysisResult } from './analysisEngine';
import { GameType } from './mockData';

export interface PredictionOptions {
  dob?: string;
  favoriteNumber?: number;
}

export interface ScoredSet {
  numbers: number[];
  score: number;
  breakdown: {
    frequency: number;
    rules: number;
    distribution: number;
    evenOdd: number;
    personalization: number;
    random: number;
  };
}

function generateRandomSet(max: number): number[] {
  const nums = new Set<number>();
  while (nums.size < 6) {
    nums.add(Math.floor(Math.random() * max) + 1);
  }
  return Array.from(nums).sort((a, b) => a - b);
}

function scoreSet(
  numbers: number[],
  analysis: AnalysisResult,
  options: PredictionOptions,
  maxNumber: number
): ScoredSet {
  let score = 0;
  const breakdown = {
    frequency: 0,
    rules: 0,
    distribution: 0,
    evenOdd: 0,
    personalization: 0,
    random: 0,
  };

  // 1. Frequency (25%)
  // Prefer a mix of hot, cold, and average numbers
  let hotCount = 0;
  let coldCount = 0;
  numbers.forEach(num => {
    if (analysis.hotNumbers.includes(num)) hotCount++;
    if (analysis.coldNumbers.includes(num)) coldCount++;
  });
  // Ideal mix: 2 hot, 1 cold, 3 average
  if (hotCount === 2) breakdown.frequency += 10;
  else if (hotCount === 1 || hotCount === 3) breakdown.frequency += 5;
  if (coldCount === 1) breakdown.frequency += 10;
  else if (coldCount === 0 || coldCount === 2) breakdown.frequency += 5;
  breakdown.frequency += 5; // Base score

  // 2. Rules (25%)
  // Check for arithmetic progression (e.g., 2, 4, 6)
  let hasProgression = false;
  for (let i = 0; i < numbers.length - 2; i++) {
    if (numbers[i + 1] - numbers[i] === numbers[i + 2] - numbers[i + 1]) {
      hasProgression = true;
      break;
    }
  }
  if (hasProgression) breakdown.rules += 10;

  // Check for consecutive numbers (e.g., 12, 13)
  let hasConsecutive = false;
  for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i + 1] - numbers[i] === 1) {
      hasConsecutive = true;
      break;
    }
  }
  if (hasConsecutive) breakdown.rules += 10; // Consecutive numbers are common in lotteries
  
  // Check for Fibonacci numbers
  const fibs = [1, 2, 3, 5, 8, 13, 21, 34, 55];
  let fibCount = numbers.filter(n => fibs.includes(n)).length;
  if (fibCount >= 1 && fibCount <= 3) breakdown.rules += 5;

  // 3. Distribution (20%)
  // Sum should be around the middle (e.g., 6 * 45 / 2 = 135)
  const sum = numbers.reduce((a, b) => a + b, 0);
  const expectedSum = (maxNumber * 6) / 2;
  const sumDiff = Math.abs(sum - expectedSum);
  if (sumDiff < 20) breakdown.distribution += 20;
  else if (sumDiff < 40) breakdown.distribution += 10;
  else breakdown.distribution += 5;

  // 4. Even/Odd (10%)
  // Ideal ratio is 3:3 or 4:2 / 2:4
  let evenCount = numbers.filter(n => n % 2 === 0).length;
  if (evenCount === 3) breakdown.evenOdd += 10;
  else if (evenCount === 2 || evenCount === 4) breakdown.evenOdd += 5;

  // 5. Personalization (10%)
  if (options.favoriteNumber && numbers.includes(options.favoriteNumber)) {
    breakdown.personalization += 5;
  }
  if (options.dob) {
    const parts = options.dob.split('-');
    if (parts.length === 3) {
      const day = parseInt(parts[2]);
      const month = parseInt(parts[1]);
      if (numbers.includes(day) || numbers.includes(month)) {
        breakdown.personalization += 5;
      }
    }
  }

  // 6. Random diversity (10%)
  // Just add a random score to ensure variety
  breakdown.random = Math.floor(Math.random() * 10);

  score = Object.values(breakdown).reduce((a, b) => a + b, 0);

  return { numbers, score, breakdown };
}

export function generatePredictions(
  game: GameType,
  analysis: AnalysisResult,
  options: PredictionOptions,
  count: number = 1000
): ScoredSet[] {
  const maxNumber = game === 'mega645' ? 45 : 55;
  const sets: ScoredSet[] = [];

  for (let i = 0; i < count; i++) {
    const randomSet = generateRandomSet(maxNumber);
    sets.push(scoreSet(randomSet, analysis, options, maxNumber));
  }

  // Sort by score descending
  return sets.sort((a, b) => b.score - a.score);
}

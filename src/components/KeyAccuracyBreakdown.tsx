
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '../pages/Index';

interface KeyAccuracy {
  key: string;
  correct: number;
  total: number;
  accuracy: number;
}

interface KeyAccuracyBreakdownProps {
  userInput: string;
  currentText: string;
}

const KeyAccuracyBreakdown: React.FC<KeyAccuracyBreakdownProps> = ({ userInput, currentText }) => {
  const { theme } = useTheme();

  const calculateKeyAccuracy = (): KeyAccuracy[] => {
    const keyStats: { [key: string]: { correct: number; total: number } } = {};

    for (let i = 0; i < userInput.length; i++) {
      const typed = userInput[i];
      const expected = currentText[i];
      
      if (!keyStats[expected]) {
        keyStats[expected] = { correct: 0, total: 0 };
      }
      
      keyStats[expected].total++;
      if (typed === expected) {
        keyStats[expected].correct++;
      }
    }

    return Object.entries(keyStats)
      .map(([key, stats]) => ({
        key,
        correct: stats.correct,
        total: stats.total,
        accuracy: Math.round((stats.correct / stats.total) * 100)
      }))
      .filter(stat => stat.total >= 2) // Only show keys typed at least twice
      .sort((a, b) => a.accuracy - b.accuracy);
  };

  const keyAccuracies = calculateKeyAccuracy();

  const getTextColors = () => {
    switch (theme) {
      case 'navy':
        return 'text-blue-200';
      case 'danger':
        return 'text-orange-200';
      default:
        return 'text-emerald-200';
    }
  };

  const getCardStyle = () => {
    switch (theme) {
      case 'navy':
        return 'bg-slate-800/40 border-blue-500/20 backdrop-blur-md';
      case 'danger':
        return 'bg-gray-800/40 border-orange-500/20 backdrop-blur-md';
      default:
        return 'bg-gray-800/40 border-emerald-500/20 backdrop-blur-md';
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-green-400';
    if (accuracy >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (keyAccuracies.length === 0) return null;

  return (
    <Card className={`${getCardStyle()}`}>
      <CardHeader>
        <CardTitle className={`${getTextColors()}`}>📊 Key Accuracy Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 max-h-40 overflow-y-auto">
          {keyAccuracies.slice(0, 10).map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded bg-black/20">
              <div className="flex items-center gap-2">
                <span className={`font-mono text-lg ${getTextColors()}`}>
                  {stat.key === ' ' ? 'SPACE' : stat.key}
                </span>
                <span className={`text-sm ${getTextColors()} opacity-70`}>
                  ({stat.correct}/{stat.total})
                </span>
              </div>
              <span className={`font-semibold ${getAccuracyColor(stat.accuracy)}`}>
                {stat.accuracy}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default KeyAccuracyBreakdown;


import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '../pages/Index';

interface TypingStatsProps {
  wpm: number;
  accuracy: number;
  errors: number;
  longestStreak: number;
}

const TypingStats = ({ wpm, accuracy, errors, longestStreak }: TypingStatsProps) => {
  const { theme } = useTheme();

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
        return 'bg-slate-800/40 border-blue-500/20 backdrop-blur-md shadow-lg';
      case 'danger':
        return 'bg-gray-800/40 border-orange-500/20 backdrop-blur-md shadow-lg';
      default:
        return 'bg-gray-800/40 border-emerald-500/20 backdrop-blur-md shadow-lg';
    }
  };

  const stats = [
    { label: 'WPM', value: wpm },
    { label: 'Accuracy', value: `${accuracy}%` },
    { label: 'Errors', value: errors },
    { label: 'Best Streak', value: longestStreak }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className={`${getCardStyle()} transform hover:scale-105 transition-all duration-200`}>
          <CardContent className="p-4 text-center">
            <p className={`text-2xl font-bold ${getTextColors()}`}>{stat.value}</p>
            <p className={`${getTextColors()} opacity-70 text-sm`}>{stat.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TypingStats;

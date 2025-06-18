
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '../pages/Index';

interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlocked: boolean;
}

interface SessionAchievementsProps {
  wpm: number;
  accuracy: number;
  streak: number;
  errors: number;
}

const SessionAchievements: React.FC<SessionAchievementsProps> = ({ wpm, accuracy, streak, errors }) => {
  const { theme } = useTheme();

  const achievements: Achievement[] = [
    {
      id: 'swift_raptor',
      name: 'Swift Raptor',
      description: 'Reach 30+ WPM',
      emoji: '🦖',
      unlocked: wpm >= 30
    },
    {
      id: 'speedy_triceratops',
      name: 'Speedy Triceratops',
      description: 'Reach 50+ WPM',
      emoji: '🦕',
      unlocked: wpm >= 50
    },
    {
      id: 'lightning_pterodactyl',
      name: 'Lightning Pterodactyl',
      description: 'Reach 70+ WPM',
      emoji: '🛩️',
      unlocked: wpm >= 70
    },
    {
      id: 'precise_parasaurolophus',
      name: 'Precise Parasaurolophus',
      description: 'Achieve 90%+ accuracy',
      emoji: '🎯',
      unlocked: accuracy >= 90
    },
    {
      id: 'perfect_plesiosaur',
      name: 'Perfect Plesiosaur',
      description: 'Achieve 95%+ accuracy',
      emoji: '💎',
      unlocked: accuracy >= 95
    },
    {
      id: 'flawless_fossil',
      name: 'Flawless Fossil',
      description: 'Zero errors in session',
      emoji: '🦴',
      unlocked: errors === 0
    },
    {
      id: 'persistent_pachycephalosaurus',
      name: 'Persistent Pachycephalosaurus',
      description: '15+ character streak',
      emoji: '🔥',
      unlocked: streak >= 15
    },
    {
      id: 'mighty_mammoth',
      name: 'Mighty Mammoth',
      description: '25+ character streak',
      emoji: '🐘',
      unlocked: streak >= 25
    },
    {
      id: 'tyrant_rex',
      name: 'Tyrant Rex',
      description: '40+ WPM with 90%+ accuracy',
      emoji: '👑',
      unlocked: wpm >= 40 && accuracy >= 90
    },
    {
      id: 'apex_predator',
      name: 'Apex Predator',
      description: '60+ WPM with 95%+ accuracy',
      emoji: '🏆',
      unlocked: wpm >= 60 && accuracy >= 95
    },
    {
      id: 'fossil_hunter',
      name: 'Fossil Hunter',
      description: '20+ WPM with perfect accuracy',
      emoji: '🔍',
      unlocked: wpm >= 20 && accuracy === 100
    },
    {
      id: 'dino_master',
      name: 'Dino Master',
      description: '80+ WPM achieved',
      emoji: '🌟',
      unlocked: wpm >= 80
    }
  ];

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

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  if (unlockedAchievements.length === 0) return null;

  return (
    <Card className={`${getCardStyle()} animate-fade-in`}>
      <CardHeader>
        <CardTitle className={`${getTextColors()} text-center`}>🏅 Prehistoric Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2">
          {unlockedAchievements.map(achievement => (
            <div
              key={achievement.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-black/20 border border-white/10 animate-scale-in"
            >
              <span className="text-2xl">{achievement.emoji}</span>
              <div>
                <h4 className={`font-semibold ${getTextColors()}`}>{achievement.name}</h4>
                <p className={`text-xs ${getTextColors()} opacity-70`}>{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SessionAchievements;

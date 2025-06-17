
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Settings, Trophy } from 'lucide-react';
import { useApp, useTheme } from '../pages/Index';

const HomePage = () => {
  const { setCurrentPage } = useApp();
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

  const getAccentColor = () => {
    switch (theme) {
      case 'navy':
        return 'text-blue-300';
      case 'danger':
        return 'text-orange-300';
      default:
        return 'text-emerald-300';
    }
  };

  const getButtonStyle = () => {
    switch (theme) {
      case 'navy':
        return 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700';
      case 'danger':
        return 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700';
      default:
        return 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700';
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-bounce-slow opacity-40">🦕</div>
        <div className="absolute top-40 right-20 text-4xl animate-bounce-slow opacity-30" style={{ animationDelay: '1s' }}>🌿</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-bounce-slow opacity-40" style={{ animationDelay: '2s' }}>🦴</div>
        <div className="absolute bottom-40 right-10 text-3xl animate-bounce-slow opacity-30" style={{ animationDelay: '0.5s' }}>🌱</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center animate-fade-in">
        <div className="mb-8">
          <h1 className={`text-6xl md:text-8xl font-bold mb-4 ${getTextColors()} drop-shadow-2xl`}>
            🦖 DINO TRAINER
          </h1>
          <p className={`text-xl md:text-2xl ${getTextColors()} opacity-80`}>
            Master your typing skills in the prehistoric era!
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <Card className={`${getCardStyle()} hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-2xl transform`} style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-6 text-center">
              <Play className={`w-12 h-12 mx-auto mb-4 ${getAccentColor()}`} />
              <h3 className={`text-xl font-semibold mb-2 ${getTextColors()}`}>Start Training</h3>
              <p className={`${getTextColors()} opacity-70 mb-4`}>
                Begin your typing adventure with randomly selected texts
              </p>
              <Button 
                onClick={() => setCurrentPage('typing')}
                className={`w-full ${getButtonStyle()} text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105`}
              >
                Let's Go!
              </Button>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-2xl transform`} style={{ animationDelay: '0.4s' }}>
            <CardContent className="p-6 text-center">
              <Settings className={`w-12 h-12 mx-auto mb-4 ${getAccentColor()}`} />
              <h3 className={`text-xl font-semibold mb-2 ${getTextColors()}`}>Settings</h3>
              <p className={`${getTextColors()} opacity-70 mb-4`}>
                Customize themes, font sizes, and preferences
              </p>
              <Button 
                onClick={() => setCurrentPage('settings')}
                className={`w-full ${getButtonStyle()} text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105`}
              >
                Configure
              </Button>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-2xl transform`} style={{ animationDelay: '0.6s' }}>
            <CardContent className="p-6 text-center">
              <Trophy className={`w-12 h-12 mx-auto mb-4 ${getAccentColor()}`} />
              <h3 className={`text-xl font-semibold mb-2 ${getTextColors()}`}>Your Progress</h3>
              <p className={`${getTextColors()} opacity-70 mb-4`}>
                Track your improvement over time with detailed stats
              </p>
              <Button 
                variant="outline"
                className={`w-full border-2 border-white/20 ${getTextColors()} hover:bg-white/10 font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105`}
                disabled
              >
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <p className={`${getTextColors()} opacity-60 text-sm`}>
            🌟 Improve your typing speed and accuracy with our engaging exercises 🌟
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;


import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, RotateCcw, Home, Trophy, Target, Zap, Clock } from 'lucide-react';
import { useApp, useTheme } from '../pages/Index';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ResultsPage = () => {
  const { setCurrentPage, results } = useApp();
  const { theme } = useTheme();

  const getTextColors = () => {
    switch (theme) {
      case 'navy':
        return 'text-blue-100';
      case 'danger':
        return 'text-red-100';
      default:
        return 'text-green-100';
    }
  };

  const getCardStyle = () => {
    switch (theme) {
      case 'navy':
        return 'bg-blue-800/20 border-blue-600/30';
      case 'danger':
        return 'bg-red-800/20 border-red-600/30';
      default:
        return 'bg-green-800/20 border-green-600/30';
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

  const getPerformanceMessage = () => {
    if (!results) return { message: "No results available", emoji: "🤔" };
    
    const { wpm, accuracy } = results;
    
    if (wpm >= 60 && accuracy >= 95) {
      return { message: "Excellent! You're a typing master!", emoji: "🏆" };
    } else if (wpm >= 40 && accuracy >= 90) {
      return { message: "Great job! You're making good progress!", emoji: "🌟" };
    } else if (wpm >= 25 && accuracy >= 80) {
      return { message: "Good work! Keep practicing to improve!", emoji: "👍" };
    } else {
      return { message: "Nice start! Practice makes perfect!", emoji: "💪" };
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const performanceMsg = getPerformanceMessage();

  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className={`${getCardStyle()} backdrop-blur-sm`}>
          <CardContent className="p-8 text-center">
            <p className={`${getTextColors()}`}>No results to display. Take a typing test first!</p>
            <Button 
              onClick={() => setCurrentPage('home')}
              className={`mt-4 ${getButtonStyle()} text-white`}
            >
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button 
          onClick={() => setCurrentPage('typing')}
          className={`${getButtonStyle()} text-white`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Practice
        </Button>
        <h1 className={`text-2xl font-bold ${getTextColors()}`}>📊 Your Results</h1>
        <div></div>
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Performance Summary */}
        <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in`}>
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">{performanceMsg.emoji}</div>
            <h2 className={`text-2xl font-bold ${getTextColors()} mb-2`}>
              {performanceMsg.message}
            </h2>
            <div className="text-4xl mb-4">🦕</div>
            <p className={`${getTextColors()} opacity-80`}>
              You've completed another step in your typing journey!
            </p>
          </CardContent>
        </Card>

        {/* Main Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in hover:scale-105 transition-transform`} style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-6 text-center">
              <Zap className={`w-8 h-8 mx-auto mb-3 ${getTextColors()}`} />
              <p className={`text-3xl font-bold ${getTextColors()}`}>{results.wpm}</p>
              <p className={`${getTextColors()} opacity-80 text-sm`}>Words Per Minute</p>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in hover:scale-105 transition-transform`} style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-6 text-center">
              <Target className={`w-8 h-8 mx-auto mb-3 ${getTextColors()}`} />
              <p className={`text-3xl font-bold ${getTextColors()}`}>{results.accuracy}%</p>
              <p className={`${getTextColors()} opacity-80 text-sm`}>Accuracy</p>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in hover:scale-105 transition-transform`} style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-6 text-center">
              <Trophy className={`w-8 h-8 mx-auto mb-3 ${getTextColors()}`} />
              <p className={`text-3xl font-bold ${getTextColors()}`}>{results.streak}</p>
              <p className={`${getTextColors()} opacity-80 text-sm`}>Best Streak</p>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in hover:scale-105 transition-transform`} style={{ animationDelay: '0.4s' }}>
            <CardContent className="p-6 text-center">
              <Clock className={`w-8 h-8 mx-auto mb-3 ${getTextColors()}`} />
              <p className={`text-3xl font-bold ${getTextColors()}`}>{formatTime(results.time)}</p>
              <p className={`${getTextColors()} opacity-80 text-sm`}>Time Taken</p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Stats */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in`} style={{ animationDelay: '0.5s' }}>
            <CardHeader>
              <CardTitle className={`${getTextColors()}`}>📈 Performance Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className={`${getTextColors()}`}>Total Errors:</span>
                <span className={`font-bold ${getTextColors()}`}>{results.errors}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className={`${getTextColors()}`}>Error Rate:</span>
                <span className={`font-bold ${getTextColors()}`}>
                  {results.errors > 0 ? ((results.errors / (results.wpm * results.time / 60 * 5)) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className={`${getTextColors()}`}>Characters per minute:</span>
                <span className={`font-bold ${getTextColors()}`}>{Math.round(results.wpm * 5)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className={`${getTextColors()}`}>Typing consistency:</span>
                <span className={`font-bold ${getTextColors()}`}>
                  {results.wpmHistory && results.wpmHistory.length > 0 ? 'Good' : 'N/A'}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in`} style={{ animationDelay: '0.6s' }}>
            <CardHeader>
              <CardTitle className={`${getTextColors()}`}>🎯 Performance Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {results.accuracy < 90 && (
                <div className="flex items-start space-x-2">
                  <span className="text-yellow-400">⚡</span>
                  <p className={`text-sm ${getTextColors()}`}>
                    Focus on accuracy before speed. Slow down to reduce errors.
                  </p>
                </div>
              )}
              {results.wpm < 30 && (
                <div className="flex items-start space-x-2">
                  <span className="text-blue-400">💪</span>
                  <p className={`text-sm ${getTextColors()}`}>
                    Practice regularly to build muscle memory and increase speed.
                  </p>
                </div>
              )}
              {results.streak < 10 && (
                <div className="flex items-start space-x-2">
                  <span className="text-green-400">🎯</span>
                  <p className={`text-sm ${getTextColors()}`}>
                    Work on maintaining consistency throughout the entire text.
                  </p>
                </div>
              )}
              <div className="flex items-start space-x-2">
                <span className="text-purple-400">🌟</span>
                <p className={`text-sm ${getTextColors()}`}>
                  Great job! Keep practicing to maintain and improve your skills.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* WPM Chart */}
        {results.wpmHistory && results.wpmHistory.length > 0 && (
          <Card className={`${getCardStyle()} backdrop-blur-sm animate-fade-in`} style={{ animationDelay: '0.7s' }}>
            <CardHeader>
              <CardTitle className={`${getTextColors()}`}>📊 WPM Progress Chart</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={results.wpmHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'Time (seconds)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.5)"
                    label={{ value: 'WPM', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: 'white'
                    }}
                    formatter={(value) => [`${value} WPM`, 'Words Per Minute']}
                    labelFormatter={(label) => `Time: ${label}s`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="wpm" 
                    stroke={theme === 'navy' ? '#60a5fa' : theme === 'danger' ? '#f87171' : '#4ade80'}
                    strokeWidth={3}
                    dot={{ fill: theme === 'navy' ? '#60a5fa' : theme === 'danger' ? '#f87171' : '#4ade80', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8, fill: theme === 'navy' ? '#93c5fd' : theme === 'danger' ? '#fca5a5' : '#86efac' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <Button 
            onClick={() => setCurrentPage('typing')}
            className={`${getButtonStyle()} text-white font-semibold py-3 px-6 rounded-lg transition-colors`}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Practice Again
          </Button>
          <Button 
            onClick={() => setCurrentPage('home')}
            className={`${getButtonStyle()} text-white font-semibold py-3 px-6 rounded-lg transition-colors`}
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

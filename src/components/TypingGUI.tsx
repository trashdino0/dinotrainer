import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useApp, useTheme } from '../pages/Index';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { playKeyboardSound } from '../utils/keyboardSounds';
import { useSoundSettings } from '../contexts/SoundContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { textCategories, getTextsByDifficulty, programmingLanguages } from '../data/practiceTexts';
import TypingStats from './TypingStats';
import TypingTextDisplay from './TypingTextDisplay';
import TypingInput from './TypingInput';
import SessionAchievements from './SessionAchievements';
import KeyAccuracyBreakdown from './KeyAccuracyBreakdown';
import ParticleEffect from './ParticleEffect';

const TypingGUI = () => {
  const { setCurrentPage, setResults, textOptions } = useApp();
  const { theme, fontSize } = useTheme();
  const { volume, soundEnabled } = useSoundSettings();
  const { highContrast, fontWeight } = useAccessibility();
  
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [wpmHistory, setWpmHistory] = useState<Array<{time: number, wpm: number}>>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [animatingIndex, setAnimatingIndex] = useState<number | null>(null);
  const [particleEffect, setParticleEffect] = useState({ trigger: false, position: { x: 0, y: 0 } });
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const customizeText = (text: string): string => {
    let customizedText = text;
    
    if (!textOptions.includeCapitalization) {
      customizedText = customizedText.toLowerCase();
    }
    
    if (!textOptions.includePunctuation) {
      customizedText = customizedText.replace(/[.,!?;:'"()-]/g, '');
    }
    
    if (!textOptions.includeNumbers) {
      customizedText = customizedText.replace(/[0-9]/g, '');
    }
    
    customizedText = customizedText.replace(/\s+/g, ' ').trim();
    return customizedText;
  };

  useEffect(() => {
    // Check for custom text first
    const customText = sessionStorage.getItem('customPracticeText');
    if (customText) {
      setCurrentText(customizeText(customText));
      sessionStorage.removeItem('customPracticeText');
    } else {
      // Get text from selected category with difficulty/language
      let texts: string[] = [];
      
      if (textOptions.category === 'programming' && textOptions.language) {
        texts = getTextsByDifficulty(textOptions.category, textOptions.difficulty, textOptions.language);
      } else {
        texts = getTextsByDifficulty(textOptions.category, textOptions.difficulty);
      }
      
      if (texts.length === 0) {
        // Fallback to first category if no texts found
        const category = textCategories.find(cat => cat.id === textOptions.category);
        texts = Array.isArray(category?.texts) ? category.texts : [];
      }
      
      const randomText = texts[Math.floor(Math.random() * texts.length)] || 'The quick brown fox jumps over the lazy dog.';
      const customized = textOptions.category === 'programming' ? randomText : customizeText(randomText);
      setCurrentText(customized);
    }
  }, [textOptions]);

  useEffect(() => {
    if (userInput.length > 0 && !startTime) {
      setStartTime(Date.now());
    }

    if (startTime && userInput.length > 0) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60;
      const wordsTyped = userInput.trim().split(' ').length;
      const currentWpm = Math.round(wordsTyped / timeElapsed) || 0;
      setWpm(currentWpm);

      const timeInSeconds = Math.floor((Date.now() - startTime) / 1000);
      if (timeInSeconds % 3 === 0 && timeInSeconds > 0) {
        setWpmHistory(prev => {
          const newEntry = { time: timeInSeconds, wpm: currentWpm };
          const exists = prev.some(entry => entry.time === timeInSeconds);
          return exists ? prev : [...prev, newEntry];
        });
      }
    }

    let correctChars = 0;
    let currentStreak = 0;
    let maxStreak = 0;
    let errorCount = 0;

    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === currentText[i]) {
        correctChars++;
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        errorCount++;
        currentStreak = 0;
      }
    }

    const acc = userInput.length > 0 ? Math.round((correctChars / userInput.length) * 100) : 100;
    setAccuracy(acc);
    setErrors(errorCount);
    setStreak(currentStreak);
    setLongestStreak(Math.max(longestStreak, maxStreak));

    if (userInput.length >= currentText.length && userInput.length > 0 && startTime) {
      if (!isComplete) {
        setIsComplete(true);
        playKeyboardSound('complete');
        const finalResults = {
          wpm,
          accuracy: acc,
          errors: errorCount,
          streak: longestStreak,
          time: (Date.now() - startTime) / 1000,
          wpmHistory
        };
        setResults(finalResults);
      }
    }
  }, [userInput, startTime, currentText, wpm, longestStreak, wpmHistory, setResults, isComplete]);

  useEffect(() => {
    if (userInput.length > 0 && userInput.length - 1 < currentText.length) {
      const lastChar = userInput[userInput.length - 1];
      const expectedChar = currentText[userInput.length - 1];
      
      if (lastChar === expectedChar) {
        playKeyboardSound('keypress', volume, soundEnabled);
        // Trigger particle effect
        setParticleEffect({
          trigger: true,
          position: { x: Math.random() * window.innerWidth, y: Math.random() * 200 + 200 }
        });
      } else {
        playKeyboardSound('error', volume, soundEnabled);
      }
      
      setAnimatingIndex(userInput.length - 1);
      const timer = setTimeout(() => setAnimatingIndex(null), 800);
      return () => clearTimeout(timer);
    }
  }, [userInput.length, currentText, volume, soundEnabled]);

  const handleRestart = () => {
    // Get new text from category with difficulty/language
    let texts: string[] = [];
    
    if (textOptions.category === 'programming' && textOptions.language) {
      texts = getTextsByDifficulty(textOptions.category, textOptions.difficulty, textOptions.language);
    } else {
      texts = getTextsByDifficulty(textOptions.category, textOptions.difficulty);
    }
    
    if (texts.length === 0) {
      // Fallback to first category if no texts found
      const category = textCategories.find(cat => cat.id === textOptions.category);
      texts = Array.isArray(category?.texts) ? category.texts : [];
    }
    
    const randomText = texts[Math.floor(Math.random() * texts.length)] || 'The quick brown fox jumps over the lazy dog.';
    const customized = textOptions.category === 'programming' ? randomText : customizeText(randomText);
    setCurrentText(customized);
    
    setUserInput('');
    setStartTime(null);
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    setStreak(0);
    setLongestStreak(0);
    setWpmHistory([]);
    setIsComplete(false);
    setAnimatingIndex(null);
    inputRef.current?.focus();
  };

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

  const progress = currentText.length > 0 ? Math.min((userInput.length / currentText.length) * 100, 100) : 0;

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className={`${getCardStyle()} w-full max-w-4xl animate-fade-in shadow-2xl`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-3xl ${getTextColors()}`}>🎉 Test Complete!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className={`text-6xl mb-4 animate-bounce`}>🦕</p>
              <p className={`${getTextColors()} text-lg opacity-80`}>Great job! Your typing skills are improving!</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className={`text-2xl font-bold ${getTextColors()}`}>{wpm}</p>
                <p className={`${getTextColors()} opacity-70`}>WPM</p>
              </div>
              <div>
                <p className={`text-2xl font-bold ${getTextColors()}`}>{accuracy}%</p>
                <p className={`${getTextColors()} opacity-70`}>Accuracy</p>
              </div>
            </div>

            {/* Session Achievements */}
            <SessionAchievements wpm={wpm} accuracy={accuracy} streak={longestStreak} errors={errors} />

            <div className="flex gap-4">
              <Button 
                onClick={() => setCurrentPage('results')}
                className={`flex-1 ${getButtonStyle()} text-white shadow-lg transform hover:scale-105 transition-all duration-200`}
              >
                View Details
              </Button>
              <Button 
                onClick={handleRestart}
                className={`flex-1 ${getButtonStyle()} text-white transform hover:scale-105 transition-all duration-200`}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-4 space-y-6 ${highContrast ? 'contrast-125' : ''}`}>
      {/* Particle Effects */}
      <ParticleEffect trigger={particleEffect.trigger} position={particleEffect.position} />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button 
          onClick={() => setCurrentPage('home')}
          className={`${getButtonStyle()} text-white hover:scale-105 transition-all duration-200`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Home
        </Button>
        <h1 className={`text-2xl font-bold ${getTextColors()}`} style={{ fontWeight }}>
          🦖 Typing Practice
        </h1>
        <Button 
          onClick={handleRestart}
          className={`${getButtonStyle()} text-white hover:scale-105 transition-all duration-200`}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Restart
        </Button>
      </div>

      {/* Stats Row */}
      <TypingStats wpm={wpm} accuracy={accuracy} errors={errors} longestStreak={longestStreak} />

      {/* Progress */}
      <Card className={`${getCardStyle()}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <p className={`${getTextColors()} font-medium`} style={{ fontWeight }}>Progress</p>
            <p className={`${getTextColors()} text-sm opacity-80`}>{Math.round(progress)}%</p>
          </div>
          <Progress value={progress} className="h-3" />
        </CardContent>
      </Card>

      {/* Text Display */}
      <TypingTextDisplay 
        currentText={currentText}
        userInput={userInput}
        fontSize={fontSize}
        animatingIndex={animatingIndex}
      />

      {/* Input Area */}
      <TypingInput 
        userInput={userInput}
        onInputChange={setUserInput}
        fontSize={fontSize}
        inputRef={inputRef}
      />

      {/* Key Accuracy Breakdown */}
      {userInput.length > 20 && (
        <KeyAccuracyBreakdown userInput={userInput} currentText={currentText} />
      )}

      {/* WPM Chart */}
      {wpmHistory.length > 0 && (
        <Card className={`${getCardStyle()}`}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`} style={{ fontWeight }}>WPM Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={wpmHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(30,41,59,0.9)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '8px',
                    color: 'white',
                    backdropFilter: 'blur(8px)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="wpm" 
                  stroke={theme === 'navy' ? '#60a5fa' : theme === 'danger' ? '#fb923c' : theme === 'jurassic' ? '#f59e0b' : theme === 'ice-age' ? '#06b6d4' : theme === 'volcanic' ? '#ef4444' : '#34d399'}
                  strokeWidth={3}
                  dot={{ fill: theme === 'navy' ? '#60a5fa' : theme === 'danger' ? '#fb923c' : theme === 'jurassic' ? '#f59e0b' : theme === 'ice-age' ? '#06b6d4' : theme === 'volcanic' ? '#ef4444' : '#34d399', strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: 'white', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TypingGUI;

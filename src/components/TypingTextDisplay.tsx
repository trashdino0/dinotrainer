
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '../pages/Index';

interface TypingTextDisplayProps {
  currentText: string;
  userInput: string;
  fontSize: number;
  animatingIndex: number | null;
}

const TypingTextDisplay = ({ currentText, userInput, fontSize, animatingIndex }: TypingTextDisplayProps) => {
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
        return { 
          primary: 'from-blue-400 to-blue-600', 
          secondary: 'from-blue-300 to-blue-500', 
          text: 'text-blue-300'
        };
      case 'danger':
        return { 
          primary: 'from-orange-400 to-orange-600', 
          secondary: 'from-orange-300 to-orange-500', 
          text: 'text-orange-300'
        };
      default:
        return { 
          primary: 'from-emerald-400 to-emerald-600', 
          secondary: 'from-emerald-300 to-emerald-500', 
          text: 'text-emerald-300'
        };
    }
  };

  const renderText = () => {
    const accent = getAccentColor();
    
    return currentText.split('').map((char, index) => {
      let className = 'transition-all duration-300 ease-out inline-block mr-0.5 ';
      
      if (index < userInput.length) {
        if (userInput[index] === char) {
          className += `${accent.text} transform`;
          if (animatingIndex === index) {
            className += ' animate-bounce scale-125 brightness-150';
          }
        } else {
          className += 'text-red-400 transform';
          if (animatingIndex === index) {
            className += ' animate-bounce scale-125';
          }
        }
      } else if (index === userInput.length) {
        className += `${accent.text} animate-pulse brightness-125`;
      } else {
        className += `${getTextColors()}`;
      }

      return (
        <span key={index} className={className}>
          {char === ' ' ? '\u00A0' : char}
          {animatingIndex === index && (
            <span className="absolute -top-1 -right-1 text-xs animate-bounce">✨</span>
          )}
        </span>
      );
    });
  };

  return (
    <Card className={`${getCardStyle()} shadow-2xl`}>
      <CardContent className="p-6">
        <div 
          className={`text-lg leading-relaxed font-mono tracking-wide select-none relative`}
          style={{ fontSize: `${fontSize}px`, lineHeight: '2' }}
        >
          {renderText()}
        </div>
      </CardContent>
    </Card>
  );
};

export default TypingTextDisplay;

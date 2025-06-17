
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '../pages/Index';

interface TypingInputProps {
  userInput: string;
  onInputChange: (value: string) => void;
  fontSize: number;
  inputRef: React.RefObject<HTMLTextAreaElement>;
}

const TypingInput = ({ userInput, onInputChange, fontSize, inputRef }: TypingInputProps) => {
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

  return (
    <Card className={`${getCardStyle()}`}>
      <CardContent className="p-4">
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Start typing here..."
          className={`w-full h-32 p-4 bg-black/20 border-2 border-white/10 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 ${getTextColors()} placeholder-slate-400 backdrop-blur-sm transition-all duration-200`}
          style={{ fontSize: `${fontSize}px` }}
          autoFocus
        />
      </CardContent>
    </Card>
  );
};

export default TypingInput;

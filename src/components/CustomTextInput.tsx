
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme, useApp } from '../pages/Index';

const CustomTextInput: React.FC = () => {
  const { theme } = useTheme();
  const { setCurrentPage } = useApp();
  const [customText, setCustomText] = useState('');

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

  const handleStartPractice = () => {
    if (customText.trim()) {
      // Store custom text in session storage for the typing component to use
      sessionStorage.setItem('customPracticeText', customText.trim());
      setCurrentPage('typing');
    }
  };

  return (
    <Card className={`${getCardStyle()} max-w-2xl mx-auto`}>
      <CardHeader>
        <CardTitle className={`${getTextColors()}`}>✏️ Custom Text Practice</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Enter your own text to practice typing..."
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          className="min-h-32 bg-black/20 border-white/20 text-white placeholder:text-white/50"
          style={{ fontSize: '16px' }}
        />
        
        <div className="flex items-center justify-between">
          <span className={`text-sm ${getTextColors()} opacity-70`}>
            {customText.length} characters
          </span>
          <Button
            onClick={handleStartPractice}
            disabled={!customText.trim()}
            className={`${getButtonStyle()} text-white`}
          >
            Start Practice
          </Button>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-black/20 border border-white/10">
          <h4 className={`font-medium ${getTextColors()} mb-2`}>💡 Tips for Custom Text</h4>
          <ul className={`text-sm ${getTextColors()} opacity-70 space-y-1`}>
            <li>• Use meaningful content you want to practice</li>
            <li>• Include varied punctuation for comprehensive practice</li>
            <li>• Keep paragraphs reasonably sized (50-200 words)</li>
            <li>• Mix different word lengths and complexity levels</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomTextInput;

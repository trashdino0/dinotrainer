import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { useApp, useTheme, Theme } from '../pages/Index';
import { useSoundSettings } from '../contexts/SoundContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { textCategories, difficultyLevels, programmingLanguages } from '../data/practiceTexts';

const SettingsMenu = () => {
  const { setCurrentPage, textOptions, setTextOptions } = useApp();
  const { theme, setTheme, fontSize, setFontSize } = useTheme();
  const { volume, setVolume, soundEnabled, setSoundEnabled } = useSoundSettings();
  const { highContrast, setHighContrast, fontWeight, setFontWeight } = useAccessibility();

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

  const getActiveThemeStyle = (themeId: Theme) => {
    if (theme === themeId) {
      switch (themeId) {
        case 'navy':
          return 'border-blue-400 bg-blue-500/20 shadow-lg shadow-blue-500/20';
        case 'danger':
          return 'border-orange-400 bg-orange-500/20 shadow-lg shadow-orange-500/20';
        default:
          return 'border-emerald-400 bg-emerald-500/20 shadow-lg shadow-emerald-500/20';
      }
    }
    return 'border-white/20 hover:border-white/40 hover:bg-white/10';
  };

  const handleTextOptionChange = (key: keyof typeof textOptions, value: any) => {
    setTextOptions({
      ...textOptions,
      [key]: value
    });
  };

  const themes = [
    { id: 'default' as Theme, name: 'Dino Green', emoji: '🦕', description: 'Classic prehistoric adventure', color: 'emerald' },
    { id: 'navy' as Theme, name: 'Ocean Deep', emoji: '🌊', description: 'Deep ocean mysteries', color: 'blue' },
    { id: 'danger' as Theme, name: 'Volcanic Fire', emoji: '🌋', description: 'Volcanic eruption excitement', color: 'orange' },
    { id: 'jurassic' as Theme, name: 'Jurassic Amber', emoji: '🦴', description: 'Ancient amber preservation', color: 'amber' },
    { id: 'ice-age' as Theme, name: 'Ice Age', emoji: '🧊', description: 'Frozen tundra adventure', color: 'cyan' },
    { id: 'volcanic' as Theme, name: 'Lava Flow', emoji: '🔥', description: 'Molten rock intensity', color: 'red' }
  ];

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button 
          onClick={() => setCurrentPage('home')}
          className={`${getButtonStyle()} text-white hover:scale-105 transition-all duration-200`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        <h1 className={`text-2xl font-bold ${getTextColors()}`}>⚙️ Settings</h1>
        <div></div>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Theme Selection */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>Choose Your Theme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              {themes.map((themeOption) => (
                <div
                  key={themeOption.id}
                  onClick={() => setTheme(themeOption.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 hover:scale-105 transform ${getActiveThemeStyle(themeOption.id)}`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{themeOption.emoji}</div>
                    <h3 className={`font-semibold ${getTextColors()}`}>{themeOption.name}</h3>
                    <p className={`text-sm ${getTextColors()} opacity-70`}>{themeOption.description}</p>
                    {theme === themeOption.id && (
                      <div className="mt-2">
                        <span className={`px-2 py-1 ${themeOption.color === 'emerald' ? 'bg-emerald-500' : themeOption.color === 'blue' ? 'bg-blue-500' : themeOption.color === 'orange' ? 'bg-orange-500' : themeOption.color === 'amber' ? 'bg-amber-500' : themeOption.color === 'cyan' ? 'bg-cyan-500' : 'bg-red-500'} text-white rounded-full text-xs font-semibold shadow-md`}>
                          ✨ Active
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sound Settings */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>🔊 Sound Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-3">
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                <div>
                  <h3 className={`font-medium ${getTextColors()}`}>Sound Effects</h3>
                  <p className={`text-sm ${getTextColors()} opacity-70`}>Enable keyboard sounds</p>
                </div>
              </div>
              <Switch
                checked={soundEnabled}
                onCheckedChange={setSoundEnabled}
              />
            </div>

            {soundEnabled && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`${getTextColors()}`}>Volume: {Math.round(volume * 100)}%</span>
                  <span className={`${getTextColors()} opacity-70 text-sm`}>Range: 0-100%</span>
                </div>
                <Slider
                  value={[volume * 100]}
                  onValueChange={(value) => setVolume(value[0] / 100)}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Text Customization */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.2s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>📝 Text Customization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={`block font-medium ${getTextColors()} mb-2`}>Text Category</label>
                <Select value={textOptions.category} onValueChange={(value) => handleTextOptionChange('category', value)}>
                  <SelectTrigger className="bg-black/20 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-white/20 text-white">
                    {textCategories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.emoji} {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {textOptions.category === 'programming' ? (
                <div>
                  <label className={`block font-medium ${getTextColors()} mb-2`}>Programming Language</label>
                  <Select value={textOptions.language || 'javascript'} onValueChange={(value) => handleTextOptionChange('language', value)}>
                    <SelectTrigger className="bg-black/20 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-white/20 text-white">
                      {Object.entries(programmingLanguages).map(([key, lang]) => (
                        <SelectItem key={key} value={key}>
                          {lang.emoji} {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ) : (
                <div>
                  <label className={`block font-medium ${getTextColors()} mb-2`}>Difficulty Level</label>
                  <Select value={textOptions.difficulty} onValueChange={(value) => handleTextOptionChange('difficulty', value)}>
                    <SelectTrigger className="bg-black/20 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-white/20 text-white">
                      {Object.entries(difficultyLevels).map(([key, level]) => (
                        <SelectItem key={key} value={key}>
                          {level.emoji} {level.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {textOptions.category !== 'programming' && (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <div>
                    <h3 className={`font-medium ${getTextColors()}`}>Capitalization</h3>
                    <p className={`text-sm ${getTextColors()} opacity-70`}>Include uppercase letters</p>
                  </div>
                  <Switch
                    checked={textOptions.includeCapitalization}
                    onCheckedChange={(checked) => handleTextOptionChange('includeCapitalization', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <div>
                    <h3 className={`font-medium ${getTextColors()}`}>Punctuation</h3>
                    <p className={`text-sm ${getTextColors()} opacity-70`}>Include punctuation marks</p>
                  </div>
                  <Switch
                    checked={textOptions.includePunctuation}
                    onCheckedChange={(checked) => handleTextOptionChange('includePunctuation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <div>
                    <h3 className={`font-medium ${getTextColors()}`}>Numbers</h3>
                    <p className={`text-sm ${getTextColors()} opacity-70`}>Include numeric characters</p>
                  </div>
                  <Switch
                    checked={textOptions.includeNumbers}
                    onCheckedChange={(checked) => handleTextOptionChange('includeNumbers', checked)}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Accessibility Settings */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.3s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>♿ Accessibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                <div>
                  <h3 className={`font-medium ${getTextColors()}`}>High Contrast</h3>
                  <p className={`text-sm ${getTextColors()} opacity-70`}>Enhanced visibility</p>
                </div>
                <Switch
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                />
              </div>

              <div>
                <label className={`block font-medium ${getTextColors()} mb-2`}>Font Weight</label>
                <Select value={fontWeight} onValueChange={setFontWeight}>
                  <SelectTrigger className="bg-black/20 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-white/20 text-white">
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Font Size */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.4s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>Font Size</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`${getTextColors()}`}>Size: {fontSize}px</span>
                <span className={`${getTextColors()} opacity-70 text-sm`}>Range: 12-40px</span>
              </div>
              <Slider
                value={[fontSize]}
                onValueChange={(value) => setFontSize(value[0])}
                max={40}
                min={12}
                step={2}
                className="w-full"
              />
              <div className="mt-4 p-4 rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                <p className={`${getTextColors()}`} style={{ fontSize: `${fontSize}px` }}>
                  The quick brown fox jumps over the lazy dog. 🦕
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Custom Text Option */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.5s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>✏️ Custom Text</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl">📝</div>
              <p className={`${getTextColors()} opacity-80`}>
                Practice with your own custom text passages
              </p>
              <Button 
                onClick={() => setCurrentPage('custom-text')}
                className={`${getButtonStyle()} text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105`}
              >
                Create Custom Practice
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Section */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.6s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl animate-bounce">🦖</div>
              <p className={`${getTextColors()} opacity-80`} style={{ fontSize: `${fontSize}px` }}>
                Your typing interface will look like this during practice sessions.
              </p>
              <div className="mt-6">
                <Button 
                  onClick={() => setCurrentPage('typing')}
                  className={`${getButtonStyle()} text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105`}
                >
                  Test Settings in Practice Mode
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card className={`${getCardStyle()} animate-fade-in shadow-2xl`} style={{ animationDelay: '0.8s' }}>
          <CardHeader>
            <CardTitle className={`${getTextColors()}`}>💡 Tips for Better Typing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className={`font-semibold ${getTextColors()}`}>🖐️ Proper Hand Position</h4>
                <p className={`text-sm ${getTextColors()} opacity-70`}>
                  Keep your wrists straight and fingers curved over the home row keys.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className={`font-semibold ${getTextColors()}`}>👀 Focus Ahead</h4>
                <p className={`text-sm ${getTextColors()} opacity-70`}>
                  Look at the text you're typing, not at your fingers or keyboard.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className={`font-semibold ${getTextColors()}`}>🎯 Accuracy First</h4>
                <p className={`text-sm ${getTextColors()} opacity-70`}>
                  Focus on typing correctly rather than typing fast. Speed will follow.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className={`font-semibold ${getTextColors()}`}>🔄 Regular Practice</h4>
                <p className={`text-sm ${getTextColors()} opacity-70`}>
                  Consistent daily practice is more effective than long occasional sessions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsMenu;

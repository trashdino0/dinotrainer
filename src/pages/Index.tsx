import React, { useState, createContext, useContext, useEffect } from 'react';
import HomePage from '../components/HomePage';
import TypingGUI from '../components/TypingGUI';
import SettingsMenu from '../components/SettingsMenu';
import ResultsPage from '../components/ResultsPage';
import { SoundProvider } from '../contexts/SoundContext';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';

export type Theme = 'default' | 'navy' | 'danger' | 'jurassic' | 'ice-age' | 'volcanic';
export type Page = 'home' | 'typing' | 'settings' | 'results' | 'custom-text';

interface TextOptions {
  includeCapitalization: boolean;
  includePunctuation: boolean;
  includeNumbers: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  language?: string;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

interface AppContextType {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  results: any;
  setResults: (results: any) => void;
  mousePosition: { x: number; y: number };
  setMousePosition: (pos: { x: number; y: number }) => void;
  textOptions: TextOptions;
  setTextOptions: (options: TextOptions) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const AppContext = createContext<AppContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

const Index = () => {
  const [theme, setTheme] = useState<Theme>('default');
  const [fontSize, setFontSize] = useState(16);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [results, setResults] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [textOptions, setTextOptions] = useState<TextOptions>({
    includeCapitalization: true,
    includePunctuation: true,
    includeNumbers: false,
    difficulty: 'intermediate',
    category: 'dinosaur',
    language: 'javascript'
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const getThemeClasses = () => {
    switch (theme) {
      case 'navy':
        return 'bg-gradient-to-br from-slate-900 via-slate-800 via-blue-950 via-indigo-950 to-slate-900';
      case 'danger':
        return 'bg-gradient-to-br from-gray-900 via-gray-800 via-red-950 via-orange-950 to-gray-900';
      case 'jurassic':
        return 'bg-gradient-to-br from-amber-900 via-yellow-900 via-orange-950 via-red-950 to-amber-900';
      case 'ice-age':
        return 'bg-gradient-to-br from-slate-900 via-cyan-950 via-blue-950 via-indigo-950 to-slate-900';
      case 'volcanic':
        return 'bg-gradient-to-br from-gray-900 via-red-950 via-orange-950 via-yellow-950 to-gray-900';
      default:
        return 'bg-gradient-to-br from-gray-900 via-gray-800 via-emerald-950 via-green-950 to-gray-900';
    }
  };

  const getCursorStyle = () => {
    return 'cursor-[url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHRleHQgeD0iMCIgeT0iMjQiIGZvbnQtc2l6ZT0iMjQiPvCfppc8L3RleHQ+Cjwvc3ZnPgo="),_auto]';
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'typing':
        return <TypingGUI />;
      case 'settings':
        return <SettingsMenu />;
      case 'results':
        return <ResultsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <SoundProvider>
      <AccessibilityProvider>
        <ThemeContext.Provider value={{ theme, setTheme, fontSize, setFontSize }}>
          <AppContext.Provider value={{ currentPage, setCurrentPage, results, setResults, mousePosition, setMousePosition, textOptions, setTextOptions }}>
            <div className={`min-h-screen transition-all duration-700 ease-in-out ${getThemeClasses()} ${getCursorStyle()}`}>
              {/* Enhanced mouse glow effect with smoother transitions */}
              <div 
                className="fixed pointer-events-none z-50 rounded-full opacity-15 transition-all duration-500 ease-out"
                style={{
                  left: mousePosition.x - 200,
                  top: mousePosition.y - 200,
                  width: '400px',
                  height: '400px',
                  background: theme === 'navy' 
                    ? 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(59, 130, 246, 0.15) 40%, rgba(59, 130, 246, 0.05) 70%, transparent 100%)'
                    : theme === 'danger'
                    ? 'radial-gradient(circle, rgba(251, 146, 60, 0.3) 0%, rgba(251, 146, 60, 0.15) 40%, rgba(251, 146, 60, 0.05) 70%, transparent 100%)'
                    : theme === 'jurassic'
                    ? 'radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, rgba(245, 158, 11, 0.15) 40%, rgba(245, 158, 11, 0.05) 70%, transparent 100%)'
                    : theme === 'ice-age'
                    ? 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(6, 182, 212, 0.15) 40%, rgba(6, 182, 212, 0.05) 70%, transparent 100%)'
                    : theme === 'volcanic'
                    ? 'radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, rgba(239, 68, 68, 0.15) 40%, rgba(239, 68, 68, 0.05) 70%, transparent 100%)'
                    : 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0.15) 40%, rgba(16, 185, 129, 0.05) 70%, transparent 100%)',
                  filter: 'blur(40px)'
                }}
              />
              <div className="min-h-screen relative">
                {renderCurrentPage()}
              </div>
            </div>
          </AppContext.Provider>
        </ThemeContext.Provider>
      </AccessibilityProvider>
    </SoundProvider>
  );
};

export default Index;

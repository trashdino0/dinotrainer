
import React, { useState, createContext, useContext, useEffect } from 'react';
import HomePage from '../components/HomePage';
import TypingGUI from '../components/TypingGUI';
import SettingsMenu from '../components/SettingsMenu';
import ResultsPage from '../components/ResultsPage';

export type Theme = 'default' | 'navy' | 'danger';
export type Page = 'home' | 'typing' | 'settings' | 'results';

interface TextOptions {
  includeCapitalization: boolean;
  includePunctuation: boolean;
  includeNumbers: boolean;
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
    includeNumbers: false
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
        return 'bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950';
      case 'danger':
        return 'bg-gradient-to-br from-gray-900 via-red-950 to-orange-950';
      default:
        return 'bg-gradient-to-br from-gray-900 via-emerald-950 to-green-950';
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
    <ThemeContext.Provider value={{ theme, setTheme, fontSize, setFontSize }}>
      <AppContext.Provider value={{ currentPage, setCurrentPage, results, setResults, mousePosition, setMousePosition, textOptions, setTextOptions }}>
        <div className={`min-h-screen transition-all duration-500 ${getThemeClasses()} ${getCursorStyle()}`}>
          {/* Subtle mouse glow effect */}
          <div 
            className="fixed pointer-events-none z-50 rounded-full opacity-20 transition-all duration-300 ease-out"
            style={{
              left: mousePosition.x - 150,
              top: mousePosition.y - 150,
              width: '300px',
              height: '300px',
              background: theme === 'navy' 
                ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)'
                : theme === 'danger'
                ? 'radial-gradient(circle, rgba(251, 146, 60, 0.15) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
              filter: 'blur(20px)'
            }}
          />
          <div className="min-h-screen relative">
            {renderCurrentPage()}
          </div>
        </div>
      </AppContext.Provider>
    </ThemeContext.Provider>
  );
};

export default Index;

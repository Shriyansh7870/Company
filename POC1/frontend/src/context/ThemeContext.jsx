import { createContext, useContext, useState, useEffect } from 'react';

// Professional Water Purification Company Color Palette
const defaultColors = {
  primary: '#0077B6',       // Ocean Blue - Main brand color (trust, professionalism)
  secondary: '#00B4D8',     // Sky Blue - Secondary elements (freshness)
  accent: '#CAF0F8',        // Light Cyan - Backgrounds (clean, fresh)
  ctaButton: '#023E8A',     // Deep Blue - CTA buttons (reliability, action)
  highlight: '#0096C7',     // Bright Blue - Highlights and hover states
  dark: '#03045E',          // Navy - Footer, dark sections
  light: '#F8FCFF',         // Off-white with blue tint - Light backgrounds
  text: '#1E3A5F',          // Dark blue-gray - Body text
  white: '#FFFFFF',         // Pure white
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [colors, setColors] = useState(() => {
    const saved = localStorage.getItem('siteColors');
    return saved ? JSON.parse(saved) : defaultColors;
  });

  useEffect(() => {
    localStorage.setItem('siteColors', JSON.stringify(colors));

    // Update CSS variables
    document.documentElement.style.setProperty('--color-primary', colors.primary);
    document.documentElement.style.setProperty('--color-secondary', colors.secondary);
    document.documentElement.style.setProperty('--color-accent', colors.accent);
    document.documentElement.style.setProperty('--color-cta', colors.ctaButton);
    document.documentElement.style.setProperty('--color-highlight', colors.highlight);
    document.documentElement.style.setProperty('--color-dark', colors.dark);
    document.documentElement.style.setProperty('--color-light', colors.light);
    document.documentElement.style.setProperty('--color-text', colors.text);
  }, [colors]);

  const updateColor = (key, value) => {
    setColors(prev => ({ ...prev, [key]: value }));
  };

  const resetColors = () => {
    setColors(defaultColors);
    localStorage.removeItem('siteColors');
  };

  return (
    <ThemeContext.Provider value={{ colors, updateColor, resetColors, defaultColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

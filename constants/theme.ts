/**
 * Modern, sleek theme for the smart home energy management app
 * Features sophisticated colors, gradients, and professional styling
 */

import { Platform } from 'react-native';

const tintColorLight = '#0ea5e9'; // Modern cyan blue
const tintColorDark = '#38bdf8'; // Bright cyan for dark mode

export const Colors = {
  light: {
    text: '#0f172a', // Rich dark slate
    background: '#ffffff',
    tint: tintColorLight,
    icon: '#64748b', // Slate gray
    tabIconDefault: '#94a3b8', // Light slate
    tabIconSelected: tintColorLight,
    card: '#f8fafc', // Clean white with subtle blue tint
    border: '#e2e8f0', // Soft border
    success: '#059669', // Emerald
    warning: '#d97706', // Amber
    error: '#dc2626', // Red
    energy: '#10b981', // Green
    // Modern gradients
    gradientPrimary: ['#0ea5e9', '#0284c7'],
    gradientSecondary: ['#f8fafc', '#e2e8f0'],
    gradientEnergy: ['#10b981', '#059669'],
    // Subtle shadows
    shadowLight: 'rgba(14, 165, 233, 0.1)',
    shadowDark: 'rgba(0, 0, 0, 0.05)',
  },
  dark: {
    text: '#f1f5f9', // Clean white
    background: '#0f172a', // Deep slate
    tint: tintColorDark,
    icon: '#94a3b8', // Light slate
    tabIconDefault: '#64748b', // Medium slate
    tabIconSelected: tintColorDark,
    card: '#1e293b', // Dark card
    border: '#334155', // Dark border
    success: '#10b981', // Bright emerald
    warning: '#f59e0b', // Bright amber
    error: '#ef4444', // Bright red
    energy: '#34d399', // Bright green
    // Modern gradients
    gradientPrimary: ['#38bdf8', '#0ea5e9'],
    gradientSecondary: ['#1e293b', '#334155'],
    gradientEnergy: ['#34d399', '#10b981'],
    // Subtle shadows
    shadowLight: 'rgba(56, 189, 248, 0.15)',
    shadowDark: 'rgba(0, 0, 0, 0.3)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Inter'",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// Modern spacing system
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Modern border radius system
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

// Modern shadows
export const Shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.15)',
  },
};

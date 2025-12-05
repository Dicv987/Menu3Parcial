/**
 * Best Sell - Sistema de Diseño
 * Paleta de colores elegante en tonos café
 */

export const colors = {
  // Paleta principal - Tonos café elegantes
  primary: '#8B6F47',        // Café dorado
  primaryDark: '#6B5537',    // Café oscuro
  primaryLight: '#A88F6F',   // Café claro

  // Acentos
  accent: '#D4AF37',         // Dorado elegante
  accentLight: '#E8C468',    // Dorado claro

  // Neutrales elegantes
  background: '#F8F5F0',     // Crema suave
  cardBackground: '#FFFFFF', // Blanco puro
  surface: '#FEFCF8',        // Blanco cálido

  // Texto
  textPrimary: '#2C2416',    // Café muy oscuro
  textSecondary: '#6B5D4F',  // Café medio
  textTertiary: '#9B8B7E',   // Café grisáceo
  textLight: '#FFFFFF',      // Blanco

  // Bordes y divisores
  border: '#E5DDD3',         // Beige claro
  divider: '#D4CCC0',        // Beige medio

  // Estados
  success: '#7C9F6F',
  error: '#C86B5B',
  warning: '#D4A76A',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 999,
};

export const shadows = {
  // Sombras elegantes y suaves
  small: {
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const typography = {
  // Familia de fuentes (usando las del sistema)
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },

  // Tamaños
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },

  // Pesos
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

// Constantes de marca
export const brand = {
  name: 'Best Sell',
  tagline: 'Donde la calidad encuentra su precio perfecto',
  slogan: 'Lo mejor, siempre a tu alcance',
};

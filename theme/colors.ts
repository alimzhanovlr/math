export const colors = {
  background: '#F5F3FF',
  surface: '#FFFFFF',
  surfaceAlt: '#FAFAFF',

  primary: '#6366F1',
  primaryDark: '#4F46E5',
  primaryLight: '#A5B4FC',

  accent: '#F43F5E',
  accentLight: '#FDA4AF',

  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',

  border: '#E4E4F5',
  borderStrong: '#CBD5E1',

  success: '#10B981',
  successBg: '#D1FAE5',
  successDark: '#047857',

  danger: '#EF4444',
  dangerBg: '#FEE2E2',
  dangerDark: '#B91C1C',

  warning: '#F59E0B',
  warningBg: '#FEF3C7',

  info: '#0EA5E9',
};

export const topicThemes: Record<
  string,
  { gradient: [string, string]; tint: string; emoji: string }
> = {
  'natural-sandar': {
    gradient: ['#6366F1', '#8B5CF6'],
    tint: '#EDE9FE',
    emoji: '🔢',
  },
  'jai-bolshekter': {
    gradient: ['#F97316', '#F43F5E'],
    tint: '#FFE4E6',
    emoji: '🍕',
  },
  'ondyk-bolshekter': {
    gradient: ['#14B8A6', '#10B981'],
    tint: '#D1FAE5',
    emoji: '💠',
  },
};

export const defaultTopicTheme = {
  gradient: ['#6366F1', '#8B5CF6'] as [string, string],
  tint: '#EDE9FE',
  emoji: '📐',
};

export function getTopicTheme(id: string) {
  return topicThemes[id] ?? defaultTopicTheme;
}

export const shadow = {
  soft: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  medium: {
    shadowColor: '#4F46E5',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
};

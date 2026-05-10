import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Option } from '../content/types';
import { colors, shadow } from '../theme/colors';
import { MathText } from './MathText';

type State = 'idle' | 'selected' | 'correct' | 'wrong';

interface Props {
  option: Option;
  letter: string;
  state: State;
  disabled: boolean;
  onPress: () => void;
}

export function QuizOption({ option, letter, state, disabled, onPress }: Props) {
  const s = getStateStyles(state);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={disabled}
      onPress={onPress}
      style={[styles.container, s.container, state === 'idle' ? shadow.soft : null]}
    >
      <View style={[styles.letterWrap, { backgroundColor: s.letterBg }]}>
        {state === 'correct' ? (
          <Ionicons name="checkmark" size={18} color="#fff" />
        ) : state === 'wrong' ? (
          <Ionicons name="close" size={18} color="#fff" />
        ) : (
          <Text style={[styles.letterText, { color: s.letterColor }]}>{letter}</Text>
        )}
      </View>
      <View style={styles.textWrap}>
        <MathText content={option.text} fontSize={15} color={s.textColor} />
      </View>
    </TouchableOpacity>
  );
}

function getStateStyles(state: State) {
  switch (state) {
    case 'correct':
      return {
        container: {
          borderColor: colors.success,
          backgroundColor: colors.successBg,
          borderWidth: 2,
        },
        letterBg: colors.success,
        letterColor: '#fff',
        textColor: colors.successDark,
      };
    case 'wrong':
      return {
        container: {
          borderColor: colors.danger,
          backgroundColor: colors.dangerBg,
          borderWidth: 2,
        },
        letterBg: colors.danger,
        letterColor: '#fff',
        textColor: colors.dangerDark,
      };
    case 'selected':
      return {
        container: {
          borderColor: colors.primary,
          backgroundColor: '#EEF2FF',
          borderWidth: 2,
        },
        letterBg: colors.primary,
        letterColor: '#fff',
        textColor: colors.textPrimary,
      };
    default:
      return {
        container: {
          borderColor: colors.border,
          backgroundColor: colors.surface,
          borderWidth: 1.5,
        },
        letterBg: '#F1F5F9',
        letterColor: colors.textSecondary,
        textColor: colors.textPrimary,
      };
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginBottom: 10,
  },
  letterWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  letterText: {
    fontSize: 16,
    fontWeight: '800',
  },
  textWrap: {
    flex: 1,
  },
});

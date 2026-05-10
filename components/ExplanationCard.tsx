import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { kk } from '../i18n/kk';
import { colors } from '../theme/colors';
import { MathText } from './MathText';

interface Props {
  isCorrect: boolean;
  explanation: string;
  correctAnswer?: string;
}

export function ExplanationCard({ isCorrect, explanation, correctAnswer }: Props) {
  const accent = isCorrect ? colors.success : colors.danger;
  const bg = isCorrect ? colors.successBg : colors.dangerBg;
  const iconName = isCorrect ? 'checkmark-circle' : 'close-circle';
  const title = isCorrect ? 'Дұрыс жауап!' : 'Қате жауап';

  return (
    <View style={[styles.container, { backgroundColor: bg, borderColor: accent + '44' }]}>
      <View style={styles.header}>
        <Ionicons name={iconName} size={22} color={accent} />
        <Text style={[styles.title, { color: accent }]}>{title}</Text>
      </View>

      <View style={styles.body}>
        <MathText content={explanation} fontSize={15} color={colors.textPrimary} />
      </View>

      {!isCorrect && correctAnswer ? (
        <View style={styles.correctBox}>
          <Text style={styles.correctLabel}>{kk.correctAnswerLabel}:</Text>
          <View style={styles.correctTextWrap}>
            <MathText
              content={correctAnswer}
              fontSize={15}
              color={colors.successDark}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginTop: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  body: {
    marginLeft: 2,
  },
  correctBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  correctLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  correctTextWrap: {
    minHeight: 20,
  },
});

import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExplanationCard } from '../../../components/ExplanationCard';
import { MathText } from '../../../components/MathText';
import { QuizOption } from '../../../components/QuizOption';
import { getTopic } from '../../../content/topics';
import { useProgress } from '../../../hooks/useProgress';
import { kk } from '../../../i18n/kk';
import { colors, getTopicTheme, shadow } from '../../../theme/colors';

const LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е'];

function triggerHaptic(success: boolean) {
  if (Platform.OS === 'web') return;
  try {
    Haptics.notificationAsync(
      success
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Error,
    );
  } catch {}
}

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const topic = getTopic(String(id));
  const { recordAttempt } = useProgress();
  const theme = getTopicTheme(String(id));

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const question = useMemo(
    () => (topic ? topic.questions[currentIdx] : null),
    [topic, currentIdx],
  );

  if (!topic || !question) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <Text style={styles.heading}>Сұрақ табылмады</Text>
      </SafeAreaView>
    );
  }

  const total = topic.questions.length;
  const isLast = currentIdx === total - 1;
  const selectedOption = question.options.find((o) => o.id === selectedId);
  const correctOption = question.options.find(
    (o) => o.id === question.correctOptionId,
  );
  const isCorrect = checked && selectedId === question.correctOptionId;
  const progressRatio = (currentIdx + (checked ? 1 : 0)) / total;

  const getState = (optId: string): 'idle' | 'selected' | 'correct' | 'wrong' => {
    if (!checked) {
      return selectedId === optId ? 'selected' : 'idle';
    }
    if (optId === question.correctOptionId) return 'correct';
    if (optId === selectedId) return 'wrong';
    return 'idle';
  };

  const onSelect = (optId: string) => {
    if (Platform.OS !== 'web') {
      try {
        Haptics.selectionAsync();
      } catch {}
    }
    setSelectedId(optId);
  };

  const onCheck = () => {
    if (!selectedId) return;
    setChecked(true);
    const correct = selectedId === question.correctOptionId;
    if (correct) setCorrectCount((c) => c + 1);
    triggerHaptic(correct);
  };

  const onNext = async () => {
    if (isLast) {
      const finalScore = correctCount / total;
      await recordAttempt(topic.id, finalScore);
      router.replace({
        pathname: `/quiz/${topic.id}/result`,
        params: { correct: String(correctCount), total: String(total) },
      });
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelectedId(null);
    setChecked(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: topic.titleKk,
          headerStyle: { backgroundColor: theme.gradient[0] },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />
      <View style={[styles.progressBarWrap, { backgroundColor: theme.tint }]}>
        <LinearGradient
          colors={theme.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressFill, { width: `${progressRatio * 100}%` }]}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.counterRow}>
          <View style={[styles.counterChip, { backgroundColor: theme.tint }]}>
            <Ionicons name="help-circle" size={14} color={theme.gradient[0]} />
            <Text style={[styles.counterText, { color: theme.gradient[0] }]}>
              {kk.quizQuestion} {currentIdx + 1} {kk.of} {total}
            </Text>
          </View>
          <Text style={styles.scoreText}>
            ✅ {correctCount}/{total}
          </Text>
        </View>

        <View style={[styles.promptCard, shadow.soft]}>
          <MathText content={question.prompt} fontSize={17} />
        </View>

        {question.options.map((opt, idx) => (
          <QuizOption
            key={opt.id}
            option={opt}
            letter={LETTERS[idx] ?? String(idx + 1)}
            state={getState(opt.id)}
            disabled={checked}
            onPress={() => onSelect(opt.id)}
          />
        ))}

        {checked && selectedOption ? (
          <ExplanationCard
            isCorrect={isCorrect}
            explanation={selectedOption.explanation}
            correctAnswer={!isCorrect ? correctOption?.text : undefined}
          />
        ) : null}

        {!checked ? (
          <TouchableOpacity
            activeOpacity={0.9}
            disabled={!selectedId}
            onPress={onCheck}
            style={[!selectedId ? null : shadow.medium, { marginTop: 18 }]}
          >
            <LinearGradient
              colors={
                selectedId
                  ? theme.gradient
                  : [colors.borderStrong, colors.borderStrong]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
              <Text style={styles.ctaText}>{kk.check}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={onNext}
            style={[shadow.medium, { marginTop: 18 }]}
          >
            <LinearGradient
              colors={theme.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Text style={styles.ctaText}>{isLast ? kk.finish : kk.next}</Text>
              <Ionicons
                name={isLast ? 'flag' : 'arrow-forward'}
                size={20}
                color="#fff"
              />
            </LinearGradient>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    padding: 16,
  },
  progressBarWrap: {
    height: 6,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  counterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  promptCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

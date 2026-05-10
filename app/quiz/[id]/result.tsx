import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTopic } from '../../../content/topics';
import { kk } from '../../../i18n/kk';
import { colors, getTopicTheme, shadow } from '../../../theme/colors';

export default function ResultScreen() {
  const { id, correct, total } = useLocalSearchParams<{
    id: string;
    correct: string;
    total: string;
  }>();
  const router = useRouter();
  const topic = getTopic(String(id));
  const theme = getTopicTheme(String(id));

  const correctN = Number(correct) || 0;
  const totalN = Number(total) || 0;
  const ratio = totalN > 0 ? correctN / totalN : 0;
  const percent = Math.round(ratio * 100);

  const tier: 'great' | 'good' | 'retry' =
    ratio >= 0.8 ? 'great' : ratio >= 0.6 ? 'good' : 'retry';

  const config = {
    great: {
      emoji: '🎉',
      icon: 'trophy' as const,
      title: 'Керемет жетістік!',
      subtitle: kk.resultGreat,
      gradient: ['#F59E0B', '#F43F5E'] as [string, string],
      chipBg: '#FEF3C7',
      chipColor: '#B45309',
    },
    good: {
      emoji: '👍',
      icon: 'thumbs-up' as const,
      title: 'Жаман емес!',
      subtitle: kk.resultGood,
      gradient: theme.gradient,
      chipBg: theme.tint,
      chipColor: theme.gradient[0],
    },
    retry: {
      emoji: '📚',
      icon: 'book' as const,
      title: 'Тағы тырысайық',
      subtitle: kk.resultTryAgain,
      gradient: ['#6366F1', '#0EA5E9'] as [string, string],
      chipBg: '#E0E7FF',
      chipColor: '#4338CA',
    },
  }[tier];

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: kk.resultTitle,
          headerStyle: { backgroundColor: config.gradient[0] },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />

      <LinearGradient
        colors={config.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.trophyCircle}>
          <Ionicons name={config.icon} size={56} color="#fff" />
        </View>
        <Text style={styles.percent}>{percent}%</Text>
        <Text style={styles.title}>{config.title}</Text>
      </LinearGradient>

      <View style={styles.body}>
        <View style={[styles.scoreCard, shadow.soft]}>
          <View style={styles.scoreRow}>
            <View style={styles.scoreBlock}>
              <Text style={styles.scoreValue}>{correctN}</Text>
              <Text style={styles.scoreLabel}>Дұрыс</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreBlock}>
              <Text style={[styles.scoreValue, { color: colors.danger }]}>
                {totalN - correctN}
              </Text>
              <Text style={styles.scoreLabel}>Қате</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreBlock}>
              <Text style={[styles.scoreValue, { color: colors.textSecondary }]}>
                {totalN}
              </Text>
              <Text style={styles.scoreLabel}>Барлығы</Text>
            </View>
          </View>
        </View>

        <Text style={styles.feedback}>{config.subtitle}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              topic ? router.replace(`/quiz/${topic.id}`) : router.back()
            }
            style={shadow.medium}
          >
            <LinearGradient
              colors={theme.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btnPrimary}
            >
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.btnPrimaryText}>{kk.retry}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSecondary}
            activeOpacity={0.85}
            onPress={() => router.replace('/')}
          >
            <Ionicons name="home-outline" size={20} color={colors.textPrimary} />
            <Text style={styles.btnSecondaryText}>{kk.backToTopics}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  trophyCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  percent: {
    color: '#fff',
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: -2,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 4,
  },
  body: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  scoreCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 18,
    marginTop: -24,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreBlock: {
    flex: 1,
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.success,
  },
  scoreLabel: {
    fontSize: 12,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '600',
    marginTop: 2,
  },
  scoreDivider: {
    width: 1,
    backgroundColor: colors.border,
    alignSelf: 'stretch',
    marginVertical: 4,
  },
  feedback: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  actions: {
    marginTop: 20,
  },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
    marginBottom: 10,
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  btnSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  btnSecondaryText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
});

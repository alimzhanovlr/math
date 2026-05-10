import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { topics } from '../../content/topics';
import { useProgress } from '../../hooks/useProgress';
import { kk } from '../../i18n/kk';
import { colors, getTopicTheme, shadow } from '../../theme/colors';

export default function ProgressScreen() {
  const { progress, reset } = useProgress();

  const entries = topics.map((t) => ({ topic: t, p: progress[t.id] }));
  const hasAny = entries.some((e) => e.p && e.p.attempts > 0);
  const completed = entries.filter((e) => e.p?.completed).length;
  const totalAttempts = entries.reduce((s, e) => s + (e.p?.attempts ?? 0), 0);
  const avgScore =
    hasAny
      ? Math.round(
          (entries.reduce((s, e) => s + (e.p?.bestScore ?? 0), 0) /
            entries.filter((e) => e.p?.attempts).length) *
            100,
        )
      : 0;

  const confirmReset = () => {
    Alert.alert(kk.resetConfirmTitle, kk.resetConfirmMessage, [
      { text: kk.cancel, style: 'cancel' },
      { text: kk.confirm, style: 'destructive', onPress: () => reset() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#10B981', '#0EA5E9']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <Ionicons name="stats-chart" size={24} color="#fff" />
          <Text style={styles.heroTitle}>{kk.progressHeading}</Text>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{completed}</Text>
              <Text style={styles.heroStatLabel}>Аяқталды</Text>
            </View>
            <View style={styles.heroStatDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{totalAttempts}</Text>
              <Text style={styles.heroStatLabel}>Әрекеттер</Text>
            </View>
            <View style={styles.heroStatDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{avgScore}%</Text>
              <Text style={styles.heroStatLabel}>Орташа</Text>
            </View>
          </View>
        </LinearGradient>

        {!hasAny ? (
          <View style={[styles.empty, shadow.soft]}>
            <Text style={styles.emptyEmoji}>🚀</Text>
            <Text style={styles.emptyText}>{kk.progressEmpty}</Text>
          </View>
        ) : (
          entries.map(({ topic, p }) => {
            const theme = getTopicTheme(topic.id);
            const ratio = p?.bestScore ?? 0;
            return (
              <View key={topic.id} style={[styles.row, shadow.soft]}>
                <LinearGradient
                  colors={theme.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.rowIcon}
                >
                  <Text style={styles.rowEmoji}>{theme.emoji}</Text>
                </LinearGradient>
                <View style={styles.rowText}>
                  <Text style={styles.topicTitle}>{topic.titleKk}</Text>
                  <Text style={styles.topicMeta}>
                    {p && p.attempts > 0
                      ? `${p.attempts} әрекет · ең жақсысы ${Math.round(
                          ratio * 100,
                        )}%`
                      : kk.notStarted}
                  </Text>
                  {p && p.attempts > 0 ? (
                    <View style={styles.bar}>
                      <LinearGradient
                        colors={theme.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.barFill, { width: `${ratio * 100}%` }]}
                      />
                    </View>
                  ) : null}
                </View>
                {p?.completed ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={26}
                    color={colors.success}
                  />
                ) : p && p.attempts > 0 ? (
                  <Ionicons name="time" size={26} color={colors.warning} />
                ) : (
                  <Ionicons
                    name="lock-closed"
                    size={22}
                    color={colors.textMuted}
                  />
                )}
              </View>
            );
          })
        )}

        {hasAny ? (
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={confirmReset}
            activeOpacity={0.85}
          >
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
            <Text style={styles.resetBtnText}>{kk.resetProgress}</Text>
          </TouchableOpacity>
        ) : null}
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
    paddingBottom: 30,
  },
  hero: {
    padding: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 20,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 18,
  },
  heroStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 16,
    padding: 12,
  },
  heroStat: {
    flex: 1,
    alignItems: 'center',
  },
  heroStatValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },
  heroStatLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  heroStatDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 4,
  },
  empty: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowEmoji: {
    fontSize: 22,
  },
  rowText: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  topicMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  bar: {
    height: 5,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.danger + '66',
    backgroundColor: '#fff',
  },
  resetBtnText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '600',
  },
});

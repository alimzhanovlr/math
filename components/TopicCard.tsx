import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Topic } from '../content/types';
import { TopicProgress } from '../hooks/useProgress';
import { kk } from '../i18n/kk';
import { colors, getTopicTheme, shadow } from '../theme/colors';

interface Props {
  topic: Topic;
  progress?: TopicProgress;
  onPress: () => void;
}

export function TopicCard({ topic, progress, onPress }: Props) {
  const theme = getTopicTheme(topic.id);
  const hasAttempts = !!progress && progress.attempts > 0;
  const completed = !!progress?.completed;

  return (
    <TouchableOpacity activeOpacity={0.88} onPress={onPress} style={[styles.wrapper, shadow.soft]}>
      <View style={styles.row}>
        <LinearGradient
          colors={theme.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          <Text style={styles.iconEmoji}>{theme.emoji}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.title}>{topic.titleKk}</Text>
          <Text style={styles.summary} numberOfLines={2}>
            {topic.summaryKk}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.metaChip}>
              <Ionicons name="help-circle-outline" size={14} color={colors.textSecondary} />
              <Text style={styles.metaText}>{topic.questions.length} сұрақ</Text>
            </View>
            {hasAttempts ? (
              <View
                style={[
                  styles.metaChip,
                  { backgroundColor: completed ? colors.successBg : colors.warningBg },
                ]}
              >
                <Ionicons
                  name={completed ? 'checkmark-circle' : 'time-outline'}
                  size={14}
                  color={completed ? colors.successDark : colors.warning}
                />
                <Text
                  style={[
                    styles.metaText,
                    {
                      color: completed ? colors.successDark : colors.warning,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {Math.round(progress!.bestScore * 100)}%
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color={colors.textMuted}
          style={styles.chevron}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconEmoji: {
    fontSize: 28,
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  summary: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  metaText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  chevron: {
    marginLeft: 6,
  },
});

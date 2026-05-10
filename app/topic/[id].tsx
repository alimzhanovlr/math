import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MathText } from '../../components/MathText';
import { getTopic } from '../../content/topics';
import { kk } from '../../i18n/kk';
import { colors, getTopicTheme, shadow } from '../../theme/colors';

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const topic = getTopic(String(id));

  if (!topic) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <Text style={styles.notFound}>Тақырып табылмады</Text>
      </SafeAreaView>
    );
  }

  const theme = getTopicTheme(topic.id);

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
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={theme.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>{theme.emoji}</Text>
          </View>
          <Text style={styles.heroTitle}>{topic.titleKk}</Text>
          <Text style={styles.heroSummary}>{topic.summaryKk}</Text>
        </LinearGradient>

        <View style={styles.sectionHeader}>
          <Ionicons name="document-text-outline" size={18} color={colors.textSecondary} />
          <Text style={styles.sectionLabel}>{kk.conspectTitle}</Text>
        </View>

        {topic.notes.map((note, idx) => (
          <View key={idx} style={[styles.noteCard, shadow.soft]}>
            <View style={[styles.noteNumber, { backgroundColor: theme.tint }]}>
              <Text style={[styles.noteNumberText, { color: theme.gradient[0] }]}>
                {idx + 1}
              </Text>
            </View>
            <Text style={styles.noteHeading}>{note.heading}</Text>
            <MathText content={note.body} fontSize={15} />
          </View>
        ))}

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push(`/quiz/${topic.id}`)}
          style={shadow.medium}
        >
          <LinearGradient
            colors={theme.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cta}
          >
            <Ionicons name="play-circle" size={22} color="#fff" />
            <Text style={styles.ctaText}>{kk.goToTest}</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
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
    paddingBottom: 40,
  },
  notFound: {
    fontSize: 18,
    color: colors.textSecondary,
    padding: 20,
  },
  hero: {
    paddingHorizontal: 22,
    paddingVertical: 28,
    marginBottom: 20,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  heroEmoji: {
    fontSize: 30,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  heroSummary: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  noteCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  noteNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  noteNumberText: {
    fontSize: 14,
    fontWeight: '800',
  },
  noteHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
    marginHorizontal: 16,
    marginTop: 8,
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar, Image } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { fonts, colors, type, spacing, radius, button as buttonTokens } from '../constants/tokens';

const FILTERS = ['Tonight', 'Tomorrow', 'This week'] as const;

type Props = {
  onStartImpromptu?: () => void;
  onBrowseThisWeek?: () => void;
};

export default function FeedEmptyStateScreen({ onStartImpromptu, onBrowseThisWeek }: Props) {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<string>(FILTERS[0]);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" translucent />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Impromptu</Text>
        <View style={styles.avatar}>
          <Feather name="user" size={18} color={colors.text} />
        </View>
      </View>

      {/* Filter pills */}
      <View style={styles.filters}>
        {FILTERS.map((label) => (
          <Pressable
            key={label}
            onPress={() => setActiveFilter(label)}
            style={[styles.pill, activeFilter === label && styles.pillActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: activeFilter === label }}
          >
            <Text style={[styles.pillText, activeFilter === label && styles.pillTextActive]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Empty state content */}
      <View style={styles.content}>
        <Feather name="coffee" size={64} color={colors.mustard} />

        <Text style={styles.headline}>Nothing tonight · yet</Text>

        <Text style={styles.body}>
          No one near you has started an impromptu for tonight. Be the first, or widen your radius.
        </Text>

        <Pressable
          onPress={onStartImpromptu}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Start an impromptu"
        >
          <Text style={styles.ctaLabel}>Start an impromptu</Text>
        </Pressable>

        <Pressable onPress={onBrowseThisWeek} accessibilityRole="link">
          <Text style={styles.secondaryLink}>Browse this week instead</Text>
        </Pressable>

        <Text style={styles.footer}>
          or open your radius — you're only looking within 2 miles
        </Text>
      </View>

      <View style={{ height: insets.bottom + spacing.xl }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    ...type.section,
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  avatar: {
    width: spacing.xxxl,
    height: spacing.xxxl,
    borderRadius: spacing.xxxl / 2,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Filters
  filters: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  pill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  pillActive: {
    backgroundColor: colors.mustard,
  },
  pillText: {
    ...type.body,
    fontFamily: fonts.medium,
    color: colors.muted,
  },
  pillTextActive: {
    color: colors.bg,
  },

  // Empty state
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  headline: {
    ...type.title,
    fontFamily: fonts.semibold,
    color: colors.text,
    marginTop: spacing.xxl,
    textAlign: 'center',
  },
  body: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
  },
  cta: {
    height: buttonTokens.primaryHeight,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  ctaPressed: {
    backgroundColor: colors.primaryPressed,
    transform: [{ scale: 0.97 }],
  },
  ctaLabel: {
    ...type.button,
    fontFamily: fonts.medium,
    color: colors.text,
  },
  secondaryLink: {
    ...type.body,
    fontFamily: fonts.medium,
    color: colors.text,
    marginTop: spacing.lg,
  },
  footer: {
    ...type.meta,
    fontFamily: fonts.regular,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});

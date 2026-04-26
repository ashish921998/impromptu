import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { colors, type, spacing, radius, button, fonts, icon } from '../constants/tokens';
import { useMeetup } from '../hooks/useMeetup';

type Props = {
  meetupId: string;
  onBack?: () => void;
  onSendRequest?: () => void;
};

export default function RequestToJoinScreen({ meetupId, onBack, onSendRequest }: Props) {
  const { data: meetup } = useMeetup(meetupId);

  const insets = useSafeAreaInsets();
  const [soloGuest, setSoloGuest] = useState(true);

  if (!meetup) return <View style={styles.root} />;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={spacing.sm} accessibilityRole="button" accessibilityLabel="Go back">
          <Feather name="chevron-left" size={icon.tabBar} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Request to Join</Text>
        <View style={{ width: icon.tabBar }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: spacing.xxxl }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Event summary card */}
        <View style={styles.summaryCard}>
          <Image source={{ uri: meetup.host.avatarUri }} style={styles.hostAvatar} />
          <View style={styles.summaryText}>
            <Text style={styles.summaryTitle}>{meetup.title}</Text>
            <Text style={styles.summarySubtitle}>{meetup.host.name} hosts</Text>
          </View>
        </View>

        {/* Why do you want to join */}
        <Text style={styles.label}>WHY DO YOU WANT TO JOIN?</Text>
        <TextInput
          style={styles.textInput}
          placeholder={`Tell ${meetup.host.name.split(' ')[0]} about yourself...`}
          placeholderTextColor={colors.muted}
          multiline
          textAlignVertical="top"
        />

        {/* How did you hear */}
        <Text style={styles.label}>HOW DID YOU HEAR ABOUT THIS?</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Word of mouth, social media, etc."
          placeholderTextColor={colors.muted}
          multiline
          textAlignVertical="top"
        />

        {/* Bring anyone */}
        <Text style={styles.label}>WILL YOU BRING ANYONE?</Text>
        <View style={styles.guestRow}>
          <Pressable
            style={[styles.guestOption, soloGuest && styles.guestOptionSelected]}
            onPress={() => setSoloGuest(true)}
            accessibilityRole="button"
          >
            {soloGuest && (
              <Feather name="check-circle" size={icon.row} color={colors.mustard} />
            )}
            <Text style={[styles.guestText, soloGuest && styles.guestTextSelected]}>
              Just me
            </Text>
          </Pressable>

          <Pressable
            style={[styles.guestOption, !soloGuest && styles.guestOptionSelected]}
            onPress={() => setSoloGuest(false)}
            accessibilityRole="button"
          >
            {!soloGuest && (
              <Feather name="check-circle" size={icon.row} color={colors.mustard} />
            )}
            <Text style={[styles.guestText, !soloGuest && styles.guestTextSelected]}>
              Plus one
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom fixed area */}
      <View style={[styles.bottomWrap, { paddingBottom: insets.bottom + spacing.xl }]}>
        <Text style={styles.infoText}>
          {meetup.host.name.split(' ')[0]} reviews each request personally. You'll hear back
          within a few hours.
        </Text>
        <Pressable
          onPress={onSendRequest}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Send request to join"
        >
          <Feather name="lock" size={icon.meta} color={colors.text} />
          <Text style={styles.ctaLabel}>Send Request</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    ...type.section,
    color: colors.text,
    fontFamily: fonts.semibold,
  },

  scroll: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },

  /* Event summary card */
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.input,
    padding: spacing.lg,
    marginBottom: spacing.xxl,
  },
  hostAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.muted,
  },
  summaryText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  summaryTitle: {
    ...type.sectionSmall,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  summarySubtitle: {
    ...type.meta,
    color: colors.muted,
    fontFamily: fonts.regular,
    marginTop: spacing.xs,
  },

  /* Labels */
  label: {
    ...type.label,
    color: colors.mustard,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },

  /* Text inputs */
  textInput: {
    backgroundColor: colors.card,
    borderRadius: radius.input,
    padding: spacing.lg,
    color: colors.text,
    fontFamily: fonts.regular,
    ...type.body,
    minHeight: 88,
  },

  /* Guest toggle */
  guestRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  guestOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: button.inCardHeight,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
  },
  guestOptionSelected: {
    borderColor: colors.aqua,
  },
  guestText: {
    ...type.body,
    color: colors.muted,
    fontFamily: fonts.medium,
  },
  guestTextSelected: {
    color: colors.text,
  },

  /* Bottom area */
  bottomWrap: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.bg,
  },
  infoText: {
    ...type.meta,
    color: colors.muted,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  cta: {
    height: button.primaryHeight,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  ctaPressed: {
    backgroundColor: colors.primaryPressed,
    transform: [{ scale: 0.97 }],
  },
  ctaLabel: {
    ...type.button,
    color: colors.text,
    fontFamily: fonts.medium,
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Switch,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { colors, type, spacing, radius, button, fonts, icon } from '../constants/tokens';

type Props = {
  onCancel?: () => void;
  onNext?: () => void;
  onCreate?: () => void;
};

export default function CreateMeetupScreen({ onCancel, onNext, onCreate }: Props) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [maxGuests, setMaxGuests] = useState(20);
  const [requireApproval, setRequireApproval] = useState(true);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onCancel} hitSlop={spacing.sm}>
          <Text style={styles.headerCancel}>Cancel</Text>
        </Pressable>
        <Text style={styles.headerTitle}>New Impromptu</Text>
        <Pressable onPress={onNext} hitSlop={spacing.sm}>
          <Text style={styles.headerNext}>Next</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Photo Upload */}
        <Text style={styles.label}>PHOTO</Text>
        <Pressable style={styles.photoCard}>
          <View style={styles.photoDashed}>
            <Feather name="camera" size={spacing.xxxl} color={colors.muted} />
            <Text style={styles.photoText}>Add cover photo</Text>
          </View>
        </Pressable>

        {/* Title */}
        <Text style={styles.label}>TITLE</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Give it a name"
          placeholderTextColor={colors.muted}
          value={title}
          onChangeText={setTitle}
          selectionColor={colors.mustard}
        />

        {/* Time */}
        <Pressable style={styles.fieldRow}>
          <Feather name="clock" size={icon.row} color={colors.muted} />
          <Text style={styles.fieldRowText}>Tonight · 8:00 PM</Text>
        </Pressable>

        {/* Location */}
        <Pressable style={styles.fieldRow}>
          <Feather name="map-pin" size={icon.row} color={colors.muted} />
          <Text style={styles.fieldRowText}>Bushwick rooftop</Text>
        </Pressable>

        {/* What You'll Do */}
        <Text style={styles.label}>WHAT YOU'LL DO</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          placeholder="Describe the meetup"
          placeholderTextColor={colors.muted}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          selectionColor={colors.mustard}
        />

        {/* Max Guests */}
        <View style={styles.stepperRow}>
          <Text style={styles.stepperLabel}>MAX GUESTS</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => setMaxGuests((g) => Math.max(1, g - 1))}
              style={styles.stepperButton}
              hitSlop={spacing.xs}
            >
              <Feather name="minus" size={icon.row} color={colors.text} />
            </Pressable>
            <Text style={styles.stepperValue}>{maxGuests}</Text>
            <Pressable
              onPress={() => setMaxGuests((g) => g + 1)}
              style={styles.stepperButton}
              hitSlop={spacing.xs}
            >
              <Feather name="plus" size={icon.row} color={colors.text} />
            </Pressable>
          </View>
        </View>

        {/* Require Approval */}
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Require approval to join</Text>
          <Switch
            value={requireApproval}
            onValueChange={setRequireApproval}
            trackColor={{ false: colors.muted, true: colors.mustard }}
            thumbColor={colors.text}
          />
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.ctaWrap, { paddingBottom: insets.bottom + spacing.xl }]}>
        <Pressable
          onPress={onCreate}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Create Impromptu"
        >
          <Text style={styles.ctaLabel}>Create Impromptu</Text>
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
  headerCancel: {
    ...type.body,
    color: colors.text,
    fontFamily: fonts.regular,
  },
  headerTitle: {
    ...type.section,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  headerNext: {
    ...type.body,
    fontWeight: '500',
    color: colors.mustard,
    fontFamily: fonts.medium,
  },

  /* Scroll */
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },

  /* Labels */
  label: {
    ...type.label,
    color: colors.muted,
    textTransform: 'uppercase',
    fontFamily: fonts.medium,
    marginBottom: spacing.sm,
    marginTop: spacing.xl,
  },

  /* Photo */
  photoCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoDashed: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.muted,
    borderRadius: radius.input,
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoText: {
    ...type.body,
    color: colors.muted,
    fontFamily: fonts.regular,
    marginTop: spacing.sm,
  },

  /* Text Inputs */
  textInput: {
    backgroundColor: colors.card,
    borderRadius: radius.input,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...type.body,
    color: colors.text,
    fontFamily: fonts.regular,
  },
  textArea: {
    minHeight: 100,
  },

  /* Field Rows (Time, Location) */
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.input,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  fieldRowText: {
    ...type.body,
    color: colors.text,
    fontFamily: fonts.regular,
  },

  /* Stepper */
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
  stepperLabel: {
    ...type.label,
    color: colors.muted,
    textTransform: 'uppercase',
    fontFamily: fonts.medium,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepperButton: {
    backgroundColor: colors.card,
    borderRadius: radius.inCardButton,
    width: button.inCardHeight,
    height: button.inCardHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    ...type.body,
    color: colors.text,
    fontFamily: fonts.medium,
    fontWeight: '500',
    minWidth: spacing.xxl,
    textAlign: 'center',
  },

  /* Toggle */
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
  toggleLabel: {
    ...type.body,
    color: colors.text,
    fontFamily: fonts.regular,
  },

  /* CTA */
  ctaWrap: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.bg,
  },
  cta: {
    height: button.primaryHeight,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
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

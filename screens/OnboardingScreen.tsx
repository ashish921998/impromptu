import React from 'react';
import { View, Text, StyleSheet, Pressable, ImageBackground, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, type, spacing, radius, button, fonts } from '../constants/tokens';

const HERO_URI = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80';

type Props = {
  onContinueWithApple?: () => void;
  onContinueWithEmail?: () => void;
};

export default function OnboardingScreen({ onContinueWithApple, onContinueWithEmail }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent />

      <ImageBackground source={{ uri: HERO_URI }} style={styles.hero} resizeMode="cover">
        <LinearGradient
          colors={['transparent', colors.bg]}
          style={styles.heroGradient}
        />
      </ImageBackground>

      <View style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Text style={styles.wordmark}>impromptu</Text>
        <Text style={styles.tagline}>Small meetups, happening right now.</Text>

        <Pressable
          onPress={onContinueWithApple}
          style={({ pressed }) => [styles.appleButton, pressed && styles.appleButtonPressed]}
          accessibilityRole="button"
          accessibilityLabel="Continue with Apple"
        >
          <Feather name="smartphone" size={18} color={colors.text} />
          <Text style={styles.appleButtonLabel}>Continue with Apple</Text>
        </Pressable>

        <Pressable
          onPress={onContinueWithEmail}
          style={styles.emailButton}
          accessibilityRole="button"
          accessibilityLabel="Continue with email"
        >
          <Text style={styles.emailButtonLabel}>Continue with email</Text>
        </Pressable>

        <Text style={styles.footer}>
          By continuing you agree to our{' '}
          <Text style={styles.footerLink}>Terms</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },

  content: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },

  wordmark: {
    ...type.wordmark,
    fontFamily: fonts.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  tagline: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.text,
    marginBottom: spacing.xxxl,
  },

  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    width: '100%',
    height: button.primaryHeight,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    marginBottom: spacing.lg,
  },
  appleButtonPressed: {
    backgroundColor: colors.primaryPressed,
    transform: [{ scale: 0.97 }],
  },
  appleButtonLabel: {
    ...type.button,
    fontFamily: fonts.medium,
    color: colors.text,
  },

  emailButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.xl,
  },
  emailButtonLabel: {
    ...type.button,
    fontFamily: fonts.medium,
    color: colors.text,
  },

  footer: {
    ...type.meta,
    fontFamily: fonts.regular,
    color: colors.muted,
    textAlign: 'center',
  },
  footerLink: {
    textDecorationLine: 'underline',
  },
});

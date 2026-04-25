import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ImageBackground,
  Image,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, type, spacing, radius, icon, button, fonts } from '../constants/tokens';

type Attendee = { id: string; avatarUri: string };

export type MeetupDetail = {
  title: string;
  location: string;
  time: string;
  host: { name: string; avatarUri: string };
  description: string;
  heroUri: string;
  attendees: Attendee[];
  attendeeCount: number;
};

const MOCK: MeetupDetail = {
  title: 'Rooftop Jazz & Dumplings',
  location: 'Bushwick, Brooklyn',
  time: 'Tonight, 8:00 PM',
  host: { name: 'Maya Chen', avatarUri: 'https://i.pravatar.cc/80?img=47' },
  description:
    'Join us for a relaxed evening of live jazz on a cozy Bushwick rooftop, complete with hand-pulled dumplings from Hao Noodle and good company.',
  heroUri: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
  attendees: [
    { id: '1', avatarUri: 'https://i.pravatar.cc/48?img=12' },
    { id: '2', avatarUri: 'https://i.pravatar.cc/48?img=23' },
    { id: '3', avatarUri: 'https://i.pravatar.cc/48?img=33' },
    { id: '4', avatarUri: 'https://i.pravatar.cc/48?img=44' },
    { id: '5', avatarUri: 'https://i.pravatar.cc/48?img=53' },
  ],
  attendeeCount: 17,
};

type Props = { meetup?: MeetupDetail; onRequestToJoin?: () => void; onBack?: () => void };

export default function MeetupDetailScreen({ meetup = MOCK, onRequestToJoin, onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent />

      {onBack && (
        <Pressable
          onPress={onBack}
          style={[styles.backButton, { top: insets.top + spacing.sm }]}
          hitSlop={spacing.sm}
        >
          <Feather name="chevron-left" size={icon.tabBar} color={colors.text} />
        </Pressable>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: spacing.xxxl + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground source={{ uri: meetup.heroUri }} style={styles.hero}>
          <LinearGradient
            colors={['transparent', colors.bg]}
            style={styles.heroGradient}
          />
          <Text style={styles.heroLabel}>IMPROMPTU</Text>
        </ImageBackground>

        <View style={styles.card}>
          <Text style={styles.title}>{meetup.title}</Text>

          <View style={styles.infoRow}>
            <Feather name="map-pin" size={icon.row} color={colors.muted} />
            <Text style={styles.infoText}>{meetup.location}</Text>
          </View>
          <View style={styles.infoRow}>
            <Feather name="clock" size={icon.row} color={colors.muted} />
            <Text style={styles.infoText}>{meetup.time}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.label}>HOSTED BY</Text>
          <View style={styles.host}>
            <Image source={{ uri: meetup.host.avatarUri }} style={styles.hostAvatar} />
            <Text style={styles.hostName}>{meetup.host.name}</Text>
          </View>

          <Text style={styles.description}>{meetup.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>ATTENDEES · {meetup.attendeeCount} GOING</Text>
          <View style={styles.attendees}>
            <View style={styles.avatarStack}>
              {meetup.attendees.map((a, i) => (
                <Image
                  key={a.id}
                  source={{ uri: a.avatarUri }}
                  style={[styles.stackedAvatar, { marginLeft: i === 0 ? 0 : -6 }]}
                />
              ))}
            </View>
            <Text style={styles.attendeesCount}>
              +{meetup.attendeeCount - meetup.attendees.length} going
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.ctaWrap, { paddingBottom: insets.bottom + spacing.xl }]}>
        <Pressable
          onPress={onRequestToJoin}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Request to join this meetup"
        >
          <Text style={styles.ctaLabel}>Request to Join</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },

  hero: {
    height: 360,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: spacing.xl,
    zIndex: 10,
    width: spacing.xxxl,
    height: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 180,
  },
  heroLabel: {
    ...type.label,
    color: colors.text,
    marginBottom: spacing.xxl,
    letterSpacing: 3,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    marginHorizontal: spacing.xl,
    marginTop: -spacing.xxxl,
    padding: spacing.xxl,
  },

  title: {
    ...type.title,
    color: colors.text,
    marginBottom: spacing.lg,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: spacing.sm,
  },
  infoText: {
    ...type.body,
    color: colors.text,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md + 2,
  },

  label: {
    ...type.label,
    color: colors.muted,
    marginBottom: spacing.sm + 2,
    textTransform: 'uppercase',
  },

  host: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  hostAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.muted },
  hostName: { ...type.body, color: colors.text, fontWeight: '500' },

  description: { ...type.body, color: colors.muted, marginTop: spacing.md + 2 },

  attendees: { flexDirection: 'row', alignItems: 'center' },
  avatarStack: { flexDirection: 'row' },
  stackedAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.card,
    backgroundColor: colors.muted,
  },
  attendeesCount: {
    ...type.meta,
    color: colors.muted,
    marginLeft: spacing.sm,
    fontStyle: 'italic',
  },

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
  ctaPressed: { backgroundColor: colors.primaryPressed, transform: [{ scale: 0.97 }] },
  ctaLabel: { ...type.button, color: colors.text },
});

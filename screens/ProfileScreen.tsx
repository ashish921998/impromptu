import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { colors, type, spacing, radius, fonts, icon } from '../constants/tokens';
import { useUserProfile } from '../hooks/useUserProfile';
import { useMeetups } from '../hooks/useMeetups';

type Props = {
  onMeetupPress?: (meetupId: string) => void;
  onSettingsPress?: () => void;
};

export default function ProfileScreen({ onMeetupPress, onSettingsPress }: Props) {
  const insets = useSafeAreaInsets();
  const { data: profile } = useUserProfile();
  const { data: meetups } = useMeetups();

  if (!profile) return <View style={styles.root} />;

  const upcomingMeetup = meetups[0];
  const hostedMeetups = meetups.slice(0, 3);

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: spacing.xxxl + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
          <View style={styles.headerSpacer} />
          <Text style={styles.headerTitle}>Profile</Text>
          <Pressable onPress={onSettingsPress} hitSlop={spacing.sm}>
            <Feather name="settings" size={icon.row} color={colors.aqua} />
          </Pressable>
        </View>

        <View style={styles.content}>
          {/* Profile header */}
          <View style={styles.profileRow}>
            <Image
              source={{ uri: profile.avatarUri }}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileLocation}>
                Host · {profile.location}
              </Text>
              {profile.isAdmin && (
                <View style={styles.adminBadge}>
                  <Text style={styles.adminBadgeText}>Admin</Text>
                </View>
              )}
            </View>
          </View>

          {/* Stats card */}
          <View style={styles.statsCard}>
            <View style={styles.statCol}>
              <Text style={styles.statValue}>{profile.stats.hosted}</Text>
              <Text style={styles.statLabel}>Hosted</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCol}>
              <Text style={styles.statValue}>{profile.stats.attended}</Text>
              <Text style={styles.statLabel}>Attended</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCol}>
              <View style={styles.ratingRow}>
                <Text style={styles.statValue}>{profile.stats.rating}</Text>
                <Feather
                  name="star"
                  size={icon.meta}
                  color={colors.mustard}
                  style={{ marginLeft: spacing.xs }}
                />
              </View>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>

          {/* Upcoming */}
          {upcomingMeetup && (
            <>
              <Text style={styles.sectionLabel}>UPCOMING</Text>
              <Pressable
                style={styles.upcomingCard}
                onPress={() => onMeetupPress?.(upcomingMeetup.id)}
              >
                <Image
                  source={{ uri: upcomingMeetup.heroUri }}
                  style={styles.upcomingThumb}
                />
                <View style={styles.upcomingInfo}>
                  <Text style={styles.upcomingTitle} numberOfLines={2}>
                    {upcomingMeetup.title}
                  </Text>
                  <Text style={styles.upcomingMeta}>
                    Tonight · {upcomingMeetup.attendeeCount} going
                  </Text>
                </View>
                <Feather name="chevron-right" size={icon.row} color={colors.muted} />
              </Pressable>
            </>
          )}

          {/* Hosted by you */}
          <Text style={styles.sectionLabel}>
            HOSTED BY YOU · {hostedMeetups.length}
          </Text>
        </View>

        {/* Horizontal scroll of hosted thumbnails */}
        <FlatList
          data={hostedMeetups}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hostedList}
          renderItem={({ item }) => (
            <Pressable onPress={() => onMeetupPress?.(item.id)}>
              <Image
                source={{ uri: item.heroUri }}
                style={styles.hostedThumb}
              />
            </Pressable>
          )}
        />
      </ScrollView>
    </View>
  );
}

const AVATAR_SIZE = 72;
const AVATAR_BORDER = 3;
const UPCOMING_THUMB = 64;
const HOSTED_THUMB = 80;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  headerSpacer: { width: icon.row },
  headerTitle: {
    ...type.section,
    color: colors.text,
    fontFamily: fonts.semibold,
  },

  content: {
    paddingHorizontal: spacing.xl,
  },

  // Profile header
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxl,
    gap: spacing.lg,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: AVATAR_BORDER,
    borderColor: colors.mustard,
    backgroundColor: colors.muted,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    ...type.title,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  profileLocation: {
    ...type.body,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  adminBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginTop: spacing.sm,
  },
  adminBadgeText: {
    ...type.meta,
    color: colors.text,
    fontFamily: fonts.medium,
  },

  // Stats card
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    marginTop: spacing.xxl,
    paddingVertical: spacing.lg,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  statValue: {
    ...type.section,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  statLabel: {
    ...type.meta,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Section label
  sectionLabel: {
    ...type.label,
    color: colors.text,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },

  // Upcoming card
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.md,
  },
  upcomingThumb: {
    width: UPCOMING_THUMB,
    height: UPCOMING_THUMB,
    borderRadius: spacing.sm,
    backgroundColor: colors.muted,
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingTitle: {
    ...type.sectionSmall,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  upcomingMeta: {
    ...type.meta,
    color: colors.muted,
    marginTop: spacing.xs,
  },

  // Hosted thumbnails
  hostedList: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  hostedThumb: {
    width: HOSTED_THUMB,
    height: HOSTED_THUMB,
    borderRadius: radius.input,
    backgroundColor: colors.muted,
  },
});

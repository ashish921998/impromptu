import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  Pressable,
  Image,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { fonts, colors, type, spacing, radius, button } from '../constants/tokens';
import type { Meetup } from '../lib/models';
import { useMeetups } from '../hooks/useMeetups';
import { useUserProfile } from '../hooks/useUserProfile';

const FILTERS = ['Tonight', 'This week', 'Nearby', 'Hosted'] as const;

type Props = {
  onMeetupPress?: (meetupId: string) => void;
  onCreatePress?: () => void;
  onProfilePress?: () => void;
};

function AvatarStack({ attendees }: { attendees: Meetup['attendees'] }) {
  const visible = attendees.slice(0, 4);
  return (
    <View style={styles.avatarStack}>
      {visible.map((a, i) => (
        <Image
          key={a.id}
          source={{ uri: a.avatarUri }}
          style={[styles.stackedAvatar, { marginLeft: i === 0 ? 0 : -spacing.sm }]}
        />
      ))}
    </View>
  );
}

function FeaturedCard({
  meetup,
  onPress,
}: {
  meetup: Meetup;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.featuredCard}
      accessibilityRole="button"
      accessibilityLabel={meetup.title}
    >
      <View style={styles.featuredImageWrap}>
        <Image source={{ uri: meetup.heroUri }} style={styles.featuredImage} />
        <View style={styles.featuredAvatarStack}>
          <AvatarStack attendees={meetup.attendees} />
        </View>
      </View>
      <View style={styles.featuredContent}>
        <Text style={styles.featuredTitle} numberOfLines={2}>
          {meetup.title}
        </Text>
        <Text style={styles.metaText} numberOfLines={1}>
          {meetup.time} · {meetup.distance}
        </Text>
        <Text style={styles.joinText}>Join</Text>
      </View>
    </Pressable>
  );
}

function StandardCard({
  meetup,
  onPress,
}: {
  meetup: Meetup;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.standardCard}
      accessibilityRole="button"
      accessibilityLabel={meetup.title}
    >
      <Image source={{ uri: meetup.heroUri }} style={styles.standardImage} />
      <View style={styles.standardContent}>
        <Text style={styles.standardTitle} numberOfLines={1}>
          {meetup.title}
        </Text>
        <Text style={styles.metaText} numberOfLines={1}>
          {meetup.time} · {meetup.distance}
        </Text>
      </View>
      <Text style={styles.joinText}>Join</Text>
    </Pressable>
  );
}

export default function FeedScreen({
  onMeetupPress,
  onCreatePress,
  onProfilePress,
}: Props) {
  const insets = useSafeAreaInsets();
  const { data: meetups } = useMeetups();
  const { data: profile } = useUserProfile();
  const [activeFilter, setActiveFilter] = useState<string>(FILTERS[0]);

  const renderItem = ({ item, index }: { item: Meetup; index: number }) => {
    if (index === 0) {
      return (
        <FeaturedCard
          meetup={item}
          onPress={() => onMeetupPress?.(item.id)}
        />
      );
    }
    return (
      <StandardCard
        meetup={item}
        onPress={() => onMeetupPress?.(item.id)}
      />
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Text style={styles.wordmark}>Impromptu</Text>
        <Pressable onPress={onProfilePress} accessibilityRole="button" accessibilityLabel="Profile">
          <Image
            source={{ uri: profile?.avatarUri ?? '' }}
            style={styles.profileAvatar}
          />
        </Pressable>
      </View>

      {/* Filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContent}
        style={styles.filtersScroll}
      >
        {FILTERS.map((filter) => {
          const isActive = filter === activeFilter;
          return (
            <Pressable
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.pill,
                isActive ? styles.pillActive : styles.pillInactive,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  isActive ? styles.pillTextActive : styles.pillTextInactive,
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Meetup list */}
      <FlatList
        data={meetups}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + spacing.xxxl + button.fabSize },
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* FAB */}
      <Pressable
        onPress={onCreatePress}
        style={[styles.fab, { bottom: insets.bottom + spacing.xxl }]}
        accessibilityRole="button"
        accessibilityLabel="Create meetup"
      >
        <Feather name="plus" size={spacing.xxl} color={colors.text} />
      </Pressable>
    </View>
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
    paddingBottom: spacing.md,
  },
  wordmark: {
    ...type.section,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
  profileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.muted,
  },

  // Filters
  filtersScroll: {
    flexGrow: 0,
  },
  filtersContent: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  pill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  pillActive: {
    backgroundColor: colors.mustard,
  },
  pillInactive: {
    backgroundColor: colors.card,
  },
  pillText: {
    ...type.button,
    fontFamily: fonts.medium,
  },
  pillTextActive: {
    color: colors.bg,
  },
  pillTextInactive: {
    color: colors.text,
  },

  // List
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  separator: {
    height: spacing.md,
  },

  // Featured card
  featuredCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  featuredImageWrap: {
    width: 120,
    position: 'relative',
  },
  featuredImage: {
    width: 120,
    height: '100%',
    borderTopLeftRadius: radius.card,
    borderBottomLeftRadius: radius.card,
  },
  featuredAvatarStack: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
  },
  featuredContent: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  featuredTitle: {
    ...type.sectionSmall,
    color: colors.text,
    fontFamily: fonts.semibold,
    marginBottom: spacing.xs,
  },

  // Standard card
  standardCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  standardImage: {
    width: 64,
    height: 64,
    borderRadius: spacing.sm,
    backgroundColor: colors.muted,
  },
  standardContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  standardTitle: {
    ...type.sectionSmall,
    color: colors.text,
    fontFamily: fonts.semibold,
    marginBottom: spacing.xs,
  },

  // Shared
  metaText: {
    ...type.meta,
    color: colors.muted,
    fontFamily: fonts.regular,
  },
  joinText: {
    ...type.button,
    color: colors.mustard,
    fontFamily: fonts.medium,
  },

  // Avatar stack
  avatarStack: {
    flexDirection: 'row',
  },
  stackedAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.card,
    backgroundColor: colors.muted,
  },

  // FAB
  fab: {
    position: 'absolute',
    right: spacing.xl,
    width: button.fabSize,
    height: button.fabSize,
    borderRadius: button.fabSize / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

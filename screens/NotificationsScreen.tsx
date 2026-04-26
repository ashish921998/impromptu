import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { colors, type, spacing, radius, fonts, icon } from '../constants/tokens';
import type { Notification as AppNotification } from '../lib/models';
import { useNotifications } from '../hooks/useNotifications';

const TABS = ['All', 'You', 'Hosting'] as const;

type Props = {
  onSettingsPress?: () => void;
};

function BadgeIcon({ notificationType }: { notificationType: AppNotification['type'] }) {
  switch (notificationType) {
    case 'approved':
    case 'you_approved':
      return (
        <View style={[styles.badge, { backgroundColor: colors.aqua, borderRadius: icon.badge / 2 }]}>
          <Feather name="check" size={8} color={colors.text} />
        </View>
      );
    case 'new_meetup':
      return (
        <View style={[styles.badge, { backgroundColor: colors.primary, borderRadius: icon.badge / 2 }]}>
          <Feather name="arrow-up" size={8} color={colors.text} />
        </View>
      );
    case 'note':
      return (
        <View style={[styles.badge, { backgroundColor: colors.card, borderRadius: spacing.xs }]}>
          <Feather name="message-circle" size={8} color={colors.aqua} />
        </View>
      );
    case 'rsvp':
      return (
        <View style={[styles.badge, { backgroundColor: colors.card, borderRadius: spacing.xs }]}>
          <Feather name="heart" size={8} color={colors.primary} />
        </View>
      );
  }
}

function NotificationRow({ item }: { item: AppNotification }) {
  return (
    <View style={styles.row}>
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.actor.avatarUri }} style={styles.avatar} />
        <BadgeIcon notificationType={item.type} />
      </View>

      <Text style={styles.message} numberOfLines={2}>
        {item.message}
      </Text>

      <View style={styles.rightCol}>
        <Text style={styles.timeAgo}>{item.timeAgo}</Text>
        {item.unread && <View style={styles.unreadDot} />}
      </View>
    </View>
  );
}

export default function NotificationsScreen({ onSettingsPress }: Props) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All');
  const { data: notifications } = useNotifications();

  const recentNotifications = notifications.slice(0, 4);
  const earlierNotifications = notifications.slice(4);

  const renderItem = ({ item }: { item: AppNotification }) => (
    <NotificationRow item={item} />
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activity</Text>
        <Pressable onPress={onSettingsPress} hitSlop={spacing.sm}>
          <Feather name="settings" size={icon.row} color={colors.aqua} />
        </Pressable>
      </View>

      <View style={styles.tabContainer}>
        {TABS.map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab && styles.tabActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab ? styles.tabTextActive : styles.tabTextInactive,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={recentNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxxl }}
        ListFooterComponent={
          earlierNotifications.length > 0 ? (
            <View>
              <Text style={styles.sectionDivider}>EARLIER</Text>
              {earlierNotifications.map((item) => (
                <NotificationRow key={item.id} item={item} />
              ))}
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const AVATAR_SIZE = 40;
const UNREAD_DOT_SIZE = 8;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  headerTitle: {
    ...type.title,
    color: colors.text,
    fontFamily: fonts.semibold,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.xl,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  tabActive: {
    backgroundColor: colors.card,
    // Slightly lighter highlight by layering a subtle white overlay
    shadowColor: colors.text,
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    ...type.button,
  },
  tabTextActive: {
    color: colors.text,
    fontFamily: fonts.medium,
  },
  tabTextInactive: {
    color: colors.muted,
    fontFamily: fonts.regular,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },

  avatarContainer: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: colors.muted,
  },
  badge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: icon.badge,
    height: icon.badge,
    alignItems: 'center',
    justifyContent: 'center',
  },

  message: {
    ...type.body,
    color: colors.text,
    fontFamily: fonts.regular,
    flex: 1,
  },

  rightCol: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  timeAgo: {
    ...type.meta,
    color: colors.muted,
    fontFamily: fonts.regular,
  },
  unreadDot: {
    width: UNREAD_DOT_SIZE,
    height: UNREAD_DOT_SIZE,
    borderRadius: UNREAD_DOT_SIZE / 2,
    backgroundColor: colors.primary,
  },

  sectionDivider: {
    ...type.label,
    color: colors.muted,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
  },
});

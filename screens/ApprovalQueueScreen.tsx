import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { colors, type, spacing, radius, button, fonts, icon } from '../constants/tokens';
import type { JoinRequest } from '../lib/models';
import { useJoinRequests } from '../hooks/useJoinRequests';

type Tab = 'pending' | 'approved' | 'declined';

type Props = {
  meetupId: string;
  onBack?: () => void;
};

export default function ApprovalQueueScreen({ meetupId, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>('pending');

  const { data: requests } = useJoinRequests(meetupId);
  const pendingRequests = requests.filter((r) => r.status === 'pending');
  const approvedRequests = requests.filter((r) => r.status === 'approved');
  const declinedRequests = requests.filter((r) => r.status === 'declined');

  const tabCounts: Record<Tab, number> = {
    pending: pendingRequests.length,
    approved: approvedRequests.length,
    declined: declinedRequests.length,
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'pending', label: `Pending (${tabCounts.pending})` },
    { key: 'approved', label: `Approved (${tabCounts.approved})` },
    { key: 'declined', label: `Declined (${tabCounts.declined})` },
  ];

  const filteredRequests =
    activeTab === 'pending'
      ? pendingRequests
      : activeTab === 'approved'
        ? approvedRequests
        : declinedRequests;

  const renderCard = ({ item }: { item: JoinRequest }) => (
    <View style={styles.card}>
      <View style={styles.cardProfile}>
        <Image source={{ uri: item.user.avatarUri }} style={styles.avatar} />
        <View style={styles.profileText}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.userMeta}>
            {item.user.age} · {item.user.neighborhood} · {item.user.role}
          </Text>
        </View>
      </View>

      <Text style={styles.quote}>"{item.message}"</Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Feather name="clock" size={icon.meta} color={colors.muted} />
          <Text style={styles.metaText}>{item.timeAgo}</Text>
        </View>
        <View style={styles.metaItem}>
          <Feather name="user" size={icon.meta} color={colors.muted} />
          <Text style={styles.metaText}>
            {item.bringingGuest ? '+1 guest' : 'Just me'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.declineButton,
            pressed && { opacity: 0.8 },
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Decline ${item.user.name}`}
        >
          <Text style={styles.actionLabel}>Decline</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.approveButton,
            pressed && { opacity: 0.8 },
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Approve ${item.user.name}`}
        >
          <Text style={styles.actionLabel}>Approve</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Go back">
          <Feather name="chevron-left" size={icon.row} color={colors.text} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.subtitle}>Requests · Rooftop Jazz</Text>
        <View style={styles.backPlaceholder} />
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.title}>Pending</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{tabCounts.pending} pending</Text>
        </View>
      </View>

      <View style={styles.tabRow}>
        {tabs.map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              activeTab === tab.key && styles.tabActive,
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === tab.key }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredRequests}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  backText: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  backPlaceholder: {
    width: 60,
  },
  subtitle: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.text,
    textAlign: 'center',
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  title: {
    ...type.title,
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  badge: {
    backgroundColor: colors.mustard,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  badgeText: {
    ...type.meta,
    fontFamily: fonts.medium,
    color: colors.bg,
  },

  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    gap: spacing.xxl,
    marginBottom: spacing.lg,
  },
  tab: {
    paddingBottom: spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.muted,
  },
  tabTextActive: {
    fontFamily: fonts.medium,
    color: colors.text,
  },

  list: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.lg,
  },
  cardProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.muted,
  },
  profileText: {
    flex: 1,
  },
  userName: {
    ...type.sectionSmall,
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  userMeta: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.muted,
    marginTop: 2,
  },

  quote: {
    ...type.body,
    fontFamily: fonts.regular,
    color: colors.text,
    marginBottom: spacing.md,
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    ...type.meta,
    fontFamily: fonts.regular,
    color: colors.muted,
  },

  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
    height: button.inCardHeight,
    borderRadius: radius.inCardButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineButton: {
    backgroundColor: colors.bg,
  },
  approveButton: {
    backgroundColor: colors.primary,
  },
  actionLabel: {
    ...type.button,
    fontFamily: fonts.medium,
    color: colors.text,
  },
});

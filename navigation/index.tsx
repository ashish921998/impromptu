import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { colors, fonts, icon } from '../constants/tokens';
import { MEETUPS } from '../lib/mockData';

import OnboardingScreen from '../screens/OnboardingScreen';
import FeedScreen from '../screens/FeedScreen';
import FeedEmptyStateScreen from '../screens/FeedEmptyStateScreen';
import MeetupDetailScreen from '../screens/MeetupDetailScreen';
import RequestToJoinScreen from '../screens/RequestToJoinScreen';
import ApprovalQueueScreen from '../screens/ApprovalQueueScreen';
import CreateMeetupScreen from '../screens/CreateMeetupScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  MeetupDetail: { meetupId: string };
  RequestToJoin: { meetupId: string };
  ApprovalQueue: { meetupId: string };
  CreateMeetup: undefined;
};

export type TabParamList = {
  Feed: undefined;
  Activity: undefined;
  Profile: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: colors.mustard,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontFamily: fonts.medium,
          fontSize: 10,
        },
      }}
    >
      <Tab.Screen
        name="Feed"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={icon.tabBar} color={color} />
          ),
        }}
      >
        {({ navigation }) => (
          <FeedScreen
            onMeetupPress={(id) => navigation.navigate('MeetupDetail', { meetupId: id })}
            onCreatePress={() => navigation.navigate('CreateMeetup')}
            onProfilePress={() => navigation.navigate('Profile')}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Activity"
        options={{
          tabBarLabel: 'Activity',
          tabBarIcon: ({ color }) => (
            <Feather name="bell" size={icon.tabBar} color={color} />
          ),
        }}
      >
        {() => <NotificationsScreen />}
      </Tab.Screen>
      <Tab.Screen
        name="Profile"
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => (
            <Feather name="user" size={icon.tabBar} color={color} />
          ),
        }}
      >
        {({ navigation }) => (
          <ProfileScreen
            onMeetupPress={(id) => navigation.navigate('MeetupDetail', { meetupId: id })}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

type AppNavigatorProps = {
  isAuthenticated: boolean;
  onLogin: () => void;
};

export default function AppNavigator({ isAuthenticated, onLogin }: AppNavigatorProps) {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <RootStack.Screen name="Auth">
            {() => (
              <OnboardingScreen
                onContinueWithApple={onLogin}
                onContinueWithEmail={onLogin}
              />
            )}
          </RootStack.Screen>
        ) : (
          <>
            <RootStack.Screen name="Main" component={TabNavigator} />
            <RootStack.Group screenOptions={{ presentation: 'modal' }}>
              <RootStack.Screen name="MeetupDetail">
                {({ navigation, route }) => {
                  const meetup = MEETUPS.find((m) => m.id === route.params.meetupId);
                  return (
                    <MeetupDetailScreen
                      meetup={meetup ? {
                        title: meetup.title,
                        location: meetup.location,
                        time: meetup.time,
                        host: meetup.host,
                        description: meetup.description,
                        heroUri: meetup.heroUri,
                        attendees: meetup.attendees,
                        attendeeCount: meetup.attendeeCount,
                      } : undefined}
                      onBack={() => navigation.goBack()}
                      onRequestToJoin={() =>
                        navigation.navigate('RequestToJoin', {
                          meetupId: route.params.meetupId,
                        })
                      }
                    />
                  );
                }}
              </RootStack.Screen>
              <RootStack.Screen name="RequestToJoin">
                {({ navigation }) => (
                  <RequestToJoinScreen
                    onBack={() => navigation.goBack()}
                    onSendRequest={() => navigation.popTo('Main')}
                  />
                )}
              </RootStack.Screen>
              <RootStack.Screen name="ApprovalQueue">
                {({ navigation }) => (
                  <ApprovalQueueScreen onBack={() => navigation.goBack()} />
                )}
              </RootStack.Screen>
              <RootStack.Screen name="CreateMeetup">
                {({ navigation }) => (
                  <CreateMeetupScreen
                    onCancel={() => navigation.goBack()}
                    onCreate={() => navigation.goBack()}
                  />
                )}
              </RootStack.Screen>
            </RootStack.Group>
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

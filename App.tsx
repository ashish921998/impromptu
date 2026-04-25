import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import AppNavigator from './navigation';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <AppNavigator
        isAuthenticated={isAuthenticated}
        onLogin={() => setIsAuthenticated(true)}
      />
    </SafeAreaProvider>
  );
}

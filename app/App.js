// App.js - the start of the app. It loads the fonts, then shows the navigation.
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { AppProvider } from './src/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import ToastHost from './src/components/ToastHost';
import { colors } from './src/theme';

export default function App() {
  // Poppins for headings, Inter for body text
  const [fontsLoaded] = useFonts({ Poppins_600SemiBold, Poppins_700Bold, Inter_400Regular, Inter_500Medium, Inter_600SemiBold });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={colors.indigo} accessibilityLabel="Loading" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <AppNavigator />
        <ToastHost />
      </AppProvider>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/theme/ThemeContext';
import { ShoppingListProvider } from './src/list/ShoppingListContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ShoppingListProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <AppNavigator />
        </NavigationContainer>
        </ShoppingListProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

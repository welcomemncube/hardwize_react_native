import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import StoreProductsScreen from '../screens/StoreProductsScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return <Stack.Navigator><Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} /><Stack.Screen name="StoreProducts" component={StoreProductsScreen} options={({ route }) => ({ title: route.params.store.name })} /></Stack.Navigator>;
}

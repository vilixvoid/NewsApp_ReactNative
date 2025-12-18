import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainScreen from '../screens/MainScreen';
import SourceScreen from '../screens/SourceScreen';
import ArticleScreen from '../screens/ArticleScreen';
import WebviewNewsScreen from '../screens/WebNewsViewScreen';

import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen
          name="MainScreen"
          component={MainScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="SourceScreen" component={SourceScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ArticleScreen" component={ArticleScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="WebviewNewsScreen" component={WebviewNewsScreen} options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

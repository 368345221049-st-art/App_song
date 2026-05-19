// navigation/HomeStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import SongDetailScreen from '../screens/SongDetailScreen';
import LyricsScreen from '../screens/LyricsScreen';
import VideoScreen from '../screens/VideoScreen';

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1E1E1E' },
        headerTintColor: '#FFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="HitCharts" component={HomeScreen} options={{ title: '📊 Top 6 Charts' }} />
      <Stack.Screen name="SongDetail" component={SongDetailScreen} options={{ title: '🎵 Now Playing' }} />
      <Stack.Screen name="Lyrics" component={LyricsScreen} options={{ title: '🎤 Lyrics' }} />
      <Stack.Screen name="Video" component={VideoScreen} options={{ title: '🎬 Music Video' }} />
    </Stack.Navigator>
  );
}
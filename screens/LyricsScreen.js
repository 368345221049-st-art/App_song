// screens/LyricsScreen.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../Style/AppStyle';

export default function LyricsScreen({ route }) {
  const { song } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.centerContainer}>
      <Text style={[styles.detailTitle, { marginBottom: 20 }]}>{song.title}</Text>
      <Text style={styles.lyricsText}>{song.lyrics}</Text>
    </ScrollView>
  );
}
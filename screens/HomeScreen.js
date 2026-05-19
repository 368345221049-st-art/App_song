// screens/HomeScreen.js
import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { SONGS_DATA } from '../Data/data';
import styles from '../Style/AppStyle';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>WEEKLY UPDATE</Text>
        <Text style={styles.headerTitle}>TOP 6 HIT CHARTS</Text>
      </View>

      <FlatList
        data={SONGS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.songCard}
            onPress={() => navigation.navigate('SongDetail', { song: item })}
          >
            <Text style={styles.rankText}>{item.id}</Text>
            <Image source={{ uri: item.albumArt }} style={styles.albumArt} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.artistName}>{item.artist}</Text>
            </View>
            <Text style={{ fontSize: 18 }}>▶️</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
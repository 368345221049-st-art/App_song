// screens/VideoScreen.js
import React from 'react';
import { View, Text, } from 'react-native';
import styles from '../Style/AppStyle';

export default function VideoScreen({ route }) {
  const { song } = route.params;

  return (
    <View style={styles.centerContainer}>
      <Text style={[styles.detailTitle, { marginBottom: 20 }]}>Music Video</Text>
      
      {/* ส่วนแสดงวิดีโอจำลอง สามารถปรับใช้คู่กับชุดคำสั่ง Video Component ได้ */}
      <View style={styles.videoPlaceholder}>
        <Text style={{ color: '#FFF', fontSize: 16 }}>🎬 [ เล่นวิดีโอเพลง {song.title} ]</Text>
        <Text style={{ color: '#777', fontSize: 12, marginTop: 5 }}>Source Link อัปโหลดจาก Github</Text>
      </View>

      <Text style={styles.detailTitle}>{song.title}</Text>
      <Text style={styles.detailArtist}>{song.artist}</Text>
    </View>
  );
}
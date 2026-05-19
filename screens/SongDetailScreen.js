// screens/SongDetailScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { Audio } from 'expo-av';
import styles from '../Style/AppStyle';

// 🎵 ประกาศข้อมูลเพลงไว้ในไฟล์นี้โดยตรง เพื่อแก้ปัญหาหาโมดูลดึงข้ามไฟล์ไม่เจอ (findIndex of undefined)
const LOCAL_SONGS_LIST = [
  { id: '1', title: 'เพลงจีน ท่าเต้นตึงๆ V.แดนซ์ยกล้อโจ๊ะๆ', artist: 'Pao Remix (TikTok Hit)', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/hq720.jpg' },
  { id: '2', title: 'ซ่อนไม่หา (Find Me)', artist: ' jeff Satur', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/31e56803247dbe1f5586bb2de5f3b022.1000x1000x1.png' },
  { id: '3', title: 'ขอ (Recall)', artist: 'LOMOSONIC', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/maxresdefault.jpg' },
  { id: '4', title: 'ขี้หึง (First Love)', artist: 'Silly Fools', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/4eed1b8e770.jpg' },
  { id: '5', title: 'รักใครไม่ไหว', artist: 'Three man down', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/86379106_2544819052399280_593.jpg' },
  { id: '6', title: 'รสชาติชีวิต', artist: 'LITTLE JOHN', albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/unnamed.jpg' },
];

export default function SongDetailScreen({ route, navigation }) {
  const { song } = route.params;

  // State สำหรับเก็บข้อมูลเพลงปัจจุบัน เพื่อเปลี่ยนหน้าปกและชื่อเพลงเมื่อกด Next/Back
  const [currentSong, setCurrentSong] = useState(song);
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // รายการ URL ไฟล์เสียงจริงจาก GitHub ผ่านระบบแปลงสตรีมมิ่ง CDN ป้องกันการบล็อก
  const songUrls = {
    1: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B9%80%E0%B8%9E%E0%B8%A5%E0%B8%87%E0%B8%88%E0%B8%B5%E0%B8%99.mp3',
    2: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%8B%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%AB%E0%B8%B2.mp3',
    3: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%82%E0%B8%AD.mp3',
    4: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%82%E0%B8%B5%E0%B9%89%E0%B8%AB%E0%B8%B6%E0%B8%87.mp3',
    5: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%83%E0%B8%84%E0%B8%A3%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B9%84%E0%B8%AB%E0%B8%A7.mp3',
    6: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%A3%E0%B8%AA%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%8A%E0%B8%B5%E0%B8%A7%E0%B8%B4%E0%B8%95.mp3',
  };

  // ฟังก์ชันโหลดและเล่นไฟล์เสียง
  async function loadAndPlaySound(url) {
    try {
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
      }

      console.log('กำลังโหลดเพลงจาก:', url);
      const { sound: playbackObject } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );

      setSound(playbackObject);
      setIsPlaying(true);

      playbackObject.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.log('Error เล่นเสียง: ', error);
      Alert.alert('แจ้งเตือน', 'ไม่สามารถโหลดไฟล์เสียงจากเซิร์ฟเวอร์ได้');
    }
  }

  // ฟังก์ชันเล่น/หยุดเพลงชั่วคราว
  async function playPauseSound() {
    try {
      if (sound === null) {
        const songUrl = songUrls[currentSong.id];
        await loadAndPlaySound(songUrl);
      } else {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      }
    } catch (error) {
      console.log('Error ปุ่มเล่น/หยุด: ', error);
    }
  }

  // ฟังก์ชันกดไปเพลงถัดไป (Next ⏭️)
  async function nextSong() {
    // 🛠️ เปลี่ยนมาค้นหาในลำดับรายการ LOCAL_SONGS_LIST ที่อยู่ภายในไฟล์นี้โดยตรง
    const currentIndex = LOCAL_SONGS_LIST.findIndex((s) => s.id === currentSong.id);
    if (currentIndex !== -1 && currentIndex < LOCAL_SONGS_LIST.length - 1) {
      const nextData = LOCAL_SONGS_LIST[currentIndex + 1];
      setCurrentSong(nextData);
      
      const nextUrl = songUrls[nextData.id];
      await loadAndPlaySound(nextUrl);
    } else {
      Alert.alert('แนะนำ', 'นี่คือเพลงสุดท้ายในรายการแล้วครับ');
    }
  }

  // ฟังก์ชันกดกลับไปเพลงก่อนหน้า (Back ⏮️)
  async function prevSong() {
    // 🛠️ เปลี่ยนมาค้นหาในลำดับรายการ LOCAL_SONGS_LIST ที่อยู่ภายในไฟล์นี้โดยตรง
    const currentIndex = LOCAL_SONGS_LIST.findIndex((s) => s.id === currentSong.id);
    if (currentIndex > 0) {
      const prevData = LOCAL_SONGS_LIST[currentIndex - 1];
      setCurrentSong(prevData);
      
      const prevUrl = songUrls[prevData.id];
      await loadAndPlaySound(prevUrl);
    } else {
      Alert.alert('แนะนำ', 'นี่คือเพลงแรกในรายการแล้วครับ');
    }
  }

  // ป้องกันเสียงเล่นค้างเมื่อเปลี่ยนหน้าจอ
  useEffect(() => {
    return sound
      ? () => {
          console.log('รีเซ็ตระบบเสียง');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <View style={styles.centerContainer}>
      {/* หน้าปกเพลง */}
      <Image
        source={{ uri: currentSong.albumArt }}
        style={styles.largeAlbumArt}
      />

      {/* รายละเอียดหัวข้อเพลง */}
      <Text style={styles.detailTitle}>{currentSong.title}</Text>
      <Text style={styles.detailArtist}>{currentSong.artist}</Text>

      {/* แถบควบคุมเพลง */}
      <View style={styles.controlsRow}>
        <TouchableOpacity onPress={prevSong}>
          <Text style={styles.controlButton}>⏮️</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={playPauseSound}>
          <Text style={[styles.controlButton, { fontSize: 48 }]}>
            {isPlaying ? '⏸️' : '▶️'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={nextSong}>
          <Text style={styles.controlButton}>⏭️</Text>
        </TouchableOpacity>
      </View>

      {/* ปุ่มกดไปหน้าเนื้อเพลง */}
      <TouchableOpacity
        style={styles.navButton}
        onPress={() => navigation.navigate('Lyrics', { song: currentSong })}
      >
        <Text style={styles.navButtonText}>🎤 ดูเนื้อเพลง</Text>
      </TouchableOpacity>

      {/* ปุ่มกดไปหน้าคลิปวิดีโอ */}
      <TouchableOpacity
        style={styles.navButton}
        onPress={() => navigation.navigate('Video', { song: currentSong })}
      >
        <Text style={styles.navButtonText}>🎬 ดูคลิป MV</Text>
      </TouchableOpacity>
    </View>
  );
}
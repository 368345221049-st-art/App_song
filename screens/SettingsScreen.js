// screens/SettingsScreen.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../Style/AppStyle';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>⚙️ Settings</Text>
      </View>
      
      <View style={{ paddingHorizontal: 20 }}>
        {['คุณภาพเสียง (High)', 'โหมดประหยัดอินเทอร์เน็ต', 'ล้างหน่วยความจำแคช', 'เกี่ยวกับแอปเวอร์ชัน 1.0'].map((item, index) => (
          <TouchableOpacity key={index} style={[styles.songCard, { marginLeft: 0, marginRight: 0 }]}>
            <Text style={{ color: '#FFF', flex: 1, fontSize: 16 }}>{item}</Text>
            <Text style={{ color: '#777' }}>❯</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
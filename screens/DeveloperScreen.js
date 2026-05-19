// screens/DeveloperScreen.js
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { DEVELOPER_DATA } from '../Data/data';
import styles from '../Style/AppStyle';

export default function DeveloperScreen() {
  return (
    <ScrollView contentContainerStyle={styles.centerContainer}>
      <Text style={[styles.headerTitle, { color: '#1DB954', marginBottom: 5 }]}>ผู้จัดทำแอปพลิเคชัน</Text>
      <Text style={{ color: '#B3B3B3', marginBottom: 25 }}>{DEVELOPER_DATA.team}</Text>

      {DEVELOPER_DATA.members.map((member, index) => (
        <View key={index} style={styles.devCard}>
          <Image source={{ uri: member.avatar }} style={styles.avatar} />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.devName}>{member.name}</Text>
            <Text style={styles.devId}>รหัส: {member.id}</Text>
            <Text style={[styles.headerSubtitle, { fontSize: 11, marginTop: 4 }]}>{member.role}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.sourceText}>📌 แหล่งที่มาของเนื้อหา:{"\n"}{DEVELOPER_DATA.source}</Text>
    </ScrollView>
  );
}
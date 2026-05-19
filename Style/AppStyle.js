// AppStyle.js - ไฟล์รวม Style ทั้งหมดของแอปตามหลัก SoC
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  // สไตล์พื้นฐานและพื้นหลัง
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 20,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  // ส่วนหัวแอป
  header: {
    padding: 20,
  },
  headerSubtitle: {
    color: '#1DB954',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5,
  },
  // การ์ดรายชื่อเพลง (หน้าแรก)
  songCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
  },
  rankText: {
    color: '#1DB954',
    fontSize: 20,
    fontWeight: 'bold',
    width: 30,
    textAlign: 'center',
  },
  albumArt: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginLeft: 10,
  },
  songInfo: {
    flex: 1,
    marginLeft: 15,
  },
  songTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  artistName: {
    color: '#B3B3B3',
    fontSize: 14,
    marginTop: 4,
  },
  // หน้าเครื่องเล่นเพลง (SongDetail)
  largeAlbumArt: {
    width: 260,
    height: 260,
    borderRadius: 15,
    marginBottom: 30,
  },
  detailTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  detailArtist: {
    color: '#1DB954',
    fontSize: 18,
    marginTop: 5,
    marginBottom: 30,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '80%',
    marginBottom: 30,
  },
  controlButton: {
    fontSize: 32,
  },
  navButton: {
    backgroundColor: '#1DB954',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginVertical: 8,
    width: '70%',
    alignItems: 'center',
  },
  navButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // หน้าเนื้อเพลง & วิดีโอ
  lyricsText: {
    color: '#FFF',
    fontSize: 20,
    lineHeight: 34,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: 20,
  },
  videoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 20,
  },
  // หน้าผู้จัดทำ
  devCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    width: '100%',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  devName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  devId: {
    color: '#B3B3B3',
    fontSize: 14,
    marginTop: 2,
  },
  sourceText: {
    color: '#777',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 10,
  }
});
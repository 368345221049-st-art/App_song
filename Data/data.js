// data.js - ไฟล์เก็บข้อมูลเพลงฮิตและผู้จัดทำตามโจทย์ (ใช้ลิงก์ CDN เล่นได้ชัวร์)
export const SONGS_DATA = [
  { 
    id: '1', 
    title: 'เพลงจีน ท่าเต้นตึงๆ V.แดนซ์ยกล้อโจ๊ะๆ', 
    artist: 'Pao Remix (TikTok Hit)', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/hq720.jpg', 
    lyrics: '(ดนตรีโจ๊ะๆ แดนซ์ยกล้อตึงๆ...) หลายคนตามหาใน TikTok เพลงจีนสายแดนซ์สไตล์ตัวมารดา ยกล้อโจ๊ะๆ ย่อกันยาวๆ!',
    // ✨ ลิงก์ใหม่ผ่าน jsDelivr ดึงไฟล์ mp3 จาก GitHub ของคุณมาเล่นได้โดยตรง ไม่โดนบล็อกแล้ว
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B9%80%E0%B8%9E%E0%B8%A5%E0%B8%87%E0%B8%88%E0%B8%B5%E0%B8%99.mp3'
  },
  { 
    id: '2', 
    title: 'ซ่อนไม่หา ', 
    artist: 'Jeff Satur ', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/31e56803247dbe1f5586bb2de5f3b022.1000x1000x1.png',
    lyrics: 'ไม่ใช่เธอก็ไม่เป็นไรหรอกนะ\nไม่ต้องทนอยู่เพื่อรอวันจากลา\nไม่ว่าเธออยู่ที่ใดจะไม่ตามหา',
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%8B%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%AB%E0%B8%B2.mp3'
  },
  { 
    id: '3', 
    title: 'ขอ (Recall)', 
    artist: 'LOMOSONIC', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/maxresdefault.jpg',
    lyrics: 'กว่าที่จะรู้\nว่าตัวเธอนั้นสำคัญเท่าไร\nและก็ได้รู้\nในวันที่ฉันเสียเธอไป\nโว โว โว โว้ โฮ โฮ โฮ้\nไม่อยากจะขอให้เวลานี้เป็นของเรา\nไม่อยากจะถามว่าเราจะเหมือนเดิมได้ไหม\nแค่อยากให้รู้ที่ผ่านมานั้น\nฉันคิดถึงเธอสุดหัวใจ\nโว โว โว โว้ โฮ โฮ โฮ้',
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%82%E0%B8%AD.mp3'
  },
  { 
    id: '4', 
    title: 'ขี้หึง (First Love)', 
    artist: 'Silly Fools', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/4eed1b8e770.jpg',
    lyrics: '(ที่เป็นไปนะ)\nเป็นไปด้วยรัก\nแต่อาจจะขี้หึงเกินไป\nแต่ใจทั้งใจมีแต่เธอคนเดียว\nรักเธอคนเดียว\nไม่ยอมให้ใครมาเปลี่ยนไป',
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%82%E0%B8%B5%E0%B9%89%E0%B8%AB%E0%B8%B6%E0%B8%87.mp3'
  },
  { 
    id: '5', 
    title: 'รักใครไม่ไหว', 
    artist: 'Three man down', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/86379106_2544819052399280_593.jpg',
    lyrics: 'ทั้งที่มันก็นานแล้ว จบไปนานแล้ว\nและที่ตรงนี้ ไม่มีใครแล้ว\nแต่ทำไมตัวของฉัน\nถึงไม่กล้าไปรักคนอื่นเลย รักใครไม่ไหว\nยังมีแค่เธอ ยังมีเพียงเธอ คนเดียวในหัวใจ\nนับต่อจากนี้ ไม่รู้ว่าอีกนานแค่ไหน\nกว่าที่ฉัน จะกล้าไปเริ่มใหม่',
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%83%E0%B8%84%E0%B8%A3%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B9%84%E0%B8%AB%E0%B8%A7.mp3'
  },
  { 
    id: '6', 
    title: 'รสชาติชีวิต', 
    artist: 'LITTLE JOHN', 
    albumArt: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/unnamed.jpg',
    lyrics: 'ไม่มีใครรู้หรอกเราไม่มีทางรู้หรอก\nว่าไอ้อนาคตนั้นมันหน้าตาเป็นยังไง\nหัวใจต้องแข็งแกร่ง สุดท้ายคนที่ยิ่งใหญ่\nกว่าที่จะชนะเขาต้องพ่ายแพ้มาเท่าไหร่ เท่าไหร่',
    videoUrl: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/%E0%B8%A3%E0%B8%AA%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%8A%E0%B8%B5%E0%B8%A7%E0%B8%B4%E0%B8%95.mp3'
  },
];

export const DEVELOPER_DATA = {
  team: 'งานคู่ (หรือทำคนเดียวเศษ)',
  members: [
    { name: 'นาย ศักดิโชติ แตงโสภา', id: '368345221039',  avatar: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/2.jpg' },
    { name: 'นาย กฤษกร พยอมหอม ', id: '368345221048',  avatar: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/3.3.jpg' },
    { name: 'นาย ณนชกร เปรมทอง ', id: '368345221049',  avatar: 'https://cdn.jsdelivr.net/gh/368345221049-st-art/Appsong/1.jpg' }

    
  ],
  source: 'ข้อมูลชาร์ตเพลงและเนื้อหาอ้างอิงจาก T-POP Weekly Charts & TikTok Thailand Trends 2026'
};
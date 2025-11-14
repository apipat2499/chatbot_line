const express = require('express');
const line = require('@line/bot-sdk');
require('dotenv').config();

// กำหนดค่าการตั้งค่า LINE
const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET
};

// สร้าง LINE client
const client = new line.Client(config);

// สร้าง Express app
const app = express();

// Webhook endpoint สำหรับรับข้อความจาก LINE
app.post('/webhook', line.middleware(config), (req, res) => {
  Promise
    .all(req.body.events.map(handleEvent))
    .then((result) => res.json(result))
    .catch((err) => {
      console.error(err);
      res.status(500).end();
    });
});

// ฟังก์ชันจัดการข้อความที่ได้รับ
async function handleEvent(event) {
  // ตรวจสอบว่าเป็นข้อความหรือไม่
  if (event.type !== 'message' || event.message.type !== 'text') {
    return Promise.resolve(null);
  }

  // ดึงข้อความที่ผู้ใช้ส่งมา
  const userMessage = event.message.text.toLowerCase();
  let replyMessage;

  // ตอบกลับตามข้อความที่ได้รับ
  if (userMessage.includes('สวัสดี') || userMessage.includes('หวัดดี') || userMessage.includes('hello') || userMessage.includes('hi')) {
    replyMessage = {
      type: 'text',
      text: 'สวัสดีครับ! ยินดีต้อนรับสู่ LINE Chatbot 🤖\nพิมพ์ "help" เพื่อดูคำสั่งที่ใช้งานได้'
    };
  } else if (userMessage.includes('help') || userMessage.includes('ช่วยเหลือ')) {
    replyMessage = {
      type: 'text',
      text: '📌 คำสั่งที่ใช้งานได้:\n\n' +
            '• "สวัสดี" - ทักทาย\n' +
            '• "วันนี้" - ดูวันที่ปัจจุบัน\n' +
            '• "เวลา" - ดูเวลาปัจจุบัน\n' +
            '• "joke" - ฟังมุกตลก\n' +
            '• "help" - ดูคำสั่งทั้งหมด'
    };
  } else if (userMessage.includes('วันนี้') || userMessage.includes('today')) {
    const today = new Date();
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
      timeZone: 'Asia/Bangkok'
    };
    const dateStr = today.toLocaleDateString('th-TH', options);
    replyMessage = {
      type: 'text',
      text: `📅 วันนี้: ${dateStr}`
    };
  } else if (userMessage.includes('เวลา') || userMessage.includes('time')) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Bangkok'
    });
    replyMessage = {
      type: 'text',
      text: `🕐 เวลาตอนนี้: ${timeStr} น.`
    };
  } else if (userMessage.includes('joke') || userMessage.includes('มุก')) {
    const jokes = [
      'ทำไมไก่ข้ามถนน? เพราะมันอยากไปอีกฝั่ง! 🐔',
      'ปลาอะไรอยู่ในกระเป๋า? ปลาหมึก! 🐙',
      'ผีอะไรดีที่สุด? ผีใจดี! 👻',
      'นกอะไรมีสองตัว? นกยูง (นก ยู ง) 🦚',
      'ทำไมคอมพิวเตอร์ต้องใส่แว่น? เพราะมัน Windows! 🤓'
    ];
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    replyMessage = {
      type: 'text',
      text: randomJoke
    };
  } else {
    // ข้อความทั่วไป - Echo กลับไป
    replyMessage = {
      type: 'text',
      text: `คุณพิมพ์ว่า: "${event.message.text}"\n\nพิมพ์ "help" เพื่อดูคำสั่งที่ใช้งานได้นะครับ 😊`
    };
  }

  // ส่งข้อความตอบกลับ
  return client.replyMessage(event.replyToken, replyMessage);
}

// Health check endpoint
app.get('/', (req, res) => {
  res.send('LINE Chatbot is running! 🤖');
});

// เริ่มต้น server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Webhook URL: http://localhost:${PORT}/webhook`);
});

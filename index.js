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
      console.error('❌ Error:', err);
      res.status(500).end();
    });
});

// ฟังก์ชันสร้าง Quick Reply สำหรับเมนูหลัก
function createQuickReply() {
  return {
    items: [
      {
        type: 'action',
        action: {
          type: 'message',
          label: '📅 วันนี้',
          text: 'วันนี้'
        }
      },
      {
        type: 'action',
        action: {
          type: 'message',
          label: '🕐 เวลา',
          text: 'เวลา'
        }
      },
      {
        type: 'action',
        action: {
          type: 'message',
          label: '😂 มุกตลก',
          text: 'มุก'
        }
      },
      {
        type: 'action',
        action: {
          type: 'message',
          label: '📋 เมนู',
          text: 'เมนู'
        }
      },
      {
        type: 'action',
        action: {
          type: 'message',
          label: 'ℹ️ ช่วยเหลือ',
          text: 'help'
        }
      }
    ]
  };
}

// ฟังก์ชันสร้าง Flex Message สำหรับแสดงข้อมูล
function createFlexMessage(title, content, color = '#1DB446') {
  return {
    type: 'flex',
    altText: title,
    contents: {
      type: 'bubble',
      header: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: title,
            color: '#ffffff',
            weight: 'bold',
            size: 'xl',
            align: 'center'
          }
        ],
        backgroundColor: color,
        paddingAll: '20px'
      },
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: content,
            size: 'lg',
            wrap: true,
            align: 'center'
          }
        ],
        paddingAll: '20px'
      },
      styles: {
        footer: {
          separator: true
        }
      }
    }
  };
}

// ฟังก์ชันสร้าง Carousel Template
function createCarouselTemplate() {
  return {
    type: 'template',
    altText: 'ฟีเจอร์ที่น่าสนใจ',
    template: {
      type: 'carousel',
      columns: [
        {
          thumbnailImageUrl: 'https://via.placeholder.com/1024x1024.png?text=Date+%26+Time',
          title: 'วันที่และเวลา',
          text: 'ดูวันที่และเวลาปัจจุบัน',
          actions: [
            {
              type: 'message',
              label: 'ดูวันนี้',
              text: 'วันนี้'
            },
            {
              type: 'message',
              label: 'ดูเวลา',
              text: 'เวลา'
            }
          ]
        },
        {
          thumbnailImageUrl: 'https://via.placeholder.com/1024x1024.png?text=Fun',
          title: 'ความสนุก',
          text: 'ฟังมุกตลกสนุกๆ',
          actions: [
            {
              type: 'message',
              label: 'เล่ามุกให้หน่อย',
              text: 'มุก'
            },
            {
              type: 'message',
              label: 'อีกนึงเลย',
              text: 'joke'
            }
          ]
        },
        {
          thumbnailImageUrl: 'https://via.placeholder.com/1024x1024.png?text=Help',
          title: 'ความช่วยเหลือ',
          text: 'ดูคำสั่งและวิธีใช้งาน',
          actions: [
            {
              type: 'message',
              label: 'ดูคำสั่งทั้งหมด',
              text: 'help'
            },
            {
              type: 'message',
              label: 'เกี่ยวกับบอท',
              text: 'เกี่ยวกับ'
            }
          ]
        }
      ]
    }
  };
}

// ฟังก์ชันสร้าง Buttons Template
function createButtonsTemplate() {
  return {
    type: 'template',
    altText: 'เมนูหลัก',
    template: {
      type: 'buttons',
      thumbnailImageUrl: 'https://via.placeholder.com/1024x1024.png?text=LINE+Bot',
      title: 'LINE Chatbot Menu',
      text: 'เลือกเมนูที่ต้องการ',
      actions: [
        {
          type: 'message',
          label: '📅 วันที่ปัจจุบัน',
          text: 'วันนี้'
        },
        {
          type: 'message',
          label: '🕐 เวลาปัจจุบัน',
          text: 'เวลา'
        },
        {
          type: 'message',
          label: '😂 มุกตลก',
          text: 'มุก'
        },
        {
          type: 'message',
          label: 'ℹ️ ช่วยเหลือ',
          text: 'help'
        }
      ]
    }
  };
}

// ฟังก์ชันจัดการข้อความที่ได้รับ
async function handleEvent(event) {
  console.log('📨 Event received:', event.type);

  // จัดการข้อความประเภทต่างๆ
  if (event.type !== 'message') {
    return Promise.resolve(null);
  }

  // รองรับ Sticker
  if (event.message.type === 'sticker') {
    console.log('✨ Sticker received:', event.message.stickerId);
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: 'ขอบคุณสำหรับสติกเกอร์น่ารักนะครับ! 😊',
      quickReply: createQuickReply()
    });
  }

  // รองรับรูปภาพ
  if (event.message.type === 'image') {
    console.log('🖼️ Image received');
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: 'ได้รับรูปภาพแล้วครับ! รูปสวยมากเลยครับ 📸',
      quickReply: createQuickReply()
    });
  }

  // รองรับข้อความ Location
  if (event.message.type === 'location') {
    console.log('📍 Location received');
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: `ได้รับตำแหน่งของคุณแล้วครับ!\n📍 ${event.message.address}`,
      quickReply: createQuickReply()
    });
  }

  // จัดการข้อความข้อความ Text
  if (event.message.type !== 'text') {
    return Promise.resolve(null);
  }

  // ดึงข้อความที่ผู้ใช้ส่งมา
  const userMessage = event.message.text.toLowerCase();
  let replyMessage;

  console.log('💬 Message:', userMessage);

  // ตอบกลับตามข้อความที่ได้รับ
  if (userMessage.includes('สวัสดี') || userMessage.includes('หวัดดี') || userMessage.includes('hello') || userMessage.includes('hi')) {
    replyMessage = {
      type: 'text',
      text: 'สวัสดีครับ! ยินดีต้อนรับสู่ LINE Chatbot 🤖\n\nใช้ปุ่มด่วนด้านล่างเพื่อเลือกคำสั่งได้เลยครับ!',
      quickReply: createQuickReply()
    };
  } else if (userMessage.includes('help') || userMessage.includes('ช่วยเหลือ')) {
    replyMessage = {
      type: 'text',
      text: '📌 คำสั่งที่ใช้งานได้:\n\n' +
            '• "สวัสดี" - ทักทาย\n' +
            '• "เมนู" - ดูเมนูแบบปุ่ม\n' +
            '• "แกลเลอรี่" - ดูแกลเลอรี่ฟีเจอร์\n' +
            '• "วันนี้" - ดูวันที่ปัจจุบัน\n' +
            '• "เวลา" - ดูเวลาปัจจุบัน\n' +
            '• "joke/มุก" - ฟังมุกตลก\n' +
            '• "เกี่ยวกับ" - เกี่ยวกับบอท\n' +
            '• ส่งสติกเกอร์ - บอทจะตอบกลับ\n' +
            '• ส่งรูปภาพ - บอทจะตอบกลับ\n\n' +
            'ใช้ปุ่มด่วนด้านล่างเพื่อความสะดวกครับ!',
      quickReply: createQuickReply()
    };
  } else if (userMessage.includes('เมนู') || userMessage.includes('menu')) {
    replyMessage = createButtonsTemplate();
  } else if (userMessage.includes('แกลเลอรี่') || userMessage.includes('gallery') || userMessage.includes('carousel')) {
    replyMessage = createCarouselTemplate();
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
    replyMessage = createFlexMessage('📅 วันที่ปัจจุบัน', dateStr, '#1DB446');
  } else if (userMessage.includes('เวลา') || userMessage.includes('time')) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Bangkok'
    });
    replyMessage = createFlexMessage('🕐 เวลาปัจจุบัน', timeStr + ' น.', '#06C755');
  } else if (userMessage.includes('joke') || userMessage.includes('มุก')) {
    const jokes = [
      'ทำไมไก่ข้ามถนน? เพราะมันอยากไปอีกฝั่ง! 🐔',
      'ปลาอะไรอยู่ในกระเป๋า? ปลาหมึก! 🐙',
      'ผีอะไรดีที่สุด? ผีใจดี! 👻',
      'นกอะไรมีสองตัว? นกยูง (นก ยู ง) 🦚',
      'ทำไมคอมพิวเตอร์ต้องใส่แว่น? เพราะมัน Windows! 🤓',
      'แมวชอบกินอะไร? กินนอน! 😸',
      'ปลาทูอยู่ที่ไหน? ปลาทู่อยู่ในทะเล! 🐟',
      'ผีอะไรน่ากลัวที่สุด? ผีเสื้อ ตัวใหญ่มาก! 🦋'
    ];
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    replyMessage = {
      type: 'text',
      text: randomJoke,
      quickReply: createQuickReply()
    };
  } else if (userMessage.includes('เกี่ยวกับ') || userMessage.includes('about')) {
    replyMessage = createFlexMessage(
      '🤖 เกี่ยวกับ LINE Bot',
      'สร้างด้วย LINE Messaging API\n\nรองรับ:\n✅ Quick Reply\n✅ Flex Messages\n✅ Template Messages\n✅ Stickers\n✅ Images\n\nพัฒนาด้วย ❤️ สำหรับคนไทย',
      '#17C3B2'
    );
  } else {
    // ข้อความทั่วไป - Echo กลับไป
    replyMessage = {
      type: 'text',
      text: `คุณพิมพ์ว่า: "${event.message.text}"\n\nพิมพ์ "help" เพื่อดูคำสั่งที่ใช้งานได้ หรือใช้ปุ่มด่วนด้านล่างเลยครับ 😊`,
      quickReply: createQuickReply()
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

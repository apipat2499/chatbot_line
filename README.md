# LINE Chatbot 🤖

Chatbot สำหรับ LINE Messaging API ที่ใช้งานง่าย ฟรี และพร้อมใช้งาน!

## ✨ ฟีเจอร์

- ✅ ตอบกลับข้อความอัตโนมัติ
- ✅ **Quick Reply Buttons** - ปุ่มด่วนสำหรับเลือกคำสั่ง
- ✅ **Flex Messages** - ข้อความสวยงามพร้อมการ์ดสีสัน
- ✅ **Template Messages** - Buttons และ Carousel templates
- ✅ **รองรับ Sticker** - ส่งสติกเกอร์มาได้
- ✅ **รองรับรูปภาพ** - ส่งรูปภาพมาได้
- ✅ **รองรับ Location** - แชร์ตำแหน่งได้
- ✅ แสดงวันที่และเวลาปัจจุบัน
- ✅ มุกตลกสนุกๆ (เพิ่มมากขึ้น!)
- ✅ รองรับภาษาไทยเต็มรูปแบบ
- ✅ Logging ระบบ
- ✅ ใช้งานฟรี 100%

## 🎯 คำสั่งที่ใช้งานได้

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `สวัสดี`, `hello`, `hi` | ทักทาย bot พร้อม Quick Reply |
| `help`, `ช่วยเหลือ` | ดูคำสั่งทั้งหมด |
| `เมนู`, `menu` | แสดงเมนูแบบปุ่ม (Buttons Template) |
| `แกลเลอรี่`, `gallery` | แสดงแกลเลอรี่ฟีเจอร์ (Carousel Template) |
| `วันนี้`, `today` | ดูวันที่ปัจจุบัน (Flex Message) |
| `เวลา`, `time` | ดูเวลาปัจจุบัน (Flex Message) |
| `joke`, `มุก` | ฟังมุกตลก (8 มุกตลก!) |
| `เกี่ยวกับ`, `about` | ข้อมูลเกี่ยวกับบอท |
| ส่งสติกเกอร์ | บอทจะตอบกลับ |
| ส่งรูปภาพ | บอทจะตอบกลับ |
| ส่ง Location | บอทจะแสดงตำแหน่ง |

## 🚀 วิธีติดตั้งและใช้งาน

### 1. สร้าง LINE Bot Account (ฟรี)

1. ไปที่ [LINE Developers Console](https://developers.line.biz/)
2. ล็อกอินด้วยบัญชี LINE ของคุณ
3. คลิก **Create a new provider** (หรือเลือก provider ที่มีอยู่)
4. คลิก **Create a new channel** → เลือก **Messaging API**
5. กรอกข้อมูล:
   - Channel name: ชื่อ bot ของคุณ
   - Channel description: คำอธิบาย
   - Category: เลือกหมวดหมู่
   - Subcategory: เลือกหมวดหมู่ย่อย
6. คลิก **Create**

### 2. ดึงค่า Channel Access Token และ Channel Secret

1. ในหน้า Channel settings ไปที่แท็บ **Basic settings**
2. คัดลอก **Channel secret**
3. ไปที่แท็บ **Messaging API**
4. ที่ส่วน **Channel access token** คลิก **Issue** เพื่อสร้าง token
5. คัดลอก **Channel access token**

### 3. ติดตั้งและรัน Chatbot

```bash
# 1. Clone หรือ download โปรเจคนี้
cd chatbot_line

# 2. ติดตั้ง dependencies
npm install

# 3. สร้างไฟล์ .env และใส่ค่าที่ได้จาก LINE
cp .env.example .env
nano .env  # หรือใช้ text editor ที่ชอบ
```

แก้ไขไฟล์ `.env`:
```env
CHANNEL_ACCESS_TOKEN=ใส่_token_ที่คัดลอกมา
CHANNEL_SECRET=ใส่_secret_ที่คัดลอกมา
PORT=3000
```

```bash
# 4. รัน chatbot
npm start
```

### 4. ทำให้ Bot เข้าถึงได้จาก Internet (สำหรับ Webhook)

LINE ต้องการ Webhook URL ที่เข้าถึงได้จาก internet คุณมีหลายทางเลือก:

#### วิธีที่ 1: ใช้ ngrok (แนะนำสำหรับทดสอบ - ฟรี)

```bash
# ติดตั้ง ngrok
# ดาวน์โหลดจาก: https://ngrok.com/download

# รัน ngrok
ngrok http 3000
```

คุณจะได้ URL แบบนี้: `https://xxxx-xx-xx-xx-xx.ngrok-free.app`

#### วิธีที่ 2: Deploy บน Cloud Platform (ฟรี)

- **Render.com** - ฟรี (แนะนำ)
- **Railway.app** - ฟรี
- **Heroku** - มีแผนฟรี
- **Vercel** - ฟรี (สำหรับ serverless)

### 5. ตั้งค่า Webhook URL ใน LINE

1. กลับไปที่ [LINE Developers Console](https://developers.line.biz/)
2. เลือก channel ของคุณ
3. ไปที่แท็บ **Messaging API**
4. ที่ส่วน **Webhook settings**:
   - **Webhook URL**: ใส่ `https://your-url.com/webhook`
   - คลิก **Update**
   - เปิด **Use webhook**: ON
   - คลิก **Verify** เพื่อทดสอบ (ต้องเห็น Success)
5. ที่ส่วน **LINE Official Account features**:
   - **Auto-reply messages**: OFF (ปิด)
   - **Greeting messages**: ตั้งค่าตามต้องการ

### 6. เพิ่ม Bot เป็นเพื่อนและทดสอบ

1. ใน Messaging API tab หา **QR code** หรือ **Bot basic ID**
2. เพิ่ม bot เป็นเพื่อนผ่าน LINE app
3. ส่งข้อความ "สวัสดี" เพื่อทดสอบ!

## 🛠️ การพัฒนาและปรับแต่ง

### รัน Development Mode (auto-reload)

```bash
npm run dev
```

### แก้ไขการตอบกลับ

แก้ไขไฟล์ `index.js` ในฟังก์ชัน `handleEvent()` เพื่อเพิ่มคำสั่งใหม่หรือแก้ไขการตอบกลับ

ตัวอย่างการเพิ่มคำสั่งใหม่:

```javascript
else if (userMessage.includes('อากาศ') || userMessage.includes('weather')) {
  replyMessage = {
    type: 'text',
    text: 'สำหรับดูข้อมูลอากาศ คุณสามารถเชื่อมต่อกับ Weather API ได้นะครับ! 🌤️'
  };
}
```

## 📝 ตัวอย่างการตอบกลับ

### Text Message with Quick Reply
```javascript
{
  type: 'text',
  text: 'สวัสดีครับ! ยินดีต้อนรับสู่ LINE Chatbot 🤖',
  quickReply: {
    items: [
      {
        type: 'action',
        action: {
          type: 'message',
          label: '📅 วันนี้',
          text: 'วันนี้'
        }
      },
      // ... ปุ่มอื่นๆ
    ]
  }
}
```

### Flex Message (สวยงาม)
```javascript
{
  type: 'flex',
  altText: '📅 วันที่ปัจจุบัน',
  contents: {
    type: 'bubble',
    header: {
      type: 'box',
      layout: 'vertical',
      contents: [
        {
          type: 'text',
          text: '📅 วันที่ปัจจุบัน',
          color: '#ffffff',
          weight: 'bold',
          size: 'xl',
          align: 'center'
        }
      ],
      backgroundColor: '#1DB446',
      paddingAll: '20px'
    },
    body: {
      type: 'box',
      layout: 'vertical',
      contents: [
        {
          type: 'text',
          text: 'วันศุกร์ที่ 15 พฤศจิกายน พ.ศ. 2568',
          size: 'lg',
          wrap: true,
          align: 'center'
        }
      ],
      paddingAll: '20px'
    }
  }
}
```

### Buttons Template
```javascript
{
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
      // ... ปุ่มอื่นๆ
    ]
  }
}
```

### Carousel Template
```javascript
{
  type: 'template',
  altText: 'ฟีเจอร์ที่น่าสนใจ',
  template: {
    type: 'carousel',
    columns: [
      {
        thumbnailImageUrl: 'https://via.placeholder.com/1024x1024.png',
        title: 'วันที่และเวลา',
        text: 'ดูวันที่และเวลาปัจจุบัน',
        actions: [
          {
            type: 'message',
            label: 'ดูวันนี้',
            text: 'วันนี้'
          },
          // ... actions อื่นๆ
        ]
      },
      // ... columns อื่นๆ
    ]
  }
}
```

## 🎨 LINE Message Types ที่รองรับ

- ✅ **Text** - ข้อความธรรมดา
- ✅ **Image** - รองรับการรับและส่งรูปภาพ
- ✅ **Video** - รองรับวิดีโอ
- ✅ **Audio** - รองรับเสียง
- ✅ **Location** - รองรับข้อมูลตำแหน่ง
- ✅ **Sticker** - รองรับสติกเกอร์
- ✅ **Flex Message** - UI ที่ปรับแต่งได้สวยงาม (ใช้แล้ว!)
- ✅ **Template Message** - Buttons และ Carousel (ใช้แล้ว!)
- ✅ **Quick Reply** - ปุ่มด่วน (ใช้แล้ว!)

## 🆕 อัพเดทล่าสุด

### Version 2.0 - Enhanced Interactive Features

**ฟีเจอร์ใหม่:**

1. **Quick Reply Buttons** 🎯
   - ปุ่มด่วนสำหรับเลือกคำสั่งได้ง่ายๆ
   - แสดงที่ด้านล่างข้อความทุกครั้ง
   - 5 ปุ่มหลัก: วันนี้, เวลา, มุกตลก, เมนู, ช่วยเหลือ

2. **Flex Messages** 🎨
   - ข้อความสวยงามพร้อมการ์ดสีสัน
   - แสดงวันที่และเวลาแบบสวยงาม
   - สีที่แตกต่างกันสำหรับแต่ละประเภท

3. **Template Messages** 📱
   - **Buttons Template**: เมนูแบบปุ่มกดง่าย
   - **Carousel Template**: แกลเลอรี่หมุนดูฟีเจอร์

4. **รองรับ Media Types** 🖼️
   - รับและตอบกลับ Sticker
   - รับและตอบกลับ Image
   - รับและแสดงข้อมูล Location

5. **ปรับปรุง UX** ✨
   - Logging ระบบดีขึ้น
   - Error handling ที่ดีกว่า
   - เพิ่มมุกตลกเป็น 8 มุก!

**คำสั่งใหม่:**
- `เมนู` - แสดง Buttons Template
- `แกลเลอรี่` - แสดง Carousel Template
- `เกี่ยวกับ` - ข้อมูลเกี่ยวกับบอท

## 🔧 Troubleshooting

### Bot ไม่ตอบกลับ
1. ตรวจสอบว่า server กำลังรันอยู่
2. ตรวจสอบว่า Webhook URL ถูกต้อง
3. ตรวจสอบว่า `CHANNEL_ACCESS_TOKEN` และ `CHANNEL_SECRET` ถูกต้อง
4. ดู logs ของ server: `npm start`
5. ทดสอบ Webhook ด้วยปุ่ม "Verify" ใน LINE Console

### Webhook Verify ไม่ผ่าน
1. ตรวจสอบว่า URL เข้าถึงได้จาก internet
2. ตรวจสอบว่า URL ลงท้ายด้วย `/webhook`
3. ต้องเป็น HTTPS (ใช้ ngrok หรือ deploy บน cloud)

### Error: Cannot find module
```bash
# ลบ node_modules และติดตั้งใหม่
rm -rf node_modules
npm install
```

## 📚 Resources

- [LINE Messaging API Documentation](https://developers.line.biz/en/docs/messaging-api/)
- [LINE Bot SDK for Node.js](https://github.com/line/line-bot-sdk-nodejs)
- [Flex Message Simulator](https://developers.line.biz/flex-simulator/)
- [LINE Developers Console](https://developers.line.biz/)

## 🆓 ค่าใช้จ่าย (ฟรี!)

- LINE Messaging API: **ฟรี** (จำกัด 500 ข้อความต่อเดือนสำหรับแผนฟรี)
- ngrok: **ฟรี** (สำหรับทดสอบ)
- Render/Railway: **ฟรี** (มี free tier)

สำหรับการใช้งานจริงที่มีผู้ใช้เยอะ คุณอาจต้องอัพเกรดแผนของ LINE หรือ hosting

## 📄 License

MIT License - ใช้งานฟรี แก้ไขได้ตามใจชอบ!

## 🤝 Contributing

Pull requests are welcome! สามารถแก้ไข ปรับปรุง หรือเพิ่มฟีเจอร์ได้เลยครับ

---

สร้างด้วย ❤️ สำหรับคนไทย | Made with ❤️ for Thai developers

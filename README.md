# Tendonix

เว็บแอปติดตามการฟื้นฟูหลังผ่าตัดข้อเข่า ผู้ป่วยกรอกข้อมูลเบื้องต้น ใช้กล้องวัดมุมเข่าด้วยการตรวจจับท่าทาง (pose detection) และดูโปรแกรมกายภาพบำบัดแบ่งตามระยะการฟื้นตัว

## ฟีเจอร์

- **ข้อมูลเบื้องต้นผู้ป่วย**: กรอกชื่อ วันที่ผ่าตัด และข้างที่ผ่าตัด
- **วิเคราะห์ท่าทางด้วยกล้อง**: ใช้โมเดล MoveNet (TensorFlow.js) ตรวจจับจุดข้อต่อบนร่างกายผ่านเว็บแคม และคำนวณมุมเข่าซ้ายและขวา
- **ผลการฟื้นฟู**: แสดงคะแนนและมุมเข่าล่าสุดของผู้ใช้ พร้อมกราฟ (Chart.js)
- **ประวัติการประเมิน**: ดูผลการประเมินย้อนหลังได้
- **โปรแกรมกายภาพบำบัด**: ท่าฝึก 5 ระยะ ตั้งแต่ช่วงเริ่มต้นจนถึงการกลับไปใช้งานระดับสูง พร้อมรูปประกอบและจำนวนครั้ง/เซตที่แนะนำ
- **ระบบสมาชิก**: สมัครสมาชิก เข้าสู่ระบบ และจัดการข้อมูลผู้ใช้ผ่าน Firebase Authentication

## เทคโนโลยีที่ใช้

| ส่วน | เทคโนโลยี |
| --- | --- |
| UI | React 19, React Router |
| Build tool | Vite |
| Pose detection | TensorFlow.js, `@tensorflow-models/pose-detection` (MoveNet) |
| กราฟ | Chart.js, react-chartjs-2 |
| Backend | Firebase Authentication, Cloud Firestore, Storage, Hosting |

## โครงสร้างโปรเจค

```
Tendonix/
├── public/              # รูปภาพโลโก้ และรูปท่าทางกายภาพ (phase1–phase5)
├── src/
│   ├── components/      # CameraComponent, Questionnaire, RecoveryResult, PhysiotherapyPopup
│   ├── pages/           # HomePage, CameraPage, ResultPage, HistoryPage, PhysioPage, LoginPage, RegisterPage, UserPage
│   ├── utils/           # poseDetection.js (โหลดโมเดลและตรวจจับท่าทาง)
│   ├── firebaseConfig.js
│   ├── App.jsx          # เส้นทาง (routes) และการตรวจสอบสถานะล็อกอิน
│   └── main.jsx
├── firebase.json        # การตั้งค่า Firebase Hosting
├── .firebaserc          # ชื่อโปรเจค Firebase
└── vite.config.js
```

`CPE120/` เป็นโค้ดภาษา C++ แบบฝึกหัด (array, stack, queue, set) ไม่เกี่ยวข้องกับตัวเว็บแอป

## การติดตั้งและรันในเครื่อง

ต้องมี [Node.js](https://nodejs.org/) (แนะนำเวอร์ชัน 18 ขึ้นไป)

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. ติดตั้ง react-router-dom (ใช้ใน src/App.jsx แต่ยังไม่อยู่ใน package.json)
npm install react-router-dom

# 3. รันโหมดพัฒนา
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:5173` การวิเคราะห์ท่าทางต้องอนุญาตให้เว็บเข้าถึงกล้อง

### คำสั่งอื่น

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `npm run build` | build ไฟล์ production ลงโฟลเดอร์ `dist/` |
| `npm run preview` | ทดสอบไฟล์ที่ build แล้วบนเครื่อง |
| `npm run lint` | ตรวจโค้ดด้วย ESLint |

## การ deploy ไป Firebase Hosting

```bash
npm run build
npx firebase deploy --only hosting
```

`firebase.json` ชี้ไปที่โฟลเดอร์ `dist` และ rewrite ทุกเส้นทางไป `index.html` เพื่อให้ React Router ทำงานได้

## การตั้งค่า Firebase

ค่าการเชื่อมต่อของโปรเจคอยู่ใน `src/firebaseConfig.js` ค่า `apiKey` ของ Firebase Web SDK ไม่ใช่ความลับโดยตรง แต่การเข้าถึงข้อมูลจริงควบคุมด้วย **Firestore Security Rules** และ **Storage Rules** ก่อนใช้งานจริงควรกำหนดกฎให้ผู้ใช้อ่านได้เฉพาะข้อมูลของตัวเอง

## ข้อควรทราบ

- เว็บแอปนี้เป็นเครื่องมือช่วยติดตามการฟื้นฟูเบื้องต้น ผลการวัดมุมจากกล้องไม่ใช่การวินิจฉัยทางการแพทย์ ควรปรึกษานักกายภาพบำบัดหรือแพทย์ก่อนปรับโปรแกรมการฝึก
- การวัดมุมขึ้นอยู่กับแสง ระยะห่างจากกล้อง และมุมที่ตั้งกล้อง

## ผู้จัดทำ

โปรเจคเพื่อการเรียนวิชา CPE121 

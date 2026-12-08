import React, { useState, useEffect } from 'react';

const phases = {
  1: [
    { id: 1, activity: 'Passive Range of Motion (ROM)', detail: 'นอนหงาย วางผ้าขนหนูม้วนใต้ส้นเท้า ปล่อยให้เข่าเหยียดตรงโดยแรงโน้มถ่วง ค้างไว้ 5–10 นาที ', times: '3–5 ครั้งต่อวัน', image: '/images/phase1-1.png', caption: 'ช่วยเพิ่มช่วงการเคลื่อนไหวของข้อเข่าและลดความตึง' },
    { id: 2, activity: 'Extension Exercises', detail: 'นั่งบนเก้าอี้ ยืดเข่าให้ตรงที่สุดเท่าที่ทำได้โดยไม่รู้สึกเจ็บ ค้างไว้ 5–7 วินาที แล้วค่อย ๆ งอเข่ากลับ ทำซ้ำ 10 ครั้ง', times: '3–5 ครั้งต่อวัน', image: '/images/phase1-2.png', caption: 'ช่วยฟื้นฟูความสามารถในการเหยียดเข่าเต็มที่ ซึ่งสำคัญต่อการเดินและยืนอย่างมั่นคง' },
    { id: 3, activity: 'Quad Setting', detail: 'นอนหงาย เหยียดขาตรง เกร็งกล้ามเนื้อหน้าขา (quadriceps) โดยกดเข่าลงไปที่พื้นหรือที่นอน ค้างไว้ 5 วินาที แล้วผ่อนคลาย ทำซ้ำ 10–15 ครั้ง', times: '3–5 ครั้งต่อวัน', image: '/images/phase1-3.png', caption: 'ช่วยเสริมสร้างกล้ามเนื้อหน้าขา ซึ่งมีบทบาทสำคัญในการควบคุมการเคลื่อนไหวของข้อเข่า' },
    { id: 4, activity: 'Heel Slides', detail: 'นอนหงาย งอเข่าโดยเลื่อนส้นเท้าเข้าหาตัวช้า ๆ จนรู้สึกตึงที่ข้อเข่า แล้วค่อย ๆ เหยียดขากลับ ทำซ้ำ 10–20 ครั้ง', times: '2–3 ครั้งต่อวัน', image: '/images/phase1-4.png', caption: 'ช่วยเพิ่มความยืดหยุ่นและช่วงการเคลื่อนไหวของข้อเข่า เหมาะสำหรับการเริ่มต้นฟื้นฟูหลังการผ่าตัด' },
    { id: 5, activity: 'Straight Leg Raises', detail: 'นอนหงาย งอเข่าข้างหนึ่งให้เท้าวางราบกับพื้น อีกข้างเหยียดตรง ยกขาตรงขึ้นประมาณ 6–10 นิ้ว ค้างไว้ 5 วินาที แล้วค่อย ๆ ลดลง ทำซ้ำ 10–15 ครั้ง', times: '2–3 ครั้งต่อวัน', image: '/images/phase1-5.png', caption: 'ช่วยเสริมสร้างกล้ามเนื้อหน้าขาโดยไม่เพิ่มแรงกดที่ข้อเข่า เหมาะสำหรับผู้ที่มีอาการปวดข้อเข่า' },
  ],
  2: [
    { id: 6, activity: 'Wall Slide', detail: 'ยืนพิงกำแพง งอเข่าช้า ๆ ขณะเลื่อนหลังลงจนเข่างอประมาณ 45–90° แล้วค้างไว้ 5 วินาที จากนั้นยืดกลับ', times: '10–15 ครั้ง / 2–3 เซต / วัน',image: '/images/phase2-1.png',caption: 'เพิ่มแรงควบคุมและความแข็งแรงของกล้ามเนื้อรอบเข่า'  },
    { id: 7, activity: 'Active-assisted Flexion', detail: 'นั่งหรือนอนใช้มือหรือสายรั้งช่วยดึงขาเข้าหาตัวให้งอเข่าให้มากที่สุดเท่าที่ทำได้โดยไม่เจ็บ', times: '10–15 ครั้ง / วัน',image: '/images/phase2-2.png',caption: 'ช่วยพัฒนาการงอเข่าและลดตึงกล้ามเนื้อหลังผ่าตัด' },
    { id: 8, activity: 'ปั่นจักรยานเบา ๆ (เมื่อ flexion ≥ 105°)', detail: 'ใช้จักรยานอยู่กับที่ (stationary bike) ปั่นช้า ๆ แบบไม่มีแรงต้านหรือเบาที่สุด', times: '5–10 นาที / วัน (เริ่มจาก 1–2 นาทีหากยังใหม่)',image: '/images/phase2-3.png',caption: 'เพิ่ม ROM และลดตึงข้อเข่าโดยไม่กระแทก' },
    { id: 9, activity: 'Hamstring', detail: 'นั่งเหยียดขาไปข้างหน้า แล้วก้มตัวช้า ๆ เอื้อมมือแตะปลายเท้า ค้างไว้ 15–30 วินาที', times: '3–4 ครั้ง / วัน',image: '/images/phase2-4.png',caption: 'เพิ่มความยืดหยุ่นของกล้ามเนื้อหลังต้นขา ช่วยให้การเหยียดเข่าทำได้ดีขึ้น' },
  ],

  3: [
    { id: 10, activity: 'Stationary Bike', detail: 'ปั่นจักรยานอยู่กับที่ ปรับระดับแรงต้านให้ต่ำหรือไม่มีเลย ปั่นอย่างช้า ๆ', times: '10–15 นาที / วัน',image: '/images/phase3-1.png',caption: 'เพิ่มการเคลื่อนไหวข้อเข่าแบบต่อเนื่องโดยไม่กระแทก เหมาะหลังงอเข่าได้ ≥ 105°' },
    { id: 11, activity: 'Squat มุมเล็ก (≤ 45°)', detail: 'ยืนแยกเท้ากว้างเท่าไหล่ ค่อย ๆ ย่อตัวลงโดยงอเข่าประมาณไม่เกิน 45° แล้วกลับขึ้น ทำช้า ๆ', times: '10–15 ครั้ง / 2–3 เซต / วัน' ,image: '/images/phase3-2.png',caption: 'เสริมกล้ามเนื้อต้นขา โดยไม่ลงน้ำหนักลึกเกินไป ลดแรงกดที่ข้อเข่า '},
    { id: 12, activity: 'Step-up / Step-down', detail: 'ขึ้น–ลงบนแท่นเตี้ย ๆ (เช่น ขั้นบันได) ใช้ขาเดียวทำงานต่อครั้ง ควบคุมจังหวะให้ช้า', times: '10 ครั้งต่อข้าง / 2–3 เซต / วัน',image: '/images/phase3-3.png',caption: 'เพิ่มความมั่นคงของข้อเข่าและกล้ามเนื้อรอบ ๆ' },
    { id: 13, activity: 'ฝึกเดินขึ้นลงบันได', detail: 'เดินขึ้น–ลงบันไดวันละ 1–2 รอบ โดยมีราวจับช่วยประคองหากยังไม่มั่นคง', times: '5–10 นาที / วัน หรือ 2–3 รอบขึ้น–ลง',image: '/images/phase3-4.png',caption: 'ฝึกการถ่ายน้ำหนักจริงในชีวิตประจำวัน เพิ่มความคล่องตัวหลังผ่าตัด' },
  ],

  4: [
    { id: 14, activity: 'Deep Squat', detail: 'ย่อตัวลงให้เข่างอมากกว่า 90° โดยหลังตรง และน้ำหนักตัวกระจายที่ส้นเท้า ยืดตัวกลับขึ้น', times: '10–12 ครั้ง / 2–3 เซต / วัน',image: '/images/phase4-1.png',caption: 'เพิ่มความแข็งแรงของกล้ามเนื้อรอบข้อเข่า แต่ควรทำเมื่อมี ROM เพียงพอ' },
    { id: 15, activity: 'Lunge', detail: 'ก้าวขาข้างหนึ่งไปข้างหน้า งอเข่าทั้งสองข้างลงประมาณ 90° แล้วดันตัวกลับ ทำสลับข้าง', times: '10 ครั้งต่อข้าง / 2 เซต / วัน',image: '/images/phase4-2.png',caption: 'พัฒนากล้ามเนื้อต้นขาและความมั่นคงของข้อเข่า' },
    { id: 16, activity: 'ยืดกล้ามเนื้อเต็มช่วง', detail: 'ทำท่ายืดกล้ามเนื้อต้นขาและน่อง เช่น ยืด hamstring, calf stretch, quad stretch ค้างไว้ 20–30 วินาที', times: '2–3 เซต / วัน',image: '/images/phase3-1.png',image: '/images/phase4-3.png',caption: 'เพิ่มความยืดหยุ่น ลดการตึงตัวของกล้ามเนื้อที่เกี่ยวข้องกับข้อเข่า' },
    { id: 17, activity: 'ฝึกนั่งพับขา', detail: 'นั่งบนพื้นหรือเตียง โดยพับขาให้งอเข่าไปด้านหลังช้า ๆ เท่าที่ทำได้โดยไม่เจ็บ', times: 'วันละ 1–2 ครั้ง ครั้งละ 3–5 นาที',image: '/images/phase4-4.png',caption: 'ฝึกความสามารถในการพับขาจนสุด ซึ่งจำเป็นต่อการนั่งพื้นหรือทำกิจวัตรประจำวัน' },
  ],

  5: [
    { id: 18, activity: 'ฝึก ROM ที่เกี่ยวข้องกับกีฬา (เช่น กระโดด ย่อ-ตัว)', detail: 'ฝึกเคลื่อนไหวที่ใช้ในกีฬา เช่น Jump squat, Single-leg hop, Landing control', times: '2–3 ครั้ง / สัปดาห์',image: '/images/phase5-1.png',caption: 'ใช้เตรียมความพร้อมกลับไปเล่นกีฬา เน้นการควบคุมท่าทางอย่างปลอดภัย' },
    { id: 19, activity: 'Functional Testing', detail: 'ทำแบบทดสอบการเคลื่อนไหว เช่น Single-leg hop test, T-test, Y-balance test', times: 'ตามแผนกายภาพหรือโปรแกรมฟื้นฟู (เช่น ทุก 1–2 สัปดาห์ประเมิน 1 ครั้ง)',image: '/images/phase5-2.png',caption: 'ใช้ประเมินความพร้อมในการกลับไปทำกิจกรรมระดับสูง' },
    { id: 20, activity: 'การฟื้นตัวขั้นสูง', detail: 'โปรแกรมเฉพาะบุคคล เช่น Sprint, Cutting drills, Agility ladder, Plyometric', times: 'ตามคำแนะนำของนักกายภาพ (ปกติ 2–4 ครั้ง/สัปดาห์)',image: '/images/phase5-3.png',caption: 'สำหรับนักกีฬา หรือผู้ที่ต้องการกลับไปใช้งานเข่าระดับสูง' },
  ],
  // เพิ่ม phase 2-5 ตามที่คุณมี (ตัดออกเพื่อความกระชับ)
};

const PhysiotherapyPage = () => {
  const [currentPhase, setCurrentPhase] = useState('1');
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [estimatedPhase, setEstimatedPhase] = useState(1);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('recoveryFormData'));
    const days = savedData?.daysAfterSurgery || 0;

    if (days <= 14) setEstimatedPhase(1);
    else if (days <= 42) setEstimatedPhase(2);
    else if (days <= 84) setEstimatedPhase(3);
    else if (days <= 168) setEstimatedPhase(4);
    else setEstimatedPhase(5);
  }, []);

  const tasks = phases[currentPhase] || [];
  const allChecked = tasks.length > 0 && tasks.every(task => checkedItems[`${currentPhase}-${task.id}`]);

  const toggleCheckbox = (id) => {
    const key = `${currentPhase}-${id}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>
        🦶 การกายภาพ – ระยะที่ {currentPhase}<br />
        <span style={{ fontSize: '1rem', color: '#555' }}>
          ระยะที่ประเมินได้: ระยะที่ {estimatedPhase}
        </span>
      </h2>

      <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
        {['1', '2', '3', '4', '5'].map(p => (
          <button
            key={p}
            onClick={() => setCurrentPhase(p)}
            style={{
              margin: '0.25rem',
              backgroundColor: currentPhase === p ? '#00796b' : '#ccc',
              color: 'white',
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ระยะ {p}
          </button>
        ))}
      </div>

      {tasks.length > 0 ? (
        <>
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>กิจกรรม</th>
                <th>รายละเอียด</th>
                <th>จำนวนครั้ง</th>
                <th>ดูรูปภาพ</th>
                <th>ทำแล้ว</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td>{task.activity}</td>
                  <td>{task.detail}</td>
                  <td>{task.times}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      onClick={() => setSelectedImage({ src: task.image, caption: task.caption })}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1.2rem'
                      }}
                    >
                      ℹ️
                    </button>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={!!checkedItems[`${currentPhase}-${task.id}`]}
                      onChange={() => toggleCheckbox(task.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {allChecked && (
            <div style={{ marginTop: '1rem', backgroundColor: '#e0ffe0', padding: '1rem', borderRadius: '6px' }}>
              🎉 ทำการกายภาพครบแล้วในวันนี้ พรุ่งนี้ลุยต่อ!
            </div>
          )}

          {selectedImage && (
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
              justifyContent: 'center', alignItems: 'center', zIndex: 999
            }}>
              <div style={{
                backgroundColor: '#fff', padding: '1rem', borderRadius: '8px',
                maxWidth: '600px', width: '90%', textAlign: 'center', position: 'relative'
              }}>
                <img
                  src={selectedImage.src}
                  alt="activity"
                  style={{ width: '100%', borderRadius: '6px' }}
                />
                <p style={{ marginTop: '0.5rem' }}>{selectedImage.caption}</p>
                <button
                  onClick={() => setSelectedImage(null)}
                  style={{
                    marginTop: '1rem',
                    backgroundColor: '#e53935',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 1.5rem',
                    cursor: 'pointer'
                  }}
                >
                  ❌ ปิดภาพ
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <p style={{ marginTop: '1rem' }}>🔧 กำลังเพิ่มกิจกรรมของระยะนี้ในลำดับถัดไป</p>
      )}
    </div>
  );
};

export default PhysiotherapyPage;
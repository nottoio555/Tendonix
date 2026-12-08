import React, { useState } from 'react';

const Questionnaire = () => {
  const [form, setForm] = useState({
    name: '',
    postOpDay: '',
    side: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleNext = (e) => {
    e.preventDefault();

    const formData = {
      ...form,
      totalScore: 0 // ไม่มีแบบประเมินอื่นแล้ว
    };

    localStorage.setItem('recoveryFormData', JSON.stringify(formData));
    alert('✅ ข้อมูลถูกจัดเก็บชั่วคราวแล้ว กำลังไปหน้ากล้อง...');
    window.location.href = '/camera';
  };

  return (
    <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px', margin: '0 auto', padding: '1rem', borderRadius: '8px' }}>
      <h2>📄 ข้อมูลเบื้องต้นผู้ป่วย</h2>

      <label>
        ชื่อผู้ป่วย:
        <input type="text" name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        วันที่ผ่าตัด:
        <input type="date" name="postOpDay" value={form.postOpDay} onChange={handleChange} required />
      </label>

      <label>
        ข้างที่ผ่าตัด:
        <select name="side" value={form.side} onChange={handleChange} required>
          <option value="">-- เลือก --</option>
          <option value="ขวา">ขวา</option>
          <option value="ซ้าย">ซ้าย</option>
        </select>
      </label>

      <button type="submit">➡️ ไปหน้ากล้อง</button>
    </form>
  );
};

export default Questionnaire;

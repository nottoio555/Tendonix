import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc
} from 'firebase/firestore';

const UserPage = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const q = query(
          collection(db, 'questionnaire'),
          where('uid', '==', user.uid)
        );
        const snapshot = await getDocs(q);
        const fetched = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            ...data,
            id: doc.id,
            postOpDay: data.postOpDay,
            createdAt: data.createdAt?.toDate?.() || new Date()
          };
        });
        setRecords(fetched);
      } catch (err) {
        console.error('❌ Error fetching user data:', err);
      }
    };

    fetchData();
  }, []);

  const calculateDaysSince = (startDate, endDate) => {
    try {
      const sDate = new Date(startDate);
      const eDate = new Date(endDate);
      const diffTime = eDate - sDate;
      return Math.floor(diffTime / (1000 * 60 * 60 * 24));
    } catch {
      return '-';
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('คุณแน่ใจว่าต้องการลบข้อมูลนี้?')) return;

    try {
      await deleteDoc(doc(db, 'questionnaire', id));
      setRecords(records.filter(record => record.id !== id));
      alert('🗑️ ลบข้อมูลเรียบร้อยแล้ว');
    } catch (err) {
      console.error('❌ Error deleting document:', err);
      alert('❌ ลบข้อมูลไม่สำเร็จ');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
      <h2>📋 ข้อมูลผู้ป่วยของฉัน</h2>
      {records.length === 0 ? (
        <p>ยังไม่มีข้อมูล</p>
      ) : (
        records.map((rec) => (
          <div
            key={rec.id}
            style={{
              marginBottom: '1.5rem',
              padding: '1rem',
              border: '1px solid #ccc',
              borderRadius: '8px',
              backgroundColor: '#f9f9f9'
            }}
          >
            <p><strong>ชื่อ:</strong> {rec.name}</p>
            <p><strong>ผ่าตัดข้าง:</strong> ({rec.side})</p>
            <p><strong>วันที่ผ่าตัด:</strong> {rec.postOpDay}</p>
            <p><strong>ผ่าตัดมาแล้ว:</strong> {calculateDaysSince(rec.postOpDay, rec.createdAt)} วัน</p>
            <p><strong>วันที่กรอก:</strong> {rec.createdAt.toLocaleDateString('th-TH')}</p>
            <p><strong>คะแนนรวม:</strong> {(rec.finalTotalScore ?? (rec.totalScore + rec.cameraScore)) ?? '–'} / 100</p>

            <button
              onClick={() => handleDelete(rec.id)}
              style={{
                marginTop: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#d32f2f',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              🗑️ ลบข้อมูลนี้
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default UserPage;

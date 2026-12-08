import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import RecoveryResult from '../components/RecoveryResult';
import PhysiotherapyPopup from '../components/PhysiotherapyPopup';

const ResultsPage = () => {
  const [questionnaireScore, setQuestionnaireScore] = useState(null);
  const [cameraScore, setCameraScore] = useState(null);
  const [postOpDay, setPostOpDay] = useState(null);
  const [recordDate, setRecordDate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [leftKneeAngle, setLeftKneeAngle] = useState(null);
  const [rightKneeAngle, setRightKneeAngle] = useState(null);

  useEffect(() => {
    const fetchLatestResults = async () => {
      setLoading(true);
      const user = auth.currentUser;
      if (!user) {
        alert('กรุณาเข้าสู่ระบบก่อน');
        return;
      }

      try {
        const q = query(
          collection(db, 'questionnaire'),
          where('uid', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(1)
        );
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const data = snapshot.docs[0].data();
          setQuestionnaireScore(data.totalScore ?? null);
          setCameraScore(data.cameraScore ?? null);
          setPostOpDay(data.postOpDay);
          setRecordDate(data.createdAt.toDate?.() ?? new Date());
          setLeftKneeAngle(
            data.leftKneeAngle != null ? parseFloat(data.leftKneeAngle) : null
          );
          setRightKneeAngle(
            data.rightKneeAngle != null ? parseFloat(data.rightKneeAngle) : null
          );
        }
      } catch (err) {
        console.error('❌ Error fetching results:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestResults();
  }, []);

  const calculateDaysAfterSurgery = () => {
    if (!postOpDay || !recordDate) return 0;
    const postDate = new Date(postOpDay);
    const diff = Math.floor((recordDate - postDate) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem', textAlign: 'center' }}>
      <h2>📊 ผลการประเมินล่าสุด</h2>

      {loading ? (
        <p>⏳ กำลังโหลดข้อมูล...</p>
      ) : (
        <>
          <RecoveryResult
            cameraScore={cameraScore}
            leftKneeAngle={leftKneeAngle}
            rightKneeAngle={rightKneeAngle} 
          />

          <button
            onClick={() => setShowPopup(true)}
            style={{
              marginTop: '1.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#1976d2',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            💡 ดูคำแนะนำการกายภาพ
          </button>

          {showPopup && (
            <PhysiotherapyPopup
              isOpen={showPopup}
              onClose={() => setShowPopup(false)}
              daysAfterSurgery={calculateDaysAfterSurgery()}
              leftKneeAngle={leftKneeAngle}
              rightKneeAngle={rightKneeAngle}

            />
          )}
        </>
      )}
    </div>
  );
};

export default ResultsPage;
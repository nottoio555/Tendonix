import React from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';

Modal.setAppElement('#root');

const phaseImages = [
  { min: 0, max: 14, label: 'ระยะที่ 1 (0-2 สัปดาห์)', image: '/physio/phase1.png' },
  { min: 15, max: 42, label: 'ระยะที่ 2 (2-6 สัปดาห์)', image: '/physio/phase2.png' },
  { min: 43, max: 84, label: 'ระยะที่ 3 (6-12 สัปดาห์)', image: '/physio/phase3.png' },
  { min: 85, max: 168, label: 'ระยะที่ 4 (12-24 สัปดาห์)', image: '/physio/phase4.png' },
  { min: 169, max: Infinity, label: 'ระยะที่ 5 (6 เดือนขึ้นไป)', image: '/physio/phase5.png' },
];

const getExpectedKneeAngle = (days) => {
  if (days <= 14) return { phase: 1, min: 45, max: 60 };
  if (days <= 42) return { phase: 2, min: 60 };
  if (days <= 84) return { phase: 3, min: 90 };
  if (days <= 168) return { phase: 4, min: 110 };
  return { phase: 5, min: 125 };
};

const isAngleAcceptable = (avg, expected) => {
  if (!expected || typeof avg !== 'number') return true;
  if (expected.max) return avg >= expected.min && avg <= expected.max;
  return avg >= expected.min;
};

const PhysiotherapyPopup = ({ isOpen, onClose, daysAfterSurgery, leftKneeAngle, rightKneeAngle }) => {
  const navigate = useNavigate();

  const matchedPhase = phaseImages.find(
    (phase) => daysAfterSurgery >= phase.min && daysAfterSurgery <= phase.max
  );

  const avgAngle =
    typeof leftKneeAngle === 'number' && typeof rightKneeAngle === 'number'
      ? (leftKneeAngle + rightKneeAngle) / 2
      : typeof leftKneeAngle === 'number'
        ? leftKneeAngle
        : typeof rightKneeAngle === 'number'
          ? rightKneeAngle
          : null;

  const expected = getExpectedKneeAngle(daysAfterSurgery);
  const isAcceptable = isAngleAcceptable(avgAngle, expected);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Physiotherapy Modal"
      style={{
        overlay: {
          zIndex: 1000,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
        },
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          transform: 'translate(-50%, -50%)',
          width: '80%',
          maxWidth: '800px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '12px',
          padding: '2rem',
          position: 'relative',
        },
      }}
    >
      <h2>📌 คำแนะนำการกายภาพ</h2>
      {matchedPhase ? (
        <div style={{ textAlign: 'center' }}>
          <p><strong>{matchedPhase.label}</strong></p>
          <img
            src={matchedPhase.image}
            alt={matchedPhase.label}
            style={{ width: '100%', borderRadius: '10px', marginTop: '1rem' }}
          />
          {!isAcceptable && (
            <p style={{ color: 'red', marginTop: '1rem', fontWeight: 'bold' }}>
              ⚠️ มุมข้อเข่าของคุณยังไม่เหมาะสมกับระยะนี้ ควรปรึกษาแพทย์ก่อนเริ่มกายภาพบำบัด
            </p>
          )}
        </div>
      ) : (
        <p>❌ ไม่พบข้อมูลระยะที่เหมาะสม</p>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
        <button
          onClick={onClose}
          style={{
            padding: '0.6rem 1.2rem',
            backgroundColor: '#b71c1c',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          ❌ ปิดหน้าต่าง
        </button>

        <button
          onClick={() => {
            if (!isAcceptable) {
              alert('⚠️ คุณอาจจะต้องปรึกษาแพทย์ก่อนการกายภาพบำบัดเพื่อความปลอดภัย');
            }
            navigate('/physio');
          }}
          style={{
            padding: '0.6rem 1.2rem',
            backgroundColor: '#2e7d32',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          🟢 ไปยังวิธีกายภาพ
        </button>
      </div>
    </Modal>
  );
};

export default PhysiotherapyPopup;

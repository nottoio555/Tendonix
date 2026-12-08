const RecoveryResult = ({ cameraScore, leftKneeAngle, rightKneeAngle }) => {
  const hasLeft = typeof leftKneeAngle === 'number';
  const hasRight = typeof rightKneeAngle === 'number';

  return (
    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
      {(hasLeft || hasRight) && (
        <p>
          🦵 มุมข้อเข่าที่วัดได้:
          {hasLeft && ` ซ้าย ${leftKneeAngle.toFixed(1)}°`}
          {hasRight && ` ขวา ${rightKneeAngle.toFixed(1)}°`}
        </p>
      )}

      <p>
        📷 คะแนนจากกล้อง: {typeof cameraScore === 'number' ? `${cameraScore} / 100` : '–'}
      </p>
    </div>
  );
};


export default RecoveryResult;

import React, { useRef, useEffect, useState } from 'react';
import { initPoseDetector, detectPose } from '../utils/poseDetection';
import { db, auth } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';


const CameraComponent = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [poseData, setPoseData] = useState(null);
  const [legsDetected, setLegsDetected] = useState(false);
  const [cameraType, setCameraType] = useState('user');
  const [detectorReady, setDetectorReady] = useState(false);
  const [leftKneeAngle, setLeftKneeAngle] = useState(null);
  const [rightKneeAngle, setRightKneeAngle] = useState(null);
  const [showTutorial, setShowTutorial] = useState(true); // สำหรับ Popup
  const navigate = useNavigate();

  

  useEffect(() => {
    if (showTutorial) return; // ยังไม่เริ่มจับ pose
    const setup = async () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: cameraType },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = async () => {
            await initPoseDetector();
            setDetectorReady(true);
          };
        }
      } catch (err) {
        console.error('❌ Error accessing camera:', err);
      }
    };
    setup();
  }, [cameraType, showTutorial]);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!detectorReady || !videoRef.current || videoRef.current.readyState !== 4) return;

      const poses = await detectPose(videoRef.current);
      if (poses?.length > 0) {
        const keypoints = poses[0].keypoints;
        setPoseData(keypoints);

        const leftHip = keypoints.find(p => p.name === 'left_hip' && p.score > 0.5);
        const leftKnee = keypoints.find(p => p.name === 'left_knee' && p.score > 0.5);
        const leftAnkle = keypoints.find(p => p.name === 'left_ankle' && p.score > 0.5);
        const rightHip = keypoints.find(p => p.name === 'right_hip' && p.score > 0.5);
        const rightKnee = keypoints.find(p => p.name === 'right_knee' && p.score > 0.5);
        const rightAnkle = keypoints.find(p => p.name === 'right_ankle' && p.score > 0.5);

        const hasLegs = (leftKnee && leftAnkle) || (rightKnee && rightAnkle);
        setLegsDetected(hasLegs);

        if (hasLegs) {
          const leftAngle = calculateAngle(leftHip, leftKnee, leftAnkle);
          const rightAngle = calculateAngle(rightHip, rightKnee, rightAnkle);
          setLeftKneeAngle(leftAngle);
          setRightKneeAngle(rightAngle);
          drawSkeleton(keypoints);
        } else {
          setLeftKneeAngle(null);
          setRightKneeAngle(null);
          clearCanvas();
        }
      } else {
        setLegsDetected(false);
        setPoseData(null);
        setLeftKneeAngle(null);
        setRightKneeAngle(null);
        clearCanvas();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [detectorReady]);

  const calculateAngle = (A, B, C) => {
    const AB = { x: A.x - B.x, y: A.y - B.y };
    const CB = { x: C.x - B.x, y: C.y - B.y };
    const dot = AB.x * CB.x + AB.y * CB.y;
    const magAB = Math.hypot(AB.x, AB.y);
    const magCB = Math.hypot(CB.x, CB.y);
    const angle = Math.acos(dot / (magAB * magCB));
    return Math.round((angle * 180) / Math.PI);
  };

  const calculateCameraScore = (left, right) => {
  if (left == null || right == null) return 0;

  const avg = (left + right) / 2;
  const diff = Math.abs(left - right);

  // เกณฑ์ใหม่แบบเต็ม 100
  if (avg >= 130 && diff <= 10) return 100;
  if (avg >= 110 && diff <= 20) return 80;
  if (avg >= 90 && diff <= 30) return 60;
  if (avg >= 70) return 40;
  return 20;
};

  const handleSaveToFirebase = async () => {
    const user = auth.currentUser;
    if (!user || !poseData) return alert('กรุณากรอกแบบประเมินก่อน ');

    const savedForm = localStorage.getItem('recoveryFormData');
    if (!savedForm) return alert('❌ ไม่พบข้อมูลแบบประเมิน กรุณากรอกใหม่');

    const formData = JSON.parse(savedForm);
    const cameraScore = calculateCameraScore(leftKneeAngle, rightKneeAngle);
    const combinedTotal = formData.totalScore + cameraScore;

    try {
      await addDoc(collection(db, 'questionnaire'), {
        uid: user.uid,
        ...formData,
        leftKneeAngle,
        rightKneeAngle,
        cameraScore,
        finalTotalScore: combinedTotal,
        createdAt: serverTimestamp()
      });
      alert('✅ บันทึกผลแบบประเมิน + กล้องแล้ว');
      localStorage.removeItem('recoveryFormData');
      navigate('/result');
    } catch (err) {
      console.error('❌ ไม่สามารถบันทึกได้:', err);
      alert('❌ บันทึกไม่สำเร็จ');
    }
  };

  const drawSkeleton = (keypoints) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || !videoRef.current) return;

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const skeletonConnections = [
      ['left_hip', 'left_knee'], ['left_knee', 'left_ankle'],
      ['right_hip', 'right_knee'], ['right_knee', 'right_ankle']
    ];

    skeletonConnections.forEach(([a, b]) => {
      const pa = keypoints.find(p => p.name === a);
      const pb = keypoints.find(p => p.name === b);
      if (pa && pb && pa.score > 0.5 && pb.score > 0.5) {
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = 'cyan';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    keypoints.forEach((p) => {
      if (p.score > 0.5) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = 'lime';
        ctx.fill();
      }
    });

    const leftKnee = keypoints.find(p => p.name === 'left_knee');
    const rightKnee = keypoints.find(p => p.name === 'right_knee');
    if (leftKnee && leftKneeAngle !== null) {
      ctx.fillStyle = 'yellow';
      ctx.font = '16px Kanit';
      ctx.fillText(`${leftKneeAngle}°`, leftKnee.x + 10, leftKnee.y);
    }
    if (rightKnee && rightKneeAngle !== null) {
      ctx.fillStyle = 'yellow';
      ctx.font = '16px Kanit';
      ctx.fillText(`${rightKneeAngle}°`, rightKnee.x + 10, rightKnee.y);
    }
  };

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      {showTutorial ? (
        <div style={{ padding: '2rem', backgroundColor: '#f5f5f5', borderRadius: '18px' }}>
          <h3>👣 วิธีใช้งานกล้อง</h3>
          <p>ยืนในตำแหน่งที่กล้องสามารถเห็นขาทั้งสองข้างได้ชัดเจน</p>
          <p>รอให้กล้องตรวจจับขาทั้งสองข้างได้ แล้วกดบันทึกข้อมูล</p>
          <p>ตัวอย่าง</p>

          <img
      src="/tutorial-pose.png"  // สมมุติว่าคุณวางไฟล์ไว้ที่ public/tutorial-pose.png
      alt="ตัวอย่างการยืนให้กล้องเห็นขา"
      style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '1rem' }}
    />

          <button
            onClick={() => setShowTutorial(false)}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1.5rem',
              backgroundColor: '#00796b',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ▶️ เริ่มใช้งานกล้อง
          </button>
        </div>
      ) : (
        <>
          <h3>🎥 กล้องวิเคราะห์มุมเข่า (Knee Angle)</h3>

          <div style={{ position: 'relative' }}>
            <video ref={videoRef} autoPlay playsInline style={{ width: '100%', borderRadius: '6px' }} />
            <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
          </div>

          <button onClick={() => setCameraType(prev => (prev === 'user' ? 'environment' : 'user'))} style={{ marginTop: '1rem' }}>
            🔄 สลับกล้อง ({cameraType === 'user' ? 'กล้องหน้า' : 'กล้องหลัง'})
          </button>

          <p style={{ marginTop: '1rem' }}>
            {legsDetected ? '✅ ตรวจจับขาได้แล้ว' : '⏳ รอกล้องจับขาอยู่...'}
          </p>

          <div>
            <p>📐 มุมเข่าซ้าย: {leftKneeAngle ?? '–'}°</p>
            <p>📐 มุมเข่าขวา: {rightKneeAngle ?? '–'}°</p>
          </div>

          <button onClick={handleSaveToFirebase} style={{
            marginTop: '1rem',
            padding: '0.5rem 1.5rem',
            backgroundColor: '#00796b',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            💾 บันทึกผลจากกล้อง
          </button>
        </>
      )}
    </div>
  );
};

export default CameraComponent;

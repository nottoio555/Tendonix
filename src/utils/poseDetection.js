import * as poseDetection from '@tensorflow-models/pose-detection';
import '@tensorflow/tfjs-backend-webgl';
import * as tf from '@tensorflow/tfjs-core';

let detector = null;

/**
 * เริ่มต้นโหลดโมเดลตรวจจับท่าทาง (MoveNet)
 */
export const initPoseDetector = async () => {
  if (detector) {
    console.log('ℹ️ Detector already loaded');
    return;
  }

  await tf.setBackend('webgl');  // ✅ ใช้ WebGL
  await tf.ready();
  console.log('✅ TFJS backend:', tf.getBackend());

  const model = poseDetection.SupportedModels.MoveNet;
  const detectorConfig = {
    modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
  };

  detector = await poseDetection.createDetector(model, detectorConfig);
  console.log('✅ MoveNet detector loaded');
};

/**
 * ตรวจจับท่าทางจาก video element
 */
export const detectPose = async (videoElement) => {
  if (!detector || !videoElement) {
    console.warn('❌ Detector หรือ video ไม่พร้อม');
    return null;
  }

  try {
    const poses = await detector.estimatePoses(videoElement);
    console.log('🟢 detectPose():', poses);
    return poses;
  } catch (err) {
    console.error('❌ เกิดข้อผิดพลาดในการตรวจจับ:', err);
    return null;
  }
};

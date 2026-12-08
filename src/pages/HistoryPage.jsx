import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const HistoryPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, 'questionnaire'),
        where('uid', '==', user.uid),
        orderBy('createdAt')
      );

      const snapshot = await getDocs(q);
      const results = snapshot.docs.map(doc => ({
        ...doc.data(),
        date: doc.data().createdAt?.toDate().toLocaleDateString()
      }));
      setData(results);
    };

    fetchData();
  }, []);

  const chartData = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: 'ระดับความเจ็บปวด',
        data: data.map(d => Number(d.pain)),
        fill: false,
        borderColor: 'red',
        tension: 0.3
      }
    ]
  };

  return (
    <div>
      <h2>สถิติการฟื้นฟู</h2>
      {data.length ? <Line data={chartData} /> : <p>⏳ กำลังโหลดข้อมูล...</p>}
    </div>
  );
};

export default HistoryPage;

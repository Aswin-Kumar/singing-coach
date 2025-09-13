import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);

const PitchGraph = ({ pitchData }) => {
  if (!pitchData || pitchData.length === 0) {
    return <p>No pitch data to show.</p>;
  }

  const labels = pitchData.map((point) => point.time.toFixed(2) + 's');
  const dataPoints = pitchData.map((point) => point.pitch);

  const data = {
    labels,
    datasets: [
      {
        label: 'Pitch (Hz)',
        data: dataPoints,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Pitch Over Time',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time (s)',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Pitch (Hz)',
        },
        beginAtZero: false,
      },
    },
  };

  return (
    <div>
      <Line data={data} options={options} />;
      <div style={{
         width: '100%',
         maxWidth: '700px',
         marginTop: '2rem',
         background: '#fff',
         padding: '1rem',
         borderRadius: '12px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
}}>
  <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>
    Pitch Chart 🎵
  </h3>
  {/* Recharts graph here */}
</div>

    </div>);
};

export default PitchGraph;



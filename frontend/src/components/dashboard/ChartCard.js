import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ChartCard = ({ title, data, type = 'line', height = 300 }) => {
  const getChartData = () => {
    if (type === 'line') {
      return {
        labels: data.map(item => item.month),
        datasets: [
          {
            label: 'Projects',
            data: data.map(item => item.projects),
            borderColor: '#1976d2',
            backgroundColor: 'rgba(25, 118, 210, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
          },
          {
            label: 'Budget (₹Cr)',
            data: data.map(item => item.budget / 10000000),
            borderColor: '#dc004e',
            backgroundColor: 'rgba(220, 0, 78, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            yAxisID: 'y1',
          },
        ],
      };
    } else if (type === 'bar') {
      return {
        labels: data.map(item => item.name),
        datasets: [
          {
            label: 'Performance Score',
            data: data.map(item => item.score),
            backgroundColor: [
              '#1976d2',
              '#388e3c',
              '#f57c00',
              '#d32f2f',
              '#7b1fa2',
            ],
            borderRadius: 8,
            borderSkipped: false,
          },
        ],
      };
    }
  };

  const getChartOptions = () => {
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
          },
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: 'white',
          bodyColor: 'white',
          borderColor: '#1976d2',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true,
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: '#666',
          },
        },
        y: {
          grid: {
            color: 'rgba(0, 0, 0, 0.1)',
          },
          ticks: {
            color: '#666',
          },
        },
      },
    };

    if (type === 'line') {
      baseOptions.scales.y1 = {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: '#666',
        },
      };
    }

    return baseOptions;
  };

  const renderChart = () => {
    const chartData = getChartData();
    const options = getChartOptions();

    if (type === 'line') {
      return <Line data={chartData} options={options} />;
    } else if (type === 'bar') {
      return <Bar data={chartData} options={options} />;
    }
    
    return null;
  };

  return (
    <Card className="dashboard-card" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
          {title}
        </Typography>
        
        <Box className="chart-container" sx={{ height: height }}>
          {data && data.length > 0 ? (
            renderChart()
          ) : (
            <Box 
              display="flex" 
              alignItems="center" 
              justifyContent="center" 
              height="100%"
              color="text.secondary"
            >
              No data available
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ChartCard;

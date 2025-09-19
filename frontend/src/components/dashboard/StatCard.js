import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const StatCard = ({ title, value, icon, color = 'primary', trend }) => {
  const isPositiveTrend = trend && trend.startsWith('+');
  
  return (
    <Card 
      className="dashboard-card"
      sx={{ 
        height: '100%',
        background: `linear-gradient(135deg, ${getColorGradient(color)})`,
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box sx={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.2)', 
            borderRadius: '12px', 
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {React.cloneElement(icon, { fontSize: 'large' })}
          </Box>
          {trend && (
            <Chip
              icon={isPositiveTrend ? <TrendingUp /> : <TrendingDown />}
              label={trend}
              size="small"
              sx={{
                backgroundColor: isPositiveTrend ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                color: 'white',
                fontWeight: 600,
              }}
            />
          )}
        </Box>
        
        <Typography variant="h4" component="div" sx={{ fontWeight: 700, mb: 1 }}>
          {value}
        </Typography>
        
        <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
          {title}
        </Typography>
      </CardContent>
      
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          zIndex: 1,
        }}
      />
    </Card>
  );
};

const getColorGradient = (color) => {
  const gradients = {
    primary: '#1976d2, #1565c0',
    success: '#388e3c, #2e7d32',
    info: '#0288d1, #0277bd',
    warning: '#f57c00, #ef6c00',
    error: '#d32f2f, #c62828',
  };
  
  return gradients[color] || gradients.primary;
};

export default StatCard;

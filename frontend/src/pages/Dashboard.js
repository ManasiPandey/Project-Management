import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  People as PeopleIcon,
  LocationCity as CityIcon,
  AccountBalance as BudgetIcon,
  Assessment as MetricsIcon,
} from '@mui/icons-material';

// Components
import StatCard from '../components/dashboard/StatCard';
import ChartCard from '../components/dashboard/ChartCard';
import RecentActivities from '../components/dashboard/RecentActivities';
import NagarNigamGrid from '../components/dashboard/NagarNigamGrid';

// Services
import { dashboardAPI, apiUtils } from '../services/api';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overviewStats, setOverviewStats] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [performanceMetrics, setPerformanceMetrics] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load all dashboard data in parallel
      const [statsResponse, activitiesResponse, metricsResponse] = await Promise.all([
        dashboardAPI.getOverviewStats().catch(() => ({ data: getMockOverviewStats() })),
        dashboardAPI.getRecentActivities().catch(() => ({ data: getMockActivities() })),
        dashboardAPI.getPerformanceMetrics().catch(() => ({ data: getMockMetrics() })),
      ]);

      setOverviewStats(statsResponse.data);
      setRecentActivities(activitiesResponse.data);
      setPerformanceMetrics(metricsResponse.data);
    } catch (err) {
      const errorInfo = apiUtils.handleError(err);
      setError(errorInfo.message);
      
      // Load mock data as fallback
      setOverviewStats(getMockOverviewStats());
      setRecentActivities(getMockActivities());
      setPerformanceMetrics(getMockMetrics());
    } finally {
      setLoading(false);
    }
  };

  // Mock data for development/fallback
  const getMockOverviewStats = () => ({
    totalPopulation: 15420000,
    totalBudget: 125000000000,
    activeProjects: 342,
    serviceRequests: 1250,
    completionRate: 87.5,
  });

  const getMockActivities = () => [
    {
      id: 1,
      title: 'New water supply project approved in Lucknow',
      timestamp: '2 hours ago',
      type: 'project',
      nagarNigam: 'Lucknow',
    },
    {
      id: 2,
      title: 'Road maintenance completed in Agra Ward 15',
      timestamp: '4 hours ago',
      type: 'maintenance',
      nagarNigam: 'Agra',
    },
    {
      id: 3,
      title: 'Budget allocation updated for Kanpur',
      timestamp: '6 hours ago',
      type: 'budget',
      nagarNigam: 'Kanpur',
    },
  ];

  const getMockMetrics = () => ({
    monthlyComparison: [
      { month: 'Jan', projects: 25, budget: 850000000 },
      { month: 'Feb', projects: 32, budget: 920000000 },
      { month: 'Mar', projects: 28, budget: 780000000 },
      { month: 'Apr', projects: 35, budget: 1100000000 },
      { month: 'May', projects: 42, budget: 1250000000 },
      { month: 'Jun', projects: 38, budget: 980000000 },
    ],
    nagarNigamPerformance: [
      { name: 'Lucknow', score: 92, projects: 45 },
      { name: 'Kanpur', score: 88, projects: 38 },
      { name: 'Agra', score: 85, projects: 32 },
      { name: 'Varanasi', score: 90, projects: 28 },
      { name: 'Meerut', score: 83, projects: 25 },
    ],
  });

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box className="fade-in">
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
        Project Management Dashboard
      </Typography>
      
      <Typography variant="subtitle1" gutterBottom sx={{ mb: 3, color: 'text.secondary' }}>
        Unified overview of all 17 Municipal Corporations
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {error} - Showing sample data for demonstration.
        </Alert>
      )}

      {/* Overview Statistics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Population"
            value={overviewStats?.totalPopulation?.toLocaleString() || '0'}
            icon={<PeopleIcon />}
            color="primary"
            trend="+2.3%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Budget"
            value={`₹${(overviewStats?.totalBudget / 1000000000).toFixed(1)}B` || '₹0'}
            icon={<BudgetIcon />}
            color="success"
            trend="+5.7%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Projects"
            value={overviewStats?.activeProjects?.toString() || '0'}
            icon={<CityIcon />}
            color="info"
            trend="+12.4%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completion Rate"
            value={`${overviewStats?.completionRate}%` || '0%'}
            icon={<MetricsIcon />}
            color="warning"
            trend="+3.2%"
          />
        </Grid>
      </Grid>

      {/* Charts and Analytics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <ChartCard
            title="Monthly Performance Trends"
            data={performanceMetrics?.monthlyComparison || []}
            type="line"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <ChartCard
            title="Top Performing Nagar Nigam"
            data={performanceMetrics?.nagarNigamPerformance || []}
            type="bar"
          />
        </Grid>
      </Grid>

      {/* Nagar Nigam Grid and Recent Activities */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <NagarNigamGrid />
        </Grid>
        <Grid item xs={12} md={4}>
          <RecentActivities activities={recentActivities} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;

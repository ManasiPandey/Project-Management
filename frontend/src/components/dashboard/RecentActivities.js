import React from 'react';
import { List, ListItem, ListItemText, Typography, Paper } from '@mui/material';

const RecentActivities = ({ activities = [] }) => {
  // If no activities provided, show a message
  if (!activities.length) {
    return (
      <Paper elevation={3} style={{ padding: '16px', marginTop: '16px' }}>
        <Typography variant="h6" gutterBottom>Recent Activities</Typography>
        <Typography>No recent activities to display</Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={3} style={{ padding: '16px', marginTop: '16px' }}>
      <Typography variant="h6" gutterBottom>Recent Activities</Typography>
      <List>
        {activities.map((activity, index) => (
          <ListItem key={index} divider>
            <ListItemText 
              primary={activity.title}
              secondary={activity.timestamp} 
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default RecentActivities;

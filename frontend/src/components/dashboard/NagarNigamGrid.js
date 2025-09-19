import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Paper, Typography } from '@mui/material';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'name', headerName: 'Nagar Nigam', width: 200 },
  { field: 'district', headerName: 'District', width: 150 },
  { field: 'population', headerName: 'Population', width: 130, type: 'number' },
  { field: 'area', headerName: 'Area (sq km)', width: 130, type: 'number' },
];

const dummyData = [
  { id: 1, name: 'Lucknow Municipal Corporation', district: 'Lucknow', population: 3276697, area: 3898 },
  { id: 2, name: 'Kanpur Municipal Corporation', district: 'Kanpur', population: 1883381, area: 2859 },
  { id: 3, name: 'Gaziabad Municipal Corporation', district: 'Gaziabad', population: 1267564, area: 3678 },
];

const NagarNigamGrid = () => {
  return (
    <Paper elevation={3} style={{ height: 400, width: '100%', marginTop: '16px', padding: '16px' }}>
      <Typography variant="h6" gutterBottom>Nagar Nigam List</Typography>
      <div style={{ height: 350, width: '100%' }}>
        <DataGrid
          rows={dummyData}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 20]}
          checkboxSelection
          disableSelectionOnClick
        />
      </div>
    </Paper>
  );
};

export default NagarNigamGrid;

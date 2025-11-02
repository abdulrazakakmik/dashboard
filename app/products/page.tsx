'use client'

import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import { useState, useEffect } from 'react';

export default function DataGridDemo() {
  const [data, setData] = useState({
    rows: [],
    columns: [
      { field: 'id', headerName: 'ID', width: 90 },
      { field: 'commodity', headerName: 'Commodity', width: 150 },
      { field: 'price', headerName: 'Price', width: 130, editable: true },
      { field: 'quantity', headerName: 'Quantity', width: 130, editable: true },
    ],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const rows = Array.from({ length: 100 }, (_, index) => ({
        id: index + 1,
        commodity: `Product ${index + 1}`,
        price: Math.round(Math.random() * 100),
        quantity: Math.round(Math.random() * 50),
      }));

      setData((prevData) => ({
        ...prevData,
        rows: rows,
      }));
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <Box sx={{ height: 520, width: '100%' }}>
      <DataGrid
        rows={data.rows}
        columns={data.columns}
        loading={loading}
        rowHeight={38}
        checkboxSelection
        disableRowSelectionOnClick
        pagination
        pageSize={[10, 25, 50]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0}}
        }}
      />
    </Box>
  );
}

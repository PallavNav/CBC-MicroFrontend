import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

export default function LoadingSpinner() {
  const open = true;

  return (
    <div>
      <Backdrop
        open={open}
      >
        <CircularProgress 
        sx={{ color:'black' }}
        size={100}
        thickness={3}
        />
      </Backdrop>
    </div>
  );
}

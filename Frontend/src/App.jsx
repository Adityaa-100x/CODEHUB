import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'sonner';

function App() {
  return (
    <>
      <Toaster position="bottom-right" theme="dark" richColors />
      <AppRoutes />
    </>
  );
}

export default App;
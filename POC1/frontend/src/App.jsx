import { Suspense } from 'react';
import { Spin } from 'antd';
import AppRoutes from './routes/AppRoutes';
import { ThemeProvider } from './context/ThemeContext';

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <Spin size="large" />
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Suspense fallback={<LoadingFallback />}>
        <AppRoutes />
      </Suspense>
    </ThemeProvider>
  );
}

export default App;

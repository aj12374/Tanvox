import { BrowserRouter } from 'react-router-dom';
import { MotionProvider } from './providers/MotionProvider';
import { ToastProvider } from './providers/ToastProvider';
import { Layout } from '../components/layout/Layout';
import { AppRouter } from './router/AppRouter';
import './App.css';

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <MotionProvider>
          <Layout>
            <AppRouter />
          </Layout>
        </MotionProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

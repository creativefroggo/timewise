import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'components': [
            './src/components/OnboardingScreen',
            './src/components/ContextAssessment',
            './src/components/RecommendationsScreen',
            './src/components/ActivityScreen',
            './src/components/CompletionScreen',
            './src/components/ProgressScreen'
          ],
          'context': ['./src/context/AppContext'],
          'utils': ['./src/utils/recommendations']
        }
      }
    },
    chunkSizeWarningLimit: 800 // Increased to accommodate the icon library
  }
});

import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const rootElement = document.getElementById('root');

// Check if root already exists (for HMR)
if (!rootElement._reactRoot) {
  const root = createRoot(rootElement);
  rootElement._reactRoot = root;
  root.render(<App />);
} else {
  // Reuse existing root for HMR
  rootElement._reactRoot.render(<App />);
}

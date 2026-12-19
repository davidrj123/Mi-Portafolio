import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/notebook.css';
import './styles/layout.css';
import './styles/hero-about.css';
import './styles/projects.css';
import './styles/showcase.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

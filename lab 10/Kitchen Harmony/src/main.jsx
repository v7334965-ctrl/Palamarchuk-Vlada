import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource-variable/manrope';
import './style.css';

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>);

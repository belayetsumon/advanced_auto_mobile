import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CarFront } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><main className="container py-5"><CarFront aria-hidden="true" size={48}/><h1>Advanced Automobile</h1><p>Development preview — website foundation.</p></main></BrowserRouter></StrictMode>);

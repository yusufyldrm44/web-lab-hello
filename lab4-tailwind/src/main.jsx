import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import UIKit from './pages/UIKit.jsx'
import Projects from './pages/Projects.tsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/ui-kit" element={<UIKit />} />
                <Route path="/projects" element={<Projects />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import BookingPage from './BookingPage.tsx';
import ContactPage from './ContactPage.tsx';
import FoodPage from './FoodPage.tsx';
import MenuPage from './MenuPage.tsx';
import ScrollManager from './ScrollManager.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/prenota" element={<BookingPage />} />
        <Route path="/contatti" element={<ContactPage />} />
        <Route path="/carne/:slug" element={<FoodPage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

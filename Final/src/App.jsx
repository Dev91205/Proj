import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import ShopProfilePage from './pages/ShopProfilePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shops" element={<MarketplacePage />} />
      <Route path="/shop/:shopId" element={<ShopProfilePage />} />
    </Routes>
  );
}

export default App;


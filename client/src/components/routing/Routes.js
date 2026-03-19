import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Play from '../../pages/Play';
import NotFoundPage from '../../pages/NotFoundPage';
import ConnectWallet from '../../pages/ConnectWallet';
import MainPage from '../../pages/MainPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ConnectWallet />} />
      <Route path="/home" element={<MainPage />} />
      <Route path="/play" element={<Play />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import SapFI from './pages/SapFI.jsx';
import SapCO from './pages/SapCO.jsx';
import SapMM from './pages/SapMM.jsx';
import SapSD from './pages/SapSD.jsx';
import SapHCM from './pages/SapHCM.jsx';
import SapSuccessFactors from './pages/SapSuccessFactors.jsx';
import SapABAP from './pages/SapABAP.jsx';
import SapBasis from './pages/SapBasis.jsx';
import SapS4HANA from './pages/SapS4HANA.jsx';
import QueModuloSAP from './pages/QueModuloSAP.jsx';
import SalidasLaboralesSAP from './pages/SalidasLaboralesSAP.jsx';
import Nosotros from './pages/Nosotros.jsx';
import Contacto from './pages/Contacto.jsx';
import GuiaSAP from './pages/GuiaSAP.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/sap-fi" element={<SapFI />} />
        <Route path="/sap-co" element={<SapCO />} />
        <Route path="/sap-mm" element={<SapMM />} />
        <Route path="/sap-sd" element={<SapSD />} />
        <Route path="/sap-hcm" element={<SapHCM />} />
        <Route path="/sap-successfactors" element={<SapSuccessFactors />} />
        <Route path="/sap-abap" element={<SapABAP />} />
        <Route path="/sap-basis" element={<SapBasis />} />
        <Route path="/sap-s4hana" element={<SapS4HANA />} />
        <Route path="/que-modulo-sap-estudiar" element={<QueModuloSAP />} />
        <Route path="/salidas-laborales-sap" element={<SalidasLaboralesSAP />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/guia-sap-gratis" element={<GuiaSAP />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

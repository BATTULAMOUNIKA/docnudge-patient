import { BrowserRouter, Route, Routes } from "react-router-dom";
import PatientPortalApp, { EmergencyPublicPage } from "./portal/PortalApp";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/emergency/:token" element={<EmergencyPublicPage />} />
        <Route path="/*" element={<PatientPortalApp />} />
      </Routes>
    </BrowserRouter>
  );
}

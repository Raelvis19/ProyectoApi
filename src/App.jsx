import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos";
import Acerca from "./pages/Acerca";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/acerca" element={<Acerca />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
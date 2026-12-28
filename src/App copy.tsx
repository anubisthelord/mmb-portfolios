import { BrowserRouter, Routes, Route } from "react-router-dom";
import CellarMissionCaseStudy from "./pages/CellarMissionCaseStudy";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/CellarMissionCaseStudy" element={<CellarMissionCaseStudy />} />
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
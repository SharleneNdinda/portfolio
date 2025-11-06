import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";
import NotFound from "./pages/404";

import Home from "./pages/Home";
import Tools from "./pages/Tools";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="tools" element={<Tools />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
